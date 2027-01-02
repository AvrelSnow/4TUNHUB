#!/usr/bin/env node
/**
 * Writes a 720px-wide "-sm.webp" beside every photograph that is shown as a
 * card, a tile or part of the home fan. Phones on mobile data download the
 * small one; large screens and the lightbox still get the original.
 * Media.tsx picks between them with srcset (`responsive` prop).
 *
 *   node scripts/make-thumbnails.mjs
 */
import { readdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const ROOT = join(process.cwd(), "public", "images");
const WIDTH = 720;

const targets = [
  ...readdirSync(join(ROOT, "projects"))
    .filter((f) => /-hero\.webp$/.test(f))
    .map((f) => join(ROOT, "projects", f)),
  join(ROOT, "founder-portrait.webp"),
  // The About page: photos of machines that were built.
  ...["pedal-workshop-2023", "shredder-photo"].map((f) => join(ROOT, "projects", `${f}.webp`)),
  // The project list.
  ...readdirSync(join(ROOT, "camrail"))
    .filter((f) => /\.webp$/.test(f) && !/-sm\.webp$/.test(f))
    .map((f) => join(ROOT, "camrail", f)),
  ...["charger-white-whole", "reducer-12", "beans-11", "braking-1"].map((f) => join(ROOT, "projects", `${f}.webp`)),
  // The catalog: the machines' 3D pictures.
  join(ROOT, "projects", "pedal-11.webp"),
  join(ROOT, "projects", "wheelbarrow-5.webp"),
  ...["front", "turn", "cover-open", "parts", "drive", "outlet"].map((f) => join(ROOT, "..", "3d", "beans-unwrapping-machine", `${f}.webp`)),
  ...["exploded", "station", "drive", "electronics"].map((f) => join(ROOT, "projects", `charger-white-${f}.webp`)),
  ...[12, 13, 14, 15].map((n) => join(ROOT, "projects", `reducer-${n}.webp`)),
  join(ROOT, "..", "3d", "motorised-wheelbarrow", "front.webp"),
  ...["exploded", "problem", "approach", "whole"].map((f) => join(ROOT, "projects", `wheelbarrow-white-${f}.webp`)),
];

let before = 0;
let after = 0;
for (const src of targets) {
  const out = src.replace(/\.webp$/, "-sm.webp");
  const meta = await sharp(src).metadata();
  const info = await sharp(src)
    .resize({ width: Math.min(WIDTH, meta.width ?? WIDTH) })
    .webp({ quality: 74 })
    .toFile(out);
  const { size } = await sharp(src).toBuffer({ resolveWithObject: true }).then((r) => r.info);
  before += size;
  after += info.size;
  console.log(`${out.replace(process.cwd(), ".")}  ${(info.size / 1024).toFixed(0)} KB`);
}
console.log(`\n${targets.length} files · originals ${(before / 1024).toFixed(0)} KB → small ${(after / 1024).toFixed(0)} KB`);
