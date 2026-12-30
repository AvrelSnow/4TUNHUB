import { readRecord, type Progress } from "../path-record";
import type { Practice, Run } from "../practice/progress";
import { readPracticeRecord } from "../practice/record";
import { SCREENS } from "../lesson-screens";
import { readSchool, type Due, type School } from "../school/record";
import { award, CARRIED, dayNumber, earnedKeys, type Ledger } from "../xp-streak";

/**
 * One learner, two devices: how the progress in their account and the
 * progress on the device in their hands become one (docs/accounts-plan.md,
 * section 4). Used by no page yet.
 *
 * Joining never removes anything a learner did, and joining the same thing
 * twice changes nothing, so a save can always be sent again.
 *
 *   What only grows (lessons, checks, stamps, days, XP) is put together.
 *   What can also go back (a sentence in the notebook, a question to
 *   review, the lesson in progress) is taken from whoever changed it last.
 *   "Start over" is not a change to join but a new start: see `restarts`.
 *
 * Pure: no storage, no network and no clock. tests/account-join.test.mjs.
 */

export type Saved = {
  /**
   * How many times the learner chose to start over. The higher number wins
   * whole: without it, the account would give back what was just wiped. The
   * machine school has its own button, so it has its own number.
   */
  restarts: { path: number; school: number };
  path: Progress;
  practice: Practice;
  school: School;
};

/** The largest saved progress accepted, in bytes of JSON: over twice a full one. */
export const MAX_BYTES = 200_000;

type Obj = Record<string, unknown>;
const obj = (x: unknown): Obj => (x && typeof x === "object" && !Array.isArray(x) ? (x as Obj) : {});
const count = (x: unknown) => (typeof x === "number" && Number.isSafeInteger(x) && x > 0 ? x : 0);

/** Anything at all, read field by field into a record that can be trusted to have the right shape. */
export function readSaved(x: unknown): Saved {
  const s = obj(x);
  const restarts = obj(s.restarts);
  const practice = readPracticeRecord(s.practice);
  return {
    restarts: { path: count(restarts.path), school: count(restarts.school) },
    path: readRecord(s.path, practice),
    practice,
    school: readSchool(s.school),
  };
}

const together = (a: readonly string[], b: readonly string[]) => [...new Set([...a, ...b])];

/** Each award once. The earliest real date wins; an undated one (before XP) gives way to a date. */
function joinLedger(a: Ledger, b: Ledger): Ledger {
  const out = { ...a };
  for (const [key, date] of Object.entries(b)) {
    const had = Object.hasOwn(out, key) ? out[key] : undefined;
    const better = dayNumber(date) !== null && (had === undefined || dayNumber(had) === null || date < had);
    if (had === undefined || better) out[key] = date;
  }
  return out;
}

function joinPath(account: Progress, device: Progress, practice: Practice): Progress {
  const parts = { ...account.parts };
  for (const [id, n] of Object.entries(device.parts)) parts[id] = Math.max(Object.hasOwn(parts, id) ? parts[id] : 0, n);
  const path: Progress = {
    v: device.v,
    seen: { ...account.seen, ...device.seen },
    passed: { ...account.passed, ...device.passed },
    parts,
    last: device.last ?? account.last,
    days: together(account.days, device.days).sort(),
    noted: together(account.noted, device.noted),
    xp: joinLedger(account.xp, device.xp),
  };
  // A lesson read here and half opened there can add up to a finished part. It
  // counts, on no particular day: nothing was finished today.
  path.xp = award(path.xp, earnedKeys(path, practice, SCREENS), CARRIED);
  return path;
}

/** The same numbers on both: the one with more answers sent. Other numbers: the exercise in front of the learner. */
function joinRun(account?: Run, device?: Run): Run | undefined {
  if (!account || !device) return device ?? account;
  const same = account.seed === device.seed && account.version === device.version;
  return same && account.keys.length > device.keys.length ? account : device;
}

function joinPractice(account: Practice, device: Practice): Practice {
  return Object.fromEntries(
    together(Object.keys(account), Object.keys(device)).map((id) => {
      const a = Object.hasOwn(account, id) ? account[id] : {};
      const d = Object.hasOwn(device, id) ? device[id] : {};
      const run = joinRun(a.run, d.run);
      return [
        id,
        {
          proved: { ...a.proved, ...d.proved },
          ...(run ? { run } : {}),
          ...(a.cleared || d.cleared ? { cleared: true as const } : {}),
        },
      ];
    }),
  );
}

function joinSchool(account: School, device: School, now: string): School {
  // A device whose clock runs ahead would win for years: its time stops at now.
  const time = (s: School, key: string) => {
    const at = Object.hasOwn(s.when, key) ? s.when[key] : "";
    return at > now ? now : at;
  };
  /** Whoever changed it last; on a tie, or with no time at all, whoever has something, the device first. */
  const pick = <T,>(key: string, a: T, d: T, none: (v: T) => boolean): T => {
    const [ta, td] = [time(account, key), time(device, key)];
    if (ta !== td) return ta > td ? a : d;
    return none(d) ? a : d;
  };
  const missing = (v: unknown) => v === null || v === undefined || v === "";

  const said: Record<string, string> = {};
  for (const l of together(Object.keys(account.said), Object.keys(device.said))) {
    const words = pick<string | undefined>(`said:${l}`, account.said[l], device.said[l], missing);
    if (words) said[l] = words;
  }

  const dues = (s: School) => new Map(s.due.map((d) => [`due:${d.l}:${d.i}`, d]));
  const [da, dd] = [dues(account), dues(device)];
  const due = together([...da.keys()], [...dd.keys()]).flatMap((key): Due[] => {
    // Absent on the side that changed it last: learnt for good.
    const kept = pick<Due | undefined>(key, da.get(key), dd.get(key), missing);
    return kept ? [kept] : [];
  });

  const when: Record<string, string> = {};
  for (const key of together(Object.keys(account.when), Object.keys(device.when))) {
    const [ta, td] = [time(account, key), time(device, key)];
    when[key] = ta > td ? ta : td;
  }

  return {
    v: 1,
    name: pick("name", account.name, device.name, missing),
    av: pick("av", account.av, device.av, (v) => Object.keys(v).length === 0),
    done: Math.max(account.done, device.done),
    days: together(account.days, device.days).sort(),
    notes: together(account.notes, device.notes),
    said,
    due,
    lev: pick("lev", account.lev, device.lev, missing),
    at: pick("at", account.at, device.at, missing),
    four: pick("four", account.four, device.four, missing),
    when,
  };
}

/** The account's progress and this device's, as one. `now` is an ISO instant from the server's clock. */
export function join(account: Saved, device: Saved, now: string): Saved {
  const path = Math.max(account.restarts.path, device.restarts.path);
  const school = Math.max(account.restarts.school, device.restarts.school);
  // Path and practice start over together, with one button.
  const lead = account.restarts.path === device.restarts.path ? null : account.restarts.path > device.restarts.path ? account : device;
  const practice = lead ? lead.practice : joinPractice(account.practice, device.practice);
  return {
    restarts: { path, school },
    practice,
    path: lead ? lead.path : joinPath(account.path, device.path, practice),
    school:
      account.restarts.school === device.restarts.school
        ? joinSchool(account.school, device.school, now)
        : (account.restarts.school > device.restarts.school ? account : device).school,
  };
}

/**
 * The first time a device meets an account, once the learner has said its
 * progress is theirs. The device has never counted restarts, so its number
 * says nothing: it takes the account's, and all its work is kept.
 */
export const adopt = (account: Saved, device: Saved, now: string): Saved =>
  join(account, { ...device, restarts: account.restarts }, now);
