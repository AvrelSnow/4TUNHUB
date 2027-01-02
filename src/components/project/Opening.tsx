import { Container } from "@/components/ui/Container";
import { Zoomable } from "@/components/Zoomable";
import { cn } from "@/lib/cn";
import type { Opening as OpeningShape } from "@/lib/projects";

/**
 * The first screen of a project: its name, one line, and the machine as large
 * as the picture allows. Three shapes, set per project in src/lib/projects.ts.
 *
 *   cover  a tall picture fills half the screen to its edges, like the cover
 *          of a magazine (after Unitree Go2: words left, machine right)
 *   stage  a wide dark picture fills the whole screen and the words stand on
 *          its dark side (after LAYER HoloBike)
 *   wide   the title, one line on the right, then one wide picture (after
 *          Arup, Kangaroo Point Bridge)
 *
 * The first two run up behind the floating navigation bar. They leave room for
 * the key facts, so the machine, its name and its figures share one screen.
 */
export function Opening({
  shape,
  title,
  lead,
  back,
  src,
  srcSet,
  alt,
  explodedSrc,
  note,
  labels,
}: {
  shape: OpeningShape;
  title: string;
  lead: string;
  back: React.ReactNode;
  src?: string;
  /** Smaller copies of the same picture, for phones. */
  srcSet?: string;
  alt: string;
  explodedSrc?: string;
  /** Says what the picture is when it is not a photograph of the real thing. */
  note?: string;
  labels: { zoom: string; close: string; explode: string };
}) {
  const dark = Boolean(shape.dark);

  const picture = (className: string) =>
    src && (
      <Zoomable
        src={src}
        srcSet={srcSet}
        sizes={`(min-width: 1024px) ${shape.layout === "cover" ? "48vw" : "100vw"}, 95vw`}
        alt={alt}
        label={labels.zoom}
        closeLabel={labels.close}
        priority
        className={cn("shot settle h-full", dark && "bg-transparent", shape.layout === "stage" && "lg:[&>img]:object-left", className)}
      />
    );

  const words = (
    <>
      <h1 className="animate-fade-up text-display">{title}</h1>
      <p
        className={cn(
          "mt-6 max-w-lg animate-fade-up text-headline font-normal leading-snug tracking-normal [animation-delay:80ms] sm:mt-8",
          dark ? "text-white/80" : "text-muted",
        )}
      >
        {lead}
      </p>
    </>
  );

  if (shape.layout === "wide") {
    return (
      <section className="pt-8 sm:pt-12">
        <Container size="wide">
          {back}
          <div className="mt-6 grid gap-x-16 lg:grid-cols-[1.6fr_1fr] lg:items-end [&>p]:lg:mt-0">{words}</div>
          <figure className="mt-10 sm:mt-14">
            <div className="aspect-[4/3] sm:aspect-[16/9]">{picture("rounded-3xl")}</div>
            {note && <figcaption className="mt-3 text-sm text-muted">{note}</figcaption>}
          </figure>
        </Container>
      </section>
    );
  }

  // No picture of our own: the words alone.
  if (!src) {
    return (
      <section className="pb-14 pt-24 sm:pb-20 sm:pt-28">
        <Container size="wide">
          {back}
          <div className="mt-6 max-w-4xl sm:mt-8">{words}</div>
        </Container>
      </section>
    );
  }

  const stage = shape.layout === "stage";

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden lg:min-h-[calc(100svh-10.5rem)]",
        stage ? "lg:flex lg:flex-col lg:justify-end" : "lg:grid lg:grid-cols-[1.12fr_1fr] lg:items-center",
      )}
    >
      <div
        className={cn(
          "column-start pb-10 pr-5 pt-24 sm:pr-8 sm:pt-28",
          stage
            ? "pointer-events-none relative z-10 lg:order-last lg:pb-12 [&_a]:pointer-events-auto"
            : "lg:pb-14 lg:pr-12",
        )}
      >
        {back}
        <div className={cn("mt-6 sm:mt-8", stage && "lg:max-w-[46rem]")}>{words}</div>
      </div>

      <figure
        className={cn(
          "relative",
          stage
            ? "stage-fade aspect-[4/3] sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:aspect-auto lg:w-[84%]"
            : "aspect-[4/5] sm:aspect-[4/3] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[47.2%]",
        )}
      >
        {explodedSrc ? (
          <div className="machine h-full">
            {picture(stage ? "" : "lg:rounded-bl-3xl")}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={explodedSrc} alt="" loading="lazy" decoding="async" className={cn("machine-open", !stage && "lg:rounded-bl-3xl")} />
            <label className="machine-switch">
              <input type="checkbox" className="sr-only" />
              {labels.explode}
            </label>
          </div>
        ) : (
          picture(stage ? "" : "lg:rounded-bl-3xl")
        )}
        {note && (
          <figcaption className="pointer-events-none absolute bottom-4 left-4 mr-4 rounded-2xl bg-ink-900/80 px-4 py-2 text-sm text-white lg:bottom-6 lg:left-6 lg:mr-20">
            {note}
          </figcaption>
        )}
      </figure>
    </section>
  );
}
