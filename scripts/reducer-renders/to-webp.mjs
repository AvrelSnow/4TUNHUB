#!/usr/bin/env node
/**
 * Reducer renders (transparent PNG from render.py) -> the page's WebP files.
 * Flattened onto white, the outer 4 % faded to pure white so the picture
 * melts into the page (same idea as the charger's 06_melt.py), then sized
 * as shots.json says.
 *
 *   node scripts/reducer-renders/to-webp.mjs <folder with reducer-11.png …>
 */
import sharp from "sharp";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2];
if (!dir) throw new Error("give the folder that holds the PNG renders");
const { shots } = JSON.parse(readFileSync(new URL("./shots.json", import.meta.url)));

for (const [name, shot] of Object.entries(shots)) {
  const [w, h] = shot.size;
  const { data, info } = await sharp(join(dir, `${name}.png`))
    .flatten({ background: "#ffffff" })
    .resize(w, h, { fit: "cover" })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const band = 0.04 * Math.min(w, h);
  const ease = (t) => t * t * (3 - 2 * t);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const d = Math.min(x, y, w - 1 - x, h - 1 - y);
      if (d >= band) continue;
      const k = ease(d / band); // 0 at the edge: white
      const i = (y * w + x) * info.channels;
      for (let c = 0; c < 3; c++) data[i + c] = Math.round(255 - (255 - data[i + c]) * k);
    }
  }
  const out = join("public", "images", "projects", `${name}.webp`);
  await sharp(data, { raw: info }).webp({ quality: 80 }).toFile(out);
  console.log(out, Math.round(statSync(out).size / 1024), "KB");
}
