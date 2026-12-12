import type { PracticeCleared } from "./xp-streak";
import { screenAt } from "./lesson-screens";

/**
 * The path as a winding trail of nodes: its order, where each node sits and
 * what state it is in for this learner. Pure (no React, no storage) so the
 * rules can be tested; the page builds the units from the Lab's content and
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

// ------------------------------------------------------------- layout --

/** Width of the trail, in px: fits a 320 px phone. */
export const TRAIL_W = 320;
/** Sideways offset of each node, in turn: the trail winds. */
const OFF = [0, 44, 66, 44, 0, -44, -66, -44];
/**
 * From a unit's top to its first node: the banner, then room for the
 * "Continue" bubble that floats above the node to do next.
 */
const FIRST = 180;
const ROW = 112;
const BOSS_ROW = 150;
const UNIT_GAP = 40;

export type Placed = { x: number; y: number };
export type Layout = {
  /** Per unit: its top and height inside the trail. */
  units: { top: number; height: number }[];
  /** Per node, in path order: its centre inside the trail. */
  nodes: Placed[];
  height: number;
};

export function layout(units: Pick<TrailUnit, "nodes">[]): Layout {
  const out: Layout = { units: [], nodes: [], height: 0 };
  let y = 0;
  let i = 0;
  for (const unit of units) {
    const top = y;
    y += FIRST;
    for (const node of unit.nodes) {
      const boss = node.kind === "boss";
      if (boss) y += 30;
      out.nodes.push({ x: TRAIL_W / 2 + (boss ? 0 : OFF[i % OFF.length]), y });
      y += boss ? BOSS_ROW : ROW;
      i++;
    }
    out.units.push({ top, height: y - top });
    y += UNIT_GAP;
  }
  out.height = y - UNIT_GAP;
  return out;
}

/** A smooth route through the points, as an SVG path. */
export function route(points: Placed[]): string {
  if (!points.length) return "";
  let d = `M${points[0].x} ${points[0].y}`;
  for (let k = 1; k < points.length; k++) {
    const a = points[k - 1];
    const b = points[k];
    const h = (b.y - a.y) / 2;
    d += ` C${a.x} ${a.y + h} ${b.x} ${b.y - h} ${b.x} ${b.y}`;
  }
  return d;
}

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

/** Parts of a lesson or warm-up already finished: the open one is not. */
export function partsDone(n: Pick<TrailNode, "id" | "parts">, p: Remembered): number {
  if (p.seen[n.id]) return n.parts;
  return Math.min(n.parts, Math.max(0, screenAt(n.id, p.parts[n.id] ?? 0) - 1));
}
