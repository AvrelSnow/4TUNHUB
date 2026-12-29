/**
 * How a Lab lesson is cut into short screens for the lesson player.
 *
 * The lesson itself is never touched: its parts stay exactly as
 * scripts/export-lab-path.py writes them (src/content/engineering-thinking.json),
 * with every number, formula and answer band. A cut only says which parts
 * appear together. For each screen it gives the number of the last Lab part
 * on it, counted from 1. Parts after the last screen (the lesson's closing
 * line) are shown on the "Lesson complete" screen.
 *
 * Saved progress keeps counting Lab parts (`parts[id]` in 4tun.path), so a
 * cut can change at any time without moving anyone back: the learner lands
 * on the screen that holds the part they had reached.
 *
 * A lesson not listed here (none at present) is not cut: one Lab part is
 * one part, and the old one-page runner shows it.
 */

// Every lesson opens on a working part (lib/play/lessons.ts): the part to
// try, then two questions. Their three steps are saved as the Lab lesson's
// last three parts before its closing line, so a learner who had stopped half
// way through the longer lesson starts with the part to try.
const PLAY = (labParts: number) => [labParts - 3, labParts - 2, labParts - 1];

export const SCREENS: Record<string, readonly number[]> = {
  kilogram: PLAY(11),
  units: PLAY(11),
  "turning-force": PLAY(11),
  cantilever: PLAY(13),
  stress: PLAY(11),
  allowable: PLAY(11),
  bending: PLAY(12),
  section: PLAY(11),
  thickness: PLAY(12),
  sag: PLAY(11),
  limit: PLAY(11),
  datums: PLAY(7),
  export: PLAY(7),
};

/** How many parts a lesson shows the learner: its screens, or its Lab parts. */
export const screenCount = (id: string, labParts: number) => SCREENS[id]?.length ?? labParts;

/**
 * The part (counted from 1) a learner is on when they have reached Lab part
 * `labParts`. One past the last part when they are past the last screen.
 */
export function screenAt(id: string, labParts: number): number {
  const ends = SCREENS[id];
  if (!ends) return labParts;
  const k = ends.findIndex((end) => end >= labParts);
  return k < 0 ? ends.length + 1 : k + 1;
}

/** Lab parts the learner has reached once on part `n` (all of them past the last). */
export function labPartsAt(id: string, n: number, labParts: number): number {
  const ends = SCREENS[id];
  if (!ends) return Math.min(n, labParts);
  return n > ends.length ? labParts : ends[n - 1];
}
