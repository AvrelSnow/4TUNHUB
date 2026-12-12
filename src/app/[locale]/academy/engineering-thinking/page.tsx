import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { HomeBoard } from "@/components/practice/HomeBoard";
import { ProgressTools } from "@/components/practice/ProgressTools";
import { CourseBar } from "@/components/trail/CourseBar";
import { Trail, type TrailUnitView } from "@/components/trail/Trail";
import { COURSE, GLYPH, TOPIC } from "@/components/trail/icons";
import {
  BRACKET_ID,
  GROUPS,
  PRACTICE_ROOT,
  challengeIds,
  challengePath,
  summaries,
  warmupPath,
  warmupUnits,
} from "@/lib/practice/data";
import { PATH_ROOT, lessonPath, path } from "@/lib/engineering-thinking";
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

/** The band a typed-number check accepts, from the lesson that asks it. */
function band(lesson: string, id: string) {
  const found = path.lessons[lesson].steps
    .join("")
    .match(new RegExp(`data-check="${id}" data-lo="([^"]+)" data-hi="([^"]+)"`));
  if (!found) throw new Error(`The first-visit question's check "${id}" is gone from the lesson "${lesson}"`);
  return { id, lo: Number(found[1]), hi: Number(found[2]) };
}

// The home board's first-visit question restates this check: an 18 kg mass.
const TASTER = { lesson: "kilogram", check: "kilogram_faded" };

const fmt = (text: string, vars: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (m, k: string) => (vars[k] != null ? String(vars[k]) : m));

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
  const hrefs = Object.fromEntries(
    path.cards.flatMap((c) => c.lessons.map((l) => [l.id, localizeHref(locale, lessonPath(l.id))])),
  );
  // The route's own needs and outcomes come from the Lab, in English; the
  // French page leads with its own tagline and intro instead.
  const english = locale === "en";

  const lessons = path.cards.flatMap((c) =>
    c.open
      ? c.lessons.map((l) => ({
          id: l.id,
          title: l.title,
          href: hrefs[l.id],
          parts: screenCount(l.id, path.lessons[l.id].steps.length),
        }))
      : [],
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
      title: t.cards[c.id]?.title ?? c.title,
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
      title: t.cards.boss?.title ?? boss?.title ?? names[BRACKET_ID].title,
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
    <section className="pt-12 pb-24 sm:pt-16">
      <Container className="max-w-3xl">
        <CourseBar
          courses={[
            { id: "et", icon: COURSE.et, open: true },
            { id: "gdt", icon: COURSE.gdt, open: false },
            { id: "sw", icon: COURSE.sw, open: false },
          ]}
          glyph={{ flame: GLYPH.flame, bolt: GLYPH.bolt }}
          t={t.courses}
        />
        <div className="mb-10">
          <HomeBoard
            lessons={lessons}
            warmups={Object.fromEntries(
              warmupUnits(locale).map((u) => [
                u.id,
                { title: u.title, href: localizeHref(locale, warmupPath(u.id)), parts: u.steps.length },
              ]),
            )}
            challenges={Object.fromEntries(
              challengeIds.map((id) => [
                id,
                { title: names[id].title, href: localizeHref(locale, challengePath(id)) },
              ]),
            )}
            cards={markCards}
            bracketId={BRACKET_ID}
            allReadHref="#trail"
            assembly={path.assembly}
            taster={band(TASTER.lesson, TASTER.check)}
            lang={locale}
            t={dict.board}
            check={dict.path.check}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="eyebrow">{t.eyebrow}</p>
          <Badge variant="amber">{t.free}</Badge>
        </div>
        <h1 className="mt-3 text-display-sm text-foreground">{t.title}</h1>
        <p className="mt-3 text-lead text-foreground">{t.tagline}</p>
        <p className="mt-4 text-lead text-muted">{t.intro}</p>
        {t.languageNote && <p className="readout mt-3">{t.languageNote}</p>}
        <p className="readout mt-1">{tt.device}</p>

        {english && (
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              { title: t.need, items: path.need },
              { title: t.able, items: path.able },
            ].map((b) => (
              <div key={b.title} className="rounded-2xl bg-surface p-5">
                <h2 className="text-sm font-semibold text-muted">{b.title}</h2>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-foreground">
                  {b.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10">
          <Trail
            units={units}
            layout={placed}
            full={route(placed.nodes)}
            bossBody={t.bossBody}
            glyph={{ check: GLYPH.check, lock: GLYPH.lock, wrench: GLYPH.wrench, bracket: GLYPH.bracket }}
            t={tt}
          />
        </div>

        <Link href={localizeHref(locale, PRACTICE_ROOT)} className="trail-extra mt-8">
          <span className="xn">{GLYPH.wrench}</span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-foreground">{tt.more}</span>
            <span className="readout">{fmt(tt.challenges, { n: GROUPS.calculator.length + GROUPS.cad.length })}</span>
          </span>
          <span aria-hidden="true" className="text-xl text-muted">→</span>
        </Link>
        <ProgressTools t={dict.board.keep} />
      </Container>
    </section>
  );
}
