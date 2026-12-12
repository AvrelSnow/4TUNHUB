"use client";

import { useParams } from "next/navigation";
import { defaultLocale, isLocale, type Locale } from "./config";

/** The page's language, for client pages that receive no params (error, 404). */
export function useLocale(): Locale {
  const locale = useParams()?.locale;
  return typeof locale === "string" && isLocale(locale) ? locale : defaultLocale;
}
