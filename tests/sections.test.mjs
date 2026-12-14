import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import nextConfig from "../next.config.ts";
import sitemap from "../src/app/sitemap.ts";
import { projects, projectDetailPath } from "../src/lib/projects.ts";

/** Each section keeps its own content (decision of 2026-12-14). */

test("project pages live under /projects, and the sitemap lists every one in both languages", () => {
  const urls = new Set(sitemap().map((e) => new URL(e.url).pathname));
  for (const p of projects) {
    assert.equal(projectDetailPath(p.slug), `/projects/${p.slug}`);
    for (const locale of ["en", "fr"]) assert.ok(urls.has(`/${locale}/projects/${p.slug}`), p.slug);
  }
});

test("the old project addresses redirect for good, with and without a language", async () => {
  const rules = (await nextConfig.redirects()).filter((r) => r.source.includes("founder/projects"));
  assert.deepEqual(
    rules.map((r) => [r.source, r.destination, r.permanent]),
    [
      ["/about/founder/projects/:path*", "/projects/:path*", true],
      ["/:locale(en|fr)/about/founder/projects/:path*", "/:locale/projects/:path*", true],
    ],
  );
});

test("the founder's employers are shown on his page only", () => {
  const read = (f) => readFileSync(`src/${f}`, "utf8");
  assert.match(read("app/[locale]/about/founder/page.tsx"), /founderAffiliations/);
  for (const f of ["app/[locale]/page.tsx", "components/Footer.tsx"]) assert.doesNotMatch(read(f), /founderAffiliations/, f);
});
