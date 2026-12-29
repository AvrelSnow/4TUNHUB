import type { ModelName } from "@/components/play/models";

/** One step of a lesson, in one language, ready for the player. */
export type PlayStep = {
  q: string;
  /** What is given, or how to look at it. */
  p?: string;
  /** Said when the answer is right. */
  right: string;
} & (
  | { kind: "model"; model: ModelName; t: Record<string, string> }
  | { kind: "choice"; options: string[]; answer: number; wrong: string[] }
  | {
      kind: "number";
      unit: string;
      value: number;
      /** Answers that come from a known slip, with what went wrong. */
      slips: [answer: number, says: string][];
      hint: string;
    }
);

export type PlayLesson = {
  /** "You can turn a mass into a force." */
  can: string;
  /** What to remember: one line of numbers and one sentence. */
  keep: { sum: string; gives: string; says: string };
  steps: PlayStep[];
};
