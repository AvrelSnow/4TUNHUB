/**
 * The trail (src/lib/trail.ts): which node is next, what is locked and
 * where the warm-ups sit. Also checks the real content:
 * every warm-up has a place, after a card that exists.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { WARMUP_AFTER, trailStates } = await import("../src/lib/trail.ts");

const NODES = [
  { id: "kilogram", kind: "lesson", parts: 11 },
  { id: "units", kind: "lesson", parts: 11 },
  { id: "warmup-load", kind: "warmup", parts: 5 },
  { id: "stress", kind: "lesson", parts: 11 },
  { id: "001-bracket", kind: "boss", parts: 8 },
];
const fresh = { seen: {}, parts: {} };

test("a first visit: the first lesson is next, everything else locked", () => {
  const { states, current } = trailStates(NODES, fresh, {});
  assert.equal(current, 0);
  assert.deepEqual(states, ["current", "locked", "locked", "locked", "locked"]);
});

test("finishing a node opens the next one", () => {
  const p = { seen: { kilogram: true, units: true }, parts: { kilogram: 11, units: 11 } };
  const { states, current } = trailStates(NODES, p, {});
  assert.equal(current, 2);
  assert.deepEqual(states, ["done", "done", "current", "locked", "locked"]);
});

test("a node already started is never locked, whatever comes before it", () => {
  // A learner who opened "stress" from a link, and the bracket from Practice.
  const p = { seen: {}, parts: { stress: 3 } };
  const practice = { "001-bracket": { run: {} } };
  const { states } = trailStates(NODES, p, practice);
  assert.deepEqual(states, ["current", "locked", "locked", "open", "open"]);
});

test("done out of order stays done; the next is the first not done", () => {
  const p = { seen: { stress: true }, parts: { stress: 11 } };
  const { states, current } = trailStates(NODES, p, {});
  assert.equal(current, 0);
  assert.equal(states[3], "done");
});

test("the bracket is done when cleared; everything done means no next node", () => {
  const p = {
    seen: { kilogram: true, units: true, "warmup-load": true, stress: true },
    parts: {},
  };
  assert.equal(trailStates(NODES, p, { "001-bracket": {} }).states[4], "current");
  const all = trailStates(NODES, p, { "001-bracket": { cleared: true } });
  assert.equal(all.current, -1);
  assert.ok(all.states.every((s) => s === "done"));
});

test("every warm-up in the content has a place after a card that exists", () => {
  const warmups = JSON.parse(readFileSync(new URL("../src/content/warmup.json", import.meta.url), "utf8"));
  const path = JSON.parse(readFileSync(new URL("../src/content/engineering-thinking.json", import.meta.url), "utf8")).en;
  const cards = new Set(path.cards.filter((c) => c.kind === "card").map((c) => c.id));
  for (const lang of ["en", "fr"]) {
    for (const w of warmups[lang]) assert.ok(cards.has(WARMUP_AFTER[w.id]), `${lang} ${w.id}`);
  }
});

test("a warm-up comes after the card that teaches what it asks", () => {
  // "The section" asks for the section modulus Z, taught in card 3.
  assert.equal(WARMUP_AFTER["warmup-section"], "card-3");
  assert.equal(WARMUP_AFTER["warmup-load"], "card-1");
  assert.equal(WARMUP_AFTER["warmup-stiffness"], "card-4");
  assert.equal(WARMUP_AFTER["warmup-model"], "card-5");
});
