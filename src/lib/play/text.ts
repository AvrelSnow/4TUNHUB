import type { Locale } from "@/lib/i18n/config";

/** A number as the reader writes it: 48,600 in English, 48 600 in French. */
export const dec = (x: number, lang: Locale, places = 0) =>
  x
    .toLocaleString(lang === "fr" ? "fr-FR" : "en-GB", {
      minimumFractionDigits: places,
      maximumFractionDigits: places,
    })
    .replace(/\u202f/g, "\u00a0");

/**
 * Keeps on one line what must be read in one go: a number with its unit, the
 * thousands of a French number, a sign with the number after it, French punctuation, and "faut-il".
 */
export const nb = (s: string) =>
  s
    .replace(/-(t-)?(il|elle|ils|elles|ce|vous|on)(?![\p{L}"=])/gu, (m) => m.replace(/-/g, "\u2060-\u2060"))
    .replace(/ ([?!:;%»])/g, "\u00a0$1")
    .replace(/ ([÷=]) (?=\d)/g, "\u00a0$1\u00a0")
    .replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0")
    .replace(/(\d) (kg|mm|N|MPa|mm²)(?![a-z])/g, "$1\u00a0$2");
