import { ArrowLink } from "@/components/ui/ArrowLink";
import { Badge } from "@/components/ui/Badge";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { cn } from "@/lib/cn";

/** Where the email card starts (KeepPosted.tsx): home page, Academy, catalog. */
export const KEEP_POSTED = "keep-posted";

/**
 * Our resources to come, ebooks included (owner, 2026-12-28), on the home page and in the catalog. The covers carry
 * a subject and a drawing, never a title: no book is announced before it
 * exists. When one does, it gets a real cover and a page of its own.
 */
export function Ebooks({ t, className }: { t: Dictionary["catalog"]["ebook"]; className?: string }) {
  return (
    <div className={cn("grid items-center overflow-hidden rounded-3xl bg-surface-2 lg:grid-cols-2", className)}>
      <div className="p-8 sm:p-12 lg:order-2">
        <Badge variant="amber">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-500" />
          {t.soon}
        </Badge>
        <h2 className="mt-4 text-display-sm text-foreground">{t.title}</h2>
        <p className="mt-4 max-w-md text-muted">{t.body}</p>
        <ArrowLink href={`#${KEEP_POSTED}`} className="mt-6 min-h-11 items-center">{t.cta}</ArrowLink>
      </div>
      <ul aria-hidden="true" className="books">
        {([Block, Plate, Section] as const).map((Drawing, i) => (
          <li key={t.subjects[i]}>
            <div className="book">
              <span className="text-3xs font-semibold opacity-70">4TUNHub</span>
              <span className="mt-1.5 text-xs font-bold leading-tight sm:text-lg sm:leading-tight">{t.subjects[i]}</span>
              <svg viewBox="0 0 100 100" className="mt-auto w-full" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
                <Drawing />
              </svg>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** CAD: a bracket in isometric, with one dimension. */
function Block() {
  return (
    <>
      <path d="M14 62 50 83 86 62V50L62 36V14L50 7 14 28Z" />
      <path d="M14 28 26 35 62 14M26 35V57L50 71 86 50M26 57 62 36M50 71V83" />
      <ellipse cx="56" cy="53.5" rx="9" ry="5.2" />
      <g strokeWidth="0.7">
        <path d="M50 87V97M86 66V76M50 94.5 86 73.5" />
        <path d="m54 90.5-4 4 5.5-1.200M82 77.500l4-4-5.5 1.2" />
      </g>
    </>
  );
}

/** Simulation: a plate with a hole, meshed finer where the stress is higher. */
function Plate() {
  const rings = 5;
  const spokes = 24;
  const at = (ring: number, spoke: number) => {
    const a = (spoke / spokes) * 2 * Math.PI;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    const edge = 44 / Math.max(Math.abs(c), Math.abs(s));
    const r = 13 + (edge - 13) * (ring / rings) ** 1.5;
    return `${(50 + r * c).toFixed(1)} ${(50 + r * s).toFixed(1)}`;
  };
  const all = [...Array(spokes).keys()];
  const loops = [...Array(rings + 1).keys()].map((r) => `M${all.map((s) => at(r, s)).join("L")}Z`);
  const lines = all.map((s) => `M${[...Array(rings + 1).keys()].map((r) => at(r, s)).join("L")}`);
  return <path strokeWidth="0.8" d={[...loops, ...lines].join("")} />;
}

/** Design for manufacture: a moulded part in section, with its draft angle. */
function Section() {
  return (
    <>
      <path d="M8 24H22L29 66Q30 72 36 72H64Q70 72 71 66L78 24H92L83 78Q82 86 74 86H26Q18 86 17 78Z" />
      <path strokeWidth="0.7" d="m11 40 9-9M13 52l11-11M15 64l11-11M17 76l11-11M23 84l12-12M35 86l14-14M49 86l14-14M63 86l15-15M74 85l10-10M73 58l14-14M76 41l14-14" />
      <path strokeWidth="0.7" strokeDasharray="3 2" d="M92 24V88" />
      <path strokeWidth="0.7" d="M92 74Q88 75.5 83.7 74" />
    </>
  );
}
