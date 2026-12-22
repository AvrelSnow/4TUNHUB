/** The bot check (src/lib/bot-check.ts): only a clear yes from Cloudflare passes. */
import { test, afterEach } from "node:test";
import assert from "node:assert/strict";

process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = "site";
process.env.TURNSTILE_SECRET_KEY = "secret";
const { botCheckOn, verifyToken } = await import("../src/lib/bot-check.ts");

const real = globalThis.fetch;
const quiet = { warn: console.warn, error: console.error };
console.warn = console.error = () => {};
afterEach(() => void (globalThis.fetch = real));
process.on("exit", () => Object.assign(console, quiet));
const reply = (body) => (globalThis.fetch = async () => Response.json(body));

test("a real token for the right form passes", async () => {
  let sent;
  globalThis.fetch = async (url, init) => ((sent = { url, body: JSON.parse(init.body) }), Response.json({ success: true, action: "contact" }));
  assert.equal(await verifyToken("tok", "contact"), true);
  assert.equal(sent.url, "https://challenges.cloudflare.com/turnstile/v0/siteverify");
  assert.deepEqual(sent.body, { secret: "secret", response: "tok" }); // no visitor address
});

test("a used, forged or misdirected token fails", async () => {
  reply({ success: false, "error-codes": ["timeout-or-duplicate"] });
  assert.equal(await verifyToken("tok", "contact"), false);
  reply({ success: true, action: "waitlist" });
  assert.equal(await verifyToken("tok", "contact"), false);
  reply({ success: "true" });
  assert.equal(await verifyToken("tok", "contact"), false);
});

test("a missing, oversized or non-text token never reaches Cloudflare", async () => {
  globalThis.fetch = () => assert.fail("asked Cloudflare");
  for (const bad of [null, "", "x".repeat(2049), new Blob(["x"])]) assert.equal(await verifyToken(bad, "contact"), false);
});

test("an outage is a no, not a crash", async () => {
  globalThis.fetch = async () => { throw new TypeError("down"); };
  assert.equal(await verifyToken("tok", "contact"), false);
  globalThis.fetch = async () => new Response("<html>", { status: 502 });
  assert.equal(await verifyToken("tok", "contact"), false);
});

test("it is on only with both keys", () => {
  assert.equal(botCheckOn(), true);
  delete process.env.TURNSTILE_SECRET_KEY;
  assert.equal(botCheckOn(), false);
});
