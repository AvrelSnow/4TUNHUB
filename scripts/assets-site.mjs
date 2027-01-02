/**
 * The pictures and 3D models as a small site of their own, for Cloudflare Pages.
 *
 *   node scripts/assets-site.mjs                 builds assets-site/
 *   node scripts/assets-site.mjs check <address> compares every file online with ours
 *
 * Cloudflare runs the first one at each push to `main`. Run the second one
 * before setting NEXT_PUBLIC_ASSETS_URL (src/lib/assets.ts), and after.
 */
import { createHash } from "node:crypto";
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const FOLDERS = ["images", "3d"];
/** Cloudflare Pages: 25 MiB a file, 20,000 files. */
const MAX_BYTES = 25 * 1024 * 1024;
const MAX_FILES = 20_000;

/** Paths under public/. Films are left out: see src/lib/assets.ts. */
export const assetFiles = () =>
  FOLDERS.flatMap((dir) =>
    readdirSync(`public/${dir}`, { recursive: true, withFileTypes: true })
      .filter((f) => f.isFile() && !f.name.endsWith(".mp4"))
      .map((f) => `${f.parentPath}/${f.name}`.replaceAll("\\", "/").slice("public/".length)),
  ).sort();

/**
 * A day in the browser, then up to a week shown while a fresh copy is
 * fetched. So a picture that changes gets a new file name.
 * Cloudflare already sends Access-Control-Allow-Origin: * and nosniff.
 */
export const HEADERS = `/images/*
  Cache-Control: public, max-age=86400, stale-while-revalidate=604800

/3d/*
  Cache-Control: public, max-age=86400, stale-while-revalidate=604800
`;

function build(out = "assets-site") {
  const files = assetFiles();
  const heavy = files.filter((f) => statSync(`public/${f}`).size > MAX_BYTES);
  if (heavy.length || files.length > MAX_FILES) throw new Error(`Too big for Cloudflare Pages: ${heavy.join(", ") || `${files.length} files`}`);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out);
  for (const f of files) cpSync(`public/${f}`, `${out}/${f}`);
  writeFileSync(`${out}/_headers`, HEADERS);
  // With this page a missing file answers 404, not 200 with some other page.
  writeFileSync(`${out}/404.html`, "<!doctype html><title>Not found</title>Not found\n");
  const mb = files.reduce((n, f) => n + statSync(`public/${f}`).size, 0) / 1e6;
  console.log(`${out}: ${files.length} files, ${mb.toFixed(1)} MB`);
}

const sha = (data) => createHash("sha256").update(data).digest("hex");
const noCR = (data) => Buffer.from(data).toString("utf8").replaceAll("\r\n", "\n");

/** Every file: right answer, right bytes, readable from another site, cached. */
async function check(address) {
  const base = new URL(address).origin;
  const queue = assetFiles();
  const total = queue.length;
  const wrong = [];
  let retries = 0;
  // A dropped line or a 5xx gets two more tries, and the total is printed.
  const get = async (url, tries = 3) => {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(15_000) });
      if (r.status < 500 || tries === 1) return r;
    } catch (e) {
      if (tries === 1) throw e;
    }
    retries++;
    await new Promise((next) => setTimeout(next, 2000));
    return get(url, tries - 1);
  };
  const one = async (f) => {
    const r = await get(`${base}/${f}`);
    const body = Buffer.from(await r.arrayBuffer());
    if (r.status !== 200) return `answers ${r.status}`;
    const ours = readFileSync(`public/${f}`);
    // Git on Windows writes CRLF in text files; Cloudflare builds on Linux.
    const same = f.endsWith(".svg") ? noCR(body) === noCR(ours) : sha(body) === sha(ours);
    if (!same) return "is not the same file as ours";
    if (r.headers.get("access-control-allow-origin") !== "*") return "cannot be read from another site";
    if (!r.headers.get("cache-control")?.includes("max-age=86400")) return `has cache rule "${r.headers.get("cache-control")}"`;
  };
  // One file first: an address that is not ready yet fails in seconds.
  const first = await one(queue[0]).catch((e) => `did not answer (${e.cause?.code ?? e.message})`);
  if (first) {
    console.log(`✗ ${queue[0]} ${first}. Stopped there: is ${base} ready?`);
    process.exitCode = 1;
    return;
  }
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      for (let f; (f = queue.shift()); ) {
        const problem = await one(f).catch((e) => `did not answer (${e.message})`);
        if (problem) wrong.push(`${f} ${problem}`);
      }
    }),
  );
  const missing = await get(`${base}/images/no-such-file.webp`).then((r) => r.status, () => 0);
  if (missing !== 404) wrong.push(`a missing file answers ${missing}, not 404`);
  for (const w of wrong) console.log(`✗ ${w}`);
  console.log(wrong.length ? `${wrong.length} problem(s). Leave the switch off.` : `✓ ${total} files at ${base}: all present and identical. Retries: ${retries}.`);
  process.exitCode = wrong.length ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const [what, address] = process.argv.slice(2);
  if (!what) build();
  else if (what === "check" && address) await check(address);
  else throw new Error("Usage: node scripts/assets-site.mjs [check <address>]");
}
