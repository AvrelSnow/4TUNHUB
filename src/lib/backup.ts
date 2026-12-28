"use client";

import { EMPTY, readRecord } from "@/lib/path-record";
import { PROGRESS_KEY, readProgress, updateProgress, type Progress } from "@/lib/path-progress";
import { PRACTICE_KEY, readPractice, replacePractice, type Entry, type Practice, type Run } from "@/lib/practice/progress";
import { SCHOOL_KEY, rawSchool, writeSchool } from "@/lib/school/key";

/**
 * Save and restore a learner's progress as a small file, because nothing is
 * kept anywhere but this device. A loaded file is read field by field: a
 * damaged or edited one must never break a page.
 *
 * Version 2 files carry the XP ledger. A version 1 file, saved before XP,
 * is read the way old browser storage is (path-record.ts): everything in it
 * is carried into XP, nothing is dropped.
 *
 * The machine school's record travels in the same file when there is one. It
 * is copied as it is: the school checks every field each time it reads it.
 */

const FORMAT = "4tunhub-engineering-thinking";

function school(): Obj | undefined {
  try {
    const saved = obj(JSON.parse(rawSchool() ?? "null"));
    return Object.keys(saved).length ? saved : undefined;
  } catch {
    return undefined;
  }
}

export function backupText(): string {
  return JSON.stringify(
    { format: FORMAT, version: 2, [PROGRESS_KEY]: readProgress(), [PRACTICE_KEY]: readPractice(), [SCHOOL_KEY]: school() },
    null,
    1,
  );
}

type Obj = Record<string, unknown>;
const obj = (x: unknown): Obj => (x && typeof x === "object" && !Array.isArray(x) ? (x as Obj) : {});
const pick = <T,>(x: unknown, ok: (v: unknown) => v is T): Record<string, T> =>
  Object.fromEntries(Object.entries(obj(x)).filter((e): e is [string, T] => ok(e[1])));
const isTrue = (v: unknown): v is true => v === true;
const isNumber = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const isText = (v: unknown): v is string => typeof v === "string";
const texts = (x: unknown) => (Array.isArray(x) ? x.filter(isText) : []);

function run(x: unknown): Run | undefined {
  const r = obj(x);
  if (!isText(r.version) || !isNumber(r.seed)) return undefined;
  const results: Run["results"] = {};
  for (const [step, value] of Object.entries(obj(r.results))) {
    const v = obj(value);
    if (v.status !== "correct" && v.status !== "correct_method" && v.status !== "wrong") continue;
    results[step] = {
      status: v.status,
      diagnosis: isText(v.diagnosis) ? v.diagnosis : null,
      hint: isText(v.hint) ? v.hint : null,
    };
  }
  return {
    version: r.version,
    seed: r.seed,
    text: pick(r.text, isText),
    answers: pick(r.answers, isNumber),
    results,
    used: pick(r.used, isNumber),
    keys: texts(r.keys),
  };
}

type Saved = { path: Progress; practice: Practice; school?: Obj };

/** The saved progress, or null if this is not a file of ours. */
export function parseBackup(text: string): Saved | null {
  let file: Obj;
  try {
    file = obj(JSON.parse(text));
  } catch {
    return null;
  }
  if (file.format !== FORMAT) return null;
  const practice: Practice = {};
  for (const [id, value] of Object.entries(obj(file[PRACTICE_KEY]))) {
    const e = obj(value);
    const entry: Entry = { proved: pick(e.proved, isTrue) };
    const r = run(e.run);
    if (r) entry.run = r;
    if (e.cleared === true) entry.cleared = true;
    practice[id] = entry;
  }
  const learnt = obj(file[SCHOOL_KEY]);
  return {
    path: readRecord(file[PROGRESS_KEY], practice),
    practice,
    ...(Object.keys(learnt).length ? { school: learnt } : {}),
  };
}

/**
 * Practice first: the path's XP is settled against the practice it came with.
 * A copy from before the machine school leaves the school as it is.
 */
export function restore(saved: Saved) {
  replacePractice(saved.practice);
  updateProgress(() => saved.path);
  if (saved.school) writeSchool(JSON.stringify(saved.school));
}

/** The path and its practice back to nothing, XP included (the machine school has its own button). Only the learner can ask for this. */
export function startOver() {
  restore({ path: EMPTY, practice: {} });
}
