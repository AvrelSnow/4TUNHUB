"use client";

import { Link } from "@/components/ui/Link";
import { useSyncExternalStore, type ReactNode } from "react";
import { PRACTICE_KEY } from "@/lib/practice/progress";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

/**
 * The challenges beyond the bracket (P001 to P006), grouped calculator / CAD,
 * each marked cleared when this device has cleared it. Shown on the
 * "More practice" page, reached from a button under the path.
 *
 * It only needs to know which challenges are cleared, so it reads the saved
 * record itself rather than loading the practice store: that keeps this
 * page's JS to a few hundred bytes. Writing stays with the store.
 */

export type ExtraGroup = {
  title: string;
  body: string;
  items: { id: string; title: string; href: string; steps: number }[];
};

const fmt = (text: string, vars: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (m, k: string) => (vars[k] != null ? String(vars[k]) : m));

const subscribe = (fire: () => void) => {
  window.addEventListener("storage", fire);
  return () => window.removeEventListener("storage", fire);
};
const saved = () => {
  try {
    return localStorage.getItem(PRACTICE_KEY);
  } catch {
    return null;
  }
};

function cleared(raw: string | null): Record<string, boolean> {
  try {
    const all: unknown = JSON.parse(raw ?? "{}");
    if (!all || typeof all !== "object") return {};
    return Object.fromEntries(
      Object.entries(all).map(([id, e]) => [id, (e as { cleared?: unknown } | null)?.cleared === true]),
    );
  } catch {
    return {};
  }
}

export function PracticeList({
  groups,
  glyph,
  xp,
  t,
}: {
  groups: ExtraGroup[];
  glyph: Record<"check" | "wrench", ReactNode>;
  /** "+30 XP", worked out on the server so this list loads no XP code. */
  xp: string;
  t: Dictionary["path"]["trail"];
}) {
  const done = cleared(useSyncExternalStore(subscribe, saved, () => null));
  return groups.map((g) => (
    <section key={g.title} className="mt-10">
      <h2 className="text-xl font-semibold tracking-tight text-foreground">{g.title}</h2>
      <p className="mt-1 text-sm text-muted">{g.body}</p>
      <ul className="mt-4 grid gap-3">
        {g.items.map((c) => (
          <li key={c.id}>
            <Link href={c.href} className="trail-extra">
              <span className={done[c.id] ? "xn is-done" : "xn"}>{done[c.id] ? glyph.check : glyph.wrench}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-foreground">{c.title}</span>
                <span className="readout">{fmt(t.steps, { n: c.steps })}</span>
              </span>
              <span className="readout whitespace-nowrap">
                {done[c.id] ? `✓ ${t.cleared}` : xp}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  ));
}
