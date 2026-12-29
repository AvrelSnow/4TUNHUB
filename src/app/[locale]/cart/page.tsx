import type { Metadata } from "next";
import { Link } from "@/components/ui/Link";
import { notFound } from "next/navigation";
import { CartMark } from "@/components/cart/CartMark";
import { CartPicture } from "@/components/cart/CartPicture";
import { CartView, type CartLine } from "@/components/cart/CartView";
import { Button } from "@/components/ui/Button";
import { Chevron } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { KEEP_POSTED } from "@/components/catalog/Ebooks";
import { CATALOG, productPath, products } from "@/lib/catalog";
import { CART_PATH, cartPageWords, cartWords, packs, priceText } from "@/lib/packs";
import { isLocale } from "@/lib/i18n/config";
import { localizeHref } from "@/lib/i18n/routing";

type Params = { params: Promise<{ locale: string }> };

/** Private to each visitor and empty for a search engine: not indexed, not in the sitemap. */
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: cartPageWords[locale].title,
    alternates: { canonical: `/${locale}${CART_PATH}` },
    robots: { index: false, follow: true },
  };
}

export default async function CartPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const lines: CartLine[] = Object.entries(products).map(([slug, { sku }]) => ({
    sku,
    name: packs[sku].name[locale],
    image: packs[sku].image,
    href: localizeHref(locale, productPath(slug)),
    price: packs[sku].price,
    priceText: priceText(packs[sku], locale, cartWords[locale]),
  }));
  const { empty, emptyBody, catalog, packs: packsTitle, closed, closedBody, tell, back, ...t } = cartPageWords[locale];
  const toCatalog = localizeHref(locale, CATALOG);

  return (
    <CartView
      lines={lines}
      locale={locale}
      t={t}
      empty={
        <>
          <Container className="flex flex-col items-center pb-14 pt-4 text-center sm:pb-20 sm:pt-8">
            <CartMark className="mb-6 h-19 w-19 text-foreground" strokeWidth={1.1} />
            <h1 className="text-display text-foreground">{empty}</h1>
            <p className="mt-5 text-lead text-muted">{emptyBody}</p>
            <Button as="a" href={toCatalog} size="lg" className="mt-8">{catalog}</Button>
          </Container>
          <section aria-labelledby="packs" className="band-soft pb-20 pt-10 sm:pb-28">
            <Container>
              <h2 id="packs" className="text-headline text-foreground">{packsTitle}</h2>
              <ul className="mt-6 grid gap-5 lg:grid-cols-2">
                {lines.map((l) => (
                  <li key={l.sku} className="lift-zone">
                    <Link href={l.href} className="lift group grid h-full grid-cols-[6.5rem_minmax(0,1fr)_auto] items-center gap-5 rounded-3xl border border-border bg-surface-2 p-4 pr-6 [--lift:4px] sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:pr-8">
                      <CartPicture src={l.image} />
                      <span>
                        <span className="block font-semibold text-foreground">{l.name}</span>
                        <span className="figure mt-1 block text-muted">{l.priceText}</span>
                      </span>
                      <Chevron />
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        </>
      }
      closed={
        <>
          <div className="mt-6 rounded-xl bg-brand-50 p-5 text-foreground">
            <p className="font-semibold">{closed}</p>
            <p className="mt-1 text-sm">{closedBody}</p>
          </div>
          <Button as="a" href={`#${KEEP_POSTED}`} size="lg" variant="ink" className="mt-5 w-full">{tell}</Button>
          <p className="mt-2 text-center">
            <Link href={toCatalog} className="inline-flex min-h-11 items-center font-semibold underline decoration-brand-500 decoration-2 underline-offset-4">{back}</Link>
          </p>
        </>
      }
    />
  );
}
