import type { Metadata } from "next";
import { Link } from "@/components/ui/Link";
import { notFound } from "next/navigation";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Group } from "@/components/academy/Group";
import { Keep } from "@/components/ui/Keep";
import { Length } from "@/components/ui/Length";
import { Media } from "@/components/ui/Media";
import { fmt } from "@/lib/fmt";
import { LIBRARY_PATH, episodePath, episodes, filesFor, series } from "@/lib/lsdyna";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { ACADEMY_OG_IMAGE, SITE_NAME, SITE_URL, YOUTUBE_URL } from "@/lib/site";
import { asset } from "@/lib/assets";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  const t = dict.library;
  const share = { title: `${t.metaTitle} · ${SITE_NAME}`, description: t.metaDescription };
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: { canonical: `/${locale}${LIBRARY_PATH}` },
    openGraph: { ...share, type: "website", siteName: SITE_NAME, url: `${SITE_URL}/${locale}${LIBRARY_PATH}`, images: [ACADEMY_OG_IMAGE] },
    twitter: { card: "summary_large_image", ...share, images: [ACADEMY_OG_IMAGE] },
  };
}

/**
 * Every video by its picture, in the order to take them (owner, 2026-12-26).
 * The pictures are our own copies, so YouTube learns nothing until someone
 * plays one.
 */
export default async function LibraryPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.library;

  return (
    <>
      <Container className="pt-8 pb-10 sm:pt-14">
        <h1 className="max-w-4xl text-display-sm text-foreground lg:text-6xl">{t.title}</h1>
        <p className="mt-4 max-w-2xl text-lead text-muted">
          <Keep>{t.intro}</Keep>
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Button as="a" href={localizeHref(locale, episodePath(episodes[0].slug))} size="lg">
            {t.startHere}
          </Button>
          <ArrowLink href={YOUTUBE_URL} external className="min-h-11">
            {t.subscribe}
          </ArrowLink>
        </div>
      </Container>

      <Container className="pb-16 sm:pb-24">
        {series.map((s) => {
          const list = episodes.filter((e) => e.series === s.key);
          const copy = t.series[s.key];
          return (
            <Group
              key={s.key}
              id={s.key}
              title={copy.title}
              body={copy.body}
              note={fmt(dict.academy.videos.count, { n: list.length })}
            >
              <ol className="grid gap-x-5 gap-y-8 sm:grid-cols-2">
                {list.map((e) => (
                  <li key={e.slug}>
                    <Link href={localizeHref(locale, episodePath(e.slug))} className="group block">
                      <span className="relative block">
                        <Media src={asset(`/images/youtube/${e.slug}.webp`)} alt="" className="aspect-video rounded-2xl" />
                        {e.length && <Length>{e.length}</Length>}
                      </span>
                      <h3 className="mt-3.5 leading-snug font-semibold text-foreground decoration-brand-500 decoration-2 underline-offset-4 group-hover:underline">
                        {episodes.indexOf(e) + 1}. <Keep>{e.title}</Keep>
                      </h3>
                      {filesFor(e).length > 0 && <p className="mt-1 text-sm text-muted">{t.withFiles}</p>}
                    </Link>
                  </li>
                ))}
              </ol>
            </Group>
          );
        })}
      </Container>
    </>
  );
}
