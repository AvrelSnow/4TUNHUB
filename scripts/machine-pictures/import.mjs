#!/usr/bin/env node
/**
 * Puts the finished renders of a machine on its project page. Not part of the
 * site: a local tool, run by hand.
 *
 *   node scripts/machine-pictures/import.mjs <machine> <folder> [--check]
 *
 * <machine>  shredder or wheelbarrow (the beans machine has its final pictures)
 * <folder>   holds any of these files (PNG, JPG or WebP); the page takes what
 *            is there and keeps its stand-in for the rest:
 *              opening   1:1    the whole machine
 *              exploded  1:1    same camera, the parts moved apart
 *              problem   16:9
 *              whole     16:9   needs points.json: where each named part is
 *              approach  16:9
 *              film      16:9   the still; needs film-en.mp4 and film-fr.mp4
 * --check    says what is right and wrong, and writes nothing.
 *
 * The pages are wired in src/lib/projects.ts (`studio`).
 */
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const [machine, folder, flag] = process.argv.slice(2);
if (!["shredder", "wheelbarrow"].includes(machine) || !folder) {
  console.error("Usage: node scripts/machine-pictures/import.mjs <shredder|wheelbarrow> <folder> [--check]");
  process.exit(1);
}

const name = `${machine}-white`;
const SQUARE = [1600, 1600];
const WIDE = [1920, 1080];
const slots = { opening: SQUARE, exploded: SQUARE, problem: WIDE, whole: WIDE, approach: WIDE, film: [1280, 720] };
const SIZES = "src/lib/project-pictures.ts";
const POINTS = "src/lib/machine-points.json";

const errors = [];
const ready = [];
let points;

for (const [slot, [w, h]] of Object.entries(slots)) {
  const file = ["png", "jpg", "jpeg", "webp"].map((ext) => join(folder, `${slot}.${ext}`)).find(existsSync);
  if (!file) {
    console.log(`  –  ${slot}: not in the folder`);
    continue;
  }
  const meta = await sharp(file).metadata();
  const wrong = [];
  if (Math.abs(meta.width / meta.height / (w / h) - 1) > 0.01) wrong.push(`is ${meta.width} × ${meta.height}, the shape must be ${w} × ${h}`);
  if (meta.width < w) wrong.push(`is only ${meta.width} px wide, ${w} at least`);
  if (slot === "whole") {
    try {
      points = JSON.parse(readFileSync(join(folder, "points.json"), "utf8"));
      const pair = (p) => Array.isArray(p) && p.length === 2 && p.every((n) => Number.isFinite(n) && n >= 0 && n <= 100);
      if (points.length !== 5 || !points.every((p) => pair(p.at) && pair(p.label))) wrong.push("points.json must hold 5 parts, each with at and label, in % of the picture");
      else points = points.map(({ at, label }) => ({ at, label }));
    } catch {
      wrong.push("points.json is missing or cannot be read");
    }
  }
  if (slot === "film") for (const lang of ["en", "fr"]) if (!existsSync(join(folder, `film-${lang}.mp4`))) wrong.push(`film-${lang}.mp4 is missing`);
  if (wrong.length) errors.push(...wrong.map((why) => `${slot} ${why}`));
  else {
    console.log(`  ✓  ${slot}`);
    ready.push({ slot, file, w, h });
  }
}
const known = readFileSync(SIZES, "utf8");
const has = (slot) => ready.some((r) => r.slot === slot) || known.includes(`"${name}-${slot}"`);
if (has("exploded") && !has("opening")) errors.push("exploded needs opening: the two share one camera");

if (errors.length) {
  console.error("\nNothing was changed:\n" + errors.map((e) => `  ✗  ${e}`).join("\n"));
  process.exit(1);
}
if (flag === "--check") process.exit(0);

let sizes = known;
const eol = sizes.includes("\r\n") ? "\r\n" : "\n";
for (const { slot, file, w, h } of ready) {
  const key = `${name}-${slot}`;
  await sharp(file).flatten({ background: "#ffffff" }).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(`public/images/projects/${key}.webp`);
  // A second import finds its line already there.
  if (!sizes.includes(`"${key}"`)) sizes = sizes.replace("> = {", `> = {${eol}  "${key}": [${w}, ${h}],`);
  if (slot === "whole") writeFileSync(POINTS, JSON.stringify({ ...JSON.parse(readFileSync(POINTS, "utf8")), [name]: points }, null, 2) + "\n");
  if (slot === "film") for (const lang of ["en", "fr"]) copyFileSync(join(folder, `film-${lang}.mp4`), `public/videos/${name}-film-${lang}.mp4`);
}
writeFileSync(SIZES, sizes);
console.log(`\n${ready.length} in place. Now look at the page (npm run dev), then run npm test.`);
