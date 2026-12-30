import type { Entry, Practice, Run } from "./progress";

/**
 * The practice record read field by field, from a backup file or an account:
 * a damaged or edited one must never break a page. Pure, so the server can
 * use it as well as the browser.
 */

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

export function readPracticeRecord(x: unknown): Practice {
  return Object.fromEntries(
    Object.entries(obj(x)).map(([id, value]) => {
      const e = obj(value);
      const entry: Entry = { proved: pick(e.proved, isTrue) };
      const r = run(e.run);
      if (r) entry.run = r;
      if (e.cleared === true) entry.cleared = true;
      return [id, entry];
    }),
  );
}
