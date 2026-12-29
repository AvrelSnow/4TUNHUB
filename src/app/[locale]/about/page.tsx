import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/components/ui/Link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Media } from "@/components/ui/Media";
import { founder } from "@/lib/founder";
import { getProject, projectDetailPath } from "@/lib/projects";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { asset } from "@/lib/assets";

type Params = { params: Promise<{ locale: string }> };

/** Built machines only, each with a photo of the real thing, oldest first. */
const built = [
  { slug: "pedal-power-charger", photo: "pedal-workshop-2023" },
  { slug: "beans-unwrapping-machine", photo: "beans-hero" },
  { slug: "motorised-wheelbarrow", photo: "wheelbarrow-hero", position: "38% 50%" },
  { slug: "banana-pseudostem-shredder", photo: "shredder-photo" },
];

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    title: dict.routes.about,
    description: dict.about.lead,
    alternates: { canonical: `/${locale}/about` },
  };
}

/**
 * The machines first (owner, 2026-12-25, chosen from three mockups): what was
 * built comes before any promise, and the founder comes second.
 */
export default async function AboutPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = (await getDictionary(locale)).about;

  return (
    <>
      <section className="pb-20 pt-10 sm:pb-28 sm:pt-16">
        <Container>
          <h1 className="animate-fade-up text-display text-foreground">{t.title}</h1>
          <p className="mt-6 max-w-xl animate-fade-up text-lead text-muted [animation-delay:80ms]">{t.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button as="a" href={localizeHref(locale, "/contact")} size="lg" className="max-sm:w-full">
              {t.primary}
            </Button>
            <ArrowLink href={localizeHref(locale, "/projects")} className="min-h-11 font-semibold">
              {t.projectsCta}
            </ArrowLink>
          </div>

          <ul aria-label={t.machinesLabel} className="mt-10 grid grid-cols-2 gap-x-3 gap-y-6 sm:mt-12 sm:gap-x-5 lg:grid-cols-4">
            {built.map(({ slug, photo, position }, i) => (
              <li key={slug}>
                <Link href={localizeHref(locale, projectDetailPath(slug))} className="group block rounded-2xl sm:rounded-3xl">
                  <Media
                    src={asset(`/images/projects/${photo}.webp`)}
                    alt=""
                    zoom
                    responsive
                    priority={i < 2}
                    sizes="(min-width: 1024px) 280px, 50vw"
                    position={position}
                    className="aspect-[3/4] rounded-2xl sm:rounded-3xl"
                  />
                  <span className="mt-3 block px-1 font-semibold leading-snug text-foreground">{t.machines[slug]}</span>
                  <span className="figure mt-0.5 block px-1 text-sm text-muted">{getProject(slug)?.year}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 px-1 text-sm text-muted">{t.photos}</p>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container>
          <h2 className="text-display-sm text-foreground">{t.doTitle}</h2>
          <ul className="mt-10 grid gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.does.map((d) => (
              <li key={d.title} className="border-t-2 border-foreground pt-5">
                <h3 className="text-headline text-foreground">{d.title}</h3>
                <p className="mt-2 text-muted">{d.body}</p>
                <ArrowLink href={localizeHref(locale, d.href)} className="mt-2 min-h-11 font-semibold">
                  {d.cta}
                </ArrowLink>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="mission" className="scroll-mt-20 bg-surface py-20 sm:py-28">
        <Container>
          <h2 className="eyebrow">{t.missionLabel}</h2>
          <p className="mt-4 max-w-4xl text-balance text-3xl leading-[1.14] font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.12]">{t.mission}</p>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <h2 className="text-display-sm text-foreground">{t.howTitle}</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-3">
            {t.how.map((h) => (
              <li key={h.title} className="border-t-2 border-foreground pt-5">
                <h3 className="text-headline text-foreground">{h.title}</h3>
                <p className="mt-2 text-muted">{h.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-18">
          <Media
            src={founder.portrait}
            alt={founder.name}
            responsive
            sizes="(min-width: 1024px) 420px, 100vw"
            position="50% 12%"
            className="aspect-square rounded-3xl"
          />
          <div>
            <h2 className="text-display-sm text-foreground">{t.founderTitle}</h2>
            <p className="mt-5 max-w-2xl text-lead text-muted">{t.founderBody}</p>
            <ArrowLink href={localizeHref(locale, "/about/founder")} className="mt-4 min-h-11 font-semibold">
              {t.founderCta}
            </ArrowLink>
          </div>
        </Container>
      </section>

      <CtaPanel title={t.endTitle} subtitle={t.endBody} primary={{ label: t.primary, href: localizeHref(locale, "/contact") }} quote={false} />
    </>
  );
}
