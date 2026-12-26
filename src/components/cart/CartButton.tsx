"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";
import type { CartWords } from "@/lib/packs";
import { CartMark } from "./CartMark";

/** The cart in the bar: the way to the cart page, with the number of packs in red. */
export function CartButton({ href, skus, t }: { href: string; skus: string[]; t: CartWords }) {
  const n = useCart().filter((sku) => skus.includes(sku)).length;
  return (
    <Link
      href={href}
      // On every page and seldom used: nothing is downloaded ahead for it.
      prefetch={false}
      aria-label={!n ? t.cart : n === 1 ? t.one : t.many.replace("{n}", String(n))}
      aria-current={usePathname() === href ? "page" : undefined}
      className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground transition-colors before:absolute before:inset-1 before:rounded-full before:border-foreground hover:bg-foreground/5 aria-[current=page]:before:border-2"
    >
      <CartMark className="h-5 w-5" />
      {n > 0 && (
        // The key makes a new number arrive, instead of changing silently.
        <span key={n} aria-hidden="true" className="absolute right-0 top-0 flex h-5 min-w-5 animate-grow items-center justify-center rounded-full bg-alert px-1 text-2xs font-bold text-white ring-2 ring-background">
          {n}
        </span>
      )}
    </Link>
  );
}
