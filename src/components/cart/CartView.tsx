"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { Link } from "@/components/ui/Link";
import { addToCart, removeFromCart, useCart } from "@/lib/cart";
import type { CartPageWords } from "@/lib/packs";
import { CartPicture } from "./CartPicture";

/** One pack that can be in the cart, prepared on the server. */
export type CartLine = { sku: string; name: string; image: string; href: string; price: number | null; priceText: string };

type Words = Pick<CartPageWords, "title" | "one" | "many" | "holds" | "remove" | "removed" | "undo" | "summary" | "total">;

const never = () => () => {};
const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const text = "inline-flex min-h-11 items-center font-semibold underline decoration-brand-500 decoration-2 underline-offset-4";

/**
 * The cart page: what was put aside and what it costs together. What never
 * changes comes drawn from the server: `empty` (the empty cart) and `closed`
 * (payment is not open). The cart lives in the browser, so nothing is said
 * about it until the browser has read it: a full cart never flashes "empty".
 */
export function CartView({ lines, locale, t, empty, closed }: { lines: CartLine[]; locale: string; t: Words; empty: React.ReactNode; closed: React.ReactNode }) {
  const cart = useCart();
  const ready = useSyncExternalStore(never, () => true, () => false);
  const [gone, setGone] = useState<CartLine | null>(null);
  const status = useRef<HTMLDivElement>(null);
  const items = lines.filter((l) => cart.includes(l.sku));

  const remove = (line: CartLine) => {
    removeFromCart(line.sku);
    setGone(line);
    // The button that was pressed is gone: go on from the one that undoes it.
    requestAnimationFrame(() => status.current?.querySelector("button")?.focus());
  };
  const putBack = (sku: string) => {
    addToCart(sku);
    requestAnimationFrame(() => document.getElementById(sku)?.focus());
  };

  // One status line for the whole page, always in place, so it is read aloud.
  const undo = (
    <div ref={status} role="status" className={`${wrap} flex min-h-11 flex-wrap items-center gap-x-3 text-sm`}>
      {gone && !cart.includes(gone.sku) && (
        <>
          <span>{t.removed.replace("{x}", gone.name)}</span>
          <button type="button" onClick={() => putBack(gone.sku)} className={text}>{t.undo}</button>
        </>
      )}
    </div>
  );

  if (ready && !items.length) return <div className="pt-4">{undo}{empty}</div>;

  return (
    <div className="pt-4">
      {undo}
      <div className={`${wrap} pb-4 pt-4 sm:pb-8`}>
        <h1 className="text-display text-foreground">{t.title}</h1>
        <p className="mt-3 min-h-8 text-lead text-muted">{ready && (items.length === 1 ? t.one : t.many.replace("{n}", String(items.length)))}</p>
      </div>
      <div className="band-soft min-h-[50vh] pb-20 pt-8 sm:pb-28">
        {ready && (
          <div className={`${wrap} grid items-start gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]`}>
            <ul className="grid gap-5">
              {items.map((l) => (
                <li key={l.sku} className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-4 rounded-3xl border border-border bg-surface-2 p-4 pr-5 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8 sm:p-6 sm:pr-8">
                  <CartPicture src={l.image} />
                  <div>
                    <h2 className="text-headline text-foreground">
                      <Link href={l.href} className="decoration-brand-500 decoration-2 underline-offset-4 hover:underline">{l.name}</Link>
                    </h2>
                    <p className="mt-2 text-sm text-muted">{t.holds}</p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 border-t border-border pt-2">
                      <span className="figure whitespace-nowrap font-semibold text-foreground sm:text-xl">{l.priceText}</span>
                      <button id={l.sku} type="button" aria-label={`${t.remove}: ${l.name}`} onClick={() => remove(l)} className={text}>{t.remove}</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside aria-labelledby="summary" className="rounded-3xl border border-border bg-surface-2 p-6 sm:p-8 lg:sticky lg:top-24">
              <h2 id="summary" className="text-headline text-foreground">{t.summary}</h2>
              <dl className="mt-5 grid gap-3">
                {items.map((l) => (
                  <div key={l.sku} className="flex justify-between gap-4 text-sm">
                    <dt className="text-muted">{l.name}</dt>
                    <dd className="figure whitespace-nowrap text-foreground">{l.priceText}</dd>
                  </div>
                ))}
                <div className="mt-1 flex items-baseline justify-between gap-4 border-t border-border pt-4">
                  <dt className="font-semibold text-foreground">{t.total}</dt>
                  <dd className="figure whitespace-nowrap text-headline text-foreground">
                    {`${items.reduce((sum, l) => sum + (l.price ?? 0), 0).toLocaleString(locale)} FCFA`}
                  </dd>
                </div>
              </dl>
              {closed}
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
