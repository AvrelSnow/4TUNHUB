import { test } from "node:test";
import assert from "node:assert/strict";
import { DRAFT_DAYS, parseDraft } from "../src/lib/apply-draft.ts";

const now = 1_800_000_000_000;
const stored = (values, at = now) => JSON.stringify({ at, values });

test("a draft gives back what was typed, and only the fields it may keep", () => {
  const raw = stored({ name: "Ada", why: " ", consent: "yes", proof_hubYoutube: "x", sw: 3 });
  assert.deepEqual(parseDraft(raw, now), { name: "Ada" });
});

test("an old draft is dropped", () => {
  const day = 86_400_000;
  assert.ok(parseDraft(stored({ name: "Ada" }, now - (DRAFT_DAYS - 1) * day), now));
  assert.equal(parseDraft(stored({ name: "Ada" }, now - (DRAFT_DAYS + 1) * day), now), null);
});

test("a missing, damaged or empty draft is nothing", () => {
  const noDate = JSON.stringify({ values: { name: "Ada" } });
  for (const raw of [null, "", "{", "null", "3", stored({}), stored(null), noDate]) {
    assert.equal(parseDraft(raw, now), null);
  }
});
