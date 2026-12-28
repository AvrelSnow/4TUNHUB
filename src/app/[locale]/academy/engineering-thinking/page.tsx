import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { HomeBoard } from "@/components/practice/HomeBoard";
import { ProgressTools } from "@/components/practice/ProgressTools";
import { Tally } from "@/components/trail/Tally";
import { Trail, type TrailUnitView } from "@/components/trail/Trail";
import { GLYPH, TOPIC } from "@/components/trail/icons";
import {
  BRACKET_ID,
  GROUPS,
  PRACTICE_ROOT,
  challengePath,
  summaries,
  warmupPath,
  warmupUnits,
} from "@/lib/practice/data";
import { PATH_ROOT, assembly, lessonPath, pathIn } from "@/lib/engineering-thinking";
import { fmt } from "@/lib/fmt";
import { firstQuestion, pathPages } from "@/lib/path-pages";
import { WARMUP_AFTER, layout, route } from "@/lib/trail";
import { screenCount } from "@/lib/lesson-screens";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { ACADEMY_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

import "./alive.css";
import "./trail.css";

type Params = { params: Promise<{ locale: string }> };

/** The check ids in a lesson's markup. */
const checksIn = (steps: string[]) =>
  Array.from(steps.join("").matchAll(/data-check="([^"]+)"/g), (m) => m[1]);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  const t = dict.path;
  const share = { title: `${t.metaTitle} · ${SITE_NAME}`, description: t.metaDescription };
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: { canonical: `/${locale}${PATH_ROOT}` },
    openGraph: { ...share, type: "website", siteName: SITE_NAME, url: `${SITE_URL}/${locale}${PATH_ROOT}`, images: [ACADEMY_OG_IMAGE] },
    twitter: { card: "summary_large_image", ...share, images: [ACADEMY_OG_IMAGE] },
  };
}

export default async function PathPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.path;
  const path = pathIn(locale);
  const hrefs = Object.fromEntries(
    path.cards.flatMap((c) => c.lessons.map((l) => [l.id, localizeHref(locale, lessonPath(l.id))])),
  );

  const markCards = path.cards
    .filter((c) => c.kind === "card")
    .map((c) => ({
      id: c.id,
      number: c.number!,
      feeds: c.feeds,
      lessons: c.lessons.map((l) => ({ id: l.id, checks: checksIn(path.lessons[l.id].steps) })),
    }));
  const names = summaries(locale);

  // The trail: each card's lessons, then the warm-up that tests them, then
  // the bracket. A warm-up the Lab adds must be placed before it can show.
  const tt = t.trail;
  const warmups = warmupUnits(locale);
  const cards = path.cards.filter((c) => c.kind === "card" && c.open);
  for (const w of warmups) {
    if (!cards.some((c) => c.id === WARMUP_AFTER[w.id])) {
      throw new Error(`The warm-up "${w.id}" has no place on the trail: add it to WARMUP_AFTER in lib/trail.ts`);
    }
  }
  const boss = path.cards.find((c) => c.kind === "boss");
  const units: TrailUnitView[] = [
    ...cards.map((c, i) => ({
      id: c.id,
      label: `${fmt(tt.unit, { n: c.number! })} · ${c.lessons.length === 1 ? tt.oneLesson : fmt(tt.lessons, { n: c.lessons.length })}`,
      title: c.title,
      dark: i % 2 === 1,
      nodes: [
        ...c.lessons.map((l) => ({
          id: l.id,
          kind: "lesson" as const,
          title: l.title,
          href: hrefs[l.id],
          minutes: l.minutes,
          parts: screenCount(l.id, path.lessons[l.id].steps.length),
          icon: TOPIC[l.id] ?? GLYPH.star,
        })),
        ...warmups
          .filter((w) => WARMUP_AFTER[w.id] === c.id)
          .map((w) => ({
            id: w.id,
            kind: "warmup" as const,
            title: w.title,
            href: localizeHref(locale, warmupPath(w.id)),
            minutes: w.minutes,
            parts: w.steps.length,
            icon: null,
          })),
      ],
    })),
    {
      id: "boss",
      label: tt.final,
      title: boss?.title ?? names[BRACKET_ID].title,
      dark: true,
      nodes: [
        {
          id: BRACKET_ID,
          kind: "boss" as const,
          title: names[BRACKET_ID].title,
          href: localizeHref(locale, challengePath(BRACKET_ID)),
          minutes: 0,
          parts: names[BRACKET_ID].steps.length,
          icon: null,
        },
      ],
    },
  ];
  const placed = layout(units);
  return (
    <section className="pt-8 pb-20 sm:pt-12 sm:pb-28">
      <Container>
        {/* What to do now on the left, the whole path in its window on the
            right; on a phone, one after the other. */}
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-16">
          <div className="lg:sticky lg:top-24">
            <h1 className="text-display-sm text-foreground">{t.title}</h1>
            <Tally glyph={{ flame: GLYPH.flame, bolt: GLYPH.bolt }} t={t.courses} />
            <p className="mt-3 max-w-xl text-lead text-muted">{t.intro}</p>
            <div className="mt-6">
              <HomeBoard
                pages={pathPages(locale)}
                cards={markCards}
                bracketId={BRACKET_ID}
                allReadHref="#trail"
                assembly={assembly}
                question={firstQuestion()}
                lang={locale}
                t={dict.board}
                check={dict.path.check}
              />
            </div>
            <div className="mt-6 divide-y divide-border border-y border-border">
              {[
                { title: t.need, items: path.need },
                { title: t.able, items: path.able },
              ].map((b) => (
                <details key={b.title} className="fold">
                  <summary>{b.title}</summary>
                  <ul className="list-disc space-y-1.5 pb-5 pl-5 text-muted">
                    {b.items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
          <Trail
            units={units}
            layout={placed}
            full={route(placed.nodes)}
            bossBody={t.bossBody}
            glyph={{ check: GLYPH.check, lock: GLYPH.lock, wrench: GLYPH.wrench, bracket: GLYPH.bracket }}
            t={tt}
          />
        </div>

        <div className="mt-14 grid gap-5 sm:mt-20 lg:grid-cols-3">
          <div className="rounded-2xl bg-surface p-6 sm:p-7">
            <h2 className="text-headline text-foreground">{tt.more}</h2>
            <p className="mt-2 text-muted">{tt.moreBody}</p>
            <ArrowLink href={localizeHref(locale, PRACTICE_ROOT)} className="mt-3 min-h-11">
              {fmt(tt.challenges, { n: GROUPS.calculator.length + GROUPS.cad.length })}
            </ArrowLink>
          </div>
          <ProgressTools t={dict.board.keep} />
          <div className="rounded-2xl bg-surface p-6 sm:p-7">
            <h2 className="text-headline text-foreground">{t.courses.othersTitle}</h2>
            <p className="mt-2 text-muted">{t.courses.othersBody}</p>
            <ArrowLink href={localizeHref(locale, "/waitlist?track=academy")} className="mt-3 min-h-11">
              {t.courses.othersCta}
            </ArrowLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
