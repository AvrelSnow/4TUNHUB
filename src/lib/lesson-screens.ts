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
 * A lesson not listed here is not cut yet: one Lab part is one part.
 */

export const SCREENS: Record<string, readonly number[]> = {
  // 1 hook · 2-3 the idea · 4 where it comes from · 5-6 sense and trap ·
  // 7 worked · 8 half done · 9 your turn · 10 check yourself · (11 at the end)
  "turning-force": [1, 3, 4, 6, 7, 8, 9, 10],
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
