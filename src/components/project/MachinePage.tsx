import { Link } from "@/components/ui/Link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Zoomable } from "@/components/Zoomable";
import { Rail } from "@/components/ui/Rail";
import { Facts, type Picture } from "@/components/project/Story";
import { SectionBar, WatchFilm } from "@/components/project/SectionBar";
import { productPath } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { machines3d, path3d, words3d } from "@/lib/machines-3d";
import { getProject, pictureSrc, projectDetailPath, type Machine, type Project, type StoryPart } from "@/lib/projects";

type Copy = Dictionary["projects"]["items"][string];

/** Leaves room for the site's bar and the section bar above a section. */
const SECTION = "scroll-mt-30";

/**
 * The page of a machine, as chosen by the owner on 2026-12-24: the machine and
 * its film on the first screen, its parts named, how far it got, its files,
 * then the next machine. The problem, the approach and the result are the same
 * chapters as on the other project pages, and arrive ready made.
 */
export function MachinePage({
  locale,
  dict,
  project,
  machine,
  copy,
  words,
  chapters,
  back,
  meta,
  film,
  picture,
}: {
  locale: Locale;
  dict: Dictionary;
  project: Project;
  machine: Machine;
  copy: Copy;
  words: NonNullable<Copy["machine"]>;
  chapters: Record<StoryPart, React.ReactNode>;
  back: React.ReactNode;
  meta: React.ReactNode;
  film?: string;
  picture: (name: string) => Picture;
}) {
  const t = dict.projects;
  const m = t.machine;
  const poster = project.video?.poster;
  const model = machines3d[project.slug];
  const files = { id: "files", name: machine.product ? m.getFiles : m.ask };

  const sections = [
    { id: "problem", name: m.sections.problem },
    { id: "parts", name: m.sections.parts },
    { id: "approach", name: m.sections.approach },
    { id: "film", name: m.sections.film },
    { id: "result", name: m.sections.result },
    { id: "documents", name: m.sections.documents },
  ];

  return (
    <>
      <div className="-mt-17">
        <MachineOpening
          title={copy.title}
          lead={copy.lead ?? copy.outcome}
          state={copy.state}
          back={back}
          shot={picture(project.opening.shot!)}
          photo={!project.opening.rendered}
          exploded={project.opening.exploded && pictureSrc(project.opening.exploded)}
          labels={t.detail}
        >
          {model ? (
            // A full page load: the 3D page has its own security rules.
            <Button as="a" size="lg" href={localizeHref(locale, path3d(project.slug))}>
              {words3d[locale].open3d}
            </Button>
          ) : (
            <Button as="a" size="lg" href="#files">{files.name}</Button>
          )}
          {film && (
            <WatchFilm
              target="film"
              className="inline-flex h-12 items-center rounded-full border border-field px-7 text-base font-semibold tracking-tight transition-[border-color,transform] duration-200 ease-out hover:border-foreground active:scale-[0.97]"
            >
              {m.watchFilm}
            </WatchFilm>
          )}
          {!model && <p className="flex h-12 items-center rounded-full bg-surface px-6 text-base text-muted">{m.modelSoon}</p>}
        </MachineOpening>
        <Container size="wide">
          <h2 className="border-t border-border pt-6 text-base font-semibold text-foreground">{words.factsTitle}</h2>
        </Container>
        <Facts facts={copy.facts} />
      </div>

      {/* The bar travels with the sections it names, and stops with them. */}
      <div>
        <SectionBar label={m.nav} sections={sections} action={files} />

        <div id="problem" className={SECTION}>{chapters.problem}</div>

        <Parts
          title={m.partsTitle}
          picture={picture(machine.parts.shot)}
          photo={machine.parts.photo}
          parts={words.parts.map((part, i) => ({ ...part, ...machine.parts.points[i] }))}
        />

        <div id="approach" className={SECTION}>{chapters.approach}</div>

        {/* Self-hosted; nothing is downloaded until play. */}
        <section id="film" className={cn(SECTION, "py-16 sm:py-24")}>
          <Container size="wide">
            <h2 className="text-display-sm text-foreground">{t.videoTitle}</h2>
            {film ? (
              <video
                controls
                playsInline
                preload="none"
                poster={poster}
                aria-label={copy.title}
                className="mt-10 aspect-video w-full rounded-3xl bg-surface"
              >
                <source src={film} type="video/mp4" />
              </video>
            ) : (
              <p className="mt-10 flex aspect-video w-full items-center justify-center rounded-3xl bg-surface p-6 text-center text-headline text-muted sm:aspect-[3/1]">{m.filmSoon}</p>
            )}
            {film && copy.videoNote && <p className="mt-4 text-base text-muted">{copy.videoNote}</p>}
          </Container>
        </section>

        <section id="result" className={SECTION}>
          {chapters.results}
          <Container size="wide" className="pb-24 sm:pb-32">
            <h3 className="text-headline text-foreground">{m.stepsTitle}</h3>
            <ol className="steps mt-6">
              {machine.steps.map((step, i) => (
                <li key={m.steps[i]} data-step={step}>
                  <span className="block text-lg font-bold text-foreground">
                    {m.steps[i]}
                    <span className="sr-only">: {m.stepStates[step]}.</span>
                  </span>
                  <span className="mt-1 block text-base text-muted">{words.steps[i]}</span>
                </li>
              ))}
            </ol>
            <div className="mt-16">{meta}</div>
          </Container>
        </section>

        {/* The sheets lie in one row, none larger than its own file. */}
        <section id="documents" className={cn(SECTION, "bg-surface py-20 sm:py-24")}>
          <Container size="wide">
            <h2 className="text-display-sm text-foreground">{t.galleryTitle}</h2>
          </Container>
          <Rail wide className="mt-10" labels={{ previous: dict.a11y.previous, next: dict.a11y.next, region: t.galleryTitle }}>
            {machine.docs.map(picture).map((sheet) => (
              <figure key={sheet.src} className="flex max-w-[84vw] shrink-0 snap-start flex-col">
                <Zoomable
                  src={sheet.src}
                  alt={sheet.alt}
                  label={t.detail.zoom}
                  closeLabel={t.detail.close}
                  fit="contain"
                  className="sheet-natural h-72 rounded-xl sm:h-80"
                />
                {/* Takes the width of its sheet, never its own. */}
                <figcaption className="mt-4 w-0 min-w-full text-base text-muted">{sheet.caption}</figcaption>
              </figure>
            ))}
          </Rail>
        </section>

        <section id="files" className={cn(SECTION, "py-16 sm:py-24")}>
          <Container size="wide">
            <div className="on-dark grid items-center gap-x-16 gap-y-12 rounded-3xl bg-secondary p-7 text-white sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:p-14">
              <div>
                <h2 className="text-display-sm">{copy.ctaTitle}</h2>
                <p className="mt-5 max-w-lg text-lead text-white/75">{copy.ctaBody}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {machine.product && <Button as="a" size="lg" href={localizeHref(locale, productPath(machine.product))}>{m.seePack}</Button>}
                  <Button as="a" size="lg" variant={machine.product ? "raised" : undefined} href={localizeHref(locale, "/contact")}>{copy.cta ?? t.detail.cta}</Button>
                </div>
              </div>
              <dl>
                {words.files.map((file) => (
                  <div key={file.name} className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-white/20 py-4">
                    <dt className="font-semibold">{file.name}</dt>
                    <dd className="text-white/75">{file.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Container>
        </section>
      </div>

      <NextMachine locale={locale} dict={dict} slug={machine.next} />
    </>
  );
}

/** Words on the left, the machine whole on the right, and its parts one touch away. */
function MachineOpening({
  title,
  lead,
  state,
  back,
  shot,
  photo,
  exploded,
  labels,
  children,
}: {
  title: string;
  lead: string;
  state?: [string, string];
  back: React.ReactNode;
  shot: Picture;
  /** A photo fills its half; a render on white is shown whole. */
  photo?: boolean;
  exploded?: string;
  labels: { zoom: string; close: string; explode: string };
  /** The buttons. */
  children: React.ReactNode;
}) {
  return (
    <section className="grid items-center lg:min-h-[min(calc(100svh-11rem),48rem)] lg:grid-cols-[1fr_1.12fr]">
      <div className="column-start pb-8 pr-5 pt-24 sm:pr-8 sm:pt-28 lg:pb-12 lg:pr-4">
        {back}
        <h1 className="mt-4 animate-fade-up text-display text-foreground">{title}</h1>
        <p className="mt-6 max-w-lg animate-fade-up text-headline font-normal leading-snug tracking-normal text-muted [animation-delay:80ms]">{lead}</p>
        <State state={state} className="mt-5 animate-fade-up [animation-delay:120ms]" />
        <div className="mt-8 flex animate-fade-up flex-wrap gap-3 [animation-delay:160ms]">{children}</div>
      </div>
      <figure className="relative lg:h-full lg:pt-20">
        <div className="machine aspect-square w-full lg:aspect-auto lg:h-full">
          <Zoomable
            src={shot.src}
            alt={shot.alt}
            label={labels.zoom}
            closeLabel={labels.close}
            fit={photo ? "cover" : "contain"}
            priority
            className={cn("shot settle h-full lg:absolute lg:inset-0", photo ? "lg:rounded-l-3xl" : "bg-transparent shadow-none melt-in [&>img]:p-0 lg:[&>img]:object-right")}
          />
          {exploded && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={exploded} alt="" loading="lazy" decoding="async" className="machine-open melt object-contain! lg:object-right" />
              <label className="machine-switch machine-switch-quiet">
                <input type="checkbox" className="sr-only" />
                {labels.explode}
              </label>
            </>
          )}
        </div>
        <figcaption className="px-5 pb-10 pt-3 text-base text-muted sm:px-8 lg:pointer-events-none lg:absolute lg:bottom-6 lg:left-0 lg:max-w-[45%] lg:rounded-2xl lg:bg-ink-900/80 lg:px-4 lg:py-2 lg:text-sm lg:text-white">
          {shot.caption}
        </figcaption>
      </figure>
    </section>
  );
}

function State({ state, className }: { state?: [string, string]; className?: string }) {
  return (
    state && (
      <p className={cn("text-base text-muted", className)}>
        <span className="font-semibold text-foreground">{state[0]}</span> {state[1]}
      </p>
    )
  );
}

/**
 * The machine with its parts named on it. On a wide screen each name stands
 * beside its part, on a line; on a narrow one the names become a numbered list.
 */
function Parts({
  title,
  picture,
  photo,
  parts,
}: {
  title: string;
  picture: Picture;
  photo?: boolean;
  parts: { name: string; value: string; at: [number, number]; label: [number, number] }[];
}) {
  // A 16:9 picture fills the row; a narrower one is as high, with room for the names beside it.
  const width = Math.min(100, (picture.width / picture.height / (16 / 9)) * 100);
  const spot = ([x, y]: [number, number]) => ({ left: `${x}%`, top: `${y}%` });
  return (
    <section id="parts" className={cn(SECTION, "bg-surface py-20 sm:py-24")}>
      <Container size="wide">
        <h2 className="text-display-sm text-foreground">{title}</h2>
        <div className="relative mx-auto mt-8 lg:w-(--w)" style={{ "--w": `${width > 99 ? 100 : width}%` } as React.CSSProperties}>
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={picture.src} alt={picture.alt} width={picture.width} height={picture.height} loading="lazy" decoding="async" className={cn("h-auto w-full", photo ? "rounded-2xl" : "melt mix-blend-multiply")} />
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 hidden h-full w-full overflow-visible lg:block">
              {parts.map(({ name, at, label }) => (
                <line key={name} x1={label[0]} y1={label[1]} x2={at[0]} y2={at[1]} vectorEffect="non-scaling-stroke" className="stroke-foreground stroke-[1.5]" />
              ))}
            </svg>
            {parts.map(({ name, at }, i) => (
              <span
                key={name}
                aria-hidden="true"
                style={spot(at)}
                className="absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-foreground bg-primary text-sm font-bold text-primary-foreground lg:h-3.5 lg:w-3.5"
              >
                <span className="lg:hidden">{i + 1}</span>
              </span>
            ))}
          </div>
          {/* One list for both: placed on the picture, or under it. */}
          <ol className="max-lg:mt-8">
            {parts.map(({ name, value, label }, i) => (
              <li
                key={name}
                style={spot(label)}
                className="flex gap-4 border-t border-hairline py-4 lg:absolute lg:block lg:w-max lg:max-w-52 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:rounded-xl lg:border-0 lg:bg-background lg:px-4 lg:py-2.5 lg:shadow-e1"
              >
                <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground lg:hidden">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-semibold text-foreground">{name}</span>
                  <span className="block text-base text-balance text-muted">{value}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-6 text-base text-muted">{picture.caption}</p>
      </Container>
    </section>
  );
}

/** The next machine, so no project page is a dead end. */
function NextMachine({ locale, dict, slug }: { locale: Locale; dict: Dictionary; slug: string }) {
  const project = getProject(slug);
  const copy = dict.projects.items[slug];
  if (!project || !copy) return null;
  const { shot, rendered } = project.opening;
  return (
    <Link
      href={localizeHref(locale, projectDetailPath(slug))}
      className="group grid items-center overflow-hidden bg-surface lg:grid-cols-[1fr_1.3fr]"
    >
      <span className="column-start block pr-5 pt-14 sm:pr-8 lg:py-14">
        <span className="block text-lead font-medium text-muted">{dict.projects.machine.next}</span>
        <span className="mt-3 block text-display-sm text-foreground decoration-brand-500 decoration-4 underline-offset-8 group-hover:underline">{copy.title}</span>
        <State state={copy.state} className="mt-4" />
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={shot ? pictureSrc(shot) : project.image}
        alt=""
        loading="lazy"
        decoding="async"
        className={cn(
          "transition-transform duration-500 ease-out group-hover:scale-[1.02]",
          rendered
            ? "melt mx-auto aspect-square w-full max-w-120 object-contain mix-blend-multiply"
            : "aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-120",
        )}
      />
    </Link>
  );
}
