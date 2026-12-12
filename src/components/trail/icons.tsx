import type { ReactNode } from "react";

/**
 * The trail's drawings, made on the server and handed to the browser parts
 * as markup, so none of them adds to the page's JavaScript. One topic icon
 * per lesson (drawn for the 2026-12-11 preview, docs/mockups), plus the
 * marks every node shares. Decorative: each sits next to text that says the
 * same thing.
 */

const Topic = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    className="ico"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

/** By lesson id. A lesson the Lab adds later falls back to the star. */
export const TOPIC: Record<string, ReactNode> = {
  kilogram: (
    <Topic>
      <path d="M7.3 9h9.4l2.8 11.2H4.5z" fill="currentColor" stroke="none" />
      <circle cx="12" cy="5.6" r="2.5" />
    </Topic>
  ),
  units: (
    <Topic>
      <rect x="2.5" y="8" width="19" height="8" rx="1.6" />
      <path d="M6.5 8v3M10.5 8v4.5M14.5 8v3M18.5 8v4.5" />
    </Topic>
  ),
  "turning-force": (
    <Topic>
      <path d="M19 12a7 7 0 1 1-2.05-4.95" />
      <path d="M17.3 3.6v3.8h-3.8" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
    </Topic>
  ),
  cantilever: (
    <Topic>
      <path d="M4 3.5v17M4 8.5h14" />
      <path d="M18 11.5v7M15.5 16 18 18.5l2.5-2.5" />
    </Topic>
  ),
  stress: (
    <Topic>
      <rect x="8.5" y="6.5" width="7" height="11" rx="1" fill="currentColor" stroke="none" />
      <path d="M6.5 12H2M4.2 9.6 1.8 12l2.4 2.4M17.5 12H22M19.8 9.6l2.4 2.4-2.4 2.4" />
    </Topic>
  ),
  allowable: (
    <Topic>
      <path d="M3.5 17a8.5 8.5 0 0 1 17 0" />
      <path d="M12 17l4.2-5.2" />
      <circle cx="12" cy="17" r="1.6" fill="currentColor" />
      <path d="M6.2 11.2l1.2 1.1M12 8.4v1.6" />
    </Topic>
  ),
  bending: (
    <Topic>
      <path d="M4 3.5v17" />
      <path d="M4 8.5c6 0 11 1.5 16 6" strokeWidth="3.4" />
    </Topic>
  ),
  section: (
    <Topic>
      <path d="M5.5 4.5h13M5.5 19.5h13M12 4.5v15" strokeWidth="3.4" />
    </Topic>
  ),
  thickness: (
    <Topic>
      <rect x="3" y="9" width="15" height="6" rx="1" fill="currentColor" stroke="none" />
      <path d="M21 7v10M19.4 8.6 21 7l1.6 1.6M19.4 15.4 21 17l1.6-1.6" strokeWidth="1.8" />
    </Topic>
  ),
  sag: (
    <Topic>
      <path d="M3 8.5q9 9 18 0" />
      <path d="M3 9.5 1.2 14h3.6zM21 9.5 19.2 14h3.6z" fill="currentColor" />
    </Topic>
  ),
  limit: (
    <Topic>
      <path d="M2.5 12.5 6 16l6.5-7M10.5 15.5l.5.5 8.5-8.5" />
    </Topic>
  ),
  datums: (
    <Topic>
      <path d="M12 4.5 6.5 13h11z" fill="currentColor" />
      <path d="M12 13v3.5M8.5 16.5h7v4h-7z" />
    </Topic>
  ),
  export: (
    <Topic>
      <path d="M6 2.8h8l4.2 4.2v14.2H6z" />
      <path d="M14 2.8V7h4.2M12 10.5v7M9.3 14.8l2.7 2.7 2.7-2.7" />
    </Topic>
  ),
};

export const GLYPH = {
  star: (
    <svg viewBox="0 0 24 24" className="ico" aria-hidden="true">
      <path d="M12 2.8l2.75 5.6 6.15.9-4.45 4.35 1.05 6.1L12 16.9l-5.5 2.9 1.05-6.1L3.1 9.3l6.15-.9z" fill="currentColor" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" className="ico" aria-hidden="true">
      <path d="M5 12.5l4.6 4.6L19.2 7.4" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  lock: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  ),
  wrench: (
    <svg viewBox="0 0 24 24" className="ico" aria-hidden="true">
      <path d="M14.7 3.4a5 5 0 0 0-5.9 6.4l-5.5 5.5a2.1 2.1 0 1 0 3 3l5.5-5.5a5 5 0 0 0 6.4-5.9l-3 3-2.6-.5-.5-2.6z" fill="currentColor" />
    </svg>
  ),
  bracket: (
    <svg viewBox="0 0 48 48" className="ico" aria-hidden="true">
      <path d="M8 6h9v25h23v9H8z" fill="currentColor" />
      <circle cx="12.5" cy="13" r="2.4" className="ico-hole" />
      <circle cx="12.5" cy="23" r="2.4" className="ico-hole" />
      <circle cx="34" cy="35.5" r="2.6" className="ico-hole" />
    </svg>
  ),
  flame: (
    <svg viewBox="0 0 24 24" className="flame" aria-hidden="true">
      <path className="o" d="M12 1.8c1 3.6 5.6 6 5.6 11.4a5.6 5.6 0 0 1-11.2 0c0-2.8 1.4-4.6 3-5.9.2 2 1 3.1 2.3 3.7-.7-3.5-.3-6.4.3-9.2z" />
      <path className="m" d="M12 11.4c.5 1.8 2.8 3 2.8 5.4a2.8 2.8 0 0 1-5.6 0c0-1.4.7-2.3 1.5-2.9.1.9.5 1.5 1.1 1.8-.3-1.6-.1-3.1.2-4.3z" />
    </svg>
  ),
  bolt: (
    <svg viewBox="0 0 24 24" className="bolt" aria-hidden="true">
      <path d="M13.4 2 4.6 13.6h6.6L10.3 22l9.1-12h-6.7z" />
    </svg>
  ),
};

const Line = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

/** Course emblems: a lever, the position symbol, a cube. */
export const COURSE: Record<"et" | "gdt" | "sw", ReactNode> = {
  et: (
    <Line>
      <path d="M3 15.5h18" />
      <path d="M12 15.5l-2.6 4.5h5.2z" />
      <path d="M18 5.5v6.5m-2.5-2.5 2.5 2.5 2.5-2.5" />
    </Line>
  ),
  gdt: (
    <Line>
      <circle cx="12" cy="12" r="5.5" />
      <path d="M12 3v18M3 12h18" />
    </Line>
  ),
  sw: (
    <Line>
      <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z" />
      <path d="M4 7.5 12 12l8-4.5M12 12v9" />
    </Line>
  ),
};
