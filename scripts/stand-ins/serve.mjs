#!/usr/bin/env node
/**
 * Stand-in frames for a project page, taken from the machine's web model.
 * Not part of the site: a local tool, run by hand.
 *
 *   node scripts/stand-ins/serve.mjs [outDir]    then open http://localhost:4317
 *
 * capture.html loads public/3d/<slug>/model.glb, paints it the way the machine
 * was built, places the camera from shots.json and posts each frame back here,
 * where it is written to outDir as PNG (default: .stand-ins, not in git).
 * shots.json is also the camera list for whoever makes the final renders.
 */
import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join, extname, normalize, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const out = process.argv[2] ?? join(root, ".stand-ins");
await mkdir(out, { recursive: true });

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".glb": "model/gltf-binary" };
const MOUNTS = [["/three/", join(root, "node_modules", "three")], ["/3d/", join(root, "public", "3d")], ["/", here]];

createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  try {
    if (req.method === "POST" && url.pathname === "/save") {
      const name = (url.searchParams.get("name") ?? "").replace(/[^a-z0-9-]/gi, "");
      if (!name) throw new Error("no name");
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const b64 = Buffer.concat(chunks).toString().replace(/^data:image\/png;base64,/, "");
      await writeFile(join(out, `${name}.png`), Buffer.from(b64, "base64"));
      console.log("saved", name);
      res.end("ok");
      return;
    }
    const path = url.pathname === "/" ? "/capture.html" : url.pathname;
    const [mount, dir] = MOUNTS.find(([m]) => path.startsWith(m));
    const file = normalize(join(dir, decodeURIComponent(path.slice(mount.length))));
    if (!file.startsWith(dir)) throw new Error("outside");
    res.setHeader("content-type", TYPES[extname(file)] ?? "application/octet-stream");
    res.setHeader("cache-control", "no-store");
    res.end(await readFile(file));
  } catch (e) {
    res.statusCode = 404;
    res.end(String(e.message));
  }
}).listen(4317, () => console.log(`stand-ins on http://localhost:4317 -> ${out}`));
