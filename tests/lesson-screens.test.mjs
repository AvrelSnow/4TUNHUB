/**
 * Lessons cut into short screens (src/lib/lesson-screens.ts): the cut covers
 * the Lab lesson in order without changing it, and progress saved in Lab
 * parts lands on the right screen and earns XP per screen.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { SCREENS, screenAt, labPartsAt, screenCount } = await import("../src/lib/lesson-screens.ts");
const { PLAY_IDS } = await import("../src/lib/play/lessons.ts");
const { earnedKeys } = await import("../src/lib/xp-streak.ts");
const { readRecord } = await import("../src/lib/path-record.ts");

const path = JSON.parse(readFileSync(new URL("../src/content/engineering-thinking.json", import.meta.url), "utf8")).en;

test("every lesson of the export is cut, and has a working part", () => {
  assert.deepEqual([...PLAY_IDS], Object.keys(path.lessons));
  assert.deepEqual(Object.keys(SCREENS).sort(), Object.keys(path.lessons).sort());
});

for (const [id, ends] of Object.entries(SCREENS)) {
  test(`${id}: each screen saves a Lab part that brings the learner back to it`, () => {
    const parts = path.lessons[id].steps.length;
    for (let n = 1; n <= ends.length + 1; n++) assert.equal(screenAt(id, labPartsAt(id, n, parts)), n);
    for (let lab = 1; lab <= parts; lab++) {
      const n = screenAt(id, lab);
      assert.ok(labPartsAt(id, n, parts) >= lab, `Lab part ${lab} is on screen ${n}, which saves at least that far`);
    }
  });
}

test("cantilever: saved Lab parts land on the screen that holds them", () => {
  const ends = SCREENS.cantilever;
  const parts = path.lessons.cantilever.steps.length;
  assert.equal(screenAt("cantilever", 0), 1);
  ends.forEach((end, i) => assert.equal(screenAt("cantilever", end), i + 1));
  assert.equal(screenAt("cantilever", parts), ends.length + 1, "past the last screen");
  assert.equal(screenCount("cantilever", parts), ends.length);
  assert.equal(labPartsAt("cantilever", ends.length + 1, parts), parts, "the end screen: every part");
});

test("every lesson: three steps, and whoever stopped half way starts with the first", () => {
  for (const id of PLAY_IDS) {
    const parts = path.lessons[id].steps.length;
    assert.equal(screenCount(id, parts), 3, id);
    assert.equal(screenAt(id, 1), 1, id);
    assert.equal(screenAt(id, Math.ceil(parts / 2)), 1, id);
    assert.equal(screenAt(id, parts), 4, `${id}: a whole lesson is past the last step`);
  }
});

test("a lesson not cut: one Lab part is one part", () => {
  // Every lesson is cut today; a new lesson from the Lab starts uncut.
  assert.equal(screenAt("a-new-lesson", 4), 4);
  assert.equal(labPartsAt("a-new-lesson", 4, 11), 4);
  assert.equal(screenCount("a-new-lesson", 11), 11);
});

test("XP per screen for a cut lesson, per Lab part otherwise", () => {
  const mid = earnedKeys({ seen: {}, parts: { "turning-force": 10 } }, {}, SCREENS);
  assert.deepEqual(mid, ["part:turning-force:1", "part:turning-force:2"], "on step 3: two done");
  const whole = earnedKeys({ seen: { "turning-force": true }, parts: { "turning-force": 11 } }, {}, SCREENS);
  // 3 steps x 10 + 20 for the lesson: 50 XP.
  assert.equal(whole.filter((k) => k.startsWith("part:")).length, 3);
  assert.ok(whole.includes("lesson:turning-force"));
  const uncut = earnedKeys({ seen: {}, parts: { "a-new-lesson": 5 } }, {}, SCREENS);
  assert.equal(uncut.length, 4);
});

test("XP already earned on the longer lesson is kept", () => {
  const xp = Object.fromEntries([1, 2, 3, 4, 5].map((n) => [`part:turning-force:${n}`, "2026-12-01"]));
  const p = readRecord({ seen: {}, passed: {}, parts: { "turning-force": 8 }, days: ["2026-12-01"], xp }, {});
  assert.equal(p.parts["turning-force"], 8, "the saved Lab part is kept as it is");
  assert.equal(screenAt("turning-force", 8), 1, "they open on the part to try");
  for (const k of Object.keys(xp)) assert.equal(p.xp[k], "2026-12-01", k);
});
