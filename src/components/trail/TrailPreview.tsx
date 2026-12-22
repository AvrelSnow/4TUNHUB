import type { CSSProperties } from "react";
import { GLYPH, TOPIC } from "./icons";
import { layout, route, TRAIL_W, type TrailNode } from "@/lib/trail";
import { pathIn } from "@/lib/engineering-thinking";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import "@/app/[locale]/academy/engineering-thinking/trail.css";

const fmt = (text: string, vars: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (m, k: string) => String(vars[k] ?? m));

/**
 * The start of the Engineering Thinking path, as a picture of itself: the
 * first unit's banner and first nodes, drawn with the trail's own layout and
 * styles so it changes when the path does. It holds no buttons; whatever
 * wraps it is the link.
 */
export function TrailPreview({ locale, t, className }: { locale: Locale; t: Dictionary["path"]["trail"]; className?: string }) {
  const unit = pathIn(locale).cards.find((c) => c.kind === "card" && c.open);
  if (!unit) return null;
  const placed = layout([{ nodes: unit.lessons as unknown as TrailNode[] }]);

  return (
    <div aria-hidden="true" className={className}>
      <div className="trail" style={{ height: placed.height, width: TRAIL_W }}>
        <svg className="trail-route" width={TRAIL_W} height={placed.height}>
          <path className="base" d={route(placed.nodes)} />
        </svg>
        <div className="trail-banner">
          <small>
            {fmt(t.unit, { n: unit.number! })} · {unit.lessons.length === 1 ? t.oneLesson : fmt(t.lessons, { n: unit.lessons.length })}
          </small>
          <p className="trail-title">{unit.title}</p>
          <span className="trail-meter" />
        </div>
        {unit.lessons.map((l, i) => (
          <span
            key={l.id}
            className={`nd k-lesson ${i === 0 ? "s-current" : "s-locked"}`}
            style={{ left: placed.nodes[i].x, top: placed.nodes[i].y, "--d": `${0.1 + i * 0.05}s` } as CSSProperties}
          >
            {i === 0 && (
              <>
                <svg className="ring" viewBox="0 0 102 102">
                  <circle className="tr" cx="51" cy="51" r="44" />
                </svg>
                <span className="go">{t.start}</span>
              </>
            )}
            <span className="nc">{TOPIC[l.id] ?? GLYPH.star}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
