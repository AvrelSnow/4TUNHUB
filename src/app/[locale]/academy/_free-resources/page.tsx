import type { Metadata } from "next";
import { Link } from "@/components/ui/Link";
import { notFound } from "next/navigation";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Group } from "@/components/academy/Group";
import { Keep } from "@/components/ui/Keep";
import { FREE_RESOURCES_PATH, freeResourceGroups } from "@/lib/free-resources";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { ACADEMY_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = (await getDictionary(locale)).freeResources;
  const share = { title: `${t.metaTitle} · ${SITE_NAME}`, description: t.metaDescription };
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: { canonical: `/${locale}${FREE_RESOURCES_PATH}` },
    openGraph: { ...share, type: "website", siteName: SITE_NAME, url: `${SITE_URL}/${locale}${FREE_RESOURCES_PATH}`, images: [ACADEMY_OG_IMAGE] },
    twitter: { card: "summary_large_image", ...share, images: [ACADEMY_OG_IMAGE] },
  };
}

/**
 * A list, not cards (owner, 2026-12-26): one line per place, its subjects in
 * a row that stays under the header, and the SOLIDWORKS offer for students
 * on top.
 */
export default async function FreeResourcesPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.freeResources;

  return (
    <>
      <Container className="pt-8 sm:pt-14">
        <h1 className="text-display-sm text-foreground lg:text-6xl">{t.title}</h1>
        <p className="mt-4 max-w-2xl text-lead text-muted">{t.intro}</p>
      </Container>

      <nav aria-label={t.jump} className="sticky top-18 z-10 mt-5 bg-background py-3">
        <Container>
          <ul className="rail -mx-5 flex gap-2.5 overflow-x-auto px-5 py-0.5 sm:mx-0 sm:px-0.5 lg:flex-wrap">
            {freeResourceGroups.map((g) => (
              <li key={g.key} className="flex-none">
                <a
                  href={`#${g.key}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-foreground ring-1 ring-hairline transition-colors hover:bg-surface"
                >
                  <Keep>{t.groups[g.key].title}</Keep>
                  <span className="font-medium text-muted tabular-nums">{g.items.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <Container className="pt-6 pb-20 sm:pb-28">
        {freeResourceGroups.map((g, gi) => (
          <Group key={g.key} id={g.key} title={t.groups[g.key].title} body={t.groups[g.key].body} chips>
            {gi === 0 && (
              <div className="relative isolate mb-7 grid items-center gap-x-8 gap-y-4 overflow-hidden rounded-2xl bg-surface p-6 sm:grid-cols-[1fr_auto] sm:p-7">
                <div aria-hidden="true" className="atmosphere atmosphere-strong" />
                <div className="relative">
                  <h3 className="text-headline text-foreground">{t.gift.title}</h3>
                  <p className="mt-1 text-foreground">{t.gift.body}</p>
                </div>
                <Button as="a" href={`${localizeHref(locale, "/academy")}#solidworks`} size="lg" className="relative">
                  {t.gift.cta}
                </Button>
              </div>
            )}
            <ul className="divide-y divide-border">
              {g.items.map((r) => {
                const tag = `${t.costs[r.cost]}${r.lang === locale ? "" : ` · ${t.langs[r.lang]}`}`;
                const row = (
                  <>
                    <span>
                      <span className="block leading-snug font-semibold text-foreground decoration-brand-500 decoration-2 underline-offset-4 group-hover:underline">
                        {(locale === "fr" && r.nameFr) || r.name}
                        {!r.internal && <span aria-hidden="true"> ↗</span>}
                      </span>
                      <span className="mt-0.5 block text-sm text-muted">{[r.by, ...(r.facts ?? [])].join(" · ")}</span>
                    </span>
                    <span className="leading-6 text-muted">{locale === "fr" ? r.noteFr : r.note}</span>
                    <span className="text-sm font-semibold text-foreground md:text-right">{tag}</span>
                  </>
                );
                const look = "group grid gap-x-7 gap-y-1.5 py-5 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_7.5rem]";
                return (
                  <li key={r.url}>
                    {r.internal ? (
                      <Link href={localizeHref(locale, r.url)} className={look}>
                        {row}
                      </Link>
                    ) : (
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className={look}>
                        {row}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </Group>
        ))}
        <p className="border-t border-border pt-6 text-muted">
          {t.rule}{" "}
          <ArrowLink href={localizeHref(locale, "/contact")} className="min-h-11">
            {t.contact}
          </ArrowLink>
        </p>
      </Container>
    </>
  );
}
