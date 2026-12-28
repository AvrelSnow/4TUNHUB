import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import sitemap from "../src/app/sitemap.ts";
import { products } from "../src/lib/catalog.ts";
import { groupQr, members, places } from "../src/lib/community.ts";
import { CART_PATH, cartPageWords, packs } from "../src/lib/packs.ts";
import en from "../src/lib/i18n/dictionaries/en.ts";
import fr from "../src/lib/i18n/dictionaries/fr.ts";

const read = (f) => readFileSync(`src/${f}`, "utf8");

test("the QR code belongs to the invitation the site links to", () => {
  assert.ok(existsSync(`public${groupQr}`), `${groupQr} is missing: the invitation changed, make a new code`);
});

test("every place, use and member has its words in both languages", () => {
  for (const { community: t } of [en, fr]) {
    assert.deepEqual(Object.keys(t.places).sort(), places.map((p) => p.key).sort());
    assert.equal(t.roles.length, members.length);
    assert.equal(t.use.length, 3);
    for (const m of members) assert.ok(existsSync(`public${m.photo}`), m.name);
  }
  assert.match(en.community.places.swug.body, /independent/);
  assert.match(fr.community.places.swug.body, /indépendant/);
  assert.match(read("app/[locale]/academy/page.tsx"), /id="sessions"/);
});

test("the founder is not on the community page", () => {
  for (const { community } of [en, fr]) assert.doesNotMatch(JSON.stringify(community), /Donfack|Fortune/);
});

test("every pack can be shown in the cart, and leads to its page", () => {
  assert.deepEqual(Object.values(products).map((p) => p.sku).sort(), Object.keys(packs).sort());
  for (const p of Object.values(packs)) assert.ok(existsSync(`public${p.image}`), p.image);
  assert.deepEqual(Object.keys(cartPageWords.en), Object.keys(cartPageWords.fr));
});

test("the cart page is private: not indexed, not in the sitemap, and it cannot take a payment", () => {
  assert.match(read("app/[locale]/cart/page.tsx"), /index: false/);
  assert.ok(!sitemap().some((e) => new URL(e.url).pathname.endsWith(CART_PATH)));
  assert.doesNotMatch(read("components/cart/CartView.tsx"), /<form|fetch\(/);
});
