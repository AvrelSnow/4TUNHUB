"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { addToCart, useCart } from "@/lib/cart";
import type { CartWords } from "@/lib/packs";

/** Puts a pack in the cart; once it is there, a link to the cart takes the button's place. */
export function AddToCart({ sku, href, t }: { sku: string; href: string; t: CartWords }) {
  const inCart = useCart().includes(sku);
  const box = useRef<HTMLDivElement>(null);
  const add = () => {
    addToCart(sku);
    // The button is gone: a keyboard goes on from the link that replaced it.
    requestAnimationFrame(() => box.current?.querySelector("a")?.focus());
  };
  return (
    <div ref={box} className="mt-6">
      {inCart ? (
        <Button as="a" href={href} size="lg" variant="ink" className="w-full">{t.see}</Button>
      ) : (
        <Button type="button" size="lg" className="w-full" onClick={add}>{t.add}</Button>
      )}
      <p role="status" className="mt-3 min-h-6 text-sm text-muted">{inCart ? t.added : t.soon}</p>
    </div>
  );
}
