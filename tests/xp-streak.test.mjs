/**
 * The XP and streak rules (src/lib/xp-streak.ts) and the saved record's
 * migration (src/lib/path-record.ts), with no browser involved.
 */
import { test } from "node:test";
import assert from "node:assert/strict";

const {
  XP,
  CARRIED,
  MAX_PARTS,
  award,
  dayNumber,
  earnedKeys,
  localDate,
  streak,
  xpByDay,
  xpOf,
  xpTotal,
} = await import("../src/lib/xp-streak.ts");
const { EMPTY, PROGRESS_VERSION, readRecord, settle } = await import("../src/lib/path-record.ts");

/** `n` consecutive dates ending on `last`, oldest first. */
function run(last, n) {
  const end = dayNumber(last);
  return Array.from({ length: n }, (_, i) => new Date((end - n + 1 + i) * 86_400_000).toISOString().slice(0, 10));
}
const without = (days, ...gone) => days.filter((d) => !gone.includes(d));

// ================================================================== XP ==

test("XP values are the settled ones", () => {
  assert.deepEqual({ ...XP }, { part: 10, lesson: 20, practice: 30, boss: 100 });
  assert.equal(xpOf("part:turning-force:3"), 10);
  assert.equal(xpOf("lesson:turning-force"), 20);
  assert.equal(xpOf("practice:p001-stepped-block"), 30);
  assert.equal(xpOf("boss:001-bracket"), 100);
  assert.equal(xpOf("quiz:card-1"), 0, "no quiz XP");
  assert.equal(xpOf("nonsense"), 0);
});

test("a part earns its XP once it is finished, not when it opens", () => {
  // Part 3 open: parts 1 and 2 are finished.
  const keys = earnedKeys({ seen: {}, parts: { "turning-force": 3 } }, {});
  assert.deepEqual(keys, ["part:turning-force:1", "part:turning-force:2"]);
  assert.deepEqual(earnedKeys({ seen: {}, parts: { kilogram: 1 } }, {}), []);
});

test("a finished lesson earns every part plus the 20 bonus", () => {
  const keys = earnedKeys({ seen: { "turning-force": true }, parts: { "turning-force": 11 } }, {});
  assert.equal(keys.length, 12);
  assert.ok(keys.includes("lesson:turning-force"));
  assert.ok(keys.includes("part:turning-force:11"));
  assert.equal(xpTotal(award({}, keys, "2026-12-11")), 11 * 10 + 20);
});

test("an 8-part lesson comes to 100 XP, as in the preview's tally", () => {
  const keys = earnedKeys({ seen: { l: true }, parts: { l: 8 } }, {});
  assert.equal(xpTotal(award({}, keys, "2026-12-11")), 100);
});

test("practice challenge 30, warm-up 30 with no part XP, boss 100", () => {
  const keys = earnedKeys(
    { seen: { "warmup-load": true }, parts: { "warmup-load": 6, "warmup-stress": 3 } },
    {
      "p001-stepped-block": { cleared: true },
      "p002-stepped-shaft": {},
      "001-bracket": { cleared: true },
    },
  );
  assert.deepEqual(keys.sort(), ["boss:001-bracket", "practice:p001-stepped-block", "practice:warmup-load"]);
  assert.equal(xpTotal(award({}, keys, "2026-12-11")), 30 + 30 + 100);
});

test("checks passed earn nothing on their own", () => {
  const record = readRecord({ v: 2, passed: { "turning-force-1": true, "turning-force-2": true } }, {});
  assert.deepEqual(earnedKeys(record, {}), []);
});

test("first time only: doing it again earns 0 and keeps the first date", () => {
  const keys = earnedKeys({ seen: { units: true }, parts: { units: 11 } }, {});
  const first = award({}, keys, "2026-12-09");
  const again = award(first, keys, "2026-12-11");
  assert.equal(again, first, "same object back when nothing is new");
  assert.equal(xpTotal(again), 130);
  assert.ok(Object.values(again).every((d) => d === "2026-12-09"));
});

test("XP never goes down when the record shrinks, and regaining earns nothing", () => {
  // units is 3 steps: 3 x 10 + 20.
  let p = settle({ ...EMPTY, seen: { units: true }, parts: { units: 11 } }, {}, "2026-12-09");
  assert.equal(xpTotal(p.xp), 50);
  p = settle({ ...p, seen: {}, parts: {} }, {}, "2026-12-10");
  assert.equal(xpTotal(p.xp), 50);
  p = settle({ ...p, seen: { units: true }, parts: { units: 11 } }, {}, "2026-12-11");
  assert.equal(xpTotal(p.xp), 50);
});

test("a damaged part count cannot flood the ledger", () => {
  assert.equal(earnedKeys({ seen: { x: true }, parts: { x: 1e9 } }, {}).length, MAX_PARTS + 1);
  assert.deepEqual(earnedKeys({ seen: {}, parts: { x: -4, y: 2.5, z: NaN } }, {}), []);
});

test("XP by day leaves carried-over work out of every day", () => {
  const ledger = {
    "part:units:1": CARRIED,
    "lesson:units": CARRIED,
    "part:stress:1": "2026-12-10",
    "part:stress:2": "2026-12-11",
    "practice:p001-stepped-block": "2026-12-11",
  };
  assert.deepEqual(xpByDay(ledger), { "2026-12-10": 10, "2026-12-11": 40 });
  assert.equal(xpTotal(ledger), 10 + 20 + 10 + 10 + 30);
});

test("settle dates new XP today and counts the day; nothing new changes nothing", () => {
  const before = { ...EMPTY, parts: { section: 9 }, days: ["2026-12-09"] };
  const after = settle(before, {}, "2026-12-11");
  assert.deepEqual(after.xp, { "part:section:1": "2026-12-11" });
  assert.deepEqual(after.days, ["2026-12-09", "2026-12-11"]);
  assert.equal(settle(after, {}, "2026-12-11"), after);
  // Section at Lab part 9 is on step 2: one step done. Opening a lesson (part 1) earns nothing, so it does not count a day.
  const opened = settle({ ...EMPTY, parts: { kilogram: 1 } }, {}, "2026-12-11");
  assert.deepEqual(opened.days, []);
});

// =========================================================== migration ==

/** A record exactly as the site saved it before XP existed (no `v`, no `xp`). */
const OLD = {
  seen: { kilogram: true, units: true, "warmup-load": true },
  passed: { "kilogram-1": true, "units-2": true, "taster-1": true },
  parts: { kilogram: 11, units: 11, "turning-force": 4, "warmup-load": 6 },
  last: { kind: "lesson", id: "turning-force" },
  days: ["2026-11-27", "2026-11-28", "2026-12-02"],
  noted: ["card-1:seen"],
};
const OLD_PRACTICE = {
  "p004-limits-and-fits": { cleared: true, proved: { s1: true } },
  "p005-solver-preflight": { proved: { s1: true } },
};

test("old saved progress keeps every field exactly", () => {
  const r = readRecord(structuredClone(OLD), OLD_PRACTICE);
  assert.equal(r.v, PROGRESS_VERSION);
  assert.deepEqual(r.seen, OLD.seen);
  assert.deepEqual(r.passed, OLD.passed);
  assert.deepEqual(r.parts, OLD.parts);
  assert.deepEqual(r.last, OLD.last);
  assert.deepEqual(r.days, OLD.days);
  assert.deepEqual(r.noted, OLD.noted);
});

test("old saved progress is carried into XP, undated", () => {
  const r = readRecord(structuredClone(OLD), OLD_PRACTICE);
  // Counted per step (lib/lesson-screens.ts): kilogram and units, 3 steps +
  // bonus each; turning-force at Lab part 4 is on its first step, so none;
  // warm-up 30; one cleared practice challenge 30.
  assert.equal(xpTotal(r.xp), 2 * (30 + 20) + 30 + 30);
  assert.ok(Object.values(r.xp).every((d) => d === CARRIED));
  assert.deepEqual(xpByDay(r.xp), {}, "no fake spike in this week's chart");
});

test("the first change after migrating dates only what is new", () => {
  const r = readRecord(structuredClone(OLD), OLD_PRACTICE);
  const unchanged = settle(r, OLD_PRACTICE, "2026-12-11");
  assert.equal(unchanged.xp, r.xp);
  assert.deepEqual(unchanged.days, OLD.days, "migrating does not count today");

  const next = settle({ ...r, parts: { ...r.parts, "turning-force": 9 } }, OLD_PRACTICE, "2026-12-11");
  assert.deepEqual(xpByDay(next.xp), { "2026-12-11": 10 });
  assert.deepEqual(next.days, [...OLD.days, "2026-12-11"]);
});

test("a migrated record is not carried twice", () => {
  const once = readRecord(structuredClone(OLD), OLD_PRACTICE);
  const saved = JSON.parse(JSON.stringify(settle(once, OLD_PRACTICE, "2026-12-11")));
  const twice = readRecord(saved, { ...OLD_PRACTICE, "001-bracket": { cleared: true } });
  // Version 2 records are not migrated again: the boss is not carried, it
  // will be dated when the next change settles it.
  assert.equal(twice.xp["boss:001-bracket"], undefined);
  assert.deepEqual(twice.xp, once.xp);
});

test("a damaged record reads as an empty one, never throws", () => {
  for (const junk of [null, undefined, 42, "text", [], { seen: [1], parts: "x", days: "2026-12-11", xp: 5 }]) {
    const r = readRecord(junk, {});
    assert.deepEqual({ ...r, xp: {} }, { ...EMPTY, last: undefined });
  }
  const r = readRecord({ seen: { a: true, b: "yes" }, parts: { a: 3, b: "4" }, days: ["2026-12-01", 7] }, {});
  assert.deepEqual(r.seen, { a: true });
  assert.deepEqual(r.parts, { a: 3 });
  assert.deepEqual(r.days, ["2026-12-01"]);
});

// ============================================================== streak ==

const TODAY = "2026-12-11"; // a Friday

test("no days, no streak", () => {
  assert.deepEqual(streak([], TODAY), { current: 0, best: 0, today: false, spare: true, forgiven: [] });
});

test("days in a row up to today", () => {
  const s = streak(run(TODAY, 5), TODAY);
  assert.equal(s.current, 5);
  assert.equal(s.best, 5);
  assert.equal(s.today, true);
  assert.deepEqual(s.forgiven, []);
});

test("today not done yet does not break a streak that reached yesterday", () => {
  const s = streak(run("2026-12-10", 4), TODAY);
  assert.equal(s.current, 4);
  assert.equal(s.today, false);
});

test("the preview's week: Wednesday missed and forgiven, Friday counts", () => {
  const days = ["2026-12-07", "2026-12-08", "2026-12-10", "2026-12-11"];
  const s = streak(days, TODAY);
  assert.equal(s.current, 4, "forgiven days keep the streak but do not add to it");
  assert.deepEqual(s.forgiven, ["2026-12-09"]);
  assert.equal(s.spare, false, "the free day of this 7 is spent");
});

test("one missed day in any 7: two misses 7 days apart are both forgiven", () => {
  // Active 1-20 Nov except the 5th and the 12th.
  const days = without(run("2026-11-20", 20), "2026-11-05", "2026-11-12");
  const s = streak(days, "2026-11-20");
  assert.equal(s.current, 18);
  assert.deepEqual(s.forgiven, ["2026-11-05", "2026-11-12"]);
});

test("a second miss within 7 days ends the streak", () => {
  // Misses on the 5th and the 11th: both inside one 7-day window.
  const days = without(run("2026-11-20", 20), "2026-11-05", "2026-11-11");
  const s = streak(days, "2026-11-20");
  assert.equal(s.current, 9, "12th to 20th");
  assert.equal(s.best, 9, "1st-10th, with the 5th forgiven, is 9 active days too");
  assert.deepEqual(s.forgiven, ["2026-11-05"]);
});

test("two missed days in a row end the streak", () => {
  const days = without(run(TODAY, 10), "2026-12-05", "2026-12-06");
  const s = streak(days, TODAY);
  assert.equal(s.current, 5, "7th to 11th");
  assert.equal(s.best, 5);
  assert.deepEqual(s.forgiven, []);
});

test("yesterday missed, today still open: alive, yesterday forgiven, no spare left", () => {
  const s = streak(run("2026-12-09", 6), TODAY);
  assert.equal(s.current, 6);
  assert.equal(s.today, false);
  assert.deepEqual(s.forgiven, ["2026-12-10"]);
  assert.equal(s.spare, false);
});

test("yesterday missed and already forgiven a few days ago: broken", () => {
  const days = without(run("2026-12-09", 9), "2026-12-05");
  const s = streak(days, TODAY);
  assert.equal(s.current, 0);
  assert.equal(s.best, 8);
});

test("the last two days missed: broken, the best is kept", () => {
  const s = streak(run("2026-12-08", 12), TODAY);
  assert.equal(s.current, 0);
  assert.equal(s.best, 12);
});

test("the spare day comes back 7 days after the last forgiven one", () => {
  const days = without(run(TODAY, 12), "2026-12-04");
  assert.equal(streak(days, TODAY).spare, true, "tomorrow, the 12th, is 8 days after the 4th");
  const close = without(run(TODAY, 12), "2026-12-06");
  assert.equal(streak(close, TODAY).spare, false, "the 12th is only 6 days after the 6th");
});

test("month, year and leap-day boundaries", () => {
  assert.equal(streak(run("2027-01-02", 5), "2027-01-02").current, 5);
  assert.equal(streak(run("2028-03-01", 3), "2028-03-01").current, 3, "28 Feb, 29 Feb, 1 Mar");
  assert.deepEqual(streak(["2026-12-31", "2027-01-02"], "2027-01-02").forgiven, ["2027-01-01"]);
});

test("repeats, wrong order, future dates and junk are ignored", () => {
  const days = ["2026-12-11", "2026-12-09", "2026-12-10", "2026-12-10", "2026-12-25", "12/11/2026", "2026-02-30", ""];
  const s = streak(days, TODAY);
  assert.equal(s.current, 3);
  assert.equal(s.best, 3);
});

test("the streak reads days and never changes them", () => {
  const days = Object.freeze(["2026-12-08", "2026-12-10"]);
  streak(days, TODAY);
  assert.deepEqual(days, ["2026-12-08", "2026-12-10"]);
});

test("today must be a real date", () => {
  assert.throws(() => streak([], "11/12/2026"));
});

test("localDate writes the learner's own calendar date", () => {
  assert.equal(localDate(new Date(2026, 11, 11, 23, 59)), "2026-12-11");
  assert.equal(localDate(new Date(2027, 0, 1, 0, 1)), "2027-01-01");
});
