import { screenAt } from "./lesson-screens";
import type { Progress } from "./path-record";

/**
 * Where a learner goes back to, read from what this device remembers. Pure,
 * so it can be tested; the Academy page and the lessons page both use it and
 * can never send the same person to two different places.
 */

export type PathPage = { title: string; href: string };
export type PathPages = {
  /** The path's lessons, in order. */
  lessons: (PathPage & { id: string; parts: number })[];
  warmups: Record<string, PathPage & { parts: number }>;
  challenges: Record<string, PathPage>;
};
type Practice = Record<string, { cleared?: true; run?: { results: object } }>;

export type Resume = PathPage & {
  /** Its place among the lessons, from 1. Lessons only. */
  lesson?: number;
  /** The part to open, and how many there are. Absent when it was never opened. */
  at?: number;
  of?: number;
  challenge?: true;
};

/** True once this device has done anything at all on the path. */
export const hasStarted = (p: Progress, practice: Practice) =>
  Object.keys(p.seen).length > 0 ||
  Object.keys(p.passed).length > 0 ||
  Object.values(p.parts).some((n) => n > 1) ||
  Object.values(practice).some((e) => e.cleared || Object.keys(e.run?.results ?? {}).length > 0);

/** The last page if unfinished, else the next lesson; null when every lesson is read. */
export function resume(p: Progress, practice: Practice, { lessons, warmups, challenges }: PathPages): Resume | null {
  const place = (id: string, of: number) => (p.parts[id] ? { at: Math.min(screenAt(id, p.parts[id]), of), of } : {});
  const { last } = p;
  if (last?.kind === "challenge" && challenges[last.id] && !practice[last.id]?.cleared) {
    return { ...challenges[last.id], challenge: true };
  }
  if (last?.kind === "warmup" && warmups[last.id] && !p.seen[last.id]) {
    const w = warmups[last.id];
    return { title: w.title, href: w.href, ...place(last.id, w.parts) };
  }
  const open = last?.kind === "lesson" ? lessons.findIndex((l) => l.id === last.id && !p.seen[l.id]) : -1;
  const i = open >= 0 ? open : lessons.findIndex((l) => !p.seen[l.id]);
  if (i < 0) return null;
  const l = lessons[i];
  return { title: l.title, href: l.href, lesson: i + 1, ...place(l.id, l.parts) };
}
