import type { PracticeCleared } from "./xp-streak";

/**
 * The path as a trail of nodes: its order, and what state each one is in for
 * this learner. Pure (no React, no storage) so the rules can be tested; the page builds the units from the Lab's content and
 * the browser reads the states from what the device remembers.
 *
 * Order: each card's lessons, then the warm-up that tests them, then the
 * wall bracket. A node opens when everything before it is done. A node the
 * learner has already started is never locked, whatever comes before it:
 * nobody loses a place they already reached.
 */

export type TrailKind = "lesson" | "warmup" | "boss";

export type TrailNode = {
  /** The progress id: a lesson id, a warm-up id or the bracket's id. */
  id: string;
  kind: TrailKind;
  title: string;
  href: string;
  minutes: number;
  /** Parts of a lesson or warm-up; steps of the bracket. */
  parts: number;
};

export type TrailUnit = {
  id: string;
  /** The card number; null for the final challenge. */
  number: number | null;
  title: string;
  nodes: TrailNode[];
};

/**
 * The warm-up that tests each card's formulas, by what it asks, not by
 * order: "The section" needs the section modulus (card 3), so it cannot
 * come after card 2. Card 2 has no warm-up of its own.
 */
export const WARMUP_AFTER: Record<string, string> = {
  "warmup-load": "card-1",
  "warmup-section": "card-3",
  "warmup-stiffness": "card-4",
  "warmup-model": "card-5",
};

// ------------------------------------------------------------- states --

export type NodeState = "done" | "current" | "open" | "locked";

export type Remembered = {
  seen: Record<string, true>;
  parts: Record<string, number>;
};
/** The practice record: an entry exists once a challenge is opened. */
export type PracticeSeen = PracticeCleared;

export const isDone = (n: Pick<TrailNode, "id" | "kind">, p: Remembered, practice: PracticeSeen) =>
  n.kind === "boss" ? practice[n.id]?.cleared === true : p.seen[n.id] === true;

const isStarted = (n: Pick<TrailNode, "id" | "kind">, p: Remembered, practice: PracticeSeen) =>
  n.kind === "boss" ? practice[n.id] !== undefined : (p.parts[n.id] ?? 0) >= 1;

/**
 * Each node's state, in path order, and the index of the one to do next
 * (-1 when everything is done).
 */
export function trailStates(
  nodes: Pick<TrailNode, "id" | "kind">[],
  p: Remembered,
  practice: PracticeSeen,
): { states: NodeState[]; current: number } {
  const current = nodes.findIndex((n) => !isDone(n, p, practice));
  const states = nodes.map((n, i): NodeState => {
    if (isDone(n, p, practice)) return "done";
    if (i === current) return "current";
    return isStarted(n, p, practice) ? "open" : "locked";
  });
  return { states, current };
}
