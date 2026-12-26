import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/LegalPage";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    title: dict.terms.title,
    description: dict.terms.intro,
    alternates: { canonical: `/${locale}/terms` },
  };
}

/**
 * Terms of use — the same shape as the privacy note, deliberately.
 *
 * It exists because of what the site now promises rather than because a
 * checklist asked for it: a free seat with conditions attached, sessions
 * that are recorded and republished, a $99 exam voucher owed to twenty
 * people in November, teaching material that took years to write, and a
 * bootcamp named after somebody else's certification. Each of those is a
 * sentence here, in the plainest words that are still true.
 */
export default async function TermsPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.terms;

  return <LegalPage t={t} sections={t.sections} />;
}
