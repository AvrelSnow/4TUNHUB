/**
 * The machine school: its questions, its French, what it remembers and when
 * a question comes back.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import sitemap from "../src/app/sitemap.ts";
import { FR, FRP } from "../src/lib/school/fr.ts";
import { FOUR, KEYS, LESSONS, STAGES } from "../src/lib/school/lessons.ts";
import { STEPS, answered, canReturn, dueToday, empty, keeper, readSchool, stamp } from "../src/lib/school/record.ts";
import en from "../src/lib/i18n/dictionaries/en.ts";
import fr from "../src/lib/i18n/dictionaries/fr.ts";

const store = {};
globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => void (store[k] = v), removeItem: (k) => void delete store[k] };
globalThis.window = Object.assign(new EventTarget(), { localStorage: globalThis.localStorage });
const { backupText, parseBackup, restore } = await import("../src/lib/backup.ts");
const { forgetSchool, readSaved, saveSchool } = await import("../src/lib/school/store.ts");

const all = Object.entries(LESSONS).flatMap(([k, l]) => l.q.flatMap((e, i) => [[`${k} ${i}`, e], ...(e.alt ? [[`${k} ${i} alt`, { ...e, ...e.alt }]] : [])]));

test("eight stages: two lessons and a proof each, in the order of the course", () => {
  assert.equal(STAGES.length, 8);
  assert.equal(KEYS.length, 24);
  KEYS.forEach((k, i) => {
    assert.equal(LESSONS[k].stage, Math.floor(i / 3), k);
    assert.equal(!!LESSONS[k].test, i % 3 === 2, k);
    if (LESSONS[k].test) assert.equal(LESSONS[k].q.length, 5, k);
    else assert.ok(LESSONS[k].note && LESSONS[k].can, k);
  });
});

test("the right answer is not found by its place, and is on the list", () => {
  const places = [0, 0, 0];
  let n = 0;
  for (const [id, e] of all) {
    if (e.k !== "choice") continue;
    assert.ok(e.o[e.a], id);
    assert.equal(new Set(e.o).size, e.o.length, `${id}: two answers are the same`);
    assert.ok(!e.no?.[e.a], `${id}: the right answer has a correction`);
    if (e.o.length !== 3 || id.endsWith("alt")) continue;
    places[e.a]++;
    n++;
  }
  for (const p of places) assert.ok(p < n * 0.42, `places of the right answer: ${places}`);
});

test("every question and answer has its French", () => {
  const nice = (s) => s.replace(/\u00a0/g, " ").trim();
  const missing = new Set();
  const need = (s) => {
    if (typeof s !== "string" || !/[a-z]{3}/i.test(s) || /[<>]/.test(s)) return;
    const k = nice(s);
    if (!(k in FR) && !FRP.some(([re]) => re.test(k))) missing.add(k);
  };
  for (const s of STAGES) [s.t, s.q].forEach(need);
  for (const l of Object.values(LESSONS)) {
    need(l.t);
    if (l.note) [l.note.q, ...l.note.w, l.note.s].forEach(need);
  }
  for (const [, e] of all) [e.q, e.why, e.about, ...(e.o ?? []), ...(e.ex ?? []), ...Object.values(e.no ?? {})].forEach(need);
  for (const e of FOUR) [e.t, e.q, e.d].forEach(need);
  assert.deepEqual([...missing], []);
});

test("the pictures it asks for exist", () => {
  const engine = readFileSync("src/components/school/engine.js", "utf8");
  for (const n of [0, 1, 2, 3, 4, 5, 6, 7]) assert.ok(existsSync(`public/images/school/m${n}.webp`));
  for (const [, n] of engine.matchAll(/img\("(\w{3,})"/g)) assert.ok(existsSync(`public/images/school/${n}.webp`), n);
  for (const [, n] of engine.matchAll(/src="(\/4tunhub-[\w.-]+)"/g)) assert.ok(existsSync(`public${n}`), n);
});

test("a damaged record never breaks a lesson", () => {
  assert.deepEqual(readSchool(null), empty());
  assert.deepEqual(readSchool("x"), empty());
  const s = readSchool({
    done: 999, days: ["2026-12-28", "2026-12-28", "soon", 4], notes: ["need", "need", "toString", "driveproof"], said: { need: "a".repeat(9999), nobody: "x" },
    due: [{ l: "need", i: 99, on: "2026-12-28", box: 0 }, { l: "teeth", i: 0, on: "never", box: 0 }, null],
    at: { l: "need", i: 40, q: [[0, 0]] }, four: { i: 5, end: 1, a: [1, 2, 3] }, name: 7, lev: 8,
  });
  assert.equal(s.done, 0);
  assert.deepEqual(s.days, ["2026-12-28"]);
  assert.deepEqual(s.notes, ["need"]);
  assert.equal(s.said.need.length, 600);
  assert.deepEqual(Object.keys(s.said), ["need"]);
  assert.deepEqual([s.due, s.at, s.name, s.lev], [[], null, "", null]);
  assert.equal(s.four.end, undefined, "an unfinished challenge is not a finished one");
});

test("each change carries its time, and damaged times are dropped", () => {
  const [t1, t2, t3] = ["2027-01-02T08:00:00.000Z", "2027-01-03T08:00:00.000Z", "2027-01-04T08:00:00.000Z"];
  const first = { ...empty(), said: { need: "ten watts" }, due: [{ l: "teeth", i: 0, on: "2027-01-03", box: 0 }] };
  const a = stamp(empty(), first, t1);
  assert.deepEqual(a.when, { "said:need": t1, "due:teeth:0": t1 });
  assert.deepEqual(stamp(a, structuredClone(a), t2).when, a.when, "nothing changed, no new time");
  const learnt = stamp(a, { ...a, due: [], name: "Ada" }, t3);
  assert.deepEqual(learnt.when, { "said:need": t1, "due:teeth:0": t3, name: t3 }, "a question learnt for good leaves its time");
  assert.deepEqual(readSchool(JSON.parse(JSON.stringify(learnt))), learnt);
  const bad = { "said:need": "yesterday", "said:nobody": t1, "due:teeth:99": t1, "due:teeth:0:1": t1, constructor: t1, "due:teeth:0": t1 };
  assert.deepEqual(readSchool({ when: bad }).when, { "due:teeth:0": t1 });
});

test("a lesson left in the middle opens at the same question", () => {
  const at = { l: "teeth", i: 1, q: LESSONS.teeth.q.map((_, i) => [i, 0]), first: 1, back: ["teeth:0"] };
  assert.deepEqual(readSchool({ at }).at, at);
  assert.equal(readSchool({ at: { ...at, q: at.q.slice(1) } }).at, null, "its questions changed: from the start");
  assert.equal(readSchool({ at: { ...at, l: "driveproof" } }).at, null, "a proof is not kept half done");
});

test("a question comes back later each time, and sooner after a miss", () => {
  const i = keeper("teeth");
  assert.ok(canReturn("teeth", i));
  let due = answered([], "teeth", i, false, "2026-12-28");
  assert.equal(dueToday(due, "2026-12-28").length, 0);
  assert.equal(dueToday(due, "2026-12-29").length, 1);
  due = answered(due, "teeth", i, true, "2026-12-29");
  assert.deepEqual([due[0].box, due[0].on], [1, "2027-01-01"]);
  due = answered(due, "teeth", i, false, "2027-01-01");
  assert.deepEqual([due[0].box, due[0].on], [0, "2027-01-02"]);
  for (let k = 0; k < STEPS.length; k++) due = answered(due, "teeth", i, true, "2027-01-02");
  assert.deepEqual(due, [], "right four times: it is known");
  for (const [k, l] of Object.entries(LESSONS)) if (!l.test) assert.notEqual(keeper(k), null, k);
});

test("a saved copy carries the school, and an old copy leaves it alone", () => {
  const mine = { ...empty(), name: "Ada", done: 5, days: ["2026-12-27"], notes: ["need"], said: { need: "<b>ten watts</b>" } };
  saveSchool(mine);
  const kept = readSaved();
  assert.deepEqual({ ...kept, when: {} }, mine);
  assert.deepEqual(Object.keys(kept.when).sort(), ["name", "said:need"], "what changed has its time");
  const text = backupText();
  forgetSchool();
  assert.equal(readSaved().done, 0);
  assert.ok(!("4tun.school" in JSON.parse(backupText())));
  restore(parseBackup(text));
  assert.deepEqual(readSaved(), kept);
  restore(parseBackup(JSON.stringify({ format: "4tunhub-engineering-thinking", version: 1 })));
  assert.deepEqual(readSaved(), kept);
});

test("the school is public and listed in the privacy note; the books and free places are not in the Academy", () => {
  const paths = sitemap().map((e) => new URL(e.url).pathname);
  assert.ok(paths.includes("/en/academy/learn") && paths.includes("/fr/academy/learn"));
  assert.ok(!paths.some((p) => /academy\/(library|free-resources)/.test(p)));
  for (const d of [en, fr]) assert.match(JSON.stringify(d.privacy), /4tun\.school/);
  assert.doesNotMatch(readFileSync("src/app/[locale]/academy/page.tsx", "utf8"), /SHELF_PATH|FREE_RESOURCES_PATH/);
});

test("every button of the player leads to a screen that exists", () => {
  const engine = readFileSync("src/components/school/engine.js", "utf8");
  const screens = new Set([...engine.matchAll(/^(\w+): ?\(\) ?=>/gm)].map((m) => m[1]));
  const asked = [...engine.matchAll(/(?:data-go="|\bgo\("|: "|\? ")(\w+)"/g)].map((m) => m[1]).filter((n) => /^(boss|four1?|file|learn|practise|notes|me|avatar|streak|offer|level|go1|lesson|end|part|back|hello)$/.test(n));
  for (const n of asked) assert.ok(screens.has(n), n);
  assert.ok(screens.has("boss") && asked.includes("boss"));
});
