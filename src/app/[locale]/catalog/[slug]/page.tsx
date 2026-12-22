import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { AddToCart } from "@/components/cart/AddToCart";
import { ProductGallery } from "@/components/catalog/ProductGallery";
import { CATALOG, partNames, productPath, products } from "@/lib/catalog";
import { cartWords, packs } from "@/lib/packs";
import { Price } from "@/components/cart/Price";
import { projectDetailPath } from "@/lib/projects";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";

type Params = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const copy = (await getDictionary(locale)).catalog.items[slug];
  if (!copy) return {};
  return { title: copy.name, description: copy.lead, alternates: { canonical: `/${locale}${productPath(slug)}` } };
}

/** One product: what it looks like, what it costs, what the pack holds. */
export default async function ProductPage({ params }: Params) {
  const { locale, slug } = await params;
  const product = products[slug];
  if (!isLocale(locale) || !product) notFound();
  const dict = await getDictionary(locale);
  const t = dict.catalog.product;
  const copy = dict.catalog.items[slug];
  const figures = [...(product.newDesign ? [] : dict.projects.items[product.project].facts), ...copy.figures];

  return (
    <>
      <section className="pb-20 pt-10 sm:pb-28 sm:pt-14">
        <Container>
          <ArrowLink href={localizeHref(locale, CATALOG)} className="min-h-11 items-center">{t.back}</ArrowLink>
          <div className="mt-4 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-14">
            <ProductGallery
              title={copy.name}
              model={product.model}
              film={product.film}
              pictures={product.pictures.map((src, i) => ({ src, alt: copy.pictures[i] }))}
              names={partNames[slug][locale]}
              words={dict.catalog.gallery}
            />
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h1 className="text-display-sm text-foreground">{copy.name}</h1>
              <p className="mt-4 text-lead text-muted">{copy.lead}</p>
              {copy.note && <p className="mt-4 text-foreground">{copy.note}</p>}
              <p className="figure mt-8 text-headline">
                <Price pack={packs[product.sku]} locale={locale} t={cartWords[locale]} />
              </p>
              <p className="mt-1 text-muted">{t.onePayment}</p>
              <AddToCart sku={product.sku} t={cartWords[locale]} />
              <p className="mt-5 border-t border-border pt-5 text-sm text-muted">{t.beforePay}</p>
              <ArrowLink href={localizeHref(locale, projectDetailPath(product.project))} className="mt-5">{t.project}</ArrowLink>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
            <div>
              <h2 className="text-display-sm text-foreground">{t.filesTitle}</h2>
              <ul className="mt-8 divide-y divide-border border-y border-border">
                {copy.files.map(({ name, format, free }) => (
                  <li key={name} className="flex min-h-16 items-center justify-between gap-4 py-3">
                    <span>
                      <span className="block font-semibold text-foreground">{name}</span>
                      <span className="block text-sm text-muted">{format}</span>
                    </span>
                    {free ? (
                      <span className="text-right text-sm font-semibold text-accent">{t.sample}</span>
                    ) : (
                      <svg viewBox="0 0 20 20" role="img" aria-label={t.locked} className="h-5 w-5 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="4" y="9" width="12" height="8" rx="2" />
                        <path d="M7 9V6.5a3 3 0 0 1 6 0V9" />
                      </svg>
                    )}
                  </li>
                ))}
              </ul>
              <h3 className="mt-10 text-headline text-foreground">{t.programsTitle}</h3>
              <ul className="mt-4 space-y-2 text-muted">
                {copy.programs.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="text-display-sm text-foreground">{t.figuresTitle}</h2>
              <dl className="mt-8 divide-y divide-border border-y border-border">
                {figures.map(({ label, value }) => (
                  <div key={label} className="flex min-h-16 items-center justify-between gap-4 py-3">
                    <dt className="text-muted">{label}</dt>
                    <dd className="figure text-right font-semibold text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <CtaPanel
        title={t.ctaTitle}
        subtitle={t.ctaBody}
        primary={{ label: t.cta, href: localizeHref(locale, "/contact") }}
        secondary={{ label: t.others, href: localizeHref(locale, CATALOG) }}
      />
    </>
  );
}
