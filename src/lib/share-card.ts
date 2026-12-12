/**
 * SHARE CARD — the picture a learner can make at the end of a unit.
 *
 * The whole picture is drawn here, at build time, as one SVG: the browser
 * only writes the name into it (components/ShareCard.tsx) and turns it into
 * a PNG, so nothing about the learner leaves the device. An SVG used as an
 * image cannot load the site's fonts, hence the system ones, and it cannot
 * read CSS variables, hence the colours written out: they are the tokens of
 * globals.css.
 *
 * It says "finished" and says it is not a certificate. Keep both.
 */
import { assembly, pathIn } from "@/lib/engineering-thinking";
import { WARMUP_AFTER } from "@/lib/trail";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import type { Locale } from "@/lib/i18n/config";

/** Where the browser writes the name. */
export const NAME_SLOT = "{{name}}";

const INK = "#14181d";
const AMBER = "#ffb000";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Lines of at most `max` characters, broken between words (a no-break space holds). */
export function wrap(text: string, max: number): string[] {
  const lines = [""];
  for (const word of text.split(" ")) {
    const line = lines[lines.length - 1];
    if (line && line.length + 1 + word.length > max) lines.push(word);
    else lines[lines.length - 1] = line ? `${line} ${word}` : word;
  }
  return lines;
}

/** Every step of a unit: its lessons, then the warm-up that tests it. */
export function unitSteps(cardId: string): string[] {
  const card = pathIn("en").cards.find((c) => c.id === cardId)!;
  return [...card.lessons.map((l) => l.id), ...Object.keys(WARMUP_AFTER).filter((w) => WARMUP_AFTER[w] === cardId)];
}

export function unitCardSvg(cardId: string, locale: Locale, t: Dictionary["path"]["share"]): string {
  const path = pathIn(locale);
  const card = path.cards.find((c) => c.id === cardId)!;
  const title = wrap(card.title, 22);
  const able = wrap(card.able[0], 50);
  const text = (lines: string[], y: number, step: number, style: string) =>
    lines.map((l, i) => `<text x="80" y="${y + i * step}" ${style}>${esc(l)}</text>`).join("");
  const ableY = 790 + title.length * 88;

  // The bracket with this unit's piece lit, as on the course's own board.
  const drawing = assembly.replace("<svg ", '<svg x="80" y="200" width="920" height="460" ');
  const css =
    `.column{fill:#5b5d61}.plate{fill:#303438;stroke:#fff;stroke-width:1.5}.stress{fill:${AMBER};opacity:.4}` +
    `.hole{fill:${INK};stroke:#fff;stroke-width:1.5}.dimx,.dimline{fill:none;stroke:#adaeb0}.tick{fill:#adaeb0}` +
    `.force{fill:none;stroke:${AMBER};stroke-width:3}.force-head{fill:${AMBER}}` +
    `.sag{fill:none;stroke:#fff;stroke-width:1.5;stroke-dasharray:6 5}` +
    `[data-piece]{opacity:.16}[data-piece="${cardId}"]{opacity:1}`;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350" font-family="Inter,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif">` +
    `<style>${css}</style><rect width="1080" height="1350" fill="${INK}"/>` +
    `<circle cx="112" cy="112" r="32" fill="${AMBER}"/><text x="112" y="126" text-anchor="middle" font-size="40" font-weight="900" fill="${INK}">4</text>` +
    `<text x="164" y="124" font-size="34" font-weight="700" fill="#fff">4TUNHub</text>` +
    `<text x="1000" y="124" text-anchor="end" font-size="28" fill="#adaeb0">${esc(path.title)}</text>` +
    drawing +
    text([t.headline.replace("{n}", String(card.number))], 740, 0, `font-size="36" font-weight="700" fill="${AMBER}"`) +
    text(title, 828, 88, `font-size="76" font-weight="800" fill="#fff"`) +
    text(able, ableY + 46, 46, `font-size="34" fill="#d5d6d8"`) +
    `<text x="80" y="1190" font-size="40" font-weight="700" fill="#fff">${NAME_SLOT}</text>` +
    `<path d="M80 1226H1000" stroke="#fff" stroke-opacity=".2" stroke-width="2"/>` +
    `<text x="80" y="1278" font-size="26" fill="#adaeb0">${esc(t.honest)}</text>` +
    `<text x="1000" y="1278" text-anchor="end" font-size="28" font-weight="700" fill="${AMBER}">4tunhub.com</text></svg>`
  );
}
