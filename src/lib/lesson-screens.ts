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

// The Lab's usual 11-part lesson: 1 hook · 2-3 the formula and its one
// sentence · 4 where it comes from · 5-6 sense check and trap · 7 worked ·
// 8 half done · 9 your turn · 10 check yourself · (11 at the end).
const USUAL = [1, 3, 4, 6, 7, 8, 9, 10] as const;

// Four checks (a two-step final) leave four screens for the teaching, so the
// parts before the checks go in pairs: hook · formula · where it comes from
// with its sense check · trap with the worked example.
const FOUR_CHECKS = (hook: number) => [hook, hook + 2, hook + 4, hook + 6, hook + 7, hook + 8, hook + 9, hook + 10];

// Units 1 and 2 open on a working part instead (lib/play/lessons.ts): the part
// to try, then two questions. Their three steps are saved as the Lab lesson's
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
  // 1 hook · 2-3 formula · 4-5 where, sense · 6-7 trap, worked · 8 half done ·
  // 9-10 the two-step final · 11 check · (12)
  bending: FOUR_CHECKS(1),
  section: USUAL,
  // The hook is two lines, so it opens with the formula: 1-3 · 4 where ·
  // 5-6 sense, trap · 7 worked · 8 half done · 9-10 two-step final · 11 · (12)
  thickness: [3, 4, 6, 7, 8, 9, 10, 11],
  sag: USUAL,
  limit: USUAL,
  // 1 what the checker is · 2-3 the drawing and how to read it · 4, 5, 6 the
  // three checks · (7)
  datums: [1, 3, 4, 5, 6],
  // 1 the checker · 2 program by program · 3 what it measures · 4, 5, 6 · (7)
  export: [1, 2, 3, 4, 5, 6],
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
