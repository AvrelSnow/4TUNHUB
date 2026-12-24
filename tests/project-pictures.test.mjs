import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { getProject, projects, pictureName, pictureSrc } from "../src/lib/projects.ts";
import { products } from "../src/lib/catalog.ts";
import en from "../src/lib/i18n/dictionaries/en.ts";
import fr from "../src/lib/i18n/dictionaries/fr.ts";
import { pictureSizes } from "../src/lib/project-pictures.ts";

/** Width and height from a WebP header (lossy, lossless or extended). */
function webpSize(file) {
  const b = readFileSync(file);
  const kind = b.toString("latin1", 12, 16);
  if (kind === "VP8X") return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  if (kind === "VP8L") return [(b.readUInt32LE(21) & 0x3fff) + 1, ((b.readUInt32LE(21) >> 14) & 0x3fff) + 1];
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}

const used = new Set(
  projects.flatMap((p) => [
    ...(p.image ? [pictureName(p.image)] : []),
    ...(p.gallery ?? []).map(pictureName),
    ...[p.opening.shot, p.opening.exploded].filter(Boolean),
    ...p.story.flatMap((block) => ("shot" in block ? [block.shot] : [])),
    ...(p.machine ? [p.machine.parts.shot, ...p.machine.docs] : []),
  ]),
);

test("every project picture exists and has its true size on record", () => {
  for (const name of used) {
    assert.deepEqual(pictureSizes[name], webpSize(`public/images/projects/${name}.webp`), name);
  }
});

test("drawings on request are small blurred previews, never a gallery sheet", () => {
  for (const p of projects) {
    for (const src of p.lockedPlans ?? []) {
      assert.match(src, /-plan-\d+\.webp$/);
      assert.deepEqual(webpSize(`public${src}`), [480, 340], src);
      assert.ok(!p.gallery?.includes(src), src);
    }
  }
});

test("every project tells its problem, its approach and its result once, in that order", () => {
  for (const p of projects) {
    const parts = p.story.flatMap((block) => (block.kind === "chapter" ? [block.part] : []));
    assert.deepEqual(parts, ["problem", "approach", "results"], p.slug);
  }
});

test("a machine page has its words in both languages, and leads somewhere real", () => {
  for (const p of projects.filter((p) => p.machine)) {
    const { parts, steps, docs, product, next } = p.machine;
    for (const dict of [en, fr]) {
      const words = dict.projects.items[p.slug].machine;
      assert.equal(words.parts.length, parts.points.length, p.slug);
      assert.equal(words.steps.length, steps.length, p.slug);
      assert.equal(dict.projects.machine.steps.length, steps.length, p.slug);
    }
    for (const name of docs) assert.ok(p.gallery.includes(pictureSrc(name)), name);
    assert.ok(p.opening.shot, p.slug);
    if (product) assert.ok(products[product], product);
    assert.equal(parts.points?.length, 5, `${p.slug}: positions of the part names`);
    for (const lang of [en, fr]) for (const shot of [p.opening.shot, parts.shot]) assert.ok(lang.projects.captions[shot], shot);
    assert.ok(next !== p.slug && getProject(next), next);
  }
});
