import { readNumber } from "@/lib/path-progress";
import type { PlayStep } from "./types";

type NumberStep = Extract<PlayStep, { kind: "number" }>;

export type Verdict =
  | { right: true }
  /** Not right: what to look at, from the slip that gives this answer or the hint. */
  | { right: false; says: string }
  /** Nothing that reads as an answer: it is not counted as one. */
  | { error: "empty" | "unreadable" | "numberOnly" };

/** Within 1 %: a learner may round on the way. */
const near = (v: number, to: number) => Math.abs(v - to) <= Math.abs(to) * 0.01;

/**
 * What the learner typed, against the step. The number is read by the same
 * rules as everywhere on the path, with one difference: "1,750" has two
 * readings in English, and here both are tried, because the lesson itself
 * writes its thousands that way.
 */
export function judge(raw: string, step: Pick<NumberStep, "value" | "slips" | "hint">, lang: string): Verdict {
  const text = raw.trim();
  // A unit typed after the number: the box already names the unit.
  if (/[a-zA-Zµ·]/.test(text.replace(/e[-+]?\d+$/i, ""))) return { error: "numberOnly" };
  const read = readNumber(text, lang);
  let values: number[];
  if ("value" in read) values = [read.value];
  else if (read.error === "ambiguous") values = ["", "."].map((sep) => Number(text.replace(/\s/g, "").replace(",", sep)));
  else return { error: read.error };

  values = values.map(Math.abs); // a sign is a convention
  if (values.some((v) => near(v, step.value))) return { right: true };
  const slip = step.slips.find(([a]) => values.some((v) => near(v, a)));
  return { right: false, says: slip ? slip[1] : step.hint };
}
