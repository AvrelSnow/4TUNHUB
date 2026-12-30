import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { LinkRows } from "@/components/ui/LinkRows";
import { projectDetailPath } from "@/lib/projects";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { MEDIUM_URL, LINKEDIN_URL } from "@/lib/site";

type Params = { params: Promise<{ locale: string }> };

/** Each subject, and where to see the work on it. */
const topics = [
  { key: "energy", href: MEDIUM_URL },
  { key: "farm", href: "/projects" },
  { key: "parts", href: projectDetailPath("locomotive-braking-analysis") },
];

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    title: `${dict.routes.research}: The REM`,
    description: dict.research.lead,
    alternates: { canonical: `/${locale}/research` },
  };
}

/** The newsletter first, set like a masthead (owner, 2026-12-25, chosen from two mockups). */
export default async function ResearchPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = (await getDictionary(locale)).research;

  return (
    <>
      <section className="pb-20 pt-12 sm:pb-28 sm:pt-20">
        <Container>
          <h1 className="animate-fade-up text-7xl font-extrabold leading-none tracking-tighter sm:text-display-lg text-foreground">The REM</h1>
          <p className="mt-6 text-headline text-foreground">{t.fullName}</p>
          <p className="mt-3 max-w-xl text-lead text-muted">{t.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button as="a" href={MEDIUM_URL} target="_blank" rel="noopener noreferrer" size="lg" className="max-sm:w-full">
              {t.read}
            </Button>
            <ArrowLink href={LINKEDIN_URL} external className="min-h-11 font-semibold">
              {t.follow}
            </ArrowLink>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <h2 className="text-display-sm text-foreground">{t.topicsTitle}</h2>
          <LinkRows
            rows={topics.map(({ key, href }) => ({
              ...t.topics[key],
              href: href.startsWith("http") ? href : localizeHref(locale, href),
            }))}
          />
        </Container>
      </section>

      <CtaPanel title={t.endTitle} subtitle={t.endBody} primary={{ label: t.endCta, href: localizeHref(locale, "/contact") }} quote={false} />
    </>
  );
}
