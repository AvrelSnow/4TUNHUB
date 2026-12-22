import type { Locale } from "@/lib/i18n/config";
import { machines3d } from "@/lib/machines-3d";
import { projectDetailPath } from "@/lib/projects";
import chargerExplode from "../components/machine3d/charger-explode.json" with { type: "json" };

/**
 * The catalog (owner, 2026-12-16): our machines as packs of files, and our own
 * ebooks to come. Books by other authors stay in the Library. Only machines
 * that are ours to sell are here: client work and supervised work are not.
 * Words are in the dictionaries, under `catalog`.
 */
export const CATALOG = "/catalog";
export const productPath = (slug: string) => `${CATALOG}/${slug}`;

/** Where each part goes when the machine opens, in metres, and when (0 to 1). */
type Explode = Record<string, { o: [number, number, number]; a: number; b: number }>;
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
};

export type ProductModel = { glb: string; wood?: string; megabytes: number; poster: string; explode: Explode; view: StudioView };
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

const BEANS = "/3d/beans-unwrapping-machine";
const CHARGER = "/3d/pedal-power-charger";

/** Items with a page of their own, by slug. */
export const products: Record<string, Product> = {
  "beans-unwrapping-machine": {
    sku: "beans-machine-pack",
    project: "beans-unwrapping-machine",
    model: {
      glb: `${BEANS}/model.glb`,
      megabytes: 3.3,
      poster: `${BEANS}/front.webp`,
      explode: {
        cover: { o: [-0.42, 0.5, 0], a: 0, b: 0.66 },
        concave: { o: [-0.12, 0.36, 0], a: 0.06, b: 0.72 },
        shaft: { o: [0.1, 0.62, 0], a: 0.14, b: 0.8 },
        bearing_a: { o: [0, 0.16, -0.16], a: 0.2, b: 0.84 },
        bearing_b: { o: [0, 0.16, 0.3], a: 0.2, b: 0.84 },
        drive: { o: [0.06, 0, -0.55], a: 0.24, b: 0.9 },
        fan: { o: [-0.62, 0, -0.1], a: 0.28, b: 0.94 },
        motor: { o: [0.85, 0, -0.1], a: 0.32, b: 1 },
        frame: { o: [0, 0, 0], a: 0, b: 1 },
      },
      view: { at: [0, 0, 0], scale: 0.5, half: [0.66, 0.64], grow: [0.2, 0.14], look: [0.45, 0.12], side: 2.2, tilt: 1.2, key: [2.9, 4.4, -0.9] },
    },
    film: { src: `${BEANS}/turn.mp4`, poster: `${BEANS}/front.webp` },
    pictures: [`${BEANS}/back.webp`, `${BEANS}/inside.webp`, `${BEANS}/open.webp`],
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
    pictures: ["exploded", "station", "drive", "electronics"].map((n) => `/images/projects/charger-white-${n}.webp`),
  },
};

/**
 * The machines on the catalog page, in order. Without a product page yet, an
 * item says "Coming soon" and leads to what can be seen of it today.
 * `document`: a full page load, because that page has its own security rules.
 */
export const machines: { project: string; image: string; product?: string; href: string; document?: boolean }[] = [
  {
    project: "beans-unwrapping-machine",
    image: `${BEANS}/front.webp`,
    product: "beans-unwrapping-machine",
    href: productPath("beans-unwrapping-machine"),
  },
  {
    project: "pedal-power-charger",
    image: `${CHARGER}/front.webp`,
    product: "pedal-power-charger",
    href: productPath("pedal-power-charger"),
  },
  { project: "motorised-wheelbarrow", image: "/images/projects/wheelbarrow-5.webp", href: projectDetailPath("motorised-wheelbarrow") },
];

/** The parts a visitor can point at in the 3D model. */
export const partNames: Record<string, Record<Locale, Record<string, string>>> = {
  "beans-unwrapping-machine": {
    en: {
      cover: "Cover with the hopper", concave: "Inner part of the cover", shaft: "Main shaft and its blades", bearing_a: "Flange bearing", bearing_b: "Flange bearing",
      drive: "Pulleys and belts", fan: "Fan", motor: "Motor", frame: "Frame and cylinder",
    },
    fr: {
      cover: "Couvercle avec la trémie", concave: "Pièce intérieure du couvercle", shaft: "Arbre principal et ses lames", bearing_a: "Palier à bride", bearing_b: "Palier à bride",
      drive: "Poulies et courroies", fan: "Ventilateur", motor: "Moteur", frame: "Châssis et cylindre",
    },
  },
};
partNames["pedal-power-charger"] = machines3d["pedal-power-charger"].names;
