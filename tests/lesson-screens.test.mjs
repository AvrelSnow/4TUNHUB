/**
 * Lessons cut into short screens (src/lib/lesson-screens.ts): the cut covers
 * the Lab lesson in order without changing it, and progress saved in Lab
 * parts lands on the right screen and earns XP per screen.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { SCREENS, screenAt, labPartsAt, screenCount } = await import("../src/lib/lesson-screens.ts");
const { earnedKeys } = await import("../src/lib/xp-streak.ts");
const { readRecord } = await import("../src/lib/path-record.ts");

const path = JSON.parse(readFileSync(new URL("../src/content/engineering-thinking.json", import.meta.url), "utf8")).en;
const checksIn = (html) => (html.match(/data-check="/g) ?? []).length;

for (const [id, ends] of Object.entries(SCREENS)) {
  test(`${id}: the cut covers the lesson in order, 5 to 8 screens`, () => {
    const steps = path.lessons[id]?.steps;
    assert.ok(steps, `${id} is a lesson in the export`);
    assert.ok(ends.length >= 5 && ends.length <= 8, `${ends.length} screens`);
    assert.ok(ends[0] >= 1);
    for (let i = 1; i < ends.length; i++) assert.ok(ends[i] > ends[i - 1], "each screen ends after the one before");
    assert.ok(ends.at(-1) <= steps.length);
  });

  test(`${id}: one check at most per screen, none on the closing screen`, () => {
    const steps = path.lessons[id].steps;
    let from = 0;
    for (const end of ends) {
      const checks = steps.slice(from, end).reduce((n, h) => n + checksIn(h), 0);
      assert.ok(checks <= 1, `screen ending at part ${end} holds ${checks} checks`);
      from = end;
    }
    assert.equal(steps.slice(from).reduce((n, h) => n + checksIn(h), 0), 0, "the closing parts hold no check");
  });

  test(`${id}: every check of the lesson is on a screen`, () => {
    const steps = path.lessons[id].steps;
    const all = steps.reduce((n, h) => n + checksIn(h), 0);
    const onScreens = steps.slice(0, ends.at(-1)).reduce((n, h) => n + checksIn(h), 0);
    assert.equal(onScreens, all);
  });
}

test("every lesson of the export is cut", () => {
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

test("turning-force: saved Lab parts land on the screen that holds them", () => {
  // Screens end at parts 1, 3, 4, 6, 7, 8, 9, 10; part 11 closes the lesson.
  assert.equal(screenAt("turning-force", 0), 1);
  assert.equal(screenAt("turning-force", 1), 1);
  assert.equal(screenAt("turning-force", 2), 2, "part 2 is on the idea screen");
  assert.equal(screenAt("turning-force", 3), 2);
  assert.equal(screenAt("turning-force", 5), 4);
  assert.equal(screenAt("turning-force", 10), 8);
  assert.equal(screenAt("turning-force", 11), 9, "past the last screen");
  assert.equal(screenCount("turning-force", 11), 8);
});

test("turning-force: a screen saves the last Lab part on it", () => {
  assert.equal(labPartsAt("turning-force", 1, 11), 1);
  assert.equal(labPartsAt("turning-force", 2, 11), 3);
  assert.equal(labPartsAt("turning-force", 8, 11), 10);
  assert.equal(labPartsAt("turning-force", 9, 11), 11, "the end screen: every part");
  for (let n = 1; n <= 8; n++) assert.equal(screenAt("turning-force", labPartsAt("turning-force", n, 11)), n);
});

test("a lesson not cut: one Lab part is one part", () => {
  // Every lesson is cut today; a new lesson from the Lab starts uncut.
  assert.equal(screenAt("a-new-lesson", 4), 4);
  assert.equal(labPartsAt("a-new-lesson", 4, 11), 4);
  assert.equal(screenCount("a-new-lesson", 11), 11);
});

test("XP per screen for a cut lesson, per Lab part otherwise", () => {
  const mid = earnedKeys({ seen: {}, parts: { "turning-force": 5 } }, {}, SCREENS);
  assert.deepEqual(mid, ["part:turning-force:1", "part:turning-force:2", "part:turning-force:3"], "on screen 4: three done");
  const whole = earnedKeys({ seen: { "turning-force": true }, parts: { "turning-force": 11 } }, {}, SCREENS);
  assert.equal(whole.filter((k) => k.startsWith("part:")).length, 8);
  assert.ok(whole.includes("lesson:turning-force"));
  // 8 screens x 10 + 20 bonus: the lesson is worth 100 XP.
  const uncut = earnedKeys({ seen: {}, parts: { "a-new-lesson": 5 } }, {}, SCREENS);
  assert.equal(uncut.length, 4);
});

test("an old record halfway through turning-force keeps its place, carried per screen", () => {
  const old = { seen: {}, passed: { turning_faded: true }, parts: { "turning-force": 8 }, days: ["2026-11-02"] };
  const p = readRecord(old, {});
  assert.equal(p.parts["turning-force"], 8, "the saved Lab part is kept as it is");
  assert.equal(screenAt("turning-force", p.parts["turning-force"]), 6, "they open on the half-done check");
  const parts = Object.keys(p.xp).filter((k) => k.startsWith("part:turning-force:"));
  assert.equal(parts.length, 5);
  assert.ok(parts.every((k) => p.xp[k] === "carried"));
  assert.deepEqual(p.days, ["2026-11-02"], "no day is added for carried XP");
});
