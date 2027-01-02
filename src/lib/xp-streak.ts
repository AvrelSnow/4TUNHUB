import { BRACKET_ID } from "./practice/ids";

/**
 * XP and the streak on the Engineering Thinking path, worked out from what
 * the device already remembers. Rules settled with Fortune on 2026-12-11
 * (docs/academy-path-handover.md):
 *
 *   XP      a finished lesson part 10, a finished lesson 20 more, a cleared
 *           practice challenge or warm-up 30, the boss (the wall bracket)
 *           100. First time only: doing it again earns 0, so XP measures
 *           progress and cannot be farmed. Checks earn no XP of their own.
 *   Streak  a day counts when something was finished that day (the
 *           learner's local date). One missed day in any 7 is forgiven, so
 *           a power cut or a spent data bundle does not break it. Read from
 *           `days`, which only ever grows; the streak sits next to that
 *           total and never replaces it.
 *
 * No storage, no React and no clock here: callers pass the state and
 * "today", so every rule can be tested (tests/xp-streak.test.mjs).
 */

// ------------------------------------------------------------------ XP --

export const XP = { part: 10, lesson: 20, practice: 30, boss: 100 } as const;

/**
 * Every award, by key, with the local date (YYYY-MM-DD) it was first earned.
 * Work done before XP existed is carried over undated: it counts in the
 * total but in no day of the week.
 */
export type Ledger = Record<string, string>;
export const CARRIED = "carried";

/** More parts than any lesson will hold: a damaged record cannot make a flood of keys. */
export const MAX_PARTS = 40;

/** What the awards are read from: the path record and the practice record. */
export type Earnable = {
  seen: Record<string, true>;
  parts: Record<string, number>;
};
export type PracticeCleared = Record<string, { cleared?: true } | undefined>;

const isWarmup = (id: string) => id.startsWith("warmup-");

/**
 * Keys of every award the saved state has earned:
 *
 *   part:<lesson>:<n>   part n of a lesson finished
 *   lesson:<lesson>     the lesson read to the end
 *   practice:<id>       a practice challenge cleared, or a warm-up finished
 *   boss:<id>           the wall bracket cleared
 *
 * `parts[id]` is how many parts of a lesson are open, so the last one open
 * is not finished until the lesson is seen. A warm-up runs in the lesson
 * runner but is a practice node: it earns its 30 once, and no part XP.
 */
/**
 * `screens`: lessons cut into short screens (lib/lesson-screens.ts), as the
 * last Lab part of each screen. A cut lesson earns its part XP per screen;
 * `parts` still counts Lab parts, and the screen holding that part is the
 * one open. An uncut lesson earns per Lab part.
 */
export function earnedKeys(
  state: Earnable,
  practice: PracticeCleared,
  screens: Readonly<Record<string, readonly number[]>> = {},
): string[] {
  const keys: string[] = [];
  const lessons = new Set([...Object.keys(state.seen), ...Object.keys(state.parts)]);
  for (const id of lessons) {
    const seen = state.seen[id] === true;
    if (isWarmup(id)) {
      if (seen) keys.push(`practice:${id}`);
      continue;
    }
    const open = state.parts[id];
    const counted = Number.isInteger(open) && open > 0 ? Math.min(open, MAX_PARTS) : 0;
    const ends = Object.hasOwn(screens, id) ? screens[id] : undefined;
    let finished = seen ? counted : Math.max(0, counted - 1);
    if (ends) {
      const at = ends.findIndex((end) => end >= counted);
      const on = at < 0 ? ends.length + 1 : at + 1;
      finished = seen ? ends.length : Math.min(ends.length, on - 1);
    }
    for (let n = 1; n <= finished; n++) keys.push(`part:${id}:${n}`);
    if (seen) keys.push(`lesson:${id}`);
  }
  for (const [id, entry] of Object.entries(practice)) {
    if (entry?.cleared !== true) continue;
    keys.push(id === BRACKET_ID ? `boss:${id}` : `practice:${id}`);
  }
  return keys;
}

/** What one award is worth; an unknown kind is worth nothing. */
export function xpOf(key: string): number {
  const kind = key.slice(0, key.indexOf(":"));
  return kind === "part" || kind === "lesson" || kind === "practice" || kind === "boss" ? XP[kind] : 0;
}

/**
 * `ledger` with every new award dated `date`. Awards already in it keep
 * their first date and earn nothing again. The same object comes back when
 * nothing is new.
 */
export function award(ledger: Ledger, keys: string[], date: string): Ledger {
  let next: Ledger | null = null;
  for (const key of keys) {
    if (key in ledger || (next && key in next)) continue;
    next ??= { ...ledger };
    next[key] = date;
  }
  return next ?? ledger;
}

export function xpTotal(ledger: Ledger): number {
  return Object.keys(ledger).reduce((sum, key) => sum + xpOf(key), 0);
}

/** XP earned on each local date. Carried-over work belongs to no day. */
export function xpByDay(ledger: Ledger): Record<string, number> {
  const days: Record<string, number> = {};
  for (const [key, date] of Object.entries(ledger)) {
    if (dayNumber(date) === null) continue;
    days[date] = (days[date] ?? 0) + xpOf(key);
  }
  return days;
}

// --------------------------------------------------------------- dates --

const DAY_MS = 86_400_000;

/** Today, or `at`, as a local date (YYYY-MM-DD) in the learner's own time zone. */
export function localDate(at: Date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${at.getFullYear()}-${pad(at.getMonth() + 1)}-${pad(at.getDate())}`;
}

/** Days since 1970-01-01 for a real YYYY-MM-DD date, otherwise null. */
export function dayNumber(date: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!m) return null;
  const t = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  // Rejects dates that do not exist, such as 2026-02-30.
  if (new Date(t).toISOString().slice(0, 10) !== date) return null;
  return t / DAY_MS;
}

export const dateOf = (n: number) => new Date(n * DAY_MS).toISOString().slice(0, 10);

// -------------------------------------------------------------- streak --

/** Two forgiven days must be at least this far apart: one in any 7 days. */
export const FORGIVE_EVERY = 7;

export type Streak = {
  /** Active days in the streak still alive today; 0 when it is broken. */
  current: number;
  /** The longest streak ever, in active days. */
  best: number;
  /** Something was finished today: today already counts. */
  today: boolean;
  /**
   * If the next day that can still be missed (today, when nothing is
   * finished yet; otherwise tomorrow) is missed, it will be forgiven.
   */
  spare: boolean;
  /** Every missed day forgiven, in order, over the whole history. */
  forgiven: string[];
};

type Run = { first: number; last: number; count: number; lastForgiven: number | null; forgiven: number[] };

const canForgive = (run: Run, missed: number) =>
  run.lastForgiven === null || missed - run.lastForgiven >= FORGIVE_EVERY;

/**
 * The streak on `today`, from the dates something was finished.
 *
 * A day counts when it is in `days`. A single missed day between two
 * active days is forgiven when no other forgiven day lies in the 6 days
 * before it; two missed days in a row, or a second miss inside 7 days,
 * end the streak. Forgiven days keep the streak alive but do not add to
 * it. Today does not break a streak while it is still going: a streak that
 * reached yesterday is alive, and so is one that reached the day before
 * when yesterday can be forgiven.
 *
 * Dates after today, repeats and anything that is not a real date are
 * ignored; `days` itself is never changed.
 */
export function streak(days: readonly string[], today: string): Streak {
  const now = dayNumber(today);
  if (now === null) throw new Error(`streak: today must be YYYY-MM-DD, got ${today}`);
  const active = [...new Set(days.map(dayNumber))]
    .filter((n): n is number => n !== null && n <= now)
    .sort((a, b) => a - b);

  const runs: Run[] = [];
  for (const n of active) {
    const run = runs.at(-1);
    if (run && n - run.last === 1) {
      run.last = n;
      run.count++;
    } else if (run && n - run.last === 2 && canForgive(run, n - 1)) {
      run.forgiven.push(n - 1);
      run.lastForgiven = n - 1;
      run.last = n;
      run.count++;
    } else {
      runs.push({ first: n, last: n, count: 1, lastForgiven: null, forgiven: [] });
    }
  }

  const forgiven = runs.flatMap((r) => r.forgiven);
  const best = runs.reduce((m, r) => Math.max(m, r.count), 0);
  const run = runs.at(-1);
  const doneToday = run?.last === now;

  let current = 0;
  let spare = true;
  if (run && (run.last === now || run.last === now - 1)) {
    current = run.count;
    // The next day that can be missed: tomorrow if today counts, else today.
    spare = canForgive(run, doneToday ? now + 1 : now);
  } else if (run && run.last === now - 2 && canForgive(run, now - 1)) {
    // Yesterday was missed and is forgiven; today must count to go on.
    current = run.count;
    forgiven.push(now - 1);
    spare = false;
  }

  return { current, best, today: doneToday, spare, forgiven: forgiven.map(dateOf) };
}
