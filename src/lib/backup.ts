"use client";

import { EMPTY, readRecord } from "@/lib/path-record";
import { PROGRESS_KEY, readProgress, updateProgress, type Progress } from "@/lib/path-progress";
import { PRACTICE_KEY, readPractice, replacePractice, type Practice } from "@/lib/practice/progress";
import { readPracticeRecord } from "@/lib/practice/record";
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
  const practice = readPracticeRecord(file[PRACTICE_KEY]);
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
