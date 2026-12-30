import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { projects, getProject } from "../src/lib/projects.ts";
import { talks } from "../src/lib/talks.ts";
import { founder } from "../src/lib/founder.ts";
import { camrail } from "../src/lib/camrail.ts";
import { founderAffiliations, partners } from "../src/lib/trust.ts";
import { testimonials } from "../src/lib/testimonials.ts";
import en from "../src/lib/i18n/dictionaries/en.ts";
import fr from "../src/lib/i18n/dictionaries/fr.ts";

/** The About, founder and CAMRAIL pages (chosen by the owner, 2026-12-25). */

const page = (f) => readFileSync(`src/app/[locale]/about/${f}page.tsx`, "utf8");
const machines = [...page("").matchAll(/slug: "([^"]+)", photo: "([^"]+)"/g)].map(([, slug, photo]) => ({ slug, photo }));

test("the About page shows only machines that were built, each with its photo and its name", () => {
  assert.equal(machines.length, 4);
  for (const { slug, photo } of machines) {
    assert.ok(getProject(slug), slug);
    assert.match(en.projects.items[slug].state[0], /^Built in \d{4}\.$/, slug);
    for (const d of [en, fr]) assert.ok(d.about.machines[slug], slug);
    for (const s of ["", "-sm"]) assert.ok(existsSync(`public/images/projects/${photo}${s}.webp`), photo + s);
  }
});

test("the counts in the founder's text are the counts in the data", () => {
  assert.equal(projects.length, 7);
  assert.match(en.founderPage.what[0].body, /^Seven projects.*Four of the machines were built/);
  assert.match(fr.founderPage.what[0].body, /^Sept projets.*Quatre des machines/);
  for (const d of [en, fr]) assert.match(d.founderPage.what[2].body, /\{hosted\}.*\{cohosted\}/);
  assert.equal(talks.filter((t) => t.role === "hosted").length + talks.filter((t) => t.role === "cohosted").length, talks.length - 1);
});

test("no number waiting for a source comes back on these pages", () => {
  const words = JSON.stringify([en.about, fr.about, en.founderPage, fr.founderPage, founder, camrail]);
  for (const n of [/3[,\s\u00a0]?200/, /300\+|plus de 300/, /319/, /5[,\s\u00a0]?500/]) assert.doesNotMatch(words, n);
});

test("a railway photo is never shown twice under two names", () => {
  const files = readdirSync("public/images/camrail").filter((f) => !f.endsWith("-sm.webp"));
  const prints = files.map((f) => createHash("sha256").update(readFileSync(`public/images/camrail/${f}`)).digest("hex"));
  assert.equal(new Set(prints).size, files.length);
  const shown = [...camrail.cases, ...camrail.gallery].map((c) => c.img);
  assert.equal(new Set(shown).size, shown.length);
  for (const f of shown) assert.ok(existsSync(`public${f}`), f);
});

test("the logo of another organisation is never served, only its name", () => {
  assert.deepEqual(readdirSync("public/images/logos"), ["rem.webp"]);
  for (const a of [...founderAffiliations, ...partners]) assert.ok(a.name && (!a.logo || a.logo.endsWith("/rem.webp")), a.name);
});

test("a word changed in a testimonial is shown between square brackets", () => {
  for (const x of testimonials) for (const words of [x.quote, x.full]) assert.doesNotMatch(words, /(?<!\[)4TUNHub|4TUNHub(?!\])/, x.name);
});
