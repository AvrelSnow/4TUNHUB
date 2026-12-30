import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/components/ui/Link";
import { Container } from "@/components/ui/Container";
import { Chevron } from "@/components/ui/ArrowLink";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Media } from "@/components/ui/Media";
import { cn } from "@/lib/cn";
import { getProject, pictureSrc, projectDetailPath, projects } from "@/lib/projects";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";

type Params = { params: Promise<{ locale: string }> };

/** The project that opens the page. */
const lead = { slug: "pedal-power-charger", shot: "charger-white-whole" };

/**
 * The others, in reading order. `render`: a 3D picture on white, shown whole;
 * the rest are photos. A project without a picture of its own is left out here,
 * and closes the page as a line of text.
 */
const cards: { slug: string; shot: string; size: "small" | "large" | "full"; render?: boolean }[] = [
  { slug: "helical-gear-reducer", shot: "reducer-12", size: "large", render: true },
  { slug: "beans-unwrapping-machine", shot: "beans-11", size: "small", render: true },
  { slug: "locomotive-braking-analysis", shot: "braking-1", size: "full" },
  { slug: "banana-pseudostem-shredder", shot: "shredder-photo", size: "small" },
  { slug: "motorised-wheelbarrow", shot: "wheelbarrow-hero", size: "large" },
];

const rest = projects.filter((p) => p.slug !== lead.slug && !cards.some((c) => c.slug === p.slug));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    title: dict.projects.title.replace(/\.$/, ""),
    description: dict.projects.intro,
    alternates: { canonical: `/${locale}/projects` },
  };
}

/**
 * One lead, then pairs (owner, 2026-12-25, chosen from three mockups). No
 * filter for seven projects: each one says how far it got instead.
 */
export default async function ProjectsPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.projects;
  const href = (slug: string) => localizeHref(locale, projectDetailPath(slug));
  const state = (slug: string) => {
    const [first, then] = t.items[slug].state ?? [getProject(slug)!.year];
    return (
      <p className="text-sm text-muted">
        <span className="font-semibold text-foreground">{first}</span> {then}
      </p>
    );
  };
  const title = "decoration-brand-500 decoration-2 underline-offset-4 group-hover:underline";

  return (
    <>
      <section className="pb-10 pt-10 sm:pb-14 sm:pt-16">
        <Container>
          <h1 className="animate-fade-up text-display text-foreground">{t.title}</h1>
          <p className="mt-6 max-w-xl animate-fade-up text-lead text-muted [animation-delay:80ms]">{t.intro}</p>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container>
          <Link href={href(lead.slug)} className="group grid items-center overflow-hidden rounded-3xl bg-surface lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)]">
            <div className="p-7 pb-0 sm:p-10 sm:pb-0 lg:py-12 lg:pr-0 lg:pl-14">
              {state(lead.slug)}
              <h2 className="mt-3 text-balance text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl">{t.names[lead.slug]}</h2>
              <p className="mt-4 max-w-sm text-lead text-muted">{t.items[lead.slug].lead}</p>
              <span className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 font-semibold tracking-tight text-primary-foreground">
                {t.see}
                <Chevron />
              </span>
            </div>
            <Media
              src={pictureSrc(lead.shot)}
              alt=""
              zoom
              priority
              responsive
              sizes="(min-width: 1024px) 700px, 100vw"
              className="mt-6 aspect-video lg:mt-0 lg:aspect-[4/3]"
              imgClassName="object-contain! mix-blend-multiply"
            />
          </Link>

          <ul className="mt-14 grid gap-x-6 gap-y-14 sm:mt-18 lg:grid-cols-12 lg:gap-y-18">
            {cards.map((c) => (
              <li key={c.slug} className={{ small: "lg:col-span-5", large: "lg:col-span-7", full: "lg:col-span-12" }[c.size]}>
                <Link href={href(c.slug)} className="group block rounded-3xl">
                  <Media
                    src={pictureSrc(c.shot)}
                    alt=""
                    zoom
                    responsive
                    sizes={`(min-width: 1024px) ${{ small: 450, large: 630, full: 1088 }[c.size]}px, 100vw`}
                    className={cn("aspect-[4/3] rounded-3xl", c.size === "full" ? "lg:aspect-[2.2]" : "lg:aspect-auto lg:h-[27rem]")}
                    imgClassName={c.render ? "object-contain! mix-blend-multiply" : undefined}
                  />
                  <div className={cn("mt-5 px-1", c.size === "full" && "lg:grid lg:grid-cols-2 lg:gap-6")}>
                    <h2 className={cn(c.size === "full" ? "text-display-sm" : "text-headline", "text-foreground", title)}>{t.names[c.slug]}</h2>
                    <div className="mt-2 max-w-lg space-y-1.5">
                      {state(c.slug)}
                      <p className="text-muted">{t.items[c.slug].lead}</p>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-14 divide-y divide-border border-y border-border sm:mt-18">
            {rest.map((p) => (
              <Link key={p.slug} href={href(p.slug)} className="group flex items-center justify-between gap-6 py-7">
                <div>
                  <h2 className={cn("text-headline text-foreground", title)}>{t.names[p.slug]}</h2>
                  <div className="mt-2 space-y-1.5">
                    {state(p.slug)}
                    <p className="max-w-lg text-muted">{t.items[p.slug].lead}</p>
                  </div>
                </div>
                <Chevron />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaPanel
        title={t.detail.ctaTitle}
        subtitle={t.detail.ctaBody}
        primary={{ label: t.detail.cta, href: localizeHref(locale, "/contact") }}
        secondary={{ label: dict.routes.services, href: localizeHref(locale, "/services") }}
      />
    </>
  );
}
