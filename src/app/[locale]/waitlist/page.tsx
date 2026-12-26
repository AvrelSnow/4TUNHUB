import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { WaitlistForm } from "@/components/WaitlistForm";
import { TRACK_VALUES } from "@/lib/waitlist";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";

type Params = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    title: dict.routes.waitlist,
    description: dict.waitlist.subtitle,
    alternates: { canonical: `/${locale}/waitlist` },
  };
}

export default async function WaitlistPage({ params, searchParams }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.waitlist;

  // `/waitlist?track=lab` arrives from a Lab post or a pillar page and
  // ticks that box. Anything unrecognised is simply ignored.
  const raw = (await searchParams).track;
  const asked = Array.isArray(raw) ? raw[0] : raw;
  const defaultTrack = TRACK_VALUES.find((k) => k === asked);

  return (
    <section className="pb-20 pt-10 sm:pb-28 sm:pt-16">
      <Container className="grid items-start gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div>
          <h1 className="animate-fade-up text-display text-foreground lg:text-6xl">{t.title}</h1>
          <p className="mt-6 max-w-md animate-fade-up text-lead text-muted [animation-delay:80ms]">{t.subtitle}</p>
          <ArrowLink href={localizeHref(locale, "/contact")} className="mt-6 min-h-11 font-semibold max-lg:hidden">
            {t.insteadCta}
          </ArrowLink>
        </div>
        <div className="rounded-3xl bg-surface p-5 sm:p-10">
          <WaitlistForm t={t} privacyHref={localizeHref(locale, "/privacy")} defaultTrack={defaultTrack} />
        </div>
        <ArrowLink href={localizeHref(locale, "/contact")} className="min-h-11 font-semibold lg:hidden">
          {t.insteadCta}
        </ArrowLink>
      </Container>
    </section>
  );
}
