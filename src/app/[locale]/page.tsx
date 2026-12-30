import { Fragment } from "react";
import { notFound } from "next/navigation";
import { Link } from "@/components/ui/Link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArrowLink, Chevron } from "@/components/ui/ArrowLink";
import { KeepPosted } from "@/components/KeepPosted";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Media } from "@/components/ui/Media";
import { Rail, RailItem } from "@/components/ui/Rail";
import { LogoChip } from "@/components/ui/LogoChip";
import { SectionHeader } from "@/components/ui/Section";
import { Testimonials } from "@/components/Testimonials";
import { MachineShow, type ShownMachine } from "@/components/machine3d/MachineShow";
import { TourCard } from "@/components/TourCard";
import { Ebooks } from "@/components/catalog/Ebooks";
import { MachinePeek } from "@/components/catalog/MachinePeek";
import { flattenTree } from "@/lib/sitemap";
import { projects, featuredProjects, projectDetailPath } from "@/lib/projects";
import { WHATSAPP_COMMUNITY_URL } from "@/lib/site";
import { CATALOG, machines } from "@/lib/catalog";
import { machines3d, path3d, words3d } from "@/lib/machines-3d";
import { KEYS, LESSONS, STAGES } from "@/lib/school/lessons";
import { fmt } from "@/lib/fmt";
import { partners } from "@/lib/trust";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { cn } from "@/lib/cn";
import { asset } from "@/lib/assets";

/**
 * The home page is one continuous experience (docs/visual-experience.md):
 *
 *   workshop light → the claim → the evidence fanned out → the disciplines
 *   ticking past → what we do, with a machine turning and the machine school →
 *   the machines that shipped → the catalog and the ebooks to come →
 *   what people say →
 *   the closing band and footer where every page ends.
 *
 * The hero is a fan of five real photographs: machines that were designed,
 * simulated and built. The founder is on his own page only (owner, 2026-12-16).
 */
const HERO_SHOTS = [
  { src: asset("/images/projects/banana-hero.webp"), key: "banana-pseudostem-shredder", offset: "lg:mt-20", mobile: false },
  { src: asset("/images/projects/pedal-hero.webp"), key: "pedal-power-charger", offset: "mt-8 lg:mt-8", mobile: true },
  { src: asset("/images/projects/braking-hero.webp"), key: "locomotive-braking-analysis", offset: "mt-0", mobile: true },
  { src: asset("/images/projects/beans-hero.webp"), key: "beans-unwrapping-machine", offset: "mt-8 lg:mt-8", mobile: true },
  { src: asset("/images/projects/fsae-hero.webp"), key: "fsae-race-car", offset: "lg:mt-20", mobile: false },
] as const;

/** The marquee's dots alternate the logo's amber and black. */
const DOTS = ["bg-dot-red", "bg-dot-blue", "bg-dot-green", "bg-brand-500", "bg-dot-violet"] as const;

/**
 * The machines that take turns beside Services, one per visit. Only those
 * with a finished 3D model (owner, 2026-12-16); add the next one here.
 */
const SHOWN = [
  { slug: "pedal-power-charger", src: asset("/3d/pedal-power-charger/front.webp"), ground: "#ffffff", dark: false, whole: true },
];

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.home;
  const byKey = new Map(flattenTree().map((n) => [n.key, n]));
  const href = (key: string) => localizeHref(locale, byKey.get(key)?.href ?? "/");

  const shown: ShownMachine[] = SHOWN.map((m) => ({
    ...m,
    name: dict.projects.items[m.slug].title,
    note: machines3d[m.slug]?.note?.[locale],
    href: localizeHref(locale, projectDetailPath(m.slug)),
    model: machines3d[m.slug] && { href: localizeHref(locale, path3d(m.slug)), ar: machines3d[m.slug].ar },
  }));

  // Featured work first, then the rest. Reference photos (a project with no
  // photograph of its own) and designs not manufactured yet stay on their case
  // study, out of the proof rail.
  const ordered = [...featuredProjects, ...projects.filter((p) => !p.featured)].filter(
    (p) => p.image && !p.imageIllustrative && !p.onPaper,
  );

  return (
    <>
      {/* 1 · HERO — workshop light behind the claim, then the evidence.
          The atmosphere fades out at its foot, so the hero hands over to
          the page instead of ending on an edge. */}
      <section className="relative overflow-hidden pt-16 sm:pt-24">
        <div aria-hidden="true" className="atmosphere atmosphere-fade" />
        <Container className="relative">
          <div className="mx-auto max-w-5xl text-center">
            <h1 className="text-display-lg text-foreground">
              <HeroTitle text={t.title} />
            </h1>
            <p className="mx-auto mt-7 max-w-2xl animate-fade-up text-lead text-muted [animation-delay:420ms]">
              {t.subtitle}
            </p>
            <div className="mt-10 flex animate-fade-up flex-wrap items-center justify-center gap-x-7 gap-y-4 [animation-delay:520ms]">
              <Button as="a" href={localizeHref(locale, "/contact")} size="lg" data-magnetic="">
                {t.primaryCta}
              </Button>
              <ArrowLink href={localizeHref(locale, "/services")}>{t.secondaryCta}</ArrowLink>
            </div>
          </div>
        </Container>

        <div className="relative mx-auto mt-16 max-w-7xl px-3 sm:mt-20 sm:px-6">
          <div className="fan grid grid-cols-3 items-start gap-2.5 sm:gap-4 lg:grid-cols-5">
            {HERO_SHOTS.map((shot, i) => {
              const alt = dict.projects.items[shot.key]?.title ?? "";
              return (
                <div key={shot.src} className={cn(shot.offset, !shot.mobile && "hidden lg:block")}>
                  <div
                    className="animate-fade-up"
                    style={{ animationDelay: `${560 + Math.abs(2 - i) * 90}ms` }}
                  >
                    {/* Each photograph leads to its project, and says which one
                        when the pointer or the keyboard reaches it. */}
                    <Link href={localizeHref(locale, projectDetailPath(shot.key))} className="group relative block rounded-2xl sm:rounded-3xl">
                      <Media
                        src={shot.src}
                        alt={alt}
                        priority={i === 2}
                        responsive
                        zoom
                        sizes="(min-width: 1024px) 20vw, 33vw"
                        className="photo-edge aspect-[3/4] rounded-2xl shadow-e2 sm:rounded-3xl"
                      />
                      <span aria-hidden="true" className="absolute inset-x-3 bottom-3 hidden translate-y-1 rounded-[calc(var(--radius-3xl)-0.75rem)] bg-background px-4 py-2.5 text-sm font-semibold leading-snug text-foreground opacity-0 shadow-e1 transition-[opacity,transform] duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:translate-y-0 lg:block">
                        {alt}
                      </span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* The disciplines behind the work, as a ticker. The second copy
            only makes the loop seamless, so assistive tech skips it. */}
        <div className="ticker relative mt-14 flex items-center pr-3 sm:mt-20 sm:pr-6">
          <div className="marquee min-w-0 flex-1 py-6">
            {[false, true].map((dup) => (
              <ul
                key={String(dup)}
                aria-hidden={dup ? "true" : undefined}
                className="marquee-track items-center gap-x-10 pr-10 text-lg font-semibold tracking-tight text-muted sm:text-xl"
              >
                {t.disciplines.map((d, i) => (
                  <li key={d} className="flex items-center gap-10 whitespace-nowrap">
                    {d}
                    <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full", DOTS[i % DOTS.length])} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <label className="ticker-pause flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-foreground/5 hover:text-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent">
            <input type="checkbox" aria-label={t.pauseTicker} className="peer sr-only" />
            <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5 peer-checked:hidden" fill="currentColor">
              <path d="M6 4.5h2.5v11H6zM11.5 4.5H14v11h-2.5z" />
            </svg>
            <svg viewBox="0 0 20 20" aria-hidden="true" className="hidden h-5 w-5 peer-checked:block" fill="currentColor">
              <path d="M6.5 4.5v11l9-5.5z" />
            </svg>
          </label>
        </div>
      </section>

      {/* 2 · PARTNERS — the Hub's own, linked to their sites. The founder's
          employers and schools are on his page, never here. */}
      {partners.length > 0 && (
        <section className="pt-6 pb-16 sm:pb-20">
          <Container>
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-muted">
              <span>{t.partner}</span>
              {partners.map((a) => (
                <LogoChip key={a.name} {...a} wide />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 3 · WHAT WE DO — four tiles, four hues. Each tile answers the
          pointer with light in its pillar's colour and carries its own
          evidence. */}
      <section className="band-soft py-24 sm:py-32">
        <Container>
          <SectionHeader eyebrow={t.doEyebrow} title={t.doTitle} intro={t.doIntro} />

          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Reveal className="lift-zone lg:col-span-2">
              <div className="spotlight grid h-full grid-cols-1 overflow-hidden rounded-3xl bg-surface-2 lg:grid-cols-2">
                <div className="flex flex-col justify-center p-8 sm:p-12">
                  <PillarName>{dict.routes.services}</PillarName>
                  <h3 className="mt-3 text-display-sm text-foreground">{dict.services.tile}</h3>
                  <p className="mt-4 max-w-md text-muted">{t.pillars.services}</p>
                  <ArrowLink href={href("services")} className="mt-6 self-start">{t.secondaryCta}</ArrowLink>
                </div>
                <MachineShow machines={shown} words={words3d[locale]} />
              </div>
            </Reveal>

            <Reveal className="lift-zone">
              <Link href={localizeHref(locale, "/academy/learn")} className="spotlight lift group flex h-full flex-col overflow-hidden rounded-3xl bg-surface-2">
                <div className="p-8 sm:p-12 sm:pb-8">
                  <PillarName>{dict.routes.academy}</PillarName>
                  <h3 className="mt-3 text-headline text-foreground">{dict.academy.school.title}</h3>
                  <p className="mt-3 text-muted">{fmt(t.academyBody, { n: KEYS.filter((k) => !LESSONS[k].test).length, m: STAGES.length })}</p>
                  <span className="text-hue mt-5 inline-flex items-center gap-1 font-semibold underline decoration-brand-500 decoration-2 underline-offset-4">
                    {dict.academy.school.cta}
                    <Chevron />
                  </span>
                </div>
                {/* The school's machine, three parts proven (owner, 2026-12-28: the
                    machine school here, no longer the Engineering Thinking path). */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset("/images/school/m3.webp")} alt={dict.academy.school.alt} width={985} height={636} loading="lazy" decoding="async" className="my-auto h-auto w-full px-4 pb-8 sm:px-8" />
              </Link>
            </Reveal>
            <PillarTile
              href={href("research")}
              eyebrow={dict.routes.research}
              title={dict.research.tile}
              body={t.pillars.research}
              cta={t.learnMore}
              image={asset("/images/projects/banana-2.webp")}
              alt={dict.projects.galleries["banana-pseudostem-shredder"]?.[1] ?? ""}
            />

            {/* Community: the one pillar that is live today says so. */}
            <Reveal className="lg:col-span-2">
              <div className="spotlight flex flex-col gap-8 rounded-3xl bg-surface-2 p-8 sm:p-12 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-xl">
                  <div className="flex items-center gap-3">
                    <PillarName>{dict.routes.community}</PillarName>
                    <Badge variant="amber">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                      {dict.community.live}
                    </Badge>
                  </div>
                  <h3 className="mt-3 text-display-sm text-foreground">{dict.community.invite}</h3>
                  <p className="mt-4 text-muted">{t.pillars.community}</p>
                </div>
                <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
                  <Button
                    as="a"
                    href={WHATSAPP_COMMUNITY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="lg"
                    variant="ink"
                    className="text-center max-sm:h-auto max-sm:min-h-12 max-sm:whitespace-normal max-sm:py-3"
                  >
                    {dict.community.join}
                  </Button>
                  <ArrowLink href={href("community")}>{t.communityMore}</ArrowLink>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 5 · PROOF — a rail of real projects. */}
      <section className="py-24 sm:py-32">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader eyebrow={t.proof.eyebrow} title={t.proof.title} intro={t.proof.intro} />
            <ArrowLink href={localizeHref(locale, "/projects")}>{t.proof.viewAll}</ArrowLink>
          </div>
        </Container>

        <Rail
          className="mt-12"
          labels={{ previous: dict.a11y.previous, next: dict.a11y.next, region: t.proof.eyebrow }}
        >
          {ordered.map((p) => {
            const copy = dict.projects.items[p.slug];
            if (!copy || !p.image) return null;
            return (
              <RailItem key={p.slug}>
                <Link href={localizeHref(locale, projectDetailPath(p.slug))} className="group block rounded-3xl">
                  <Media
                    src={p.image}
                    alt={copy.title}
                    zoom
                    responsive
                    sizes="(min-width: 1024px) 384px, 78vw"
                    className="photo-edge aspect-[4/5] rounded-3xl"
                  />
                  <p className="mt-5 text-2xs font-medium text-muted">
                    {dict.projects.categories[p.category]} · <span className="figure">{p.year}</span>
                  </p>
                  <h3 className="mt-1.5 text-headline text-foreground">{copy.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{copy.outcome}</p>
                </Link>
              </RailItem>
            );
          })}
        </Rail>
      </section>

      {/* 6 · THE CATALOG — one short band that leads to it, then the ebooks to
          come. The 3D picture, never the workshop photo; prices and files are
          on the product page. */}
      <section className="band-soft pt-16 pb-12 sm:pt-24 sm:pb-16">
        <Container className="grid gap-5">
          <Reveal><div className="machine grid items-center overflow-hidden rounded-3xl bg-surface-2 sm:grid-cols-2">
            <div className="p-8 sm:p-12">
              <SectionHeader eyebrow={t.catalog.eyebrow} title={t.catalog.title} />
              <p className="mt-4 max-w-md text-muted">{t.catalog.body}</p>
              <Button as="a" href={localizeHref(locale, CATALOG)} variant="ink" className="mt-7">{t.catalog.cta}</Button>
            </div>
            <div className="relative max-sm:-mt-6">
              <Media
                src={machines[0].image}
                alt={dict.projects.items[machines[0].project].title}
                responsive
                sizes="(min-width: 640px) 50vw, 100vw"
                className="aspect-[4/3] bg-transparent sm:aspect-[3/2]"
                imgClassName="object-contain!"
              />
              <MachinePeek src={machines[0].open} />
            </div>
          </div></Reveal>
          <Reveal><Ebooks t={dict.catalog.ebook} /></Reveal>
        </Container>
      </section>

      {/* 7 · WHAT PEOPLE SAY — renders nothing until there are real,
          named quotes to print. */}
      <Testimonials t={t.testimonials} />

      {/* 8 · CONVERSION — the night band every page ends on. */}
      <CtaPanel
        title={t.conversion.title}
        subtitle={t.conversion.subtitle}
        primary={{ label: t.conversion.primaryCta, href: localizeHref(locale, "/contact") }}
        secondary={{ label: t.conversion.secondaryCta, href: localizeHref(locale, "/services") }}
        quote={false}
      />

      <KeepPosted locale={locale} dict={dict} />

      <TourCard locale={locale} t={dict.tour} />
    </>
  );
}

function PillarTile({
  href,
  eyebrow,
  title,
  body,
  cta,
  image,
  alt,
}: {
  href: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  image: string;
  alt: string;
}) {
  return (
    <Reveal className="lift-zone">
      <Link
        href={href}
        className="spotlight lift group flex h-full flex-col overflow-hidden rounded-3xl bg-surface-2"
      >
        <div className="p-8 sm:p-12 sm:pb-8">
          <PillarName>{eyebrow}</PillarName>
          <h3 className="mt-3 text-headline text-foreground">{title}</h3>
          <p className="mt-3 text-muted">{body}</p>
          <span className="text-hue mt-5 inline-flex items-center gap-1 font-semibold underline decoration-brand-500 decoration-2 underline-offset-4">
            {cta}
            <Chevron />
          </span>
        </div>
        <Media src={image} alt={alt} doc zoom className="mt-auto aspect-[16/10]" />
      </Link>
    </Reveal>
  );
}

/** A pillar's name in the deep amber, with an amber dot beside it. */
function PillarName({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow text-hue inline-flex items-center gap-2">
      <span aria-hidden="true" className="bg-hue h-2 w-2 rounded-full" />
      {children}
    </p>
  );
}

/**
 * The hero sentence, word by word (`.words` in globals.css). The first
 * sentence is the ink; the answer after it is the accent: indigo by day,
 * amber by night. Screen readers and search engines get it whole.
 */
function HeroTitle({ text }: { text: string }) {
  const cut = text.indexOf(". ");
  const parts = cut > 0 ? [text.slice(0, cut + 1), text.slice(cut + 2)] : [text];
  let i = 0;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="words">
        {parts.map((part, p) =>
          part.split(" ").map((w, k) => (
            <Fragment key={`${p}-${k}`}>
              <span
                style={{ "--i": i++ } as React.CSSProperties}
                className={p === 1 ? "text-brand-500" : undefined}
              >
                {w}
              </span>{" "}
            </Fragment>
          )),
        )}
      </span>
    </>
  );
}
