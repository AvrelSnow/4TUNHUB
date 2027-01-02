import type { Metadata } from "next";
import { Link } from "@/components/ui/Link";
import { notFound } from "next/navigation";
import { ProgressTools } from "@/components/practice/ProgressTools";
import { Bracket, FinalLink, NextUp, UnitPath, type UnitView } from "@/components/trail/CoursePath";
import { Tally } from "@/components/trail/Tally";
import { GLYPH, TOPIC } from "@/components/trail/icons";
import { ArrowLink } from "@/components/ui/ArrowLink";
import {
  BRACKET_ID,
  GROUPS,
  PRACTICE_ROOT,
  challengePath,
  challengeView,
  summaries,
  warmupPath,
  warmupUnits,
} from "@/lib/practice/data";
import { asset } from "@/lib/assets";
import { PATH_ROOT, lessonPath, pathIn } from "@/lib/engineering-thinking";
import { fmt } from "@/lib/fmt";
import { pathPages } from "@/lib/path-pages";
import { PLAY_MINUTES, isPlay } from "@/lib/play/lessons";
import { SHOTS } from "@/lib/play/shots";
import { nb } from "@/lib/play/text";
import { WARMUP_AFTER } from "@/lib/trail";
import { screenCount } from "@/lib/lesson-screens";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { ACADEMY_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

import "./course.css";
import "./trail.css";

type Params = { params: Promise<{ locale: string }> };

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
  const tt = t.trail;
  const path = pathIn(locale);
  const names = summaries(locale);
  const to = (href: string) => localizeHref(locale, href);

  // Each card's lessons, then the warm-up that tests them, then the wall
  // bracket. A warm-up the Lab adds must be placed before it can show.
  const warmups = warmupUnits(locale);
  const cards = path.cards.filter((c) => c.kind === "card" && c.open);
  for (const w of warmups) {
    if (!cards.some((c) => c.id === WARMUP_AFTER[w.id])) {
      throw new Error(`The warm-up "${w.id}" has no place on the trail: add it to WARMUP_AFTER in lib/trail.ts`);
    }
  }
  const boss = { id: BRACKET_ID, kind: "boss" as const, title: names[BRACKET_ID].title, href: to(challengePath(BRACKET_ID)) };
  const units: UnitView[] = [
    ...cards.map((c) => ({
      id: c.id,
      label: fmt(tt.unit, { n: c.number! }),
      title: c.title,
      able: nb(c.able.join(" ")),
      nodes: [
        ...c.lessons.map((l) => {
          const minutes = isPlay(l.id) ? PLAY_MINUTES : l.minutes;
          return {
            id: l.id,
            kind: "lesson" as const,
            title: l.title,
            href: to(lessonPath(l.id)),
            minutes,
            parts: screenCount(l.id, path.lessons[l.id].steps.length),
            icon: TOPIC[l.id] ?? GLYPH.star,
            note: nb(fmt(tt.minutes, { m: minutes })),
          };
        }),
        ...warmups
          .filter((w) => WARMUP_AFTER[w.id] === c.id)
          .map((w) => ({
            id: w.id,
            kind: "warmup" as const,
            title: nb(fmt(tt.practise, { t: w.title })),
            href: to(warmupPath(w.id)),
            minutes: w.minutes,
            parts: w.steps.length,
            icon: null,
            note: nb(fmt(tt.minutes, { m: w.minutes })),
          })),
      ],
    })),
    {
      id: "boss",
      label: tt.final,
      title: boss.title,
      able: tt.own,
      nodes: [
        { ...boss, minutes: 0, parts: names[BRACKET_ID].steps.length, icon: null, note: fmt(tt.steps, { n: names[BRACKET_ID].steps.length }) },
      ],
    },
  ];

  const bracket = challengeView(BRACKET_ID, locale);
  const { m, L } = bracket.params as Record<string, { min: number; max: number }>;
  const more = [...GROUPS.calculator, ...GROUPS.cad].map((id) => ({
    id,
    title: names[id].title,
    href: to(challengePath(id)),
    steps: fmt(tt.steps, { n: names[id].steps.length }),
  }));

  return (
    <div className="course">
      <div className="course-wrap course-top">
        <div>
          <h1 className="text-display-sm text-foreground lg:text-6xl">{t.title}</h1>
          <Tally glyph={{ flame: GLYPH.flame, bolt: GLYPH.bolt }} t={t.courses} />
        </div>
        <NextUp
          pages={pathPages(locale)}
          lead={t.intro}
          needs={t.needs}
          start={dict.board.start}
          allReadHref={boss.href}
          board={dict.board}
        />
      </div>

      <div className="course-wrap">
        <UnitPath units={units} glyph={{ wrench: GLYPH.wrench, bracket: GLYPH.bracket }} t={tt} />
        <Bracket
          shot={SHOTS.br5}
          lessons={cards.map((c) => c.lessons.map((l) => l.id))}
          values={[
            ["245 N", "? N"],
            ["110 MPa", "? MPa"],
            // Strong enough at 8 mm; unit 4 finds that it bends too much.
            ["30 × 8 mm", "30 × ? mm", "30 × 12 mm"],
            [tt.bracket.sag, "? mm"],
            ["440 mm", "440 mm"],
          ]}
          facts={tt.bracket.facts.map(([q, a]) => [nb(q), nb(a)])}
          t={tt.bracket}
        />

        <section className="course-own on-dark">
          <div>
            <h2 className="text-display-sm">{nb(tt.own)}</h2>
            <p className="soft">{nb(fmt(tt.ownBody, { m0: m.min, m1: m.max, l0: L.min, l1: L.max }))}</p>
            <p className="soft">{nb(tt.ownTest)}</p>
            <FinalLink nodes={units.flatMap((u) => u.nodes.map(({ id, kind }) => ({ id, kind })))} id={BRACKET_ID} href={boss.href} t={tt} />
          </div>
          <ol>
            {bracket.steps.map((s, i) => (
              <li key={s.id}>
                <b>{i + 1}</b>
                {/* The titles carry their own number ("3 · The allowable stress"). */}
                <span>{bracket.strings.step[s.id].replace(/^\d+ · /, "")}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="course-more">
          <section>
            <h2 className="text-display-sm text-foreground">{tt.more}</h2>
            <p className="mt-3 text-muted">{nb(tt.moreBody)}</p>
            <div className="course-list">
              {more.map((c) => (
                <Link key={c.id} href={c.href}>
                  <span>{c.title}</span>
                  <span>{c.steps}</span>
                </Link>
              ))}
            </div>
            <ArrowLink href={to(PRACTICE_ROOT)} className="mt-3 min-h-11">
              {tt.moreAll}
            </ArrowLink>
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
          </section>
          <div className="grid gap-5">
            <section className="course-machine">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/images/school/m3.webp")} alt="" width={985} height={636} loading="lazy" decoding="async" />
              <h2 className="text-headline text-foreground">{tt.machine}</h2>
              <p className="mt-2 text-muted">{tt.machineBody}</p>
              <ArrowLink href={to("/academy/learn")} className="mt-3 min-h-11">
                {tt.machineCta}
              </ArrowLink>
            </section>
            <ProgressTools t={dict.board.keep} />
          </div>
        </div>
      </div>
    </div>
  );
}
