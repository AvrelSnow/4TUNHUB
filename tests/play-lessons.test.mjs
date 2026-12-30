/**
 * The lessons of the course (src/lib/play): every answer worked out again
 * from its own numbers, both languages complete, the pictures there and
 * light, and typed answers judged as a learner would expect.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";

const { PLAY_IDS, playLesson } = await import("../src/lib/play/lessons.ts");
const { SHOTS } = await import("../src/lib/play/shots.ts");
const { judge } = await import("../src/lib/play/judge.ts");

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const picture = (name) => new URL(`../public/images/play/${name}.webp`, import.meta.url);
const numberOf = (id, lang = "en") => playLesson(id, lang).steps.find((s) => s.kind === "number");
const G = 9.81;

test("the number questions, worked out again", () => {
  const right = {
    kilogram: 50 * G,
    units: 1.75 * 1000,
    "turning-force": 90 * 320,
    cantilever: 28 * G * 520,
    stress: 1500 / (10 * 6),
    allowable: 275 / 3,
    bending: 64000 / 125,
    section: (6 * 40 ** 2) / 6,
    thickness: (6 * 3000) / 40 ** 2,
    sag: Math.round(((300 * 400 ** 3) / (3 * 210000 * ((8 * 40 ** 3) / 12))) * 1e4) / 1e4,
    limit: 450 / 300,
    datums: 440 - 80 / 2,
    export: 0.5 * 25.4,
  };
  assert.deepEqual(Object.keys(right).sort(), [...PLAY_IDS].sort());
  for (const [id, value] of Object.entries(right)) assert.ok(Math.abs(numberOf(id).value - value) < 1e-6, id);
});

test("the practice bracket: 25 kg at 440 mm on a 30 mm deep plate in S275", () => {
  const F = 25 * G;
  const M = F * 440;
  assert.equal(Math.round(F), 245);
  assert.equal(Math.round(M), 107910);
  assert.equal(275 / 2.5, 110);
  // Strong enough at 8 mm, not at 6; too much sag at 8 mm, 1.2 mm at 12.
  const stress = (t) => M / ((t * 30 ** 2) / 6);
  const sag = (t) => (F * 440 ** 3) / (3 * 210000 * ((t * 30 ** 3) / 12));
  assert.ok(stress(8) <= 110 && stress(6) > 110);
  assert.ok(sag(8) > 440 / 300 && sag(12) < 440 / 300);
  assert.equal(sag(12).toFixed(1), "1.2");
});

test("what the working parts of units 3 to 5 ask for", () => {
  const F = 25 * G;
  const M = F * 440;
  const inertia = (t, b) => (t * b ** 3) / 12;
  const sag = (L, I) => (F * L ** 3) / (3 * 210000 * I);
  const stock = [6, 8, 10, 12, 15];
  const thinnest = (ok) => stock.find(ok);
  // The section modulus needed, and the first plate on the rack that has it.
  assert.equal(Math.round(M / 110), 981);
  assert.equal(((6 * 981) / 30 ** 2).toFixed(2), "6.54");
  assert.equal(thinnest((t) => 150 * t >= M / 110), 8);
  // Lying flat it yields and drops far more; on edge it is 14 times stiffer.
  assert.equal(Math.round(M / 320), 337);
  assert.ok(sag(440, inertia(30, 8)) > 25);
  assert.equal(Math.round(inertia(8, 30) / inertia(30, 8)), 14);
  // The longest arm under 1 mm, among those the slider offers.
  assert.equal([450, 400, 350, 300, 250, 200].find((L) => sag(L, inertia(8, 30)) < 1), 350);
  assert.equal(sag(350, inertia(8, 30)).toFixed(2), "0.93");
  // Both checks: 10 mm fails the sag by a hair, 12 mm passes.
  assert.equal(thinnest((t) => M / (150 * t) <= 110 && sag(440, inertia(t, 30)) <= 440 / 300), 12);
  assert.equal(sag(440, inertia(10, 30)).toFixed(3), "1.474");
});

for (const id of PLAY_IDS) {
  test(`${id}: a part to try, then two questions, the same in both languages`, () => {
    const [en, fr] = ["en", "fr"].map((l) => playLesson(id, l));
    assert.deepEqual(en.steps.map((s) => s.kind).filter((k) => k !== "model").sort(), ["choice", "number"]);
    assert.equal(en.steps[0].kind, "model");
    en.steps.forEach((a, i) => {
      const b = fr.steps[i];
      assert.equal(a.kind, b.kind);
      assert.notEqual(a.q, b.q);
      if (a.kind === "model") assert.deepEqual(Object.keys(a.t), Object.keys(b.t));
      if (a.kind === "choice") {
        assert.equal(a.answer, b.answer);
        for (const s of [a, b]) {
          assert.equal(s.options.length, s.wrong.length);
          // Every wrong option says why; the right one needs no reason.
          s.wrong.forEach((w, k) => assert.equal(w === "", k === s.answer, `${id} option ${k}`));
        }
      }
      if (a.kind === "number") assert.deepEqual(a.slips.map((s) => s[0]), b.slips.map((s) => s[0]));
    });
    for (const s of [JSON.stringify(en), JSON.stringify(fr)]) assert.ok(!/undefined|NaN/.test(s));
  });

  test(`${id}: no known slip is close enough to pass`, () => {
    const s = numberOf(id);
    for (const [slip] of s.slips) assert.ok(Math.abs(slip - s.value) > s.value * 0.01, `${slip}`);
  });
}

test("typed answers", () => {
  const units = numberOf("units");
  const kg = numberOf("kilogram");
  const load = numberOf("cantilever", "fr");
  // English thousands and decimals; French ones; what a learner rounds to.
  for (const raw of ["1750", "1,750", "1 750", "-1750"]) assert.deepEqual(judge(raw, units, "en"), { right: true }, raw);
  for (const raw of ["142 834", "142834", "142833,6", "143000"]) assert.deepEqual(judge(raw, load, "fr"), { right: true }, raw);
  assert.deepEqual(judge("490,5", numberOf("kilogram", "fr"), "fr"), { right: true });
  assert.deepEqual(judge("490.5", kg, "en"), { right: true });
  // A known slip is named, anything else gets the hint, and nothing typed is not a wrong answer.
  assert.equal(judge("50", kg, "en").says, kg.slips[0][1]);
  assert.equal(judge("12", kg, "en").says, kg.hint);
  assert.equal(judge("", kg, "en").error, "empty");
  assert.equal(judge("490.5 N", kg, "en").error, "numberOnly");
});

test("every picture is there, and a lesson loads 200 KB of them at most", () => {
  for (const name of Object.keys(SHOTS)) assert.ok(existsSync(picture(name)), name);
  const models = read("src/components/play/models.tsx");
  const figures = read("src/lib/play/figures.tsx");
  const lists = Object.fromEntries(
    Array.from(models.matchAll(/^const (\w+) = \[((?:"\w+",? ?)+)\] as const;/gm), (m) => [m[1], m[2].match(/\w+/g)]),
  );
  for (const id of PLAY_IDS) {
    const model = playLesson(id, "en").steps[0].model;
    const fn = models.match(new RegExp(`^  ${model}: (\\w+),`, "m"))[1];
    const body = models.slice(models.indexOf(`function ${fn}(`));
    const names = body.match(/<Picture names=\{(\w+|\[[^\]]+\])\}/)[1];
    const used = new Set(names.startsWith("[") ? names.match(/\w+/g) : lists[names]);
    const part = figures.slice(figures.search(new RegExp(`^    "?${id}"?: \\(\\)`, "m")));
    for (const m of part.slice(0, part.indexOf("\n    ],")).matchAll(/name="(\w+)"/g)) used.add(m[1]);
    assert.ok(used.size >= 2, id);
    const kb = [...used].reduce((n, name) => n + statSync(picture(name)).size, 0) / 1024;
    assert.ok(kb <= 200, `${id}: ${kb.toFixed(0)} KB`);
  }
});
