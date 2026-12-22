import { priceText, type CartWords, type Pack } from "@/lib/packs";
import type { Locale } from "@/lib/i18n/config";

/** The price of a pack, or that it is coming. */
export function Price({ pack, locale, t }: { pack: Pack; locale: Locale; t: CartWords }) {
  return <b className="whitespace-nowrap font-semibold text-foreground">{priceText(pack, locale, t)}</b>;
}
