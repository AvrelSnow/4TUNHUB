import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Chevron } from "@/components/ui/ArrowLink";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Reveal } from "@/components/ui/Reveal";
import { Zoomable } from "@/components/Zoomable";
import { JsonLd } from "@/components/JsonLd";
import { cn } from "@/lib/cn";
import { projects, getProject, projectDetailPath, type StoryShot } from "@/lib/projects";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { SITE_URL, OG_IMAGE } from "@/lib/site";

type Params = { params: Promise<{ locale: string; slug: string }> };

/** Frames for the story pictures, close to the shape each one was taken in. */
const FRAME = { photo: "aspect-[16/10]", wide: "aspect-[2/1]", square: "aspect-square" };

/** A small sheet is never stretched past its own pixels. */
const SHARP = "[&>img]:object-scale-down";

/**
 * Widths of the remaining pictures on a 6-column grid: rows of two large and
 * three small, so the sheets never read as a table and no row ends short.
 */
function mixedSpans(count: number): string[] {
  if (count === 1) return ["lg:col-span-4"];
  let twos = count % 3 === 1 ? 2 : count % 3 === 2 ? 1 : count >= 6 ? 3 : 0;
  const spans: string[] = [];
  let large = twos > 0;
  while (spans.length < count) {
    if (large && twos > 0) {
      spans.push("lg:col-span-3", "lg:col-span-3");
      twos -= 1;
    } else if (count - spans.length > twos * 2) {
      spans.push("lg:col-span-2", "lg:col-span-2", "lg:col-span-2");
    }
    large = !large;
  }
  return spans;
}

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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: copy.title,
    abstract: copy.outcome,
    dateCreated: project.year,
    genre: t.categories[project.category],
    url: `${SITE_URL}/${locale}${projectDetailPath(slug)}`,
    creator: { "@type": "Person", name: "Donfack Fortune" },
    keywords: project.tools.join(", "),
  };

  const captions = t.galleries[slug] ?? [];
  const gallery = project.gallery ?? [];

  const picture = (shot: StoryShot | null | undefined) => {
    if (!shot) return null;
    const src = shot.pick === "main" ? project.image : gallery[shot.pick];
    if (!src) return null;
    const caption = shot.pick === "main" ? copy.mainCaption : captions[shot.pick];
    return { src, caption, crop: shot.crop };
  };

  const [problem, approach, results] = [
    { label: t.detail.problem, body: copy.problem, shot: picture(project.story?.[0]) },
    { label: t.detail.approach, body: copy.approach, shot: picture(project.story?.[1]) },
    { label: t.detail.results, body: copy.results, shot: picture(project.story?.[2]) },
  ];

  // A tall or small main picture stands beside the problem, whole and sharp.
  const besideProblem = !project.darkOpening && !project.wide && Boolean(project.image);
  const chapters = besideProblem ? [approach, results] : [problem, approach, results];

  // Pictures already shown in the story are not repeated below it.
  const told = new Set(project.story?.map((shot) => shot?.pick));
  const sheets = gallery.map((src, i) => ({ src, caption: captions[i] })).filter((_, i) => !told.has(i));
  const spans = mixedSpans(sheets.length);

  const back = (
    <Link
      href={localizeHref(locale, "/about/founder")}
      className={cn(
        "inline-flex min-h-11 items-center gap-1 text-sm transition-colors",
        project.darkOpening ? "text-white/75 hover:text-white" : "text-muted hover:text-foreground",
      )}
    >
      <span className="rotate-180">
        <Chevron />
      </span>
      {dict.founderPage.sections.portfolio}
    </Link>
  );

  const mainPicture = (className: string) =>
    project.image && (
      <figure className="animate-fade-up [animation-delay:160ms]">
        <Zoomable
          src={project.image}
          alt={copy.mainCaption ?? copy.title}
          label={t.detail.zoom}
          closeLabel={t.detail.close}
          priority
          className={cn("rounded-3xl", className)}
        />
        {project.imageIllustrative && (
          <figcaption className="readout mt-3">{t.detail.illustrativeNote}</figcaption>
        )}
      </figure>
    );

  return (
    <>
      <JsonLd data={jsonLd} />

      {project.darkOpening ? (
        /* DARK OPENING — the machine, its name and its key facts on one
           screen. It runs up behind the sticky navigation bar. */
        <section className="on-dark -mt-17 bg-ink-900 pb-14 pt-24 text-white sm:pb-20 sm:pt-28">
          <Container size="wide" className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              {back}
              <h1 className="mt-6 animate-fade-up text-display">{copy.title}</h1>
              <p className="mt-6 max-w-xl animate-fade-up text-lead text-white/75 [animation-delay:80ms]">
                {copy.lead ?? copy.outcome}
              </p>
              {copy.facts && (
                <dl className="mt-10 grid animate-fade-up grid-cols-2 gap-x-6 gap-y-7 [animation-delay:160ms]">
                  {copy.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-sm text-white/70">{fact.label}</dt>
                      <dd className="figure mt-1 text-lg font-semibold leading-snug sm:text-xl">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
            {mainPicture("aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] lg:max-h-160")}
          </Container>
        </section>
      ) : (
        /* MAGAZINE OPENING — title, one line, one large picture. */
        <section className="pt-8 sm:pt-12">
          <Container>
            {back}
            <div className="mt-6 grid gap-6 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-16">
              <h1 className="animate-fade-up text-display text-foreground">{copy.title}</h1>
              <p className="max-w-xl animate-fade-up text-lead text-muted [animation-delay:80ms]">{copy.outcome}</p>
            </div>

            {besideProblem ? (
              <div className="mt-12 grid gap-10 sm:mt-16 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
                {mainPicture(project.imageIllustrative ? "aspect-[8/7]" : "aspect-[4/5]")}
                <div>
                  <h2 className="text-display-sm text-foreground">{problem.label}</h2>
                  <p className="mt-6 text-lead text-muted">{problem.body}</p>
                </div>
              </div>
            ) : (
              <div className="mt-12 sm:mt-16">{mainPicture("aspect-[4/3] sm:aspect-[16/9]")}</div>
            )}
          </Container>
        </section>
      )}

      {/* THE STORY — each part beside the picture that shows it. */}
      <section className="py-20 sm:py-28">
        <Container className="space-y-20 sm:space-y-28">
          {chapters.map((c, i) =>
            c.shot ? (
              <Reveal key={c.label}>
                <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
                  <div className={cn(i % 2 === 1 && "lg:order-last")}>
                    <h2 className="text-display-sm text-foreground">{c.label}</h2>
                    <p className="mt-6 text-lead text-muted">{c.body}</p>
                  </div>
                  <figure>
                    <Zoomable
                      src={c.shot.src}
                      alt={c.shot.caption ?? copy.title}
                      label={t.detail.zoom}
                      closeLabel={t.detail.close}
                      fit={c.shot.crop ? "cover" : "contain"}
                      className={cn("rounded-3xl", c.shot.crop ? FRAME[c.shot.crop] : cn("aspect-[4/3]", SHARP))}
                    />
                    {c.shot.caption && (
                      <figcaption className="mt-3 text-sm leading-6 text-muted">{c.shot.caption}</figcaption>
                    )}
                  </figure>
                </div>
              </Reveal>
            ) : (
              <Reveal key={c.label}>
                <div className="grid gap-6 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
                  <h2 className="text-display-sm text-foreground">{c.label}</h2>
                  <p className="text-lead text-muted">{c.body}</p>
                </div>
              </Reveal>
            ),
          )}

          {/* Facts */}
          <dl className="grid gap-8 border-y border-border py-8 sm:grid-cols-[auto_auto_1fr] sm:gap-16">
            <div>
              <dt className="text-sm text-muted">{t.detail.year}</dt>
              <dd className="figure mt-1 font-medium text-foreground">{project.year}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">{t.detail.category}</dt>
              <dd className="mt-1 font-medium text-foreground">{t.categories[project.category]}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">{t.detail.tools}</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span key={tool} className="rounded-full bg-surface px-3 py-1 text-sm text-foreground">
                    {tool}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      {/* ANIMATION — self-hosted, nothing is downloaded until play. */}
      {project.video && (
        <section className="pb-24 sm:pb-32">
          <Container>
            <h2 className="text-display-sm text-foreground">{t.videoTitle}</h2>
            <video
              controls
              playsInline
              preload="none"
              poster={project.video.poster}
              aria-label={copy.title}
              className="mt-12 aspect-video w-full rounded-3xl bg-surface"
            >
              <source src={project.video.src} type="video/mp4" />
            </video>
            {copy.videoNote && <p className="readout mt-3 text-center">{copy.videoNote}</p>}
          </Container>
        </section>
      )}

      {/* DOCUMENTATION — the other real images, in mixed sizes, each zoomable. */}
      {sheets.length > 0 && (
        <section className="bg-surface py-24 sm:py-32">
          <Container>
            <h2 className="text-display-sm text-foreground">{t.galleryTitle}</h2>
            <div className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
              {sheets.map((sheet, i) => (
                <Reveal key={sheet.src} className={spans[i]}>
                  <figure>
                    <Zoomable
                      src={sheet.src}
                      alt={sheet.caption ?? copy.title}
                      label={t.detail.zoom}
                      closeLabel={t.detail.close}
                      fit="contain"
                      className={cn("aspect-[4/3] rounded-2xl", SHARP)}
                    />
                    {sheet.caption && (
                      <figcaption className="mt-3 text-sm leading-6 text-muted">{sheet.caption}</figcaption>
                    )}
                  </figure>
                </Reveal>
              ))}
            </div>
          </Container>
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
        secondary={
          project.portfolioUrl
            ? { label: t.detail.portfolio, href: project.portfolioUrl, external: true }
            : undefined
        }
        className={sheets.length > 0 ? "border-t border-border" : undefined}
      />
    </>
  );
}
