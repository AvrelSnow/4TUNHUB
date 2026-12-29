import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { getProject } from "../src/lib/projects.ts";
import { TOPIC_VALUES } from "../src/lib/contact.ts";
import { TRACK_VALUES } from "../src/lib/waitlist.ts";
import { fallbackCopy } from "../src/lib/i18n/fallback-copy.ts";
import en from "../src/lib/i18n/dictionaries/en.ts";
import fr from "../src/lib/i18n/dictionaries/fr.ts";

/** Services, Research, Contact, waitlist, legal and not-found pages (owner, 2026-12-25). */

const read = (f) => readFileSync(`src/app/[locale]/${f}`, "utf8");
const text = (o) => (typeof o === "string" ? [o] : Object.values(o).flatMap(text));

test("each service has its words, its picture in both sizes and a real project behind it", () => {
  const rows = [...read("services/page.tsx").matchAll(/key: "([^"]+)", photo: "([^"]+)"(?:, proof: "([^"]+)")?/g)];
  assert.equal(rows.length, 4);
  for (const [, key, photo, proof] of rows) {
    for (const d of [en, fr]) assert.ok(d.services.offerings[key], key);
    for (const s of ["", "-sm"]) assert.ok(existsSync(`public/images/${photo}${s}.webp`), photo + s);
    if (proof) assert.ok(getProject(proof), proof);
  }
});

test("the four choices of the contact form are the four the server accepts", () => {
  for (const d of [en, fr]) assert.deepEqual(Object.keys(d.contact.form.topics), [...TOPIC_VALUES]);
});

test("the waitlist describes every subject the server accepts", () => {
  for (const d of [en, fr]) assert.deepEqual(Object.keys(d.waitlist.form.tracks).sort(), [...TRACK_VALUES].sort());
});

test("the waitlist page stays prebuilt: the browser reads ?track=, not the server", () => {
  const page = readFileSync(new URL("../src/app/[locale]/waitlist/page.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(page, /searchParams/);
});

test("research makes no claim about the number of readers", () => {
  for (const d of [en, fr]) assert.doesNotMatch(text(d.research).join(" "), /\d/);
});

test("the not-found page leads to pages that exist, the same in both languages", () => {
  const hrefs = fallbackCopy.en.notFound.rows.map((r) => r.href);
  assert.deepEqual(fallbackCopy.fr.notFound.rows.map((r) => r.href), hrefs);
  for (const h of hrefs) assert.ok(existsSync(`src/app/[locale]${h}/page.tsx`), h);
});

test("the new texts use no long dash, and both languages have the same parts", () => {
  for (const k of ["services", "research", "contact"]) {
    for (const d of [en, fr]) assert.doesNotMatch(text(d[k]).join(" "), /—/, k);
    assert.equal(text(en[k]).length, text(fr[k]).length, k);
  }
  for (const k of ["privacy", "terms"]) {
    assert.equal(en[k].short.length, fr[k].short.length);
    assert.equal(en[k].sections.length, fr[k].sections.length);
  }
});
