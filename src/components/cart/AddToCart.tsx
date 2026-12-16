"use client";

import { Button } from "@/components/ui/Button";
import { addToCart, openCart, useCart } from "@/lib/cart";
import { cartWords } from "@/lib/packs";
import type { Locale } from "@/lib/i18n/config";

/** Puts a pack in the cart; once it is there, the same button opens the cart. */
export function AddToCart({ sku, locale }: { sku: string; locale: Locale }) {
  const t = cartWords[locale];
  const inCart = useCart().includes(sku);
  return (
    <>
      <Button type="button" size="lg" variant={inCart ? "ink" : "primary"} className="mt-6 w-full" onClick={() => (inCart ? openCart() : addToCart(sku))}>
        {inCart ? t.see : t.add}
      </Button>
      <p role="status" className="mt-3 min-h-6 text-sm text-muted">{inCart ? t.added : t.soon}</p>
    </>
  );
}
