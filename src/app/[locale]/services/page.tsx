import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Media } from "@/components/ui/Media";
import { projectDetailPath } from "@/lib/projects";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { asset } from "@/lib/assets";

type Params = { params: Promise<{ locale: string }> };

/** What we do, each beside a picture of it; `proof` is the project it comes from. */
const offerings = [
  { key: "reverse-engineering", photo: "projects/braking-1", proof: "locomotive-braking-analysis" },
  { key: "mechanical-design", photo: "projects/shredder-photo", proof: "banana-pseudostem-shredder" },
  { key: "simulation", photo: "services-simulation" },
  { key: "energy-consulting", photo: "projects/pedal-workshop-2023", proof: "pedal-power-charger" },
];

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    title: dict.routes.services,
    description: `${dict.services.title} ${dict.services.lead}`,
    alternates: { canonical: `/${locale}/services` },
  };
}

function Lines({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mt-6 divide-y divide-border border-y border-border">
      {items.map((item, i) => (
        <li key={i} className="py-4 text-foreground">{item}</li>
      ))}
    </ul>
  );
}

/**
 * The message first (owner, 2026-12-25, chosen from three mockups): what to
 * send us is on the first screen, and what we do with it comes under it.
 */
export default async function ServicesPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.services;

  return (
    <>
      <section className="pb-20 pt-10 sm:pb-28 sm:pt-16">
        <Container className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <h1 className="animate-fade-up text-display text-foreground lg:text-6xl">{t.title}</h1>
            <p className="mt-6 max-w-lg animate-fade-up text-lead text-muted [animation-delay:80ms]">{t.lead}</p>
            <p className="mt-4 font-semibold text-foreground">{t.reply}</p>
          </div>
          <div className="relative isolate overflow-hidden rounded-3xl bg-surface p-4 sm:p-8">
            <div aria-hidden="true" className="atmosphere atmosphere-strong" />
            <div className="relative rounded-xl bg-background p-6 shadow-e2 sm:p-8">
              <h2 className="text-headline text-foreground">{t.sendTitle}</h2>
              <Lines items={t.send} />
              <Button as="a" href={localizeHref(locale, "/contact")} size="lg" className="mt-7 w-full">
                {t.cta}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <h2 className="text-display-sm text-foreground">{t.doTitle}</h2>
          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {offerings.map(({ key, photo, proof }) => {
              const o = t.offerings[key];
              return (
                <li key={key}>
                  <Media
                    src={asset(`/images/${photo}.webp`)}
                    alt=""
                    responsive
                    sizes="(min-width: 1024px) 260px, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[4/3] rounded-2xl"
                  />
                  <p className="mt-5 text-sm text-muted">{o.kind}</p>
                  <h3 className="mt-1 text-headline text-foreground">{o.title}</h3>
                  <p className="mt-2 text-muted">{o.body}</p>
                  {proof && (
                    <ArrowLink href={localizeHref(locale, projectDetailPath(proof))} className="mt-2 min-h-11 font-semibold">
                      {dict.projects.names[proof]}
                    </ArrowLink>
                  )}
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t.getTitle}</h2>
            <Lines items={t.get} />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t.howTitle}</h2>
            <Lines
              items={t.how.map((h) => (
                <span key={h.title} className="text-muted">
                  <span className="font-semibold text-foreground">{h.title}</span> {h.body}
                </span>
              ))}
            />
            <p className="mt-6 text-muted">{t.ways}</p>
          </div>
        </Container>
      </section>
    </>
  );
}
