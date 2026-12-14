"use client";

import { useState, type MouseEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import { SHELF_LANGS, SHELF_SUBJECTS } from "@/lib/shelf-filters";
import type { ShelfItem } from "@/lib/shelf";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

/** A book with its words already in the reader's language. */
export type ShelfCard = Omit<ShelfItem, "hook" | "about" | "product"> & {
  hook: string;
  about: string;
  /** Present only for something we sell and can take payment for. */
  sale?: { price: string; payHref: string };
};

const FILTERS = [
  { key: "subject", options: SHELF_SUBJECTS },
  { key: "lang", options: SHELF_LANGS },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];
type Selected = Record<FilterKey, string>;

const NONE: Selected = { subject: "", lang: "" };

/** Lower case without accents, so "resistance" finds "Résistance". */
const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** From the keyboard (a click with no press count) the book is simply open. */
const openBook = (e: MouseEvent<HTMLButtonElement>) => {
  const book = e.currentTarget.parentElement?.querySelector("dialog");
  book?.toggleAttribute("data-instant", e.detail === 0);
  if (book && !book.open) book.showModal();
};

export function ShelfBrowser({
  cards,
  labels,
}: {
  cards: ShelfCard[];
  labels: Dictionary["shelf"];
}) {
  const [selected, setSelected] = useState<Selected>(NONE);
  const [query, setQuery] = useState("");

  const words = plain(query).split(/\s+/).filter(Boolean);
  const visible = cards.filter((card) => {
    if (FILTERS.some(({ key }) => selected[key] && card[key] !== selected[key])) return false;
    const text = plain(
      `${card.title} ${card.by} ${card.hook} ${card.about} ${labels.filters.subject.options[card.subject]}`,
    );
    return words.every((w) => text.includes(w));
  });
  const filtered = words.length > 0 || Object.values(selected).some(Boolean);

  const reset = () => {
    setSelected(NONE);
    setQuery("");
  };

  return (
    <div>
      <label className="block">
        <span className="sr-only">{labels.searchLabel}</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={labels.searchPlaceholder}
          className="h-12 w-full rounded-full border border-field bg-surface-2 px-6 text-base text-foreground placeholder:text-muted"
        />
      </label>

      <div className="mt-6 space-y-3">
        {FILTERS.map(({ key, options }) => {
          const copy = labels.filters[key];
          const names = copy.options as Record<string, string>;
          return (
            <div key={key} role="group" aria-label={copy.label} className="flex flex-wrap items-center gap-2">
              <span className="w-full text-2xs font-semibold text-muted sm:w-24">{copy.label}</span>
              {["", ...options].map((value) => {
                const on = selected[key] === value;
                return (
                  <button
                    key={value || "all"}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setSelected((s) => ({ ...s, [key]: value }))}
                    className={cn(
                      "h-11 rounded-full px-4 text-sm font-medium transition-colors duration-200",
                      on ? "bg-secondary text-secondary-foreground" : "bg-surface text-muted hover:text-foreground",
                    )}
                  >
                    {value ? names[value] : labels.all}
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="readout">
          {visible.length} / {cards.length} {labels.results}
        </p>
        {filtered && (
          <Button variant="ghost" size="sm" onClick={reset}>
            {labels.reset}
          </Button>
        )}
      </div>

      {visible.length === 0 ? (
        <div className="mt-6 rounded-3xl bg-surface p-8 text-center sm:p-12">
          <p className="text-headline text-foreground">{labels.empty}</p>
        </div>
      ) : (
        <ul className="mt-10 grid grid-cols-2 items-end gap-x-6 gap-y-12 sm:grid-cols-3 sm:gap-x-10 lg:grid-cols-4">
          {visible.map((card) => {
            const id = `book-${cards.indexOf(card)}`;
            // eslint-disable-next-line @next/next/no-img-element
            const cover = (alt: string) => <img {...card.cover} alt={alt} loading="lazy" decoding="async" />;
            return (
              <li key={card.url}>
                {/* command/commandfor opens the book even before the script has loaded. */}
                <button
                  type="button"
                  className="book"
                  aria-haspopup="dialog"
                  onClick={openBook}
                  {...{ command: "show-modal", commandfor: id }}
                >
                  <span className="book-pages" aria-hidden="true" />
                  {cover(`${card.title}, ${card.by}`)}
                </button>

                <dialog
                  id={id}
                  className="open-book"
                  aria-labelledby={`${id}-t`}
                  onClick={(e) => {
                    if (e.target === e.currentTarget) e.currentTarget.close();
                  }}
                >
                  <div className="spread">
                    <div className="spread-page spread-left flex flex-col items-center justify-center p-6 sm:p-8">
                      {cover("")}
                    </div>
                    <div className="spread-page spread-right flex flex-col p-6 pt-0 sm:p-8 sm:pt-0 md:pt-16">
                      <h2 id={`${id}-t`} className="text-xl leading-snug font-semibold tracking-tight text-foreground">
                        {card.title}
                      </h2>
                      <p className="mt-1 text-2xs font-semibold tracking-wide text-accent">{card.by}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <Badge variant="amber">{card.sale ? card.sale.price : labels.free}</Badge>
                        <Badge variant="outline">{labels.filters.subject.options[card.subject]}</Badge>
                        <Badge variant="outline">{labels.filters.lang.options[card.lang]}</Badge>
                      </div>
                      <p className="mt-4 text-base leading-7 font-semibold text-foreground">{card.hook}</p>
                      <p className="mt-2 text-base leading-7 text-muted">{card.about}</p>
                      <div className="mt-auto pt-6">
                        <Button as="a" href={card.sale ? card.sale.payHref : card.url} target="_blank" rel="noopener noreferrer">
                          {card.sale ? labels.buy : labels.readFree}
                        </Button>
                      </div>
                    </div>
                    <div className="spread-cover" aria-hidden="true">
                      {cover("")}
                    </div>
                    <form method="dialog" className="absolute top-2 right-2">
                      <button
                        aria-label={labels.close}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-foreground shadow-e1 transition-colors hover:bg-border"
                      >
                        <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                          <path d="M5 5 L15 15 M15 5 L5 15" />
                        </svg>
                      </button>
                    </form>
                  </div>
                </dialog>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
