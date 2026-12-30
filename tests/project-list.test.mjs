import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { projects } from "../src/lib/projects.ts";
import en from "../src/lib/i18n/dictionaries/en.ts";
import fr from "../src/lib/i18n/dictionaries/fr.ts";

/** The project list: one lead, then pairs (chosen by the owner, 2026-12-25). */

const page = readFileSync("src/app/[locale]/projects/page.tsx", "utf8");
const shown = [...page.matchAll(/slug: "([^"]+)", shot: "([^"]+)"/g)].map(([, slug, shot]) => ({ slug, shot }));

test("every picture on the list belongs to a real project, shown once, in both sizes", () => {
  assert.equal(shown.length, 5);
  assert.equal(new Set(shown.map((s) => s.slug)).size, 5);
  for (const { slug, shot } of shown) {
    assert.ok(projects.some((p) => p.slug === slug), slug);
    for (const s of ["", "-sm"]) assert.ok(existsSync(`public/images/projects/${shot}${s}.webp`), shot + s);
  }
});

test("a project without a picture of its own closes the page as text, and has none to show", () => {
  const left = projects.filter((p) => !shown.some((s) => s.slug === p.slug)).map((p) => p.slug);
  assert.deepEqual(left, ["fsae-race-car", "locomotive-braking-analysis"]);
  for (const slug of left) {
    const p = projects.find((x) => x.slug === slug);
    assert.ok(!p.image && !p.gallery && !p.opening.shot && p.story.every((b) => !("shot" in b)), slug);
  }
});

test("each project has a short name and says how far it got, in both languages", () => {
  for (const d of [en, fr]) {
    assert.deepEqual(Object.keys(d.projects.names).sort(), projects.map((p) => p.slug).sort());
    for (const p of projects) assert.equal(d.projects.items[p.slug].state?.length, 2, p.slug);
  }
});
