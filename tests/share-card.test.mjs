/**
 * The share card (src/lib/share-card.ts): every unit's picture, in both
 * languages, keeps its text inside the frame, says it is not a certificate,
 * and has one place for the name. And no cover of the closed Library is served.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";

const { NAME_SLOT, unitCardSvg, unitSteps, wrap } = await import("../src/lib/share-card.ts");
const { shelfItems } = await import("../src/lib/shelf.ts");
const words = {
  en: (await import("../src/lib/i18n/dictionaries/en.ts")).default,
  fr: (await import("../src/lib/i18n/dictionaries/fr.ts")).default,
};

test("wrap breaks between words only", () => {
  assert.deepEqual(wrap("From numbers to a part", 12), ["From numbers", "to a part"]);
});

test("a unit ends with the warm-up that tests it", () => {
  assert.equal(unitSteps("card-1").at(-1), "warmup-load");
  assert.ok(!unitSteps("card-2").some((id) => id.startsWith("warmup-")));
});

for (const locale of ["en", "fr"]) {
  for (const n of [1, 2, 3, 4, 5]) {
    test(`card ${n}, ${locale}`, () => {
      const svg = unitCardSvg(`card-${n}`, locale, words[locale].path.share);
      assert.equal(svg.split(NAME_SLOT).length, 2);
      assert.ok(svg.includes(words[locale].path.share.honest));
      const before = [...svg.split(NAME_SLOT)[0].matchAll(/<text x="80" y="(\d+)"/g)].map((m) => Number(m[1]));
      // The last line before the name (which sits at 1190) must clear it.
      assert.ok(before.at(-2) <= 1130, `text reaches ${before.at(-2)}`);
    });
  }
}

test("the Library is closed, so no cover of its books is served", () => {
  for (const b of shelfItems) assert.ok(!existsSync(`public${b.cover.src}`), b.title);
});
