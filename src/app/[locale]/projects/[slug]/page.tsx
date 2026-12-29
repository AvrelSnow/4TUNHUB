import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/components/ui/Link";
import { Container } from "@/components/ui/Container";
import { ArrowLink, Chevron } from "@/components/ui/ArrowLink";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Zoomable } from "@/components/Zoomable";
import { JsonLd } from "@/components/JsonLd";
import { cn } from "@/lib/cn";
import { Rail } from "@/components/ui/Rail";
import { Opening } from "@/components/project/Opening";
import { MachinePage } from "@/components/project/MachinePage";
import { Chapter, Facts, Plate, type Picture } from "@/components/project/Story";
import { projects, getProject, pictureName, pictureSrc, projectDetailPath, type StoryBlock, type StoryPart } from "@/lib/projects";
import { pictureSizes } from "@/lib/project-pictures";
import { founder } from "@/lib/founder";
import { machines3d, path3d, words3d } from "@/lib/machines-3d";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { SITE_URL, OG_IMAGE } from "@/lib/site";

type Params = { params: Promise<{ locale: string; slug: string }> };

/** One static page per project (× each locale). */
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const project = getProject(slug);
  if (!project) return {};
  const dict = await getDictionary(locale);
  const copy = dict.projects.items[slug];
  if (!copy) return {};
  return {
    title: copy.title,
    description: copy.outcome,
    alternates: { canonical: `/${locale}${projectDetailPath(slug)}` },
    openGraph: { title: copy.title, description: copy.outcome, type: "article", images: [OG_IMAGE] },
  };
}

export default async function ProjectDetail({ params }: Params) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const project = getProject(slug);
  if (!project) notFound();
  const dict = await getDictionary(locale);
  const t = dict.projects;
  const copy = t.items[slug];
  if (!copy) notFound();

  const film = project.video?.src;
  const videoSrc = typeof film === "object" ? film[locale] : film;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: copy.title,
    abstract: copy.outcome,
    dateCreated: project.year,
    genre: t.categories[project.category],
    url: `${SITE_URL}/${locale}${projectDetailPath(slug)}`,
    creator: { "@type": "Person", name: founder.name, url: `${SITE_URL}/${locale}/about/founder` },
    keywords: project.tools.join(", "),
  };

  const labels = { zoom: t.detail.zoom, close: t.detail.close, explode: t.detail.explode };
  const gallery = project.gallery ?? [];

  const picture = (name: string): Picture => {
    const [width, height] = pictureSizes[name];
    const main = project.image === pictureSrc(name) ? copy.mainCaption : undefined;
    const caption = t.captions[name] ?? t.galleries[slug]?.[gallery.indexOf(pictureSrc(name))] ?? main;
    return { src: pictureSrc(name), alt: caption ?? copy.title, caption, width, height };
  };

  const parts = {
    problem: { part: t.detail.problem, headline: copy.headlines[0], body: copy.problem },
    approach: { part: t.detail.approach, headline: copy.headlines[1], body: copy.approach, list: copy.systems },
    results: { part: t.detail.results, headline: copy.headlines[2], body: copy.results },
  };

  // Pictures already shown in the story are not repeated in the documents.
  const told = new Set(project.story.flatMap((block) => ("shot" in block ? [block.shot] : [])));
  const sheets = gallery.map(pictureName).filter((name) => !told.has(name)).map(picture);

  const { opening } = project;
  const machine = machines3d[slug];

  const back = (
    <Link
      href={localizeHref(locale, "/projects")}
      className={cn(
        "inline-flex min-h-11 items-center gap-1 text-base transition-colors",
        opening.dark ? "text-white/75 hover:text-white" : "text-muted hover:text-foreground",
      )}
    >
      <span className="rotate-180">
        <Chevron />
      </span>
      {dict.routes.projects}
    </Link>
  );

  const chapter = (block: Extract<StoryBlock, { kind: "chapter" }>) => (
    <Chapter
      key={block.part}
      {...parts[block.part]}
      layout={block.layout}
      picture={"shot" in block ? picture(block.shot) : undefined}
      paper={"shot" in block && block.paper}
      whole={"shot" in block && block.whole}
      framed={"shot" in block && block.framed}
      tint={"shot" in block && block.tint}
      labels={labels}
    />
  );

  const meta = (
    <dl className="grid gap-8 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-[auto_auto_auto_1fr] lg:gap-16">
      <div>
        <dt className="text-muted">{t.detail.year}</dt>
        <dd className="figure mt-1 font-semibold text-foreground">{project.year}</dd>
      </div>
      <div>
        <dt className="text-muted">{t.detail.category}</dt>
        <dd className="mt-1 font-semibold text-foreground">{t.categories[project.category]}</dd>
      </div>
      <div>
        <dt className="text-muted">{t.detail.engineer}</dt>
        <dd className="mt-1 font-semibold">
          <ArrowLink href={localizeHref(locale, "/about/founder")}>{founder.name}</ArrowLink>
        </dd>
      </div>
      <div>
        <dt className="text-muted">{t.detail.tools}</dt>
        <dd className="mt-1 font-semibold text-foreground">{project.tools.join(", ")}</dd>
      </div>
    </dl>
  );

  if (project.machine && copy.machine) {
    const chapters = Object.fromEntries(
      project.story.flatMap((block) => (block.kind === "chapter" ? [[block.part, chapter(block)]] : [])),
    ) as Record<StoryPart, React.ReactNode>;
    return (
      <>
        <JsonLd data={jsonLd} />
        <MachinePage
          locale={locale}
          dict={dict}
          project={project}
          machine={project.machine}
          copy={copy}
          words={copy.machine}
          chapters={chapters}
          back={back}
          meta={meta}
          film={videoSrc}
          picture={picture}
        />
      </>
    );
  }

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* One panel for the opening and its facts, so the light in it is one light. */}
      <div
        className={cn(opening.layout !== "wide" && "-mt-17", opening.dark && "on-dark studio text-white")}
      >
        <Opening
          shape={opening}
          title={copy.title}
          lead={copy.lead ?? copy.outcome}
          back={back}
          src={opening.shot ? pictureSrc(opening.shot) : project.image}
          srcSet={
            opening.shot || !project.image
              ? undefined
              : `${project.image.replace(".webp", "-sm.webp")} 720w, ${project.image} ${pictureSizes[pictureName(project.image)][0]}w`
          }
          explodedSrc={opening.exploded && pictureSrc(opening.exploded)}
          alt={opening.shot ? (t.captions[opening.shot] ?? copy.title) : (copy.mainCaption ?? copy.title)}
          note={
            project.imageIllustrative
              ? t.detail.illustrativeNote
              : opening.rendered
                ? t.detail.renderedNote
                : undefined
          }
          labels={labels}
        />
        <Facts facts={copy.facts} dark={opening.dark} />
      </div>

      {/* THE 3D MODEL. A full page load: the 3D page has its own security rules. */}
      {machine && (
        <section className="pt-20 sm:pt-28">
          <Container size="wide">
            <a href={localizeHref(locale, path3d(slug))} className="group grid items-center gap-x-12 gap-y-6 overflow-hidden rounded-3xl border border-border bg-white p-6 sm:p-10 lg:grid-cols-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={machine.poster} alt="" width={640} height={640} loading="lazy" decoding="async" className="mx-auto w-full max-w-md" />
              <span className="block">
                <span className="inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors group-hover:bg-primary-hover">
                  {words3d[locale].open3d}
                </span>
                {machine.note && <span className="mt-4 block text-base text-ink-900/75">{machine.note[locale]}</span>}
              </span>
            </a>
          </Container>
        </section>
      )}

      {/* THE STORY. Each project sets its own order in src/lib/projects.ts. */}
      {project.story.map((block) =>
        block.kind === "plate" ? (
          <Plate key={block.shot} picture={picture(block.shot)} focus={block.focus} labels={labels} />
        ) : (
          chapter(block)
        ),
      )}

      {/* HOW IT WAS MADE */}
      <section className="pb-24 sm:pb-32">
        <Container size="wide">
          {meta}
        </Container>
      </section>

      {/* ANIMATION — self-hosted, nothing is downloaded until play. */}
      {project.video && videoSrc && (
        <section className="pb-24 sm:pb-32">
          <Container size="wide">
            <h2 className="text-display-sm text-foreground">{t.videoTitle}</h2>
            <video
              controls
              playsInline
              preload="none"
              poster={project.video.poster}
              aria-label={copy.title}
              className="mt-12 aspect-video w-full rounded-3xl bg-surface"
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
            {copy.videoNote && <p className="mt-4 text-base text-muted">{copy.videoNote}</p>}
          </Container>
        </section>
      )}

      {/* DOCUMENTATION. The other real images, laid out in one row like sheets
          on a table: one height, each in its own shape, each zoomable. */}
      {sheets.length > 0 && (
        <section className="bg-surface py-24 sm:py-32">
          <Container size="wide">
            <h2 className="text-display-sm text-foreground">{t.galleryTitle}</h2>
          </Container>
          <Rail
            wide
            className="mt-10 sm:mt-12"
            labels={{ previous: dict.a11y.previous, next: dict.a11y.next, region: t.galleryTitle }}
          >
            {sheets.map((sheet) => (
              <figure
                key={sheet.src}
                className="sheet-card shrink-0 snap-start"
                style={{ "--ratio": sheet.width / sheet.height } as React.CSSProperties}
              >
                <Zoomable
                  src={sheet.src}
                  alt={sheet.alt}
                  label={t.detail.zoom}
                  closeLabel={t.detail.close}
                  fit="contain"
                  className="h-64 rounded-xl sm:h-80 lg:h-96"
                />
                {sheet.caption && <figcaption className="mt-4 text-base text-muted">{sheet.caption}</figcaption>}
              </figure>
            ))}
          </Rail>
        </section>
      )}

      {/* LOCKED DRAWINGS — a fan of blurred previews; every card asks. */}
      {project.lockedPlans && (
        <section className="overflow-hidden py-24 sm:py-32">
          <Container>
            <h2 className="text-center text-display-sm text-foreground">{t.detail.plansTitle}</h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-muted">{t.detail.plansHint}</p>
            <ul className="bouquet mt-14">
              {project.lockedPlans.map((src, i) => (
                <li key={src}>
                  <Link
                    href={localizeHref(locale, "/contact")}
                    aria-label={`${t.detail.plansBadge} (${i + 1}/${project.lockedPlans?.length})`}
                    className="relative block overflow-hidden rounded-2xl border border-border bg-white shadow-e2"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" width={480} height={340} loading="lazy" decoding="async" className="w-full" />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-1.5 mx-auto flex w-max items-center gap-1.5 rounded-full bg-ink-900/80 p-1.5 text-2xs font-medium text-white sm:bottom-2 sm:px-3 sm:py-1"
                    >
                      <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 9h10v8H5zM7 9V6.5a3 3 0 0 1 6 0V9" />
                      </svg>
                      <span className="hidden whitespace-nowrap sm:inline">{t.detail.plansBadge}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CtaPanel
        title={copy.ctaTitle ?? t.detail.ctaTitle}
        subtitle={copy.ctaBody ?? t.detail.ctaBody}
        primary={{ label: copy.cta ?? t.detail.cta, href: localizeHref(locale, "/contact") }}
        wide
        className={sheets.length > 0 ? "border-t border-border" : undefined}
      />
    </>
  );
}
