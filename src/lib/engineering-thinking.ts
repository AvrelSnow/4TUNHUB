import data from "@/content/engineering-thinking.json";
import type { Locale } from "@/lib/i18n/config";

/**
 * ENGINEERING THINKING — Branch 1 of the 4TUNHUB Lab, as a guided path in
 * the Academy.
 *
 * The lessons are written and checked in the Lab (C:\4TUNHUBLAB.COM,
 * paths/branch-1) and exported by scripts/export-lab-path.py, which runs
 * the Lab's own engine: every number is the challenge's own, every check
 * carries the band of answers the grader would accept. Nothing here holds
 * a formula or an answer. Edit a lesson in the Lab, then re-run the export.
 *
 * Both languages come from the Lab: the same engine fills the English and the
 * French with the same numbers, so ids, checks, bands and drawings are equal
 * and only the words differ (tests/lesson-french.test.mjs). Where no word is
 * needed, either will do.
 */

export const PATH_ROOT = "/academy/engineering-thinking";

export const lessonPath = (id: string) => `${PATH_ROOT}/${id}`;

/** The Lab's whole lesson, to read, for a lesson that opens on a working part (lib/play). */
export const fullLessonPath = (id: string) => `${lessonPath(id)}/full`;

export type PathCard = {
  id: string;
  kind: "card" | "checkpoint" | "boss";
  number: number | null;
  title: string;
  need: string[];
  able: string[];
  requires: string[];
  /** The bracket steps this card teaches. */
  feeds: string[];
  /** False for what still needs the Lab's checker. */
  open: boolean;
  lessons: { id: string; title: string; minutes: number }[];
};

export type PathLesson = {
  title: string;
  minutes: number;
  card: string;
  /** The Lab's rendered markup, one entry per part of the lesson. */
  steps: string[];
};

type PathWords = {
  title: string;
  tagline: string;
  need: string[];
  able: string[];
  cards: PathCard[];
  lessons: Record<string, PathLesson>;
};

/** The bracket drawing, one `data-piece` per card. It carries no word. */
export const assembly: string = data.assembly;

const words = data as unknown as Record<Locale, PathWords>;

/** The path in one language. */
export const pathIn = (locale: Locale) => words[locale];

export const lessonIds = Object.keys(words.en.lessons);

export function findLesson(id: string, locale: Locale) {
  const path = words[locale];
  const lesson = path.lessons[id];
  if (!lesson) return undefined;
  const card = path.cards.find((c) => c.id === lesson.card)!;
  const index = card.lessons.findIndex((l) => l.id === id);
  const order = path.cards.flatMap((c) => (c.open ? c.lessons.map((l) => l.id) : []));
  const at = order.indexOf(id);
  return {
    id,
    lesson,
    card,
    index,
    prev: order[at - 1] as string | undefined,
    next: order[at + 1] as string | undefined,
  };
}

export const totalMinutes = (card: PathCard) => card.lessons.reduce((m, l) => m + l.minutes, 0);
