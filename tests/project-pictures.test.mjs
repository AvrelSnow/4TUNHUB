import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { projects, pictureName } from "../src/lib/projects.ts";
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
