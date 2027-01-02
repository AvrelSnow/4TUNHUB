import { dateOf, dayNumber } from "../xp-streak";
import { FOUR, KEYS, LESSONS } from "./lessons";

/**
 * What the machine school remembers on this device. Pure: no storage and no
 * clock, so every rule can be tested (tests/school.test.mjs).
 *
 * A record is read field by field. A damaged or edited one, or one saved by
 * an older version, must never break a lesson.
 */

export const TOTAL = KEYS.length;

/** One question that comes back: its lesson, its place there, the day, and how often it went well. */
export type Due = { l: string; i: number; on: string; box: number };
/** Where a lesson was left: the queue holds [question, 1 when it is the version with other numbers]. */
export type At = { l: string; i: number; q: [number, 0 | 1][]; first: number; back: string[] };
export type Four = { i: number; end?: 1; a: unknown[]; say: string[] };
export type School = {
  v: 1;
  name: string;
  /** The avatar: each value is checked against its choices when it is drawn. */
  av: Record<string, string | number>;
  /** Lessons and proofs finished, in order. */
  done: number;
  /** Local dates something was finished. */
  days: string[];
  notes: string[];
  /** Lesson id to the learner's own words. */
  said: Record<string, string>;
  due: Due[];
  lev: number | null;
  at: At | null;
  four: Four | null;
  /** When each part last changed (`stamp`), so two devices can be joined (lib/account/join.ts). */
  when: Record<string, string>;
};

export const empty = (): School => ({
  v: 1, name: "", av: {}, done: 0, days: [], notes: [], said: {}, due: [], lev: null, at: null, four: null, when: {},
});

type Obj = Record<string, unknown>;
const obj = (x: unknown): Obj => (x && typeof x === "object" && !Array.isArray(x) ? (x as Obj) : {});
const list = (x: unknown): unknown[] => (Array.isArray(x) ? x : []);
const int = (x: unknown, min: number, max: number): number | null =>
  typeof x === "number" && Number.isInteger(x) && x >= min && x <= max ? x : null;
const text = (x: unknown, max: number) => (typeof x === "string" ? x.slice(0, max) : "");
export const MAX_TEXT = 600;

const isLesson = (x: unknown): x is string => typeof x === "string" && Object.hasOwn(LESSONS, x);
const questions = (l: string) => LESSONS[l].q.length;

function readAt(x: unknown): At | null {
  const a = obj(x);
  if (!isLesson(a.l) || LESSONS[a.l].test) return null;
  const n = questions(a.l);
  const q = list(a.q).flatMap((e): [number, 0 | 1][] => {
    const [i, alt] = list(e);
    return int(i, 0, n - 1) === null ? [] : [[i as number, alt === 1 ? 1 : 0]];
  });
  const i = int(a.i, 0, q.length - 1);
  // A lesson whose questions changed since then starts again.
  if (i === null || q.length < n || q.length > 2 * n || q.some(([at], k) => k < n && at !== k)) return null;
  return { l: a.l, i, q, first: int(a.first, 0, n) ?? 0, back: list(a.back).filter((s): s is string => typeof s === "string").slice(0, n) };
}

/** The answers of the last challenge, up to the first one that is not possible. */
function readFour(x: unknown): Four | null {
  if (!x || typeof x !== "object") return null;
  const f = obj(x);
  const a = list(f.a);
  const grip = obj(a[2]);
  const ok = [
    a[0] === FOUR[0].a,
    int(a[1], 1, 3) !== null,
    int(grip.p, 2, 3) !== null && grip.w === 2,
    int(a[3], 2, 3) !== null,
    Array.isArray(a[4]),
    int(a[5], 1, 2) !== null,
  ];
  const good = ok.indexOf(false) < 0 ? FOUR.length : ok.indexOf(false);
  const at = Math.min(int(f.i, 0, FOUR.length - 1) ?? 0, good);
  const end = f.end === 1 && good === FOUR.length;
  return {
    i: Math.min(at, FOUR.length - 1),
    ...(end ? { end: 1 as const } : {}),
    a: a.slice(0, good),
    say: FOUR.map((_, i) => text(list(f.say)[i], MAX_TEXT)),
  };
}

export function readSchool(x: unknown): School {
  const s = obj(x);
  const said: Record<string, string> = {};
  for (const [k, v] of Object.entries(obj(s.said))) if (isLesson(k) && text(v, 1)) said[k] = text(v, MAX_TEXT);
  const seen = new Set<string>();
  return {
    v: 1,
    name: text(s.name, 40),
    av: Object.fromEntries(
      Object.entries(obj(s.av)).filter((e): e is [string, string | number] => typeof e[1] === "string" || typeof e[1] === "number"),
    ),
    done: int(s.done, 0, TOTAL) ?? 0,
    days: [...new Set(list(s.days).filter((d): d is string => typeof d === "string" && dayNumber(d) !== null))],
    notes: [...new Set(list(s.notes).filter((n): n is string => isLesson(n) && !!LESSONS[n].note))],
    said,
    due: list(s.due).flatMap((e): Due[] => {
      const d = obj(e);
      if (!isLesson(d.l) || typeof d.on !== "string" || dayNumber(d.on) === null) return [];
      const i = int(d.i, 0, questions(d.l) - 1);
      const box = int(d.box, 0, STEPS.length - 1);
      if (i === null || box === null || !canReturn(d.l, i) || seen.has(`${d.l}:${i}`)) return [];
      seen.add(`${d.l}:${i}`);
      return [{ l: d.l, i, on: d.on, box }];
    }),
    lev: int(s.lev, 0, 2),
    at: readAt(s.at),
    four: readFour(s.four),
    when: Object.fromEntries(
      Object.entries(obj(s.when)).filter((e): e is [string, string] => isPart(e[0]) && typeof e[1] === "string" && INSTANT.test(e[1])),
    ),
  };
}

// ---------------------------------------------------- when it changed --

/** The parts that can go back as well as forward, so the newest one is right. */
export const SINGLE = ["name", "av", "lev", "at", "four"] as const;
const INSTANT = /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/;

function isPart(key: string): boolean {
  if ((SINGLE as readonly string[]).includes(key)) return true;
  const [kind, l, i, ...more] = key.split(":");
  if (!isLesson(l) || more.length) return false;
  return kind === "said" ? i === undefined : kind === "due" && /^\d+$/.test(i ?? "") && Number(i) < questions(l);
}

/** Each part of the record that can change either way, by its key in `when`. */
export function partsOf(s: School): Map<string, unknown> {
  return new Map<string, unknown>([
    ...SINGLE.map((k): [string, unknown] => [k, s[k]]),
    ...Object.entries(s.said).map(([l, words]): [string, unknown] => [`said:${l}`, words]),
    ...s.due.map((d): [string, unknown] => [`due:${d.l}:${d.i}`, [d.on, d.box]]),
  ]);
}

/** `next`, with the time `now` on every part that differs from `prev`. A question learnt for good leaves its time behind. */
export function stamp(prev: School, next: School, now: string): School {
  const before = partsOf(prev);
  const after = partsOf(next);
  const when = { ...prev.when };
  for (const key of new Set([...before.keys(), ...after.keys()])) {
    if (JSON.stringify(before.get(key)) !== JSON.stringify(after.get(key))) when[key] = now;
  }
  return { ...next, when };
}

// ----------------------------------------------------------- practice --

/** Days before a question comes back: after a miss or a new lesson, then after each good answer. */
export const STEPS = [1, 3, 8, 21] as const;
/** A short session is one that gets done. */
export const PER_DAY = 3;

const inDays = (today: string, n: number) => dateOf(dayNumber(today)! + n);

/** Guesses, drags and free answers do not come back: there is nothing to get right again. */
export const canReturn = (l: string, i: number) => !["say", "est", "zone"].includes(LESSONS[l]?.q[i]?.k ?? "say");

export const dueToday = (due: readonly Due[], today: string) =>
  due.filter((d) => d.on <= today).sort((a, b) => (a.on < b.on ? -1 : a.on > b.on ? 1 : 0));

/** `l`:`i` answered. Wrong: back tomorrow. Right: later each time, then never again. */
export function answered(due: readonly Due[], l: string, i: number, right: boolean, today: string): Due[] {
  if (!canReturn(l, i)) return [...due];
  const old = due.find((d) => d.l === l && d.i === i);
  const rest = due.filter((d) => d !== old);
  const box = right && old ? old.box + 1 : 0;
  return box >= STEPS.length ? rest : [...rest, { l, i, box, on: inDays(today, STEPS[box]) }];
}

/** The one question of a finished lesson that comes back even when all went well: the one with other numbers. */
export function keeper(l: string): number | null {
  const q = LESSONS[l].q;
  const i = q.findIndex((e) => e.alt);
  const j = i >= 0 ? i : q.findIndex((e, k) => e.k !== "hot" && canReturn(l, k));
  return j >= 0 ? j : null;
}
