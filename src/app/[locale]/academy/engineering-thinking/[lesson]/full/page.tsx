import type { Metadata } from "next";
import { Link } from "@/components/ui/Link";
import { notFound } from "next/navigation";
import { LessonRunner } from "@/components/LessonRunner";
import { Container } from "@/components/ui/Container";
import { findLesson, fullLessonPath, lessonPath } from "@/lib/engineering-thinking";
import { fmt } from "@/lib/fmt";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { PLAY_IDS, isPlay } from "@/lib/play/lessons";
import { ACADEMY_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";
import "../../lesson.css";

/**
 * The Lab's whole lesson on one page, for the lessons that open on a working
 * part: the formula, where it comes from, the trap, the worked example and
 * its exercises. Reading it is not a step of the path, so it earns nothing
 * and moves nobody.
 */

type Params = { params: Promise<{ locale: string; lesson: string }> };

export const generateStaticParams = () => PLAY_IDS.map((lesson) => ({ lesson }));
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, lesson: id } = await params;
  if (!isLocale(locale) || !isPlay(id)) return {};
  const found = findLesson(id, locale);
  if (!found) return {};
  const t = (await getDictionary(locale)).path;
  const title = `${found.lesson.title} · ${t.play.fullTitle}`;
  const path = `/${locale}${fullLessonPath(id)}`;
  const share = { title: `${title} · ${SITE_NAME}`, description: t.metaDescription };
  return {
    title,
    description: t.metaDescription,
    alternates: { canonical: path },
    openGraph: { ...share, type: "article", siteName: SITE_NAME, url: `${SITE_URL}${path}`, images: [ACADEMY_OG_IMAGE] },
    twitter: { card: "summary_large_image", ...share, images: [ACADEMY_OG_IMAGE] },
  };
}

export default async function FullLessonPage({ params }: Params) {
  const { locale, lesson: id } = await params;
  if (!isLocale(locale) || !isPlay(id)) notFound();
  const found = findLesson(id, locale);
  if (!found) notFound();
  const t = (await getDictionary(locale)).path;
  const { lesson, card, index } = found;
  const back = localizeHref(locale, lessonPath(id));

  return (
    <article className="pt-10 pb-20 sm:pt-14">
      <Container className="max-w-3xl">
        <Link href={back} className="readout transition-colors hover:text-accent">
          ← {t.play.fullBack}
        </Link>
        <header className="mt-6 mb-8">
          <p className="eyebrow">
            {fmt(t.trail.unit, { n: card.number ?? "" })} · {t.play.fullTitle}
          </p>
          <h1 className="mt-2 text-display-sm text-foreground">{lesson.title}</h1>
        </header>
        <LessonRunner
          reading
          id={id}
          steps={lesson.steps}
          minutes={lesson.minutes}
          cardLessons={card.lessons.map((l) => l.id)}
          index={index}
          pathHref={back}
          lang={locale}
          t={{ ...t.lesson, check: t.check }}
        />
      </Container>
    </article>
  );
}
