import { cfa, priceText, type CartWords, type Pack } from "@/lib/packs";
import type { Locale } from "@/lib/i18n/config";

/** The price of a pack, with the initial price struck through and the discount. */
export function Price({ pack: p, locale, t }: { pack: Pack; locale: Locale; t: CartWords }) {
  return (
    <span>
      <b className="mr-2 whitespace-nowrap font-semibold text-foreground">{priceText(p, locale, t)}</b>
      {p.price !== null && p.was && (
        <>
          <s className="mr-2 whitespace-nowrap text-muted" title={t.was}>{cfa(p.was, locale)}</s>
          <b className="text-accent">−{Math.round(100 - (100 * p.price) / p.was)}%</b>
        </>
      )}
    </span>
  );
}
