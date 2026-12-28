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
    film: { src: `${BEANS}/turn.mp4`, poster: `${BEANS}/turn.webp` },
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
    pictures: [],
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
      frame: "Welded frame",
      trough: "Trough with its fixed rods",
      grid: "Seed grid and divider",
      outlets: "Outlets and air duct",
      cover: "Cover with the hopper",
      pin: "Hinge pin",
      rotor: "Rotor: 30 blades, 3 paddles",
      bearing_a: "Flange bearing",
      bearing_b: "Flange bearing",
      drive: "Pulleys and belts",
      guard: "Belt guard",
      motor: "Motor, 2.2 kW",
      fan: "Fan and its shaft",
      controls: "Cover switch and emergency stop",
    },
    fr: {
      frame: "Châssis soudé",
      trough: "Cuve et ses tiges fixes",
      grid: "Grille à graines et séparateur",
      outlets: "Sorties et conduit d'air",
      cover: "Couvercle avec la trémie",
      pin: "Axe de charnière",
      rotor: "Rotor : 30 lames, 3 palettes",
      bearing_a: "Palier à bride",
      bearing_b: "Palier à bride",
      drive: "Poulies et courroies",
      guard: "Carter de courroies",
      motor: "Moteur, 2,2 kW",
      fan: "Ventilateur et son arbre",
      controls: "Interrupteur du couvercle et arrêt d'urgence",
    },
  },
};
partNames["pedal-power-charger"] = machines3d["pedal-power-charger"].names;
