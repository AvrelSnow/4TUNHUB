import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { PageHero } from "@/components/ui/PageHero";
import { Chevron } from "@/components/ui/ArrowLink";
import { CATALOG, machines, products } from "@/lib/catalog";
import { cartWords, packs } from "@/lib/packs";
import { Price } from "@/components/cart/Price";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = (await getDictionary(locale)).catalog;
  return { title: t.title, description: t.intro, alternates: { canonical: `/${locale}${CATALOG}` } };
}

/** Our machines, then our resources to come (ebooks included), every item on the same white ground. */
export default async function CatalogPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.catalog;

  return (
    <>
      <PageHero title={t.title} intro={t.intro} className="pb-10 sm:pb-14" />

      <section aria-labelledby="machines" className="bg-surface py-16 sm:py-20">
        <Container>
          <h2 id="machines" className="text-display-sm text-foreground">{t.machines}</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {machines.map((m) => {
              const product = m.product ? products[m.product] : undefined;
              // A page with its own security rules needs a full page load.
              const Anchor = m.document ? "a" : Link;
              return (
                <li key={m.project} className="lift-zone">
                  <Anchor href={localizeHref(locale, m.href)} className="lift group flex h-full flex-col overflow-hidden rounded-3xl bg-surface-2 [--lift:4px]">
                    <Media src={m.image} alt="" responsive sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3] bg-transparent" imgClassName="object-contain p-4" />
                    <div className="flex flex-1 flex-col p-7 pt-3">
                      <h3 className="text-headline text-foreground">{dict.projects.items[m.project].title}</h3>
                      <p className="mt-2 text-muted">{product ? t.machineKind : t.soon}</p>
                      {product && (
                        <p className="figure mt-2 text-lead">
                          <Price pack={packs[product.sku]} locale={locale} t={cartWords[locale]} />
                        </p>
                      )}
                      <span className="mt-auto inline-flex items-center gap-1 self-start pt-5 font-semibold text-foreground underline decoration-brand-500 decoration-2 underline-offset-4">
                        {product ? dict.home.learnMore : m.document ? t.see3d : t.seeProject}
                        <Chevron />
                      </span>
                    </div>
                  </Anchor>
                </li>
              );
            })}
          </ul>

          <h2 className="mt-16 text-display-sm text-foreground sm:mt-20">{t.resources}</h2>
          <div className="mt-8 grid items-center gap-x-5 overflow-hidden rounded-3xl bg-surface-2 sm:grid-cols-2 lg:grid-cols-3">
            {/* Blank covers: no title is announced before its book exists. */}
            <div aria-hidden="true" className="relative flex h-64 items-center justify-center">
              <span className="absolute h-44 w-32 -translate-x-10 -rotate-6 rounded-lg bg-brand-500" />
              <span className="absolute h-44 w-32 translate-x-10 rotate-6 rounded-lg bg-ink-100" />
              <span className="relative flex h-48 w-36 items-center justify-center rounded-lg border border-border bg-background shadow-e2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/4tunhub-logo.svg" alt="" className="h-7" />
              </span>
            </div>
            <div className="p-7 pt-0 sm:py-10 lg:col-span-2">
              <h3 className="text-headline text-foreground">{t.resource.title}</h3>
              <p className="mt-2 text-muted">{t.soon}</p>
              <p className="mt-4 max-w-xl text-muted">{t.resource.body}</p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
