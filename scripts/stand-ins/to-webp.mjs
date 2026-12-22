#!/usr/bin/env node
/**
 * PNG frames (stand-ins or final renders, any size) -> the page's WebP files,
 * at the sizes in shots.json.
 *
 *   node scripts/stand-ins/to-webp.mjs <folder with beans-11.png …>
 */
import sharp from "sharp";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2];
if (!dir) throw new Error("give the folder that holds the PNG frames");
const { shots } = JSON.parse(readFileSync(new URL("./shots.json", import.meta.url)));
for (const s of shots) {
  const out = join("public", "images", "projects", `${s.name}.webp`);
  await sharp(join(dir, `${s.name}.png`)).resize(s.w, s.h, { fit: "cover" }).webp({ quality: 80 }).toFile(out);
  console.log(out, Math.round(statSync(out).size / 1024), "KB");
}
