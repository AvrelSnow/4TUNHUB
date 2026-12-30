import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/components/ui/Link";
import { Container } from "@/components/ui/Container";
import { ArrowLink, Chevron } from "@/components/ui/ArrowLink";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Zoomable } from "@/components/Zoomable";
import { camrail } from "@/lib/camrail";
import { founder } from "@/lib/founder";
import { projectDetailPath } from "@/lib/projects";
import { cn } from "@/lib/cn";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { OG_IMAGE } from "@/lib/site";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: camrail.metaTitle[locale],
    description: camrail.intro[locale],
    alternates: { canonical: `/${locale}/about/founder/camrail` },
    openGraph: { title: camrail.metaTitle[locale], description: camrail.intro[locale], type: "article", images: [OG_IMAGE] },
  };
}

/**
 * Two problems, each beside its own photo, in three short lines. The full
 * technical text stays, folded under its case (owner, 2026-12-25). No figure
 * about the company: only what this work did.
 */
export default async function CamrailPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = camrail;
  const photo = (src: string) => ({ src, srcSet: `${src.replace(".webp", "-sm.webp")} 720w, ${src} 1080w` });
  const zoom = { label: dict.projects.detail.zoom, closeLabel: dict.projects.detail.close };

  return (
    <>
      <section className="pb-20 pt-6 sm:pb-28 sm:pt-10">
        <Container>
          <Link href={localizeHref(locale, "/about/founder")} className="inline-flex min-h-11 items-center gap-1 text-sm text-muted transition-colors hover:text-foreground">
            <span className="rotate-180">
              <Chevron />
            </span>
            {founder.name}
          </Link>
          <div className="mt-2 grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-18">
            <div>
              <h1 className="animate-fade-up text-display text-foreground">{t.title[locale]}</h1>
              <p className="mt-6 max-w-xl text-lead text-muted">{t.intro[locale]}</p>
            </div>
            <figure>
              <Zoomable src={t.portrait} alt={founder.name} {...zoom} priority position="50% 30%" className="aspect-[4/5] rounded-3xl" />
              <figcaption className="mt-3 px-1 text-sm text-muted">{t.portraitCaption[locale]}</figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container className="space-y-20 sm:space-y-28">
          {t.cases.map((c, i) => (
            <article key={c.img}>
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-18">
                <figure className={cn(i % 2 === 1 && "lg:order-last")}>
                  <Zoomable {...photo(c.img)} sizes="(min-width: 1024px) 520px, 100vw" alt={c.caption[locale]} {...zoom} className="aspect-[4/3] rounded-3xl" />
                  <figcaption className="mt-3 px-1 text-sm text-muted">{c.caption[locale]}</figcaption>
                </figure>
                <div>
                  <h2 className="text-display-sm text-foreground">{c.title[locale]}</h2>
                  <dl className="mt-6 divide-y divide-border border-t border-border">
                    {c.short.map((s, k) => (
                      <div key={s.en} className="py-4">
                        <dt className="font-semibold text-foreground">{t.steps[k][locale]}</dt>
                        <dd className="mt-1 text-muted">{s[locale]}</dd>
                      </div>
                    ))}
                  </dl>
                  {c.project && (
                    <ArrowLink href={localizeHref(locale, projectDetailPath(c.project))} className="min-h-11 font-semibold">
                      {t.projectCta[locale]}
                    </ArrowLink>
                  )}
                </div>
              </div>

              <details className="group mt-8 border-y border-border">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-3 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                  {t.more[locale]}
                  <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="mr-3 h-5 w-5 shrink-0">
                    <path d="M4 10h12" />
                    <path d="M10 4v12" className="group-open:hidden" />
                  </svg>
                </summary>
                <div className="max-w-3xl space-y-7 pb-8 pt-2">
                  {c.blocks.map((b) => (
                    <div key={b.label.en}>
                      <h3 className="font-semibold text-foreground">{b.label[locale]}</h3>
                      <p className="mt-1.5 text-muted">{b.body[locale]}</p>
                    </div>
                  ))}
                </div>
              </details>
            </article>
          ))}
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <h2 className="text-display-sm text-foreground">{t.galleryTitle[locale]}</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 lg:grid-cols-3">
            {t.gallery.map((g) => (
              <li key={g.img} className="max-lg:last:col-span-2">
                <figure>
                  <Zoomable {...photo(g.img)} sizes="(min-width: 1024px) 360px, 50vw" alt={g.caption[locale]} {...zoom} className="aspect-[4/3] rounded-2xl" />
                  <figcaption className="mt-3 px-1 text-sm text-muted">{g.caption[locale]}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaPanel title={dict.about.endTitle} subtitle={dict.about.endBody} primary={{ label: dict.founderPage.contactCta, href: localizeHref(locale, "/contact") }} quote={false} />
    </>
  );
}
