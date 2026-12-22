"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { OPEN_CART, removeFromCart, useCart } from "@/lib/cart";
import { packs, type CartWords } from "@/lib/packs";
import { Price } from "@/components/cart/Price";
import { localizeHref } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/config";

/** The cart in the bar: the number of packs on it, and the panel it opens. */
export function CartButton({ locale, t }: { locale: Locale; t: CartWords }) {
  const items = useCart().filter((sku) => packs[sku]);
  const panel = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = () => panel.current?.showModal();
    window.addEventListener(OPEN_CART, open);
    return () => window.removeEventListener(OPEN_CART, open);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-label={!items.length ? t.cart : items.length === 1 ? t.one : t.many.replace("{n}", String(items.length))}
        aria-haspopup="dialog"
        onClick={() => panel.current?.showModal()}
        className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/5"
      >
        <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 3h2.2l2 9.2h8.6L16.8 6H5" />
          <circle cx="7.4" cy="15.8" r="1.2" />
          <circle cx="13.6" cy="15.8" r="1.2" />
        </svg>
        {items.length > 0 && (
          <span aria-hidden="true" className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-2xs font-bold text-primary-foreground">
            {items.length}
          </span>
        )}
      </button>

      <dialog
        ref={panel}
        aria-label={t.cart}
        onClick={(e) => e.target === panel.current && panel.current.close()}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-background p-0 text-foreground backdrop:bg-black/40"
      >
        <div className="flex h-full flex-col p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <h2 className="text-headline">{t.cart}</h2>
            <button type="button" onClick={() => panel.current?.close()} className="h-11 rounded-full px-4 font-semibold hover:bg-surface">
              {t.close}
            </button>
          </div>

          {items.length === 0 ? (
            <>
              <p className="mt-8 text-muted">{t.empty}</p>
              <Link href={localizeHref(locale, "/catalog")} onClick={() => panel.current?.close()} className="mt-4 inline-flex min-h-11 items-center self-start font-semibold underline decoration-brand-500 decoration-2 underline-offset-4">
                {t.toCatalog}
              </Link>
            </>
          ) : (
            <>
              <ul className="mt-6 flex-1 divide-y divide-border overflow-y-auto border-y border-border">
                {items.map((sku) => (
                  <li key={sku} className="flex items-center gap-4 py-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={packs[sku].image} alt="" className="h-16 w-20 rounded-xl border border-border bg-background object-contain" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{packs[sku].name[locale]}</p>
                      <p className="text-sm"><Price pack={packs[sku]} locale={locale} t={t} /></p>
                    </div>
                    <button type="button" onClick={() => removeFromCart(sku)} className="h-11 px-2 text-sm font-semibold underline decoration-brand-500 decoration-2 underline-offset-4">
                      {t.remove}
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" disabled className="mt-6 h-12 rounded-full bg-primary font-semibold text-primary-foreground disabled:opacity-50">
                {t.pay}
              </button>
              <p className="mt-3 text-center text-sm text-muted">{t.soon}</p>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
