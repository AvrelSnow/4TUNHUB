import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { LessonPlayer, LessonRunner, PlayLesson, ShareCard } from "@/components/LessonRunner";
import { GLYPH } from "@/components/trail/icons";
import { SCREENS } from "@/lib/lesson-screens";
import { playFigures } from "@/lib/play/figures";
import { isPlay, playLesson } from "@/lib/play/lessons";
import { NAME_SLOT, unitCardSvg, unitSteps } from "@/lib/share-card";
import { WARMUP_AFTER } from "@/lib/trail";
import { warmupPath } from "@/lib/practice/data";
import { PATH_ROOT, findLesson, fullLessonPath, lessonIds, lessonPath } from "@/lib/engineering-thinking";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { ACADEMY_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";
import "../lesson.css";
import "../play.css";

type Params = { params: Promise<{ locale: string; lesson: string }> };

export function generateStaticParams() {
  return lessonIds.map((lesson) => ({ lesson }));
}

// Every lesson is known at build time; anything else is a 404.
export const dynamicParams = false;

const fmt = (text: string, vars: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (m, k: string) => (vars[k] != null ? String(vars[k]) : m));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, lesson: id } = await params;
  if (!isLocale(locale)) return {};
  const found = findLesson(id, locale);
  if (!found) return {};
  const dict = await getDictionary(locale);
  const title = `${found.lesson.title} · ${dict.path.title}`;
  const share = { title: `${title} · ${SITE_NAME}`, description: dict.path.metaDescription };
  return {
    title,
    description: dict.path.metaDescription,
    alternates: { canonical: `/${locale}${lessonPath(id)}` },
    openGraph: { ...share, type: "article", siteName: SITE_NAME, url: `${SITE_URL}/${locale}${lessonPath(id)}`, images: [ACADEMY_OG_IMAGE] },
    twitter: { card: "summary_large_image", ...share, images: [ACADEMY_OG_IMAGE] },
  };
}

export default async function LessonPage({ params }: Params) {
  const { locale, lesson: id } = await params;
  if (!isLocale(locale)) notFound();
  const found = findLesson(id, locale);
  if (!found) notFound();
  const dict = await getDictionary(locale);
  const t = dict.path;
  const { lesson, card, index, next } = found;
  const nextInCard = card.lessons[index + 1]?.id;
  // Inside a card the next lesson; at its end the warm-up that tests the
  // card, if there is one, then the next card's first lesson.
  const warmup = nextInCard ? undefined : Object.keys(WARMUP_AFTER).find((w) => WARMUP_AFTER[w] === card.id);
  const nextHref = warmup
    ? localizeHref(locale, warmupPath(warmup))
    : nextInCard || next
      ? localizeHref(locale, lessonPath((nextInCard ?? next)!))
      : undefined;
  const nextLabel = warmup ? t.player.toWarmup : t.lesson.next;
  const pathHref = localizeHref(locale, `${PATH_ROOT}#trail`);
  const ends = SCREENS[id];
  const shareCard = !nextInCard && (
    <ShareCard
      steps={unitSteps(card.id)}
      svg={unitCardSvg(card.id, locale, t.share)}
      slot={NAME_SLOT}
      file={`4tunhub-${card.id}.png`}
      t={t.share}
    />
  );

  if (isPlay(id)) {
    const fullHref = localizeHref(locale, fullLessonPath(id));
    return (
      <article id="play-lesson">
        <PlayLesson
          id={id}
          lesson={playLesson(id, locale)}
          figures={playFigures(id, locale)}
          labParts={lesson.steps.length}
          nextHref={nextHref}
          nextLabel={nextLabel}
          pathHref={pathHref}
          fullHref={fullHref}
          lang={locale}
          glyph={GLYPH.bolt}
          t={{
            ...t.play,
            close: t.player.close,
            progress: t.player.progress,
            xpNow: t.player.xpNow,
            review: t.player.review,
            part: t.lesson.part,
            toPath: t.lesson.toPath,
            check: t.check,
          }}
        />
        <noscript>
          <p className="play-noscript">
            {t.play.noscript} <a href={fullHref}>{t.play.full}</a>
          </p>
        </noscript>
        {shareCard && <Container className="play-share max-w-3xl pb-16">{shareCard}</Container>}
      </article>
    );
  }

  return (
    <article className="pt-10 sm:pt-14">
      <Container className="max-w-3xl">
        <Link href={localizeHref(locale, PATH_ROOT)} className="readout transition-colors hover:text-accent">
          ← {t.lesson.back}
        </Link>

        <header className="mt-6 mb-8 flex items-start gap-4">
          <span
            aria-hidden="true"
            className="mt-1 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-hairline bg-surface text-lg font-extrabold tracking-tight text-foreground"
          >
            {card.number}.{index + 1}
          </span>
          <div className="min-w-0">
            <p className="eyebrow">
              {fmt(t.lesson.head, { c: card.number ?? "", i: index + 1, t: card.lessons.length, m: lesson.minutes })}
            </p>
            <h1 className="mt-2 text-display-sm text-foreground">{lesson.title}</h1>
          </div>
        </header>

        {ends ? (
          <LessonPlayer
            id={id}
            steps={lesson.steps}
            ends={ends}
            nextHref={nextHref}
            nextLabel={nextLabel}
            teaser={warmup ? undefined : t.player.teasers[nextInCard ?? next ?? ""]}
            pathHref={pathHref}
            lang={locale}
            glyph={{ bolt: GLYPH.bolt, flame: GLYPH.flame }}
            t={{ ...t.player, check: t.check, part: t.lesson.part, toPath: t.lesson.toPath, next: t.lesson.next }}
          />
        ) : (
        <LessonRunner
          id={id}
          steps={lesson.steps}
          minutes={lesson.minutes}
          cardLessons={card.lessons.map((l) => l.id)}
          index={index}
          nextHref={nextHref}
          pathHref={localizeHref(locale, PATH_ROOT)}
          lang={locale}
          t={{ ...t.lesson, check: t.check }}
        />
        )}
        {shareCard}
      </Container>
    </article>
  );
}
