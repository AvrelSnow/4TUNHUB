import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { getStore, type Store } from "@netlify/blobs";
import { botCheckOn, TOKEN_FIELD, verifyToken, type FormAction } from "./bot-check";

/**
 * Shared server-side guards for every form (R12 security contract):
 * a per-IP rate limit and field helpers. Imported only by server actions.
 */

// ---- Rate limiting (sliding window per IP, shared across instances) ------
// Netlify runs several function instances and starts fresh ones for a burst,
// so a window kept in memory let 7 of 7 rapid submissions through on the
// 2026-11-10 preview check (P-2). The window now lives in Netlify Blobs,
// shared by every instance, with strong consistency and conditional writes
// so two instances can't both take the last slot.
//
// Privacy: the store never holds an IP. The key is a SHA-256 of the IP
// salted with the UTC day, the value is a list of timestamps, and entries
// from earlier days are swept away. The salt changes at midnight UTC, which
// resets the window then; at worst that allows 2 × RATE_MAX across midnight.
//
// Off Netlify (local dev) or if the store fails, the old per-instance
// memory window takes over: weaker, but never no limit at all.
const RATE_WINDOW_MS = 10 * 60_000; // 10 minutes
const RATE_MAX = 5; // submissions per window per IP, across all forms
// Every email the site sends, per UTC day, whoever asked for it. Resend's free
// plan stops at 100 a day; staying under it keeps a spam wave from spending
// the quota the Lab's sign-in emails share.
const MAIL_DAY_MS = 24 * 60 * 60_000;
const MAIL_DAY_MAX = 60;
// Of those, how many may come from forms the bot check could not clear: the
// script blocked, no JavaScript, Cloudflare down. Real people land here, so it
// is not zero; a robot can only ever spend this part.
const UNCHECKED_DAY_MAX = 10;
const STORE_NAME = "form-rate-limit";
const WRITE_ATTEMPTS = 4;
const SWEEP_CHANCE = 0.05;

type Limit = { max: number; windowMs: number };

/** True when this visitor has sent too many forms. */
export const rateLimited = (ip: string): Promise<boolean> =>
  limited(networkOf(ip), { max: RATE_MAX, windowMs: RATE_WINDOW_MS });

/** Counts one email; true when the day's allowance is already spent. */
export const mailCapReached = (): Promise<boolean> =>
  limited("all-mail", { max: MAIL_DAY_MAX, windowMs: MAIL_DAY_MS });

/**
 * True when the form must be refused: no valid bot check, and the day's small
 * allowance for unchecked forms is spent. Call it last, just before sending:
 * a token works once, so a form sent back for a typo must not use it up.
 */
export async function blockedAsBot(formData: FormData, action: FormAction): Promise<boolean> {
  if (!botCheckOn()) return false;
  if (await verifyToken(formData.get(TOKEN_FIELD), action)) return false;
  return limited("unchecked-mail", { max: UNCHECKED_DAY_MAX, windowMs: MAIL_DAY_MS });
}

/**
 * What one visitor controls: an IPv4 address, or a whole IPv6 /64. A home or
 * phone connection owns 2^64 IPv6 addresses, so a limit per address is none.
 */
export function networkOf(ip: string): string {
  if (!ip.includes(":")) return ip;
  const mapped = ip.match(/(?:\d{1,3}\.){3}\d{1,3}$/);
  if (mapped) return mapped[0];
  const [head, tail] = ip.split("%")[0].split("::");
  const groups = head ? head.split(":") : [];
  if (tail !== undefined) {
    const end = tail ? tail.split(":") : [];
    while (groups.length + end.length < 8) groups.push("0");
    groups.push(...end);
  }
  return groups.slice(0, 4).map((g) => parseInt(g, 16).toString(16)).join(":") + "::/64";
}

async function limited(id: string, limit: Limit): Promise<boolean> {
  const now = Date.now();
  let store: Store;
  try {
    store = getStore({ name: STORE_NAME, consistency: "strong", fetch: storeFetch });
  } catch {
    return memoryLimited(id, now, limit); // no Blobs context: local dev, other host
  }
  const step = { name: "start" };
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new StoreTimeout()), STORE_TIMEOUT_MS);
  });
  try {
    // A form must never hang on its rate limiter: past the deadline the
    // memory window decides and the store call is abandoned.
    return await Promise.race([sharedLimited(store, id, now, limit, step), timeout]);
  } catch (err) {
    // Name and step only: never the IP, the key or the payload.
    console.error(`[rate-limit] shared store ${err instanceof StoreTimeout ? "timed out" : `failed (${err instanceof Error ? err.name : "unknown"})`} at ${step.name}; using the in-memory window`);
    return memoryLimited(id, now, limit);
  } finally {
    clearTimeout(timer);
  }
}

const STORE_TIMEOUT_MS = 2500;

// Inside a server action `fetch` is Next's patched, caching fetch. With it,
// the store's first read hung until the 30 s function timeout on the
// 2026-11-11 preview; with `cache: "no-store"` it answered in well under a
// second. The abort closes a stalled socket instead of leaving it open
// after the deadline above.
const storeFetch: typeof fetch = (input, init) =>
  fetch(input, { ...init, cache: "no-store", signal: AbortSignal.timeout(STORE_TIMEOUT_MS) });

class StoreTimeout extends Error {
  name = "StoreTimeout";
}

const utcDay = (now: number) => new Date(now).toISOString().slice(0, 10);

function blobKey(id: string, now: number): string {
  const day = utcDay(now);
  return `${day}/${createHash("sha256").update(`${day}|${id}`).digest("hex")}`;
}

async function sharedLimited(
  store: Store,
  id: string,
  now: number,
  { max, windowMs }: Limit,
  step: { name: string },
): Promise<boolean> {
  const key = blobKey(id, now);
  for (let attempt = 0; attempt < WRITE_ATTEMPTS; attempt++) {
    step.name = `read#${attempt + 1}`;
    const current = await store.getWithMetadata(key, { type: "json" });
    const stored: unknown = current?.data;
    const recent = (Array.isArray(stored) ? stored : []).filter(
      (t): t is number => typeof t === "number" && now - t < windowMs,
    );
    if (recent.length >= max) return true;
    recent.push(now);
    step.name = `write#${attempt + 1}`;
    const result = current
      ? await store.setJSON(key, recent, current.etag ? { onlyIfMatch: current.etag } : {})
      : await store.setJSON(key, recent, { onlyIfNew: true });
    if (result.modified) {
      step.name = "sweep";
      if (Math.random() < SWEEP_CHANCE) await sweep(store, now);
      return false;
    }
    // Another instance wrote first: read again and recount.
  }
  // Still losing the race after several tries means a burst is under way.
  return true;
}

/** Deletes entries from before yesterday so the store can't grow forever. */
async function sweep(store: Store, now: number): Promise<void> {
  const keep = new Set([utcDay(now), utcDay(now - 86_400_000)]);
  try {
    const { blobs } = await store.list();
    await Promise.all(
      blobs.filter((b) => !keep.has(b.key.split("/")[0])).map((b) => store.delete(b.key)),
    );
  } catch {
    // Housekeeping only; the next sweep tries again.
  }
}

const hits = new Map<string, number[]>();

function memoryLimited(id: string, now: number, { max, windowMs }: Limit): boolean {
  const recent = (hits.get(id) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(id, recent); // keep the window; don't add this attempt
    return true;
  }
  recent.push(now);
  hits.set(id, recent);
  // Opportunistic cleanup so the map can't grow unbounded.
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}

// The rate limit is only as good as the IP it keys on. `x-forwarded-for` is
// a list the visitor can start themselves, so its first entry is forgeable.
// Netlify's edge sets `x-nf-client-connection-ip` from the TCP connection and
// overwrites any copy the client sends — Netlify's recommended client-IP
// header (docs.netlify.com documents the same value as `context.ip`, which a
// server action cannot reach). Off Netlify (local dev, another host) the
// header is absent and we fall back to the old behaviour.
export async function clientIp(): Promise<string> {
  const h = await headers();
  const netlify = h.get("x-nf-client-connection-ip")?.trim();
  if (netlify) return netlify;
  const fwd = h.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return h.get("x-real-ip") ?? "local";
}

// ---- Validation ----------------------------------------------------------
// No list separators, angle brackets, quotes or brackets: the address goes
// into `to` and `reply_to` as is, and "a,b@c.d" must not become two recipients.
export const EMAIL_RE = /^[^\s@,;<>()[\]\\"]+@[^\s@,;<>()[\]\\"]+\.[^\s@,;<>()[\]\\"]+$/;

/** International phone: optional +, then 8–15 digits once spaces and dashes go. */
export const PHONE_RE = /^\+?\d{8,15}$/;

// Bidirectional overrides and isolates can make an email line read backwards
// ("moc.liamg" shown as "gmail.com"); no form needs them.
const BIDI = /[\u202A-\u202E\u2066-\u2069]/g;
// Every control character, including line breaks, plus the Unicode line and
// paragraph separators.
const CONTROL_ALL = /[\p{Cc}\u2028\u2029]/gu;
// The same, but keeping \n and \t for multi-line fields.
const CONTROL_KEEP_LINES = /[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u2028\u2029]/g;

/**
 * A single-line field. The browser's <input> can't hold a line break, but a
 * hand-made POST can, and a name like "Ada\nReference: C0-FAKE" would forge
 * a line in the email the inbox reads. Breaks become spaces.
 */
export function str(formData: FormData, key: string): string {
  const v = formData.get(key);
  return typeof v === "string"
    ? v.replace(CONTROL_ALL, " ").replace(BIDI, "").replace(/ {2,}/g, " ").trim()
    : "";
}

/** A multi-line field (a message): line breaks and tabs stay, other controls go. */
export function text(formData: FormData, key: string): string {
  const v = formData.get(key);
  return typeof v === "string"
    ? v.replace(/\r\n?/g, "\n").replace(CONTROL_KEEP_LINES, "").replace(BIDI, "").trim()
    : "";
}

/**
 * The name to put in an email that goes to an address the visitor typed (the
 * application receipt). Anyone can type someone else's address, so whatever
 * the name says is mailed to a stranger from 4TUNHub's own domain. A "name"
 * like "your seat is cancelled, pay at scam.example" would make that a
 * phishing mail. Only letters, spaces, hyphens and apostrophes, four words at
 * most: anything else gets no name in the greeting.
 */
export function greetingName(name: string): string | null {
  return /^[\p{L}\p{M}'’ -]{1,40}$/u.test(name) && name.split(" ").length <= 4 ? name : null;
}

/**
 * One CSV cell for the waitlist's parseable line: quotes doubled, and a
 * leading = + - @ neutralised so a spreadsheet won't run it as a formula.
 */
export function csvCell(v: string): string {
  const safe = /^[=+\-@]/.test(v) ? `'${v}` : v;
  return `"${safe.replace(/"/g, '""')}"`;
}
