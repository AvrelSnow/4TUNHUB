import type { Locale } from "@/lib/i18n/config";
import { machines3d } from "@/lib/machines-3d";
import chargerExplode from "../components/machine3d/charger-explode.json" with { type: "json" };
import reducer from "../components/machine3d/reducer.json" with { type: "json" };
import { asset } from "@/lib/assets";

/**
 * The catalog (owner, 2026-12-16): our machines as packs of files, and our own
 * resources to come, ebooks included. Books by other authors stay in the Library. Only machines
 * that are ours to sell are here: client work and supervised work are not, except
 * the reducer, whose page says it began as a student project (owner, 2026-12-26).
 * Words are in the dictionaries, under `catalog`.
 */
export const CATALOG = "/catalog";
export const productPath = (slug: string) => `${CATALOG}/${slug}`;

/** Where each part goes when the machine opens, in metres, and when (0 to 1). */
type Explode = Record<string, { o: [number, number, number]; a: number; b: number } | { path: [number, number, [number, number, number]][] }>;
/** How the machine stands in the studio: see `CHARGER` in machine3d/viewer.js. */
type StudioView = {
  at: [number, number, number];
  scale: number;
  half: [number, number];
  grow: [number, number];
  look: [number, number];
  side: number;
  tilt: number;
  key: [number, number, number];
  inside?: [number, number];
  time?: [number, number];
  slide?: [number, number];
};

export type ProductModel = { glb: string; wood?: string; megabytes: number; poster: string; explode: Explode; view: StudioView; /** Which parts turn, and how fast. */ motion?: Record<string, unknown> };
export type Product = {
  /** Its line in src/lib/packs.ts: name in the cart, and price. */
  sku: string;
  /** Its page in Projects, which tells how it was designed. */
  project: string;
  /** The pack is a later design than the project page tells, so its facts are not repeated. */
  newDesign?: boolean;
  model: ProductModel;
  film?: { src: string; poster: string };
  /** 3D pictures only; their descriptions are in the dictionary, in order. */
  pictures: string[];
};

const BEANS = asset("/3d/beans-unwrapping-machine");
const CHARGER = asset("/3d/pedal-power-charger");
const REDUCER = asset("/3d/helical-gear-reducer");
const BARROW = asset("/3d/motorised-wheelbarrow");

/** Items with a page of their own, by slug. */
export const products: Record<string, Product> = {
  "beans-unwrapping-machine": {
    sku: "beans-machine-pack",
    project: "beans-unwrapping-machine",
    newDesign: true,
    model: {
      glb: `${BEANS}/model.bin`,
      megabytes: 0.8,
      poster: `${BEANS}/front.webp`,
      explode: {
        cover: { o: [0, 1.52, 0], a: 0, b: 0.62 },
        pin: { o: [-0.3, 1.52, 0], a: 0.02, b: 0.64 },
        rotor: { o: [0, 1.06, 0], a: 0.08, b: 0.72 },
        bearing_a: { o: [0, 1.06, -0.2], a: 0.12, b: 0.8 },
        bearing_b: { o: [0, 1.06, 0.2], a: 0.12, b: 0.8 },
        grid: { o: [0, 0.72, 0], a: 0.14, b: 0.8 },
        trough: { o: [0, 0.18, 0], a: 0.18, b: 0.84 },
        outlets: { o: [0.62, 0, 0.12], a: 0.24, b: 0.9 },
        controls: { o: [0.45, 0.2, 0.3], a: 0.26, b: 0.92 },
        guard: { o: [0, 0.1, -0.95], a: 0.1, b: 0.8 },
        drive: { o: [0, 0.1, -0.5], a: 0.2, b: 0.9 },
        fan: { o: [-0.72, 0.05, -0.1], a: 0.26, b: 0.94 },
        motor: { o: [0.55, 0, -0.4], a: 0.3, b: 1 },
        frame: { o: [0, 0, 0], a: 0, b: 1 },
      },
      view: { at: [0, 0, 0], scale: 0.62, half: [0.72, 0.61], grow: [0.42, 0.36], look: [0.44, 0.44], side: -2.1, tilt: 1.28, key: [-2.9, 4.4, -0.9] },
    },
    film: { src: "/3d/beans-unwrapping-machine/turn.mp4", poster: `${BEANS}/turn.webp` },
    pictures: [`${BEANS}/cover-open.webp`, `${BEANS}/parts.webp`, `${BEANS}/drive.webp`, `${BEANS}/outlet.webp`],
  },
  "pedal-power-charger": {
    sku: "charger-machine-pack",
    project: "pedal-power-charger",
    newDesign: true,
    model: {
      glb: `${CHARGER}/model.bin`,
      wood: `${CHARGER}/wood.jpg`,
      megabytes: 3.4,
      poster: `${CHARGER}/front.webp`,
      explode: chargerExplode as unknown as Explode,
      view: { at: [-0.704, 0.014, -0.176], scale: 0.704, half: [1.02, 0.7], grow: [0.2, 0.2], look: [0.4, 0.1], side: -0.62, tilt: 1.28, key: [-2.6, 3.6, 2.4] },
    },
    pictures: ["exploded", "station", "drive", "electronics"].map((n) => asset(`/images/projects/charger-white-${n}.webp`)),
  },
  "helical-gear-reducer": {
    sku: "reducer-machine-pack",
    project: "helical-gear-reducer",
    newDesign: true,
    model: {
      glb: `${REDUCER}/model.bin`,
      megabytes: 2.9,
      poster: `${REDUCER}/front.webp`,
      // `cut` is the half casing: hidden here, it only shows the inside on the 3D page.
      explode: { ...reducer.explode, cut: { o: [0, 0, 0], a: 0, b: 1 } } as unknown as Explode,
      motion: reducer.motion,
      view: { at: [-0.13, 0.472, 0], scale: 1.9, half: [0.7, 0.72], grow: [0.85, 0.3], look: [0.42, 0], side: -2.5, tilt: 1.15, inside: [3.3, 0.95], key: [-2.6, 3.6, -2.4], time: [8, 6], slide: [0, 0.75] },
    },
    pictures: [12, 13, 14, 15].map((n) => asset(`/images/projects/reducer-${n}.webp`)),
  },
  "motorised-wheelbarrow": {
    sku: "wheelbarrow-machine-pack",
    project: "motorised-wheelbarrow",
    newDesign: true,
    model: {
      glb: `${BARROW}/model.bin`,
      megabytes: 2.3,
      poster: `${BARROW}/front.webp`,
      // The machine is lifted off its engine, then opens: the moves of the exploded picture.
      explode: {
        tray: { path: [[0, 0.55, [0, 0.56, 0]], [0.35, 1, [0, 0.5, 0]]] },
        frame_top: { path: [[0.1, 0.6, [0, 0.27, 0]], [0.35, 1, [0, 0.5, 0]]] },
        guard: { path: [[0.15, 0.6, [-0.3, 0, 0]], [0.35, 1, [0, 0.5, 0]]] },
        platform: { path: [[0.2, 0.7, [0.36, 0, 0]], [0.35, 1, [0, 0.5, 0]]] },
        wheel_left: { path: [[0.2, 0.85, [0.36, 0, 0.16]], [0.35, 1, [0, 0.5, 0]]] },
        wheel_right: { path: [[0.2, 0.85, [0.36, 0, -0.16]], [0.35, 1, [0, 0.5, 0]]] },
        nut_left: { path: [[0.2, 0.85, [0.36, 0, 0.25]], [0.35, 1, [0, 0.5, 0]]] },
        nut_right: { path: [[0.2, 0.85, [0.36, 0, -0.25]], [0.35, 1, [0, 0.5, 0]]] },
        pins: { path: [[0.05, 0.35, [0, 0, -0.17]], [0.35, 1, [0, 0.5, 0]]] },
        pins2: { path: [[0.05, 0.35, [0, 0, 0.06]], [0.35, 1, [0, 0.5, 0]]] },
        frame_low: { path: [[0.35, 1, [0, 0.5, 0]]] },
        engine: { path: [[0, 0.35, [0.055, 0, 0]]] },
      },
      view: { at: [0, 0, 0], scale: 0.7, half: [0.76, 0.43], grow: [0.18, 0.28], look: [0.34, 0.29], side: -0.87, tilt: 1.2, key: [-2.6, 3.6, 2.4] },
    },
    pictures: ["exploded", "problem", "approach", "whole"].map((n) => asset(`/images/projects/wheelbarrow-white-${n}.webp`)),
  },
};

/**
 * The machines on the catalog page, in order. Without a product page yet, an
 * item says "Coming soon" and leads to what can be seen of it today.
 * `document`: a full page load, because that page has its own security rules.
 * `square`: the picture is square, so its soft shadow fades at its own edges.
 * `open`: the same view with the parts apart, shown on hover. `holds`: the
 * lines of its file list that its card shows.
 */
export const machines: { project: string; image: string; open?: string; square?: boolean; holds?: number[]; product?: string; href: string; document?: boolean }[] = [
  {
    project: "beans-unwrapping-machine",
    image: `${BEANS}/front.webp`,
    open: `${BEANS}/parts.webp`,
    square: true,
    holds: [0, 1, 2],
    product: "beans-unwrapping-machine",
    href: productPath("beans-unwrapping-machine"),
  },
  {
    project: "pedal-power-charger",
    image: `${CHARGER}/front.webp`,
    open: asset("/images/projects/charger-white-exploded.webp"),
    square: true,
    holds: [0, 1, 2],
    product: "pedal-power-charger",
    href: productPath("pedal-power-charger"),
  },
  {
    project: "helical-gear-reducer",
    image: `${REDUCER}/front.webp`,
    open: asset("/images/projects/reducer-12.webp"),
    holds: [0, 1, 3],
    product: "helical-gear-reducer",
    href: productPath("helical-gear-reducer"),
  },
  {
    project: "motorised-wheelbarrow",
    image: `${BARROW}/front.webp`,
    open: asset("/images/projects/wheelbarrow-white-exploded.webp"),
    square: true,
    holds: [0, 1, 2],
    product: "motorised-wheelbarrow",
    href: productPath("motorised-wheelbarrow"),
  },
];

/** The parts a visitor can point at in the 3D model. */
export const partNames: Record<string, Record<Locale, Record<string, string>>> = Object.fromEntries(
  Object.keys(products).map((slug) => [slug, machines3d[slug].names]),
);
