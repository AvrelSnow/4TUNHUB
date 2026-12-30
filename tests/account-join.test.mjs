/**
 * Two devices, one learner (src/lib/account/join.ts, step 1 of
 * docs/accounts-plan.md): nothing lost, nothing counted twice, nothing that
 * was wiped comes back. The people here are invented.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { adopt, join, MAX_BYTES, readSaved } from "../src/lib/account/join.ts";
import { SCREENS } from "../src/lib/lesson-screens.ts";
import { KEYS, LESSONS } from "../src/lib/school/lessons.ts";
import { answered, empty, stamp } from "../src/lib/school/record.ts";
import { settle } from "../src/lib/path-record.ts";
import { CARRIED, xpByDay, xpTotal } from "../src/lib/xp-streak.ts";

const NOW = "2027-02-01T12:00:00.000Z";
const at = (day, hour = 8) => `2027-01-${String(day).padStart(2, "0")}T${String(hour).padStart(2, "0")}:00:00.000Z`;
const run = (seed, sent, version = "1") => ({
  version, seed, text: { a: "1" }, answers: { a: 1 }, results: {}, used: { a: sent }, keys: Array.from({ length: sent }, (_, i) => `a:${i}`),
});
const saved = (part = {}) => readSaved({ restarts: { path: 0, school: 0 }, ...part });
const clone = (x) => JSON.parse(JSON.stringify(x));

const phone = saved({
  path: {
    v: 2, seen: { units: true }, passed: { "units-1": true }, parts: { units: 11, stress: 2 }, last: { kind: "lesson", id: "stress" },
    days: ["2027-01-02", "2027-01-05"], noted: ["n1"], xp: { "lesson:units": "2027-01-05", "part:units:1": "2027-01-02" },
  },
  practice: { p1: { cleared: true, proved: { s1: true }, run: run(7, 3) }, p2: { proved: { s1: true } } },
  school: { name: "Ada", done: 4, days: ["2027-01-02"], notes: ["need"], said: { need: "ten watts" }, when: { name: at(2), "said:need": at(2) } },
});
const computer = saved({
  path: {
    v: 2, seen: { kilogram: true }, passed: { "kilogram-1": true }, parts: { kilogram: 11, stress: 5 }, last: { kind: "lesson", id: "kilogram" },
    days: ["2027-01-03", "2027-01-05"], noted: ["n2"], xp: { "lesson:kilogram": "2027-01-03", "part:units:1": "2027-01-04" },
  },
  practice: { p2: { cleared: true, proved: { s2: true } }, p3: { proved: {}, run: run(9, 1) } },
  school: { done: 6, days: ["2027-01-03"], notes: ["teeth"], said: { need: "ten watts, for two phones", teeth: "a ratio" }, when: { "said:need": at(9), "said:teeth": at(3) } },
});

const holds = (whole, piece, who) => {
  for (const k of ["seen", "passed", "parts", "xp"]) for (const id of Object.keys(piece.path[k])) assert.ok(id in whole.path[k], `${who} ${k} ${id}`);
  for (const [id, n] of Object.entries(piece.path.parts)) assert.ok(whole.path.parts[id] >= n, `${who} part ${id}`);
  for (const k of ["days", "noted"]) for (const d of piece.path[k]) assert.ok(whole.path[k].includes(d), `${who} ${k} ${d}`);
  for (const [id, e] of Object.entries(piece.practice)) {
    if (e.cleared) assert.equal(whole.practice[id].cleared, true, `${who} ${id}`);
    for (const s of Object.keys(e.proved ?? {})) assert.equal(whole.practice[id].proved[s], true, `${who} ${id} ${s}`);
  }
  assert.ok(whole.school.done >= piece.school.done);
  for (const k of ["days", "notes"]) for (const d of piece.school[k]) assert.ok(whole.school[k].includes(d), `${who} ${k} ${d}`);
  for (const l of Object.keys(piece.school.said)) assert.ok(whole.school.said[l], `${who} said ${l}`);
};

test("nothing from either device is lost, whichever saves first", () => {
  for (const both of [join(phone, computer, NOW), join(computer, phone, NOW)]) {
    holds(both, phone, "phone");
    holds(both, computer, "computer");
    assert.equal(both.path.parts.stress, 5, "the furthest part");
    assert.equal(both.path.xp["part:units:1"], "2027-01-02", "an award once, on its first day");
    assert.deepEqual(both.path.days, ["2027-01-02", "2027-01-03", "2027-01-05"]);
    assert.equal(both.school.said.need, "ten watts, for two phones", "the newest sentence");
    assert.equal(both.school.name, "Ada");
  }
  assert.equal(join(computer, phone, NOW).path.last.id, "stress", "the page to go on from is this device's");
});

test("sending the same thing again changes nothing", () => {
  const once = join(phone, computer, NOW);
  assert.deepEqual(join(once, computer, NOW), once);
  assert.deepEqual(join(once, once, NOW), once);
  assert.deepEqual(clone(join(clone(once), clone(once), NOW)), clone(once), "after the trip through the network too");
  // The page's own rule finds no XP left to give, so no day is invented.
  assert.equal(settle(once.path, once.practice, "2027-02-01").xp, once.path.xp);
  assert.equal(xpByDay(once.path.xp)["2027-02-01"], undefined);
});

test("two devices end with the same progress", () => {
  let account = saved();
  let [a, b] = [phone, computer];
  for (let i = 0; i < 2; i++) {
    a = account = join(account, a, NOW);
    b = account = join(account, b, NOW);
  }
  a = join(account, a, NOW);
  const same = (s) => ({ ...clone(s), path: { ...clone(s.path), last: null } });
  assert.deepEqual(same(a), same(b));
});

test("an empty device takes everything, and an empty account keeps everything", () => {
  holds(join(phone, saved(), NOW), phone, "account");
  holds(join(saved(), phone, NOW), phone, "device");
  assert.equal(join(phone, saved(), NOW).path.last.id, "stress");
  assert.deepEqual(join(saved(), saved(), NOW), saved());
});

test("parts read on two devices that add up earn their XP on no particular day", () => {
  const read = saved({ path: { v: 2, seen: { units: true }, xp: { "lesson:units": "2027-01-05" } } });
  const half = saved({ path: { v: 2, seen: {}, parts: { units: 3 }, xp: {} } });
  const both = join(read, half, NOW);
  assert.equal(Object.values(both.path.xp).filter((d) => d === CARRIED).length, SCREENS.units.length);
  assert.ok(xpTotal(both.path.xp) > xpTotal(read.path.xp));
  assert.deepEqual(both.path.days, []);
});

test("a question answered well is not brought back by the older copy", () => {
  const first = stamp(empty(), { ...empty(), due: [{ l: "teeth", i: 0, on: "2027-01-03", box: 0 }] }, at(2));
  const account = saved({ school: first });
  const later = stamp(first, { ...first, due: answered(first.due, "teeth", 0, true, "2027-01-03") }, at(3));
  assert.deepEqual(join(account, saved({ school: later }), NOW).school.due, later.due, "the next date holds");
  const known = stamp(later, { ...later, due: [] }, at(20));
  const both = join(account, saved({ school: known }), NOW);
  assert.deepEqual(both.school.due, [], "learnt for good");
  assert.deepEqual(join(both, saved({ school: first }), NOW).school.due, [], "an old phone does not bring it back");
  const missed = stamp(known, { ...known, due: answered([], "teeth", 0, false, "2027-01-25") }, at(25));
  assert.equal(join(both, saved({ school: missed }), NOW).school.due.length, 1, "missed again: it is back");
});

test("a finished lesson does not reopen in the middle", () => {
  const half = { l: "teeth", i: 1, q: LESSONS.teeth.q.map((_, i) => [i, 0]), first: 1, back: [] };
  const open = stamp(empty(), { ...empty(), at: half }, at(2));
  const done = stamp(open, { ...open, at: null, done: 1 }, at(3));
  assert.equal(join(saved({ school: open }), saved({ school: done }), NOW).school.at, null);
  assert.deepEqual(join(saved({ school: open }), saved(), NOW).school.at, half, "a new device takes it up");
});

test("an erased sentence stays erased, and equal times keep the words", () => {
  const wrote = stamp(empty(), { ...empty(), said: { need: "hello" } }, at(2));
  const erased = stamp(wrote, { ...wrote, said: {} }, at(3));
  assert.deepEqual(join(saved({ school: wrote }), saved({ school: erased }), NOW).school.said, {});
  assert.deepEqual(join(saved({ school: { said: { need: "old" } } }), saved(), NOW).school.said, { need: "old" });
});

test("a clock that runs ahead does not win for years", () => {
  const ahead = saved({ school: { said: { need: "from 2035" }, when: { "said:need": "2035-01-01T00:00:00.000Z" } } });
  const both = join(ahead, saved(), NOW);
  assert.equal(both.school.when["said:need"], NOW);
  const next = saved({ school: { said: { need: "newer" }, when: { "said:need": "2027-02-02T00:00:00.000Z" } } });
  assert.equal(join(both, next, "2027-02-03T00:00:00.000Z").school.said.need, "newer");
});

test("an exercise: the same numbers keep the most answers, other numbers the ones on screen", () => {
  const one = (r) => saved({ practice: { p1: { run: r } } });
  assert.equal(join(one(run(7, 5)), one(run(7, 2)), NOW).practice.p1.run.keys.length, 5);
  assert.equal(join(one(run(7, 2)), one(run(7, 5)), NOW).practice.p1.run.keys.length, 5);
  assert.equal(join(one(run(7, 5)), one(run(8, 0)), NOW).practice.p1.run.seed, 8);
});

test("start over stays started over, on every device", () => {
  const wiped = { ...saved({ school: phone.school }), restarts: { path: 1, school: 0 } };
  const both = join(phone, wiped, NOW);
  assert.deepEqual([both.path.seen, both.practice, both.restarts.path], [{}, {}, 1]);
  assert.equal(both.school.done, 4, "the machine school has its own button");
  const oldPhone = join(both, phone, NOW);
  assert.deepEqual(oldPhone.path.seen, {}, "a device that was off does not bring the old progress back");
  const again = join(both, { ...computer, restarts: { path: 1, school: 0 } }, NOW);
  assert.equal(again.path.seen.kilogram, true, "work done after the restart counts");
  const school = join(phone, { ...phone, school: empty(), restarts: { path: 0, school: 1 } }, NOW);
  assert.deepEqual([school.school.done, school.path.seen.units], [0, true]);
});

test("a device meeting an account that was restarted keeps its own work", () => {
  const account = { ...saved(), restarts: { path: 3, school: 2 } };
  const both = adopt(account, phone, NOW);
  holds(both, phone, "device");
  assert.deepEqual(both.restarts, { path: 3, school: 2 });
});

test("damaged or hostile records are read as far as they can be, and never break a join", () => {
  const junk = [null, 4, "x", [], { path: 1, practice: [], school: "?" }, { restarts: { path: -1, school: 1e99 } },
    { path: { v: 2, seen: { units: "yes" }, parts: { units: "11", stress: null }, days: "never", xp: { a: 1 } } },
    { practice: { p1: { run: { seed: "7" }, cleared: "yes", proved: null } } },
    JSON.parse('{"path":{"v":2,"seen":{"__proto__":true,"constructor":true},"parts":{"__proto__":4}},"practice":{"__proto__":{"cleared":true},"toString":{"cleared":true}},"school":{"when":{"__proto__":"x"}}}')];
  for (const x of junk) {
    const s = readSaved(x);
    for (const both of [join(phone, s, NOW), join(s, phone, NOW)]) {
      holds(both, phone, "phone");
      assert.deepEqual(join(both, both, NOW), both);
    }
  }
  assert.equal({}.cleared, undefined, "the shared prototype is untouched");
  assert.deepEqual(readSaved({ restarts: { path: 1e99 } }).restarts, { path: 0, school: 0 });
});

test("everything finished, every note full, fits in the limit", () => {
  const all = Object.keys(LESSONS);
  const day = (i) => new Date(Date.UTC(2027, 0, 1 + i)).toISOString().slice(0, 10);
  const days = Array.from({ length: 365 }, (_, i) => day(i));
  const school = stamp(empty(), {
    ...empty(), name: "x".repeat(40), done: KEYS.length, days, notes: all.filter((l) => LESSONS[l].note),
    said: Object.fromEntries(all.map((l) => [l, "é".repeat(600)])),
    due: all.flatMap((l) => LESSONS[l].q.map((_, i) => ({ l, i, on: day(i), box: 3 }))),
  }, NOW);
  const ids = Object.keys(SCREENS);
  const full = settle({ v: 2, seen: Object.fromEntries(ids.map((i) => [i, true])), passed: {}, parts: Object.fromEntries(ids.map((i) => [i, 11])), days, noted: [], xp: {} }, {}, "2027-12-31");
  const practice = Object.fromEntries(Array.from({ length: 30 }, (_, i) => [`challenge-${i}`, { cleared: true, proved: { a: true, b: true }, run: run(i, 40) }]));
  const bytes = Buffer.byteLength(JSON.stringify(readSaved({ path: full, practice, school })));
  assert.ok(bytes < MAX_BYTES / 1.5, `${bytes} bytes`);
  console.log(`# full record: ${(bytes / 1024).toFixed(1)} KB`);
});
