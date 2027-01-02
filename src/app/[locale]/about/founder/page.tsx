import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/components/ui/Link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArrowLink, Chevron } from "@/components/ui/ArrowLink";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Media } from "@/components/ui/Media";
import { JsonLd } from "@/components/JsonLd";
import { FounderConnect } from "@/components/FounderConnect";
import { LogoChip } from "@/components/ui/LogoChip";
import { ResumeMenu } from "@/components/ResumeMenu";
import { founder } from "@/lib/founder";
import { founderAffiliations } from "@/lib/trust";
import { talks, TALKS_ARCHIVE_URL, TALKS_VIDEO_URL, type TalkRole } from "@/lib/talks";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { SITE_URL, OG_IMAGE } from "@/lib/site";
import { asset } from "@/lib/assets";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: founder.name,
    description: founder.bio[locale],
    alternates: { canonical: `/${locale}/about/founder` },
    openGraph: { title: founder.name, description: founder.bio[locale], type: "profile", images: [OG_IMAGE] },
  };
}

/** One folded line of the record. Native, so it needs no JavaScript and find-in-page opens it. */
function Fold({ title, count, children }: { title: string; count?: number; children: React.ReactNode }) {
  return (
    <details className="group border-b border-border">
      <summary className="flex min-h-18 cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-3 [&::-webkit-details-marker]:hidden">
        <h3 className="text-headline text-foreground">
          {title}
          {count !== undefined && <span className="figure ml-2.5 font-normal text-muted">{count}</span>}
        </h3>
        <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="mr-3 h-5 w-5 shrink-0">
          <path d="M4 10h12" />
          <path d="M10 4v12" className="group-open:hidden" />
        </svg>
      </summary>
      <div className="pb-7">{children}</div>
    </details>
  );
}

/** Rows inside a fold: what, where, and the year on the right. */
function Rows({ items }: { items: { what: string; where?: string; year?: string }[] }) {
  return (
    <ul className="divide-y divide-border">
      {items.map((r) => (
        <li key={r.what + r.year} className="flex items-baseline justify-between gap-5 py-3.5">
          <span>
            <span className="font-medium text-foreground">{r.what}</span>
            {r.where && <span className="mt-0.5 block text-sm text-muted">{r.where}</span>}
          </span>
          <span className="figure shrink-0 text-sm text-muted">{r.year}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * The story first, the record folded under it (owner, 2026-12-25, chosen from
 * two mockups). Nothing was dropped: diplomas, certificates, talks, awards,
 * employers and tools are all in the record.
 */
export default async function FounderPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.founderPage;
  const count = (role: TalkRole) => String(talks.filter((x) => x.role === role).length);
  const rail = localizeHref(locale, "/about/founder/camrail");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: founder.name,
    jobTitle: founder.title.en,
    description: founder.bio.en,
    url: `${SITE_URL}/${locale}/about/founder`,
    worksFor: { "@type": "Organization", name: "4TUNHub", url: SITE_URL },
    alumniOf: "ENSET Douala",
    knowsAbout: [...founder.skills.technical, ...founder.skills.software],
    sameAs: founder.links.filter((l) => l.href.startsWith("http")).map((l) => l.href),
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="pb-16 pt-6 sm:pb-24 sm:pt-10">
        <Container>
          <Link href={localizeHref(locale, "/about")} className="inline-flex min-h-11 items-center gap-1 text-sm text-muted transition-colors hover:text-foreground">
            <span className="rotate-180">
              <Chevron />
            </span>
            {t.back}
          </Link>
          <div className="mt-2 grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-18">
            <div>
              <h1 className="animate-fade-up text-display text-foreground">{founder.name}</h1>
              <p className="mt-6 max-w-xl text-lead font-semibold text-foreground">{t.role}</p>
              <p className="mt-3 max-w-xl text-lead text-muted">{t.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button as="a" href={localizeHref(locale, "/contact")} size="lg">
                  {t.contactCta}
                </Button>
                {founder.resumes.length > 0 && (
                  <ResumeMenu
                    label={t.resumeCta}
                    items={founder.resumes.map((r) => ({ key: r.key, label: r.label[locale], href: r.href, external: r.external }))}
                  />
                )}
              </div>
            </div>
            <Media
              src={founder.portrait}
              alt={founder.name}
              priority
              responsive
              sizes="(min-width: 1024px) 440px, 100vw"
              position="50% 16%"
              className="aspect-square rounded-3xl max-lg:order-first lg:aspect-[4/5]"
            />
          </div>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container>
          <h2 className="sr-only">{t.whatTitle}</h2>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-3">
            {t.what.map((w) => (
              <li key={w.title} className="border-t-2 border-foreground pt-5">
                <h3 className="text-headline text-foreground">{w.title}</h3>
                <p className="mt-2 text-muted">{w.body.replace("{hosted}", count("hosted")).replace("{cohosted}", count("cohosted"))}</p>
              </li>
            ))}
          </ul>

          <Link href={rail} className="on-dark group mt-16 grid overflow-hidden rounded-3xl bg-foreground text-background sm:mt-24 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-14">
              <h2 className="text-display-sm">{t.railTitle}</h2>
              <p className="mt-5 text-lead text-background/75">{t.railBody}</p>
              <span className="mt-6 inline-flex min-h-11 items-center gap-1 font-semibold underline decoration-brand-500 decoration-2 underline-offset-4">
                {t.railCta}
                <Chevron />
              </span>
            </div>
            <Media
              src={asset("/images/camrail/portrait.webp")}
              alt=""
              zoom
              responsive
              sizes="(min-width: 1024px) 500px, 100vw"
              position="50% 32%"
              className="aspect-[5/4] max-lg:order-first lg:aspect-auto lg:min-h-[34rem]"
            />
          </Link>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <h2 className="text-display-sm text-foreground">{t.pathTitle}</h2>
          <ol className="mt-10 divide-y divide-border border-t border-border">
            {founder.path.map((p) => (
              <li key={p.year} className="grid grid-cols-[3.75rem_minmax(0,1fr)] gap-4 py-5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6">
                <span className="figure text-lg font-bold tracking-tight text-foreground">{p.year}</span>
                <span className="text-lg font-medium text-foreground">{p.what[locale]}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="pt-20 sm:pt-28">
        <Container>
          <h2 className="text-display-sm text-foreground">{t.recordTitle}</h2>
          <div className="mt-8 border-t border-border">
            <Fold title={t.record.education} count={founder.education.length}>
              <Rows items={founder.education.map((e) => ({ what: e.degree[locale], where: `${e.school} · ${e.note}`, year: e.period }))} />
            </Fold>
            <Fold title={t.record.certifications} count={founder.certifications.length}>
              <Rows items={founder.certifications.map((c) => ({ what: c.name, where: c.issuer, year: c.year }))} />
            </Fold>
            {/* The public record: each one links to the page that proves it. */}
            <Fold title={t.record.talks} count={talks.length}>
              <ul className="divide-y divide-border">
                {talks.map((talk) => (
                  <li key={`${talk.title}-${talk.org}`}>
                    <a href={talk.href} target="_blank" rel="noopener noreferrer" className="group/talk grid gap-x-6 gap-y-0.5 py-3.5 sm:grid-cols-[8rem_minmax(0,1fr)_auto]">
                      <span className="text-sm text-muted">{t.talks.roles[talk.role]}</span>
                      <span>
                        <span className="font-medium text-foreground group-hover/talk:underline group-hover/talk:underline-offset-4">{talk.title}</span>
                        <span className="mt-0.5 block text-sm text-muted">
                          {talk.org}
                          {talk.date ? ` · ${talk.date}` : ""}
                        </span>
                      </span>
                      <span className="hidden self-center text-muted sm:block">
                        <Chevron external />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap gap-x-8">
                <ArrowLink href={TALKS_ARCHIVE_URL} external className="min-h-11">
                  {t.talks.archive}
                </ArrowLink>
                <ArrowLink href={TALKS_VIDEO_URL} external className="min-h-11">
                  {t.talks.videos}
                </ArrowLink>
              </div>
            </Fold>
            <Fold title={t.record.awards} count={founder.awards.length}>
              <Rows items={founder.awards.map((a) => ({ what: a.title[locale], where: a.place, year: a.year }))} />
            </Fold>
            {/* His employers and schools, not partners of the Hub: on this page only. */}
            <Fold title={t.record.places} count={founderAffiliations.length}>
              <ul className="flex flex-wrap items-center gap-3 pt-2">
                {founderAffiliations.map((a) => (
                  <li key={a.name}>
                    <LogoChip {...a} />
                  </li>
                ))}
              </ul>
            </Fold>
            <Fold title={t.record.skills}>
              <dl className="grid gap-5 pt-2 sm:grid-cols-3 sm:gap-10">
                {(["software", "technical", "workshop"] as const).map((group) => (
                  <div key={group}>
                    <dt className="font-medium text-foreground">{t.skillGroups[group]}</dt>
                    <dd className="mt-1 text-muted">{founder.skills[group].join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </Fold>
          </div>

          <h2 className="mt-14 text-headline text-foreground">{t.connect}</h2>
          <FounderConnect className="mt-6" links={founder.links} />
        </Container>
      </section>

      <CtaPanel title={dict.about.endTitle} subtitle={dict.about.endBody} primary={{ label: t.contactCta, href: localizeHref(locale, "/contact") }} quote={false} />
    </>
  );
}
