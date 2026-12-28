import { pathIn, lessonPath } from "@/lib/engineering-thinking";
import { challengeIds, challengePath, summaries, warmupPath, warmupUnits } from "@/lib/practice/data";
import { screenCount } from "@/lib/lesson-screens";
import type { Locale } from "@/lib/i18n/config";
import { localizeHref } from "@/lib/i18n/routing";
import type { PathPages } from "@/lib/resume";

/**
 * What the browser needs to send a learner back to their place: titles,
 * addresses and part counts, nothing of the lessons themselves. Import from
 * the server only.
 */
export function pathPages(locale: Locale): PathPages {
  const path = pathIn(locale);
  const names = summaries(locale);
  return {
    lessons: path.cards.flatMap((c) =>
      c.open
        ? c.lessons.map((l) => ({
            id: l.id,
            title: l.title,
            href: localizeHref(locale, lessonPath(l.id)),
            parts: screenCount(l.id, path.lessons[l.id].steps.length),
          }))
        : [],
    ),
    warmups: Object.fromEntries(
      warmupUnits(locale).map((u) => [
        u.id,
        { title: u.title, href: localizeHref(locale, warmupPath(u.id)), parts: u.steps.length },
      ]),
    ),
    challenges: Object.fromEntries(
      challengeIds.map((id) => [id, { title: names[id].title, href: localizeHref(locale, challengePath(id)) }]),
    ),
  };
}

/**
 * The first-visit question ("an 18 kg motor hangs from a hook") restates a
 * check of the first lesson, and takes the band of answers from it.
 */
export function firstQuestion() {
  const id = "kilogram_faded";
  const found = pathIn("en").lessons.kilogram.steps
    .join("")
    .match(new RegExp(`data-check="${id}" data-lo="([^"]+)" data-hi="([^"]+)"`));
  if (!found) throw new Error(`The first-visit question's check "${id}" is gone from the first lesson`);
  return { id, lo: Number(found[1]), hi: Number(found[2]) };
}
