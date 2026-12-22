import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import nextConfig from "../next.config.ts";
import sitemap from "../src/app/sitemap.ts";
import { machines, partNames, productPath, products } from "../src/lib/catalog.ts";
import { packs } from "../src/lib/packs.ts";
import { projects } from "../src/lib/projects.ts";
import { primaryNav } from "../src/lib/sitemap.ts";
import en from "../src/lib/i18n/dictionaries/en.ts";
import fr from "../src/lib/i18n/dictionaries/fr.ts";

const file = (src) => `public${src}`;
const small = (src) => src.replace(/\.webp$/, "-sm.webp");

test("every product has its files, its cart line, and words in both languages", () => {
  for (const [slug, p] of Object.entries(products)) {
    assert.ok(packs[p.sku], p.sku);
    for (const src of [p.model.poster, ...(p.film ? [p.film.poster] : []), ...p.pictures, p.model.glb, ...(p.film ? [p.film.src] : [])]) assert.ok(existsSync(file(src)), src);
    for (const src of [p.model.poster, ...p.pictures]) assert.ok(existsSync(file(small(src))), small(src));
    for (const dict of [en, fr]) {
      const copy = dict.catalog.items[slug];
      assert.equal(copy.pictures.length, p.pictures.length);
    }
    assert.equal(en.catalog.items[slug].files.length, fr.catalog.items[slug].files.length);
  }
});

test("every part of a 3D model has a way to open and a name in both languages", () => {
  for (const [slug, p] of Object.entries(products)) {
    const raw = readFileSync(file(p.model.glb));
    const b = p.model.glb.endsWith(".bin") ? gunzipSync(raw) : raw;
    const gltf = JSON.parse(b.toString("utf8", 20, 20 + b.readUInt32LE(12)));
    const parts = gltf.scenes[0].nodes.map((n) => gltf.nodes[n].name).sort();
    assert.deepEqual(Object.keys(p.model.explode).sort(), parts);
    for (const locale of ["en", "fr"]) assert.deepEqual(Object.keys(partNames[slug][locale]).sort(), parts);
    // The product pages do not allow WebAssembly, so the model may not need it.
    assert.deepEqual(gltf.extensionsRequired, ["KHR_mesh_quantization"]);
  }
});

test("the catalog shows 3D pictures, never the workshop photo of a machine", () => {
  const photos = new Set(projects.map((p) => p.image));
  for (const m of machines) {
    assert.ok(!photos.has(m.image), m.image);
    assert.ok(existsSync(file(m.image)) && existsSync(file(small(m.image))), m.image);
  }
});

test("the catalog is in the menu and the sitemap, and the old store address leads to it", async () => {
  assert.ok(primaryNav.some((n) => n.href === "/catalog"));
  const urls = new Set(sitemap().map((e) => new URL(e.url).pathname));
  for (const locale of ["en", "fr"]) {
    assert.ok(urls.has(`/${locale}/catalog`));
    for (const slug of Object.keys(products)) assert.ok(urls.has(`/${locale}${productPath(slug)}`));
  }
  const store = (await nextConfig.redirects()).filter((r) => r.source.endsWith("/store"));
  assert.deepEqual(store.map((r) => r.destination), ["/catalog", "/:locale/catalog"]);
});
