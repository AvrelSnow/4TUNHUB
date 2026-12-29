import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/components/ui/Link";
import { Container } from "@/components/ui/Container";
import { LessonRunner, ShareCard } from "@/components/LessonRunner";
import { NAME_SLOT, unitCardSvg, unitSteps } from "@/lib/share-card";
import { WARMUP_AFTER } from "@/lib/trail";
import { warmupPath, warmupUnits } from "@/lib/practice/data";
import { PATH_ROOT } from "@/lib/engineering-thinking";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import "../../../lesson.css";

/** The bracket's learn units from the Lab, in the guided path's own runner. */

type Params = { params: Promise<{ locale: string; unit: string }> };

export function generateStaticParams() {
  return warmupUnits("en").map((u) => ({ unit: u.id.replace("warmup-", "") }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, unit } = await params;
  if (!isLocale(locale)) return {};
  const found = warmupUnits(locale).find((u) => u.id === `warmup-${unit}`);
  if (!found) return {};
  const t = (await getDictionary(locale)).practice;
  return {
    title: `${found.title} · ${t.warmup.title}`,
    description: t.metaDescription,
    alternates: { canonical: `/${locale}${warmupPath(found.id)}` },
  };
}

export default async function WarmupPage({ params }: Params) {
  const { locale, unit } = await params;
  if (!isLocale(locale)) notFound();
  const units = warmupUnits(locale);
  const index = units.findIndex((u) => u.id === `warmup-${unit}`);
  if (index < 0) notFound();
  const found = units[index];
  const dict = await getDictionary(locale);
  const t = dict.practice;
  const card = WARMUP_AFTER[found.id];

  return (
    <article className="pt-10 sm:pt-14">
      <Container className="max-w-3xl">
        <Link href={localizeHref(locale, PATH_ROOT)} className="readout transition-colors hover:text-accent">
          ← {dict.path.lesson.back}
        </Link>
        <header className="mt-6 mb-8">
          <p className="eyebrow">{t.warmup.title}</p>
          <h1 className="mt-2 text-display-sm text-foreground">{found.title}</h1>
        </header>
        <LessonRunner
          id={found.id}
          steps={found.steps}
          minutes={found.minutes}
          cardLessons={units.map((u) => u.id)}
          index={index}
          // Warm-ups sit between units on the path now: what comes next is
          // there, not the next warm-up.
          pathHref={localizeHref(locale, `${PATH_ROOT}#trail`)}
          lang={locale}
          t={{
            ...dict.path.lesson,
            back: t.warmup.title,
            done: t.warmup.done,
            cardDone: t.warmup.allDone,
            next: t.warmup.next,
            toPath: dict.path.lesson.toPath,
            check: dict.path.check,
          }}
        />
        <ShareCard
          steps={unitSteps(card)}
          svg={unitCardSvg(card, locale, dict.path.share)}
          slot={NAME_SLOT}
          file={`4tunhub-${card}.png`}
          t={dict.path.share}
        />
      </Container>
    </article>
  );
}
