import { CARRIED, award, earnedKeys, type Ledger, type PracticeCleared } from "./xp-streak";
import { SCREENS } from "./lesson-screens";

/**
 * The shape of a learner's place on the path, as saved on this device, and
 * the one way in for anything read back: browser storage or a backup file.
 * Pure (no storage, no React) so the migration can be tested.
 *
 * Version 2 (2026-12-11) adds the XP ledger. A record saved before has no
 * `v`: it is read as it always was, and everything it already holds is
 * carried into XP undated. Nothing a learner saved is dropped or reset.
 */

export const PROGRESS_VERSION = 2;

export type Place = { kind: "lesson" | "warmup" | "challenge"; id: string };

export type Progress = {
  /** Shape of the record; absent before XP. */
  v?: number;
  /** Lessons read to the end. */
  seen: Record<string, true>;
  /** Checks passed without showing the working. */
  passed: Record<string, true>;
  /** How many parts of each lesson are open. */
  parts: Record<string, number>;
  /** The page to continue from. */
  last?: Place;
  /** Local dates (YYYY-MM-DD) on which something was finished. Only ever grows. */
  days: string[];
  /** Stamps the home board has already announced. */
  noted: string[];
  /** XP earned, by award, with the date it was first earned (see xp-streak.ts). */
  xp: Ledger;
};

export const EMPTY: Progress = {
  v: PROGRESS_VERSION,
  seen: {},
  passed: {},
  parts: {},
  days: [],
  noted: [],
  xp: {},
};

type Obj = Record<string, unknown>;
const obj = (x: unknown): Obj => (x && typeof x === "object" && !Array.isArray(x) ? (x as Obj) : {});
const pick = <T,>(x: unknown, ok: (v: unknown) => v is T): Record<string, T> =>
  Object.fromEntries(Object.entries(obj(x)).filter((e): e is [string, T] => ok(e[1])));
const isTrue = (v: unknown): v is true => v === true;
const isNumber = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const isText = (v: unknown): v is string => typeof v === "string";
const texts = (x: unknown) => (Array.isArray(x) ? x.filter(isText) : []);

/**
 * A saved record, read field by field: a damaged or edited one must never
 * break a page. `practice` is the practice record it was saved with, which
 * a record from before XP needs to carry its cleared challenges over.
 */
export function readRecord(saved: unknown, practice: PracticeCleared): Progress {
  const p = obj(saved);
  const last = obj(p.last);
  const kind = last.kind;
  const record: Progress = {
    v: PROGRESS_VERSION,
    seen: pick(p.seen, isTrue),
    passed: pick(p.passed, isTrue),
    parts: pick(p.parts, isNumber),
    last:
      (kind === "lesson" || kind === "warmup" || kind === "challenge") && isText(last.id)
        ? { kind, id: last.id }
        : undefined,
    days: texts(p.days),
    noted: texts(p.noted),
    xp: pick(p.xp, isText),
  };
  // Before version 2 there was no ledger: carry everything already done.
  if (!(isNumber(p.v) && p.v >= 2)) {
    record.xp = award(record.xp, earnedKeys(record, practice, SCREENS), CARRIED);
  }
  return record;
}

/** `p` with `today` counted. A day is only ever added: nothing can be broken. */
export function withDay(p: Progress, today: string): Progress {
  return p.days.includes(today) ? p : { ...p, days: [...p.days, today] };
}

/**
 * `p` after a change, with any XP the change earned dated `today`. Earning
 * XP means something was finished, so it also counts the day.
 */
export function settle(p: Progress, practice: PracticeCleared, today: string): Progress {
  const xp = award(p.xp, earnedKeys(p, practice, SCREENS), today);
  const next = p.v === PROGRESS_VERSION ? p : { ...p, v: PROGRESS_VERSION };
  return xp === p.xp ? next : withDay({ ...next, xp }, today);
}
