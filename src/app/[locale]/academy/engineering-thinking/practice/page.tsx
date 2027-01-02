import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/components/ui/Link";
import { Container } from "@/components/ui/Container";
import { PracticeList } from "@/components/trail/PracticeList";
import { GLYPH } from "@/components/trail/icons";
import { GROUPS, PRACTICE_ROOT, challengePath, summaries } from "@/lib/practice/data";
import { PATH_ROOT } from "@/lib/engineering-thinking";
import { XP } from "@/lib/xp-streak";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { ACADEMY_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";
import "../trail.css";

/**
 * More practice: the challenges beyond the bracket, P001 to P006, kept off
 * the path so the path page stays short. Reached from the button under the
 * path; each challenge comes back here.
 */

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = (await getDictionary(locale)).practice;
  const share = { title: `${t.metaTitle} · ${SITE_NAME}`, description: t.metaDescription };
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: { canonical: `/${locale}${PRACTICE_ROOT}` },
    openGraph: { ...share, type: "website", siteName: SITE_NAME, url: `${SITE_URL}/${locale}${PRACTICE_ROOT}`, images: [ACADEMY_OG_IMAGE] },
    twitter: { card: "summary_large_image", ...share, images: [ACADEMY_OG_IMAGE] },
  };
}

export default async function MorePracticePage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.path.trail;
  const names = summaries(locale);
  const groups = (["calculator", "cad"] as const).map((g) => ({
    title: dict.practice.groups[g].title,
    body: dict.practice.groups[g].body,
    items: GROUPS[g].map((id) => ({
      id,
      title: `${id.slice(0, 4).toUpperCase()} · ${names[id].title}`,
      href: localizeHref(locale, challengePath(id)),
      steps: names[id].steps.length,
    })),
  }));

  return (
    <section className="pt-10 pb-24 sm:pt-14">
      <Container className="max-w-3xl">
        <Link href={localizeHref(locale, `${PATH_ROOT}#trail`)} className="readout transition-colors hover:text-accent">
          ← {dict.path.lesson.back}
        </Link>
        <h1 className="mt-6 text-display-sm text-foreground">{t.more}</h1>
        <p className="mt-3 text-lead text-muted">{t.moreBody}</p>
        <PracticeList
          groups={groups}
          glyph={{ check: GLYPH.check, wrench: GLYPH.wrench }}
          xp={t.xp.replace("{n}", String(XP.practice))}
          t={t}
        />
        <p className="readout mt-10">{t.device}</p>
      </Container>
    </section>
  );
}
