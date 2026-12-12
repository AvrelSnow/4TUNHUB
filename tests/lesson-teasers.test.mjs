import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { WARMUP_AFTER } from "../src/lib/trail.ts";
import en from "../src/lib/i18n/dictionaries/en.ts";
import fr from "../src/lib/i18n/dictionaries/fr.ts";

const content = JSON.parse(readFileSync(new URL("../src/content/engineering-thinking.json", import.meta.url), "utf8"));

// The lesson-done screen ends on a question the next lesson answers. A card
// that ends on a warm-up hands over to the warm-up instead, with no question.
test("every lesson that leads straight to another has its question, in both languages", () => {
  const warm = new Set(Object.values(WARMUP_AFTER));
  const cards = content.en.cards.filter((c) => c.open);
  const expected = [];
  cards.forEach((card, i) => {
    card.lessons.forEach((_, j) => {
      const next = card.lessons[j + 1]?.id ?? (warm.has(card.id) ? undefined : cards[i + 1]?.lessons[0]?.id);
      if (next) expected.push(next);
    });
  });
  for (const dict of [en, fr]) {
    assert.deepEqual(Object.keys(dict.path.player.teasers).sort(), [...expected].sort());
  }
});
