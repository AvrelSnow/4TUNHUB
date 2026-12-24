import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Zoomable } from "@/components/Zoomable";
import { cn } from "@/lib/cn";

export type Picture = { src: string; alt: string; caption?: string; width: number; height: number };
type Labels = { zoom: string; close: string };

/** "3 weeks" → 3 and weeks, "85%+" → 85%+. A value with no figure stays whole. */
const FIGURE = /^(\d+(?:\s?%\+?|°)?)(?:\s(.+))?$/;

/**
 * The key facts, on the same screen as the machine (after the row of figures
 * under Rivian's R1T). A figure is set very large with its unit beside it.
 */
export function Facts({ facts, dark }: { facts: { label: string; value: string; unit?: string }[]; dark?: boolean }) {
  return (
    <Container size="wide" className="pb-16 pt-8 sm:pb-20 lg:pt-7">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-4 lg:gap-x-10">
        {facts.map((fact) => {
          const [, figure, unit] = fact.unit ? ["", fact.value, fact.unit] : (FIGURE.exec(fact.value) ?? []);
          return (
            <div key={fact.label}>
              <dt className={cn("text-base", dark ? "text-white/70" : "text-muted")}>{fact.label}</dt>
              <dd className="mt-1 flex min-h-12 items-end sm:min-h-16 lg:min-h-20">
                {figure ? (
                  <span>
                    <span className="text-display">{figure}</span>
                    {unit && <span className="text-headline"> {unit}</span>}
                  </span>
                ) : (
                  <span className={cn(fact.value.length < 9 ? "text-display-sm" : "text-headline", "max-[359px]:text-lg")}>{fact.value}</span>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </Container>
  );
}

/** The headline of a chapter, with the name of the part above it. */
function Head({ part, headline, huge }: { part: string; headline: string; huge?: boolean }) {
  return (
    <h2>
      <span className="block text-lead font-medium text-muted">{part}</span>{" "}
      <span className={cn("ink-in mt-3 block max-[359px]:text-2xl", huge ? "text-display" : "text-display-sm")}>{headline}</span>
    </h2>
  );
}

/**
 * One part of the story. The headline says what happened; the text under it
 * is quieter. `layout` changes from one part to the next, so no two sections
 * in a row weigh the same.
 */
export function Chapter({
  part,
  headline,
  body,
  layout,
  picture,
  paper,
  whole,
  framed,
  tint,
  list,
  labels,
}: {
  part: string;
  headline: string;
  body: string;
  layout: "statement" | "right" | "left" | "under";
  picture?: Picture;
  paper?: boolean;
  whole?: boolean;
  framed?: boolean;
  tint?: boolean;
  list?: string[];
  labels: Labels;
}) {
  if (layout === "statement" || !picture) {
    return (
      <section className="py-24 sm:py-36">
        <Container size="wide">
          <div className="max-w-5xl">
            <Head part={part} headline={headline} huge />
          </div>
          {list && (
            <ol className="mt-14 grid border-t border-border sm:mt-20 sm:grid-cols-2 sm:gap-x-16">
              {list.map((item) => (
                <li key={item} className="border-b border-border py-5 text-display-sm sm:py-7">
                  {item}
                </li>
              ))}
            </ol>
          )}
          <Reveal className="mt-10 sm:mt-14 lg:ml-[33.4%]">
            <p className="text-lg whitespace-pre-line leading-relaxed text-muted lg:columns-2 lg:gap-12">{body}</p>
          </Reveal>
        </Container>
      </section>
    );
  }

  const shot = (className: string) => (
    <Zoomable
      src={picture.src}
      alt={picture.alt}
      label={labels.zoom}
      closeLabel={labels.close}
      fit={paper ? "contain" : "cover"}
      className={cn("shot", paper && "bg-transparent shadow-none [&>img]:p-0", tint && "[&>img]:mix-blend-multiply", className)}
    />
  );
  const caption = picture.caption && (
    <figcaption className="mt-4 max-w-xl text-base text-muted">{picture.caption}</figcaption>
  );

  if (layout === "under") {
    return (
      <section className="py-24 sm:py-36">
        <Container size="wide">
          <figure>
            <div style={{ aspectRatio: `${picture.width} / ${picture.height}` }}>
              {shot(cn("h-full", !paper && "rounded-3xl"))}
            </div>
            {caption}
          </figure>
          <div className="mt-14 grid gap-x-16 gap-y-8 sm:mt-20 lg:grid-cols-2">
            <Head part={part} headline={headline} />
            <p className="text-lg whitespace-pre-line leading-relaxed text-muted lg:pt-10">{body}</p>
          </div>
        </Container>
      </section>
    );
  }

  const right = layout === "right";
  // A small photo: whole, inside the margins, never wider than it stays sharp.
  const inset = paper || framed;

  return (
    <section className={cn("grid items-center gap-y-10 py-20 sm:py-28", right ? "lg:grid-cols-[1fr_1.25fr]" : "lg:grid-cols-[1.25fr_1fr]")}>
      <div className={cn(right ? "column-start pr-5 sm:pr-8 lg:pr-16" : "column-end pl-5 sm:pl-8 lg:order-last lg:pl-16")}>
        <Head part={part} headline={headline} />
        <p className="mt-7 max-w-xl text-lg whitespace-pre-line leading-relaxed text-muted">{body}</p>
      </div>
      <figure className={cn(inset && (right ? "column-end pl-5 sm:pl-8 lg:pl-0" : "column-start pr-5 sm:pr-8 lg:pr-0"))}>
        {paper ? (
          <div className="mx-auto" style={{ aspectRatio: `${picture.width} / ${picture.height}`, maxWidth: picture.width * 1.25 }}>
            {shot("h-full")}
          </div>
        ) : framed ? (
          <div className="mx-auto max-w-120" style={{ aspectRatio: `${picture.width} / ${picture.height}` }}>
            {shot("h-full rounded-3xl")}
          </div>
        ) : (
          <div
            className={whole ? undefined : "aspect-[4/3] lg:aspect-auto lg:h-[min(82svh,46rem)]"}
            style={whole ? { aspectRatio: `${picture.width} / ${picture.height}` } : undefined}
          >
            {shot(cn("h-full", right ? "lg:rounded-l-3xl" : "lg:rounded-r-3xl"))}
          </div>
        )}
        {picture.caption && (
          <figcaption className={cn("mt-4 text-base text-muted", framed && "mx-auto max-w-120", !inset && (right ? "px-5 sm:px-8 lg:pl-0" : "column-start pr-5 sm:pr-8"))}>
            {picture.caption}
          </figcaption>
        )}
      </figure>
    </section>
  );
}

/** One picture across the whole screen. It opens to the edges as it arrives. */
export function Plate({ picture, focus, labels }: { picture: Picture; focus?: string; labels: Labels }) {
  return (
    <figure className="py-8 sm:py-12">
      <div className="plate aspect-[4/3] sm:aspect-[2/1]">
        <Zoomable
          src={picture.src}
          alt={picture.alt}
          label={labels.zoom}
          closeLabel={labels.close}
          position={focus}
          className="shot h-full"
        />
      </div>
      {picture.caption && (
        <Container size="wide">
          <figcaption className="mt-4 text-base text-muted">{picture.caption}</figcaption>
        </Container>
      )}
    </figure>
  );
}
