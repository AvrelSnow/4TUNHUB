import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ArLink } from "@/components/machine3d/ArLink";
import { Turntable, type Setup } from "@/components/machine3d/Turntable";
import chargerExplode from "@/components/machine3d/charger-explode.json";
import { products } from "@/lib/catalog";
import { machines3d, path3d, words3d } from "@/lib/machines-3d";
import { projectDetailPath } from "@/lib/projects";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";

type Params = { params: Promise<{ locale: string; slug: string }> };

/** How each machine opens. The reducer opens in the order of a real strip-down. */
const setups: Record<string, Setup> = {
  "pedal-power-charger": { explode: chargerExplode },
  "beans-unwrapping-machine": {
    explode: products["beans-unwrapping-machine"].model.explode,
    // A little farther than in the catalog: the words stand on the left here.
    view: { ...products["beans-unwrapping-machine"].model.view, half: [0.86, 0.78], grow: [0.32, 0.22] },
    lit: true,
  },
  "motorised-wheelbarrow": {
    explode: products["motorised-wheelbarrow"].model.explode,
    // Farther than in the catalog: the words stand on the left here, the buttons below.
    view: { ...products["motorised-wheelbarrow"].model.view, half: [1.18, 0.72], grow: [0.1, 0.2] },
    lit: true,
  },
  "helical-gear-reducer": {
    explode: products["helical-gear-reducer"].model.explode,
    motion: products["helical-gear-reducer"].model.motion,
    view: products["helical-gear-reducer"].model.view,
    lit: true,
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(machines3d).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const copy = (await getDictionary(locale)).projects.items[slug];
  return {
    title: `${copy?.title} · 3D`,
    description: machines3d[slug]?.note?.[locale] ?? words3d[locale].help,
    alternates: { canonical: `/${locale}${path3d(slug)}` },
  };
}

/** One machine on a turntable, and the way to place it in a real room. */
export default async function Machine3DPage({ params }: Params) {
  const { locale, slug } = await params;
  const machine = machines3d[slug];
  if (!isLocale(locale) || !machine) notFound();
  const title = (await getDictionary(locale)).projects.items[slug].title;
  const mb = machine.megabytes.toLocaleString(locale);
  const w = { ...words3d[locale], loading: words3d[locale].loading.replace("{mb}", mb) };

  return (
    <>
      <Turntable title={title} glb={machine.glb} wood={machine.wood} setup={setups[slug]} names={machine.names[locale]} words={w} note={machine.note?.[locale]}>
        {machine.ar && (
        <ArLink
          glb={machine.ar.glb}
          usdz={machine.ar.usdz}
          title={title}
          fallback="#room"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-white/60 bg-ink-900/80 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
        >
          {w.ar}
        </ArLink>
        )}
      </Turntable>

      <section id="room" className="scroll-mt-20 py-20 sm:py-28">
        <Container>
          {machine.ar ? (
            <div className="flex flex-col items-start gap-10 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl">
                <h2 className="text-display-sm text-foreground">{w.roomTitle}</h2>
                <p className="mt-4 text-lead text-muted">{w.roomBody}</p>
                <ArrowLink href={localizeHref(locale, projectDetailPath(slug))} className="mt-7">{w.back}</ArrowLink>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={machine.ar.qr} alt={w.qrAlt} width={208} height={208} className="h-52 w-52 shrink-0" />
            </div>
          ) : (
            <ArrowLink href={localizeHref(locale, projectDetailPath(slug))}>{w.back}</ArrowLink>
          )}
        </Container>
      </section>
    </>
  );
}
