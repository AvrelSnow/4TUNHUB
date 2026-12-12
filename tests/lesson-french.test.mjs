/**
 * The French lessons are the English ones with other words. Both come from
 * the Lab's engine (scripts/export-lab-path.py, export-lab-challenges.py);
 * this holds the exported files to it: same checks, bands, answers, formulas,
 * drawings and numbers. And a French learner can type what a page prints.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const load = (name) => JSON.parse(readFileSync(new URL(`../src/content/${name}.json`, import.meta.url), "utf8"));
const path = load("engineering-thinking");
const warmup = load("warmup");
const practice = load("practice");
const { readNumber } = await import("../src/lib/path-progress.ts");

const all = (html, pattern) => Array.from(html.matchAll(pattern), (m) => m[0]);
/** What decides an answer, in page order. */
const marks = (html) => all(html, /data-(?:check|lo|hi|answer|sym)="[^"]*"/g);
const drawings = (html) => all(html, /<svg[\s\S]*?<\/svg>/g).map((s) => s.replace(/aria-label="[^"]*"/, ""));
const formulas = (html) => all(html, /<div class="formula-line">[\s\S]*?<\/div>/g).map((s) => s.replace(/<[^>]+>/g, ""));
const visible = (html) =>
  html
    .replace(/<svg[\s\S]*?<\/svg>/g, "")
    // "Fig. 5.1" is a label, not a decimal.
    .replace(/(class="tb-fig"[^>]*>)[^<]*/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x?\w+;/g, "'");
const numbers = (text) => all(text, /\d(?:[\d ]*\d)?(?:[.,]\d+)?/g);
const sorted = (list) => [...list].sort();

const ids = Object.keys(path.en.lessons);

test("the same cards and lessons, in the same order, in both languages", () => {
  const shape = (p) =>
    p.cards.map(({ id, kind, number, requires, feeds, open, need, able, lessons }) => ({
      id, kind, number, requires, feeds, open, need: need.length, able: able.length,
      lessons: lessons.map((l) => [l.id, l.minutes]),
    }));
  assert.equal(ids.length, 13);
  assert.deepEqual(Object.keys(path.fr.lessons), ids);
  assert.deepEqual(shape(path.fr), shape(path.en));
  assert.equal(path.fr.need.length, path.en.need.length);
  assert.equal(path.fr.able.length, path.en.able.length);
});

for (const id of ids) {
  const en = path.en.lessons[id];
  const fr = path.fr.lessons[id];

  test(`${id}: French keeps every part, check, band, answer, formula and drawing`, () => {
    assert.equal(fr.steps.length, en.steps.length);
    en.steps.forEach((step, i) => {
      assert.deepEqual(marks(fr.steps[i]), marks(step), `part ${i + 1}`);
      assert.deepEqual(drawings(fr.steps[i]), drawings(step), `part ${i + 1}`);
      assert.deepEqual(formulas(fr.steps[i]), formulas(step), `part ${i + 1}`);
    });
    assert.ok(marks(en.steps.join("")).length > 0);
  });

  test(`${id}: French shows the same numbers, part by part, with a decimal comma`, () => {
    en.steps.forEach((step, i) => {
      const want = sorted(numbers(visible(step)).map((n) => n.replace(".", ",")));
      assert.deepEqual(sorted(numbers(visible(fr.steps[i]))), want, `part ${i + 1}`);
    });
  });

  test(`${id}: no English and no leftover markup in French`, () => {
    const text = `${fr.title} ${visible(fr.steps.join(" "))}`;
    assert.doesNotMatch(text, /\b(the|and|with|your|this|that|which|from|load|steel|answer|stress)\b/i);
    assert.doesNotMatch(text, /\{\{|\*\*|`|\bce Lab\b|\ble Lab\b/i);
    assert.notEqual(fr.title, en.title);
  });
}

test("the warm-ups accept the same answers in both languages", () => {
  assert.deepEqual(warmup.fr.map((u) => u.id), warmup.en.map((u) => u.id));
  warmup.en.forEach((u, i) => assert.deepEqual(marks(warmup.fr[i].steps.join("")), marks(u.steps.join("")), u.id));
});

test("every challenge has its French, with the same values in it", () => {
  const holes = (s) => [...new Set(all(s, /\{\{\w+\}\}/g))].sort();
  for (const [id, c] of Object.entries(practice.challenges)) {
    assert.ok(c.title.fr && c.brief.fr, id);
    assert.deepEqual(holes(c.brief.fr), holes(c.brief.en), id);
    for (const table of Object.values(c.strings)) for (const [k, v] of Object.entries(table)) assert.ok(v.fr, `${id} ${k}`);
  }
});

test("no French page still says the lessons are in English", () => {
  assert.doesNotMatch(JSON.stringify([path.fr, warmup.fr, practice]), /en anglais/);
});

test("a French learner can type a number the way French writes it", () => {
  const reads = { "37,5": 37.5, "37 500": 37500, "37 500": 37500, "37 500": 37500, "1 226,25": 1226.25, "0,125": 0.125, "1,324": 1.324, "176.58": 176.58, "−3,2": -3.2 };
  for (const [typed, value] of Object.entries(reads)) assert.deepEqual(readNumber(typed, "fr"), { value }, typed);
  for (const typed of ["12,5,3", "1,2.3,4", "abc", "12 N"]) assert.deepEqual(readNumber(typed, "fr"), { error: "unreadable" }, typed);
  assert.deepEqual(readNumber(" ", "fr"), { error: "empty" });
  assert.deepEqual(readNumber("1,324", "en"), { error: "ambiguous" });
});

test("every number a French lesson prints reads back as itself", () => {
  for (const id of ids) {
    for (const n of numbers(visible(path.fr.lessons[id].steps.join(" ")))) {
      assert.deepEqual(readNumber(n, "fr"), { value: Number(n.replace(/ /g, "").replace(",", ".")) }, `${id}: ${n}`);
    }
  }
});
