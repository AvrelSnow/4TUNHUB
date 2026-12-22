import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/ui/Reveal";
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
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.subtitle} />

      <section className="pb-24 sm:pb-32">
        <Container size="narrow">
          <Reveal>
            <div className="rounded-3xl bg-surface p-6 sm:p-10">
              <WaitlistForm
                t={t}
                privacyHref={localizeHref(locale, "/privacy")}
                defaultTrack={defaultTrack}
              />
            </div>
          </Reveal>

          <div className="mt-10 text-center">
            <ArrowLink href={localizeHref(locale, "/contact")}>{t.insteadCta}</ArrowLink>
          </div>
        </Container>
      </section>
    </>
  );
}
