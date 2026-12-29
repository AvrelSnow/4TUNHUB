/**
 * The real storage modules, in a stand-in browser: old saved progress read
 * back, the first change after the update, the calls the lesson and
 * challenge pages make, and backup files from before and after XP.
 */
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

// ---------------------------------------------------------- a browser --
const store = new Map();
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => void store.set(k, String(v)),
  removeItem: (k) => void store.delete(k),
};
globalThis.window = new EventTarget();

const { PROGRESS_KEY, readProgress, updateProgress, withToday } = await import("../src/lib/path-progress.ts");
const { PRACTICE_KEY, readPractice, updateEntry } = await import("../src/lib/practice/progress.ts");
const { backupText, parseBackup, restore, startOver } = await import("../src/lib/backup.ts");
const { CARRIED, localDate, streak, xpByDay, xpTotal } = await import("../src/lib/xp-streak.ts");

const saved = () => JSON.parse(store.get(PROGRESS_KEY));

// Each test starts from an empty device: storage and the modules' own
// in-memory copies alike.
beforeEach(() => {
  startOver();
  store.clear();
});

/** What the site saved before XP: copied from the shape path-progress.ts wrote. */
const OLD_PATH = {
  seen: { kilogram: true },
  passed: { "kilogram-1": true },
  parts: { kilogram: 11, units: 3 },
  last: { kind: "lesson", id: "units" },
  days: ["2026-11-27", "2026-12-02"],
  noted: ["card-1:seen"],
};
const OLD_PRACTICE = {
  "p004-limits-and-fits": {
    run: { version: "1", seed: 7, text: {}, answers: {}, results: {}, used: {}, keys: [] },
    cleared: true,
    proved: { s1: true },
  },
};

function seedOld() {
  store.set(PROGRESS_KEY, JSON.stringify(OLD_PATH));
  store.set(PRACTICE_KEY, JSON.stringify(OLD_PRACTICE));
}

test("old saved progress reads back whole, with its XP carried", () => {
  seedOld();
  const p = readProgress();
  for (const field of ["seen", "passed", "parts", "last", "days", "noted"]) {
    assert.deepEqual(p[field], OLD_PATH[field], field);
  }
  // Counted per step (lib/lesson-screens.ts): kilogram, 3 steps + 20; units
  // at Lab part 3 is on its first step, so none is done; one practice challenge.
  assert.equal(xpTotal(p.xp), 50 + 30);
  assert.ok(Object.values(p.xp).every((d) => d === CARRIED));
  assert.equal(readProgress(), p, "the same object while nothing changes (React needs this)");
  // Reading writes nothing, and the practice record is left as it was.
  assert.deepEqual(saved(), OLD_PATH);
  assert.deepEqual(readPractice(), OLD_PRACTICE);
});

test("the first change saves the new shape and loses nothing", () => {
  seedOld();
  updateProgress((p) => ({ ...p, noted: [...p.noted, "card-1:practised"] }));
  const s = saved();
  assert.equal(s.v, 2);
  assert.deepEqual(s.seen, OLD_PATH.seen);
  assert.deepEqual(s.passed, OLD_PATH.passed);
  assert.deepEqual(s.parts, OLD_PATH.parts);
  assert.deepEqual(s.last, OLD_PATH.last);
  assert.deepEqual(s.days, OLD_PATH.days, "no day counted: nothing was finished");
  assert.deepEqual(s.noted, ["card-1:seen", "card-1:practised"]);
  assert.equal(xpTotal(s.xp), 80);
  assert.deepEqual(xpByDay(s.xp), {});
});

test("lesson runner: finishing parts and the lesson earns XP once, today", () => {
  seedOld();
  const today = localDate();
  // Saving as the lessons do (in Lab parts), as the learner moves through units (11 Lab parts, 3 steps).
  for (let shown = 4; shown <= 11; shown++) {
    updateProgress((p) => {
      const done = shown >= 11;
      const next = {
        ...p,
        parts: { ...p.parts, units: shown },
        seen: done ? { ...p.seen, units: true } : p.seen,
        last: { kind: "lesson", id: "units" },
      };
      return done && !p.seen.units ? withToday(next) : next;
    });
  }
  const p = readProgress();
  // The three steps of units and its bonus are new today.
  assert.deepEqual(xpByDay(p.xp), { [today]: 3 * 10 + 20 });
  assert.equal(xpTotal(p.xp), 80 + 50);
  assert.equal(p.days.at(-1), today);
  assert.equal(p.days.filter((d) => d === today).length, 1);

  // Opening the finished lesson again: the runner writes the same parts.
  updateProgress((p) => ({ ...p, parts: { ...p.parts, units: 11 }, last: { kind: "lesson", id: "units" } }));
  assert.equal(xpTotal(readProgress().xp), 130, "a replay earns 0");
});

test("challenge runner: clearing a challenge earns 30, the bracket 100, once", () => {
  updateProgress((p) => ({ ...p, last: { kind: "challenge", id: "p001-stepped-block" } }));
  assert.equal(xpTotal(readProgress().xp), 0);
  // A step cleared that does not finish the challenge: the day counts, no XP.
  updateEntry("p001-stepped-block", (e) => ({ ...e, proved: { s1: true } }));
  updateProgress(withToday);
  assert.equal(xpTotal(readProgress().xp), 0);
  assert.deepEqual(readProgress().days, [localDate()]);
  // The last step: ChallengeRunner saves the clear, then counts the day.
  updateEntry("p001-stepped-block", (e) => ({ ...e, cleared: true }));
  updateProgress(withToday);
  assert.equal(xpTotal(readProgress().xp), 30);
  updateEntry("001-bracket", (e) => ({ ...e, cleared: true }));
  updateProgress(withToday);
  assert.equal(xpTotal(readProgress().xp), 130);
  // New numbers on a cleared challenge, cleared again: nothing more.
  updateEntry("p001-stepped-block", (e) => ({ ...e, run: undefined, cleared: true }));
  updateProgress(withToday);
  assert.equal(xpTotal(readProgress().xp), 130);
});

test("a backup from before XP restores with its XP carried, practice and all", () => {
  const file = JSON.stringify({ format: "4tunhub-engineering-thinking", version: 1, [PROGRESS_KEY]: OLD_PATH, [PRACTICE_KEY]: OLD_PRACTICE });
  const parsed = parseBackup(file);
  assert.ok(parsed);
  restore(parsed);
  const p = readProgress();
  assert.deepEqual(p.seen, OLD_PATH.seen);
  assert.deepEqual(p.days, OLD_PATH.days);
  assert.equal(xpTotal(p.xp), 80);
  assert.deepEqual(xpByDay(p.xp), {}, "nothing in the file is dated today");
  assert.equal(readPractice()["p004-limits-and-fits"].cleared, true);
});

test("a backup made now carries the ledger and its dates back exactly", () => {
  seedOld();
  updateProgress((p) => ({ ...p, parts: { ...p.parts, units: 9 } }));
  const before = readProgress();
  assert.deepEqual(xpByDay(before.xp), { [localDate()]: 10 }, "on step 2: one done, today");
  const text = backupText();
  assert.equal(JSON.parse(text).version, 2);
  startOver();
  assert.equal(xpTotal(readProgress().xp), 0, "start over empties XP too");
  restore(parseBackup(text));
  assert.deepEqual(readProgress().xp, before.xp);
  assert.deepEqual(readProgress().days, before.days);
});

test("the streak reads the saved days", () => {
  const today = localDate();
  updateProgress(withToday);
  assert.equal(streak(readProgress().days, today).current, 1);
  assert.equal(streak(readProgress().days, today).today, true);
});

test("storage that throws: the page keeps working for this visit", () => {
  const real = globalThis.localStorage;
  globalThis.localStorage = {
    getItem() {
      throw new Error("private window");
    },
    setItem() {
      throw new Error("private window");
    },
  };
  try {
    // Section at Lab part 3 is on screen 2: one screen done.
    updateProgress((p) => ({ ...p, parts: { ...p.parts, section: 3 } }));
    assert.equal(xpTotal(readProgress().xp), 10);
  } finally {
    globalThis.localStorage = real;
  }
});
