/**
 * The Library's filter values, kept apart from shelf.ts: the browser
 * component needs these, and must not pull in the whole catalogue.
 */

export const SHELF_SUBJECTS = ["mechanical", "electronics", "maths", "programming", "design"] as const;
export const SHELF_LANGS = ["en", "fr"] as const;

export type ShelfSubject = (typeof SHELF_SUBJECTS)[number];
export type ShelfLang = (typeof SHELF_LANGS)[number];
