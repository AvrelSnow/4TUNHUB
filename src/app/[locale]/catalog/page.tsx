import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/components/ui/Link";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { KeepPosted } from "@/components/KeepPosted";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Media } from "@/components/ui/Media";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Chevron } from "@/components/ui/ArrowLink";
import { Ebooks } from "@/components/catalog/Ebooks";
import { MachinePeek } from "@/components/catalog/MachinePeek";
import { CATALOG, machines, products } from "@/lib/catalog";
import { machines3d } from "@/lib/machines-3d";
import { cartWords, packs } from "@/lib/packs";
import { Price } from "@/components/cart/Price";
import { cn } from "@/lib/cn";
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

/**
 * The packs that have a price, large and side by side; then the machines still
 * to come, one wide quiet card each; then the resources to come, ebooks
 * included (owner, 2026-12-24 and 28). A machine moves up on its own once it has a `product`.
 */
export default async function CatalogPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.catalog;

  return (
    <>
      <PageHero title={t.title} intro={t.intro} className="pb-0 sm:pt-16 sm:pb-0">
        <p className="mt-3 animate-fade-up text-center text-muted [animation-delay:120ms]">{t.payment}</p>
      </PageHero>

      <section aria-labelledby="machines" className="band-soft pt-16 pb-20 sm:pt-24 sm:pb-28">
        <Container className="grid gap-5">
          <h2 id="machines" className="sr-only">{t.machines}</h2>
          <ul className="grid gap-5 lg:grid-cols-2">
            {machines.map((m) => {
              const product = m.product ? products[m.product] : undefined;
              const project = dict.projects.items[m.project];
              // A page with its own security rules needs a full page load.
              const Anchor = m.document ? "a" : Link;

              if (!product)
                return (
                  <li key={m.project} className="lift-zone lg:col-span-2">
                    <Anchor href={localizeHref(locale, m.href)} className="lift group grid items-center overflow-hidden rounded-3xl bg-surface-2 sm:grid-cols-[2fr_3fr] [--lift:4px]">
                      <Media src={m.image} alt="" responsive zoom sizes="(min-width: 640px) 40vw, 100vw" className="melt-in aspect-[5/4] bg-transparent sm:aspect-[4/3]" imgClassName="object-contain!" />
                      <div className="p-7 pt-2 sm:p-10">
                        <Badge>{t.soon}</Badge>
                        <h3 className="mt-3 text-headline text-foreground">{project.title}</h3>
                        <p className="mt-2 max-w-lg text-muted">{project.lead}</p>
                        <span className="mt-5 inline-flex items-center gap-1 font-semibold text-foreground underline decoration-brand-500 decoration-2 underline-offset-4">
                          {m.document ? t.see3d : t.seeProject}
                          <Chevron />
                        </span>
                      </div>
                    </Anchor>
                  </li>
                );

              const { files, name } = t.items[m.product!];
              const holds = (m.holds ?? [0, 1, 2]).map((i) => files[i]);
              const note = machines3d[m.project]?.note?.[locale];
              return (
                <li key={m.project} className="machine lift-zone">
                  <Anchor href={localizeHref(locale, m.href)} className="lift group flex h-full flex-col overflow-hidden rounded-3xl bg-surface-2 [--lift:4px]">
                    <div className="relative aspect-[4/3]">
                      <div className={cn("absolute inset-y-0", m.square ? "inset-x-[12.5%]" : "inset-x-0")}>
                      <Media src={m.image} alt="" responsive priority sizes="(min-width: 1024px) 34rem, 100vw" className="melt-in h-full bg-transparent" imgClassName="object-contain!" />
                      <MachinePeek src={m.open} />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-7 pt-4 sm:p-10 sm:pt-5">
                      <h3 className="text-headline text-foreground">{name}</h3>
                      <p className="mt-2 flex flex-wrap items-baseline gap-x-3 text-muted">
                        <span className="figure text-headline">
                          <Price pack={packs[product.sku]} locale={locale} t={cartWords[locale]} />
                        </span>
                        {t.machineKind}
                      </p>
                      {note && <p className="mt-3 text-sm text-muted">{note}</p>}
                      <p className="mt-auto pt-6 text-sm font-semibold text-foreground">{t.holds}</p>
                      <ul className="mb-8 mt-2 divide-y divide-border border-y border-border text-sm">
                        {holds.map((f) => (
                          <li key={f.name} className="flex items-baseline justify-between gap-4 py-2.5">
                            <span className="text-foreground">{f.name}</span>
                            <span className="shrink-0 text-right text-muted">{f.format}</span>
                          </li>
                        ))}
                        <li className="py-2.5 text-muted">{t.more.replace("{n}", String(files.length - holds.length))}</li>
                      </ul>
                      <span className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-secondary px-7 font-semibold tracking-tight text-secondary-foreground sm:self-start">
                        {t.seePack}
                        <Chevron />
                      </span>
                    </div>
                  </Anchor>
                </li>
              );
            })}
          </ul>

          <Reveal><Ebooks t={t.ebook} /></Reveal>
        </Container>
      </section>

      <CtaPanel
        title={t.product.ctaTitle}
        subtitle={t.product.ctaBody}
        primary={{ label: t.product.cta, href: localizeHref(locale, "/contact") }}
        quote={false}
      />

      <KeepPosted locale={locale} dict={dict} />
    </>
  );
}
