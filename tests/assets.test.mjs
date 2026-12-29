import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { test } from "node:test";
import { assetFiles } from "../scripts/assets-site.mjs";

const sources = readdirSync("src", { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile() && /\.(tsx?|js|css)$/.test(f.name))
  .map((f) => `${f.parentPath}/${f.name}`.replaceAll("\\", "/"));

test("every picture and model goes through asset(), so one switch moves them all", () => {
  for (const f of sources) {
    const code = readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, "");
    for (const [, before, path] of code.matchAll(/(.{0,6})["'`(](\/(?:images|3d)\/[^"'`]*)/g)) {
      assert.ok(before.endsWith("asset(") || before.endsWith("asset") || path.endsWith(".mp4"), `${f}: ${path}`);
    }
  }
});

test("Cloudflare gets every picture and model, no film, nothing over its limit", () => {
  const files = assetFiles();
  assert.ok(files.length > 200);
  assert.ok(files.includes("3d/pedal-power-charger/model.bin"));
  for (const f of files) {
    assert.match(f, /^(images|3d)\//);
    assert.doesNotMatch(f, /\.mp4$/);
    assert.ok(existsSync(`public/${f}`) && statSync(`public/${f}`).size <= 25 * 1024 * 1024, f);
  }
});

test("with the switch on, pictures move and films stay", () => {
  const code = `
    const { projects, pictureName, pictureSrc } = await import("./src/lib/projects.ts");
    const { products } = await import("./src/lib/catalog.ts");
    const p = projects.find((p) => p.slug === "pedal-power-charger"), b = products["beans-unwrapping-machine"];
    console.log(JSON.stringify([p.image, pictureName(pictureSrc("pedal-13")), p.video.src.en, b.model.glb, b.film.src, b.film.poster]));`;
  const out = execFileSync(process.execPath, ["--import", "./tests/resolve-ts.mjs", "--input-type=module", "-e", code], {
    env: { ...process.env, NEXT_PUBLIC_ASSETS_URL: "https://files.example.com" },
    encoding: "utf8",
  });
  const at = "https://files.example.com";
  assert.deepEqual(JSON.parse(out), [
    `${at}/images/projects/pedal-hero.webp`,
    "pedal-13",
    "/videos/pedal-power-walkthrough-en.mp4",
    `${at}/3d/beans-unwrapping-machine/model.bin`,
    "/3d/beans-unwrapping-machine/turn.mp4",
    `${at}/3d/beans-unwrapping-machine/turn.webp`,
  ]);
});
