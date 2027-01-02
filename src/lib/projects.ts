/**
 * ============================================================
 * PROJECTS — the evidence layer (blueprint §06, Projects P0).
 * ============================================================
 * Structural facts only (slug, category, year, tools). All prose
 * lives in the dictionaries so every project is fully bilingual.
 *
 * These are Donfack Fortune's real engineering projects. Nothing
 * here is invented; `image` stays empty until genuine project
 * photography / CAD renders exist (craft contract §1 — no stock
 * standing in for real work).
 */

import type { Locale } from "@/lib/i18n/config";
import { pictureSizes } from "@/lib/project-pictures";
import machinePoints from "./machine-points.json" with { type: "json" };
import { asset } from "@/lib/assets";

export type ProjectCategory =
  | "simulation"
  | "sustainability"
  | "mechanical"
  | "electronics"
  | "user-centered";

export type StoryPart = "problem" | "approach" | "results";

/**
 * The story of a project is a list of blocks, so each page gets its own rhythm.
 * A picture is the name of a file in public/images/projects, without ".webp".
 *
 * chapter · one part of the story, with its headline.
 *   layout  "statement"     the words alone, very large
 *           "right", "left" the picture runs off that side of the screen
 *           "under"         a wide picture, then the words
 *   paper   a plot or a sheet: shown whole on the page, never cropped
 *   whole   a photo or a render that must not lose its edges
 *   framed  a small photo, shown whole at a size where it stays sharp
 *   tint    a render on white, set on Ghost White so its edges show
 * plate   · one picture across the whole screen; `focus` is its object-position.
 */
export type StoryBlock =
  | { kind: "chapter"; part: StoryPart; layout: "statement" }
  | { kind: "chapter"; part: StoryPart; layout: "right" | "left" | "under"; shot: string; paper?: boolean; whole?: boolean; framed?: boolean; tint?: boolean }
  | { kind: "plate"; shot: string; focus?: string };

/**
 * The opening of a page.
 *   "cover" a tall picture fills one half of the first screen, to the edges
 *   "stage" a wide dark picture fills the whole first screen
 *   "wide"  the title, then one wide picture
 * `exploded`: the same view with the parts apart. The opening then gets a
 * button (and a hover) that shows it.
 * `rendered`: the picture is a 3D rendering, so it says so.
 */
export type Opening = {
  layout: "cover" | "stage" | "wide";
  dark?: boolean;
  /** Replaces `image` in the opening only. `image` then stays for the story. */
  shot?: string;
  exploded?: string;
  rendered?: boolean;
};

type Point = { at: [x: number, y: number]; label: [x: number, y: number] };

/** How far the work got at one step: done, partly done, not yet. */
export type Step = "yes" | "part" | "no";

/**
 * The machine page (owner, 2026-12-24): one format for every machine. The race
 * car and the train brakes have no `machine`: they keep the earlier page.
 * Its words are under `machine` in the dictionaries, in the same order.
 */
export type Machine = {
  /** One picture with its parts named. Positions are % of the picture: `at` the
      point on the machine, `label` the middle of its name (outside a narrow
      picture: below 0 or above 100). `photo`: not a render on white. */
  parts: { shot: string; points: Point[]; photo?: boolean };
  /** 3D model, calculations, drawings, built, tested. */
  steps: [Step, Step, Step, Step, Step];
  /** The sheets worth showing, by file name. `gallery` stays the full record. */
  docs: string[];
  /** Its page in the catalog. Without one, the files are a question by message. */
  product?: string;
  /** The project offered at the bottom of the page. */
  next: string;
};

export type Project = {
  slug: string;
  category: ProjectCategory;
  /** Display year. */
  year: string;
  tools: string[];
  /** Our own photo or render (public/images/projects/…). Absent: the page is words only. */
  image?: string;
  /** Extra real documentation shots; captions live in the dictionary. */
  gallery?: string[];
  opening: Opening;
  story: StoryBlock[];
  machine?: Machine;
  /** Self-hosted animation (public/videos/…), one file per language when it has
      text on screen, and the still shown before it plays. */
  video?: { src: string | Record<Locale, string>; poster: string };
  /** Drawings that are not published: only blurred stills, offered on request. */
  lockedPlans?: string[];
  /** Design work not manufactured yet: stays off the home page's "built" rail. */
  onPaper?: boolean;
  featured?: boolean;
};

export const projectCategories: ProjectCategory[] = [
  "simulation",
  "sustainability",
  "mechanical",
  "electronics",
  "user-centered",
];

const IMG = asset("/images/projects");

/**
 * One page per project, inside the Projects section. Until 2026-12-14 they
 * lived under /about/founder/projects; next.config.ts redirects that address.
 */
export const PROJECT_DETAIL_BASE = "/projects";
export const projectDetailPath = (slug: string) => `${PROJECT_DETAIL_BASE}/${slug}`;

/** The file of a picture, and back: "pedal-13" ⇄ "/images/projects/pedal-13.webp". */
export const pictureSrc = (name: string) => `${IMG}/${name}.webp`;
export const pictureName = (src: string) => src.slice(IMG.length + 1, -".webp".length);

const has = (name: string) => name in pictureSizes;

/**
 * The studio renders of a machine, by file name: `shredder-white-opening`,
 * `-exploded`, `-problem`, `-whole`, `-approach`, `-film`. Each one takes its
 * place on the page as soon as it is there; until then, `until` stands in.
 * scripts/machine-pictures/import.mjs brings them in.
 */
const studio = (name: string) => ({
  /** The closed and the opened view share one camera, so they change together. */
  opening: (until: Opening): Opening =>
    has(`${name}-opening`)
      ? { layout: "cover", shot: `${name}-opening`, exploded: has(`${name}-exploded`) ? `${name}-exploded` : undefined, rendered: true }
      : until,
  chapter: (part: "problem" | "approach", until: string, photo?: boolean): StoryBlock => ({
    kind: "chapter",
    part,
    layout: part === "problem" ? "right" : "left",
    whole: true,
    ...(has(`${name}-${part}`) ? { shot: `${name}-${part}`, tint: true } : { shot: until, tint: !photo }),
  }),
  parts: (until: Machine["parts"]): Machine["parts"] =>
    has(`${name}-whole`) ? { shot: `${name}-whole`, points: (machinePoints as unknown as Record<string, Point[]>)[name] } : until,
  /** One film per language, and its still. */
  film: (until?: Project["video"]): Project["video"] =>
    has(`${name}-film`)
      ? { src: { en: `/videos/${name}-film-en.mp4`, fr: `/videos/${name}-film-fr.mp4` }, poster: `${IMG}/${name}-film.webp` }
      : until,
});

const shredder = studio("shredder-white");
const wheelbarrow = studio("wheelbarrow-white");

export const projects: Project[] = [
  {
    /** In progress, and words only: no picture until there is one of our own model. */
    slug: "fsae-race-car",
    category: "mechanical",
    year: "2026",
    tools: ["SolidWorks"],
    onPaper: true,
    opening: { layout: "cover" },
    story: [
      { kind: "chapter", part: "problem", layout: "statement" },
      { kind: "chapter", part: "approach", layout: "statement" },
      { kind: "chapter", part: "results", layout: "statement" },
    ],
  },
  {
    slug: "banana-pseudostem-shredder",
    category: "sustainability",
    year: "2025",
    tools: ["SolidWorks", "Mechanical sizing", "Lab testing"],
    image: `${IMG}/shredder-photo.webp`,
    /** Sheets 1 and 7 to 14 were readable drawings: now offered on request. */
    gallery: [2, 3, 4, 5, 6].map((n) => `${IMG}/banana-${n}.webp`),
    lockedPlans: Array.from({ length: 4 }, (_, i) => `${IMG}/banana-plan-${i + 1}.webp`),
    /**
     * Workshop photos stand in for the renders. In shredder-photo, the names on
     * the banner are blurred: the readable photo is never served.
     */
    video: shredder.film(),
    opening: shredder.opening({ layout: "cover", shot: "shredder-photo" }),
    story: [
      shredder.chapter("problem", "shredder-chamber", true),
      shredder.chapter("approach", "shredder-drive", true),
      { kind: "chapter", part: "results", layout: "right", shot: "shredder-workshop", framed: true },
    ],
    machine: {
      parts: shredder.parts({
        shot: "shredder-photo",
        photo: true,
        points: [
          { at: [38, 22], label: [-38, 14] },
          { at: [63.7, 30.7], label: [138, 20] },
          { at: [67.7, 50], label: [138, 48] },
          { at: [77, 77], label: [138, 80] },
          { at: [43.5, 71], label: [-38, 70] },
        ],
      }),
      steps: ["yes", "yes", "yes", "yes", "yes"],
      docs: ["banana-2", "banana-5", "banana-3", "banana-4"],
      next: "motorised-wheelbarrow",
    },
    featured: true,
  },
  {
    slug: "locomotive-braking-analysis",
    category: "mechanical",
    year: "2023",
    tools: ["Reverse engineering", "2D/3D drawings", "MIG-MAG welding"],
    image: `${IMG}/braking-hero.webp`,
    /** No drawing, not even blurred: the one shown before carried the client's title block. */
    gallery: [`${IMG}/braking-1.webp`, `${IMG}/braking-2.webp`],
    opening: { layout: "cover" },
    story: [
      { kind: "chapter", part: "problem", layout: "statement" },
      { kind: "chapter", part: "approach", layout: "right", shot: "braking-2", whole: true },
      { kind: "chapter", part: "results", layout: "under", shot: "braking-1" },
    ],
    featured: true,
  },
  {
    slug: "motorised-wheelbarrow",
    category: "mechanical",
    year: "2024",
    tools: ["Hands-on fabrication", "Welding", "SolidWorks", "AutoCAD", "Blender"],
    image: `${IMG}/wheelbarrow-hero.webp`,
    /** Sheets 1 to 3 were readable drawings: now offered on request. */
    gallery: [4, 5, 6, 7, 8].map((n) => `${IMG}/wheelbarrow-${n}.webp`),
    lockedPlans: Array.from({ length: 3 }, (_, i) => `${IMG}/wheelbarrow-plan-${i + 1}.webp`),
    /**
     * Two machines, never mixed. wheelbarrow-white-*: the new version, a 3D
     * model, not built. wheelbarrow-hero: the photo of the machine built in
     * 2024, beside the result. wheelbarrow-4 to 8: the first 3D model, made after the build.
     */
    video: wheelbarrow.film(),
    opening: wheelbarrow.opening({ layout: "cover", shot: "wheelbarrow-5", rendered: true }),
    story: [
      wheelbarrow.chapter("problem", "wheelbarrow-6"),
      wheelbarrow.chapter("approach", "wheelbarrow-tray", true),
      { kind: "chapter", part: "results", layout: "right", shot: "wheelbarrow-hero", framed: true },
    ],
    machine: {
      parts: wheelbarrow.parts({
        shot: "wheelbarrow-5",
        points: [
          { at: [88, 9], label: [107, 5] },
          { at: [38, 24], label: [-5, 12] },
          { at: [33, 73], label: [-4, 68] },
          { at: [50.5, 61], label: [66, 92] },
          { at: [90, 50], label: [106, 70] },
        ],
      }),
      steps: ["yes", "part", "yes", "part", "no"],
      docs: ["wheelbarrow-4", "wheelbarrow-8", "wheelbarrow-7"],
      product: "motorised-wheelbarrow",
      next: "pedal-power-charger",
    },
  },
  {
    slug: "pedal-power-charger",
    category: "electronics",
    year: "2023",
    tools: ["SolidWorks weldment", "FEA", "Electronics"],
    image: `${IMG}/pedal-hero.webp`,
    /** Sheets 3–5 were readable drawings: now offered on request. */
    /** The first eleven show the 2023 machine; the last three, the adult version (3D model). */
    gallery: [
      ...[1, 2, 6, 7, 8, 10, 11, 12, 13, 14, 15].map((n) => `${IMG}/pedal-${n}.webp`),
      ...["whole", "phones", "electronics"].map((n) => `${IMG}/charger-white-${n}.webp`),
    ],
    video: {
      src: { en: "/videos/pedal-power-walkthrough-en.mp4", fr: "/videos/pedal-power-walkthrough-fr.mp4" },
      poster: `${IMG}/pedal-film.webp`,
    },
    lockedPlans: Array.from({ length: 4 }, (_, i) => `${IMG}/pedal-plan-${i + 1}.webp`),
    /**
     * Two machines, never mixed. charger-white-*: the adult version, a 3D model,
     * not built. pedal-workshop-2023: the photo of the machine built in 2023, beside the result.
     */
    opening: { layout: "cover", shot: "charger-white-opening", exploded: "charger-white-exploded", rendered: true },
    story: [
      { kind: "chapter", part: "problem", layout: "right", shot: "charger-white-station", whole: true, tint: true },
      { kind: "chapter", part: "approach", layout: "left", shot: "charger-white-drive", whole: true, tint: true },
      { kind: "chapter", part: "results", layout: "right", shot: "pedal-workshop-2023", framed: true },
    ],
    machine: {
      parts: {
        shot: "charger-white-whole",
        points: [
          { at: [26.8, 74.6], label: [9, 50] },
          { at: [34, 41], label: [14, 17] },
          { at: [80, 20], label: [91, 42] },
          { at: [43, 61.5], label: [63, 95] },
          { at: [61.5, 68.1], label: [86, 81] },
        ],
      },
      steps: ["yes", "yes", "yes", "part", "no"],
      docs: ["pedal-7", "pedal-8", "pedal-6", "charger-white-phones"],
      product: "pedal-power-charger",
      next: "helical-gear-reducer",
    },
  },
  {
    slug: "beans-unwrapping-machine",
    category: "user-centered",
    year: "2023",
    tools: ["SolidWorks", "AutoCAD", "Blender", "Power transmission"],
    image: `${IMG}/beans-hero.webp`,
    /** Sheets 5 and 6 were readable drawings: now offered on request. */
    gallery: [16, 17, 18, 19, 20, 1, 2, 3, 4, 10].map((n) => `${IMG}/beans-${n}.webp`),
    video: {
      src: { en: "/videos/beans-walkthrough-en.mp4", fr: "/videos/beans-walkthrough-fr.mp4" },
      poster: `${IMG}/beans-poster.webp`,
    },
    lockedPlans: Array.from({ length: 4 }, (_, i) => `${IMG}/beans-plan-${i + 1}.webp`),
    /**
     * Two machines, never mixed. beans-11 to beans-20: the 2026 redesign, a 3D
     * model, not built or tested. beans-hero: the photo of the machine built in
     * 2023, beside the result.
     */
    opening: { layout: "cover", shot: "beans-11", exploded: "beans-12", rendered: true },
    story: [
      { kind: "chapter", part: "problem", layout: "right", shot: "beans-14", whole: true, tint: true },
      { kind: "chapter", part: "approach", layout: "left", shot: "beans-15", whole: true, tint: true },
      { kind: "chapter", part: "results", layout: "right", shot: "beans-hero", framed: true },
    ],
    machine: {
      parts: {
        shot: "beans-13",
        points: [
          { at: [42, 43.5], label: [14, 32] },
          { at: [66, 11.5], label: [84, 12] },
          { at: [66.5, 60], label: [85, 56] },
          { at: [55, 80], label: [80, 88] },
          { at: [31.9, 67.3], label: [14, 72] },
        ],
      },
      steps: ["yes", "yes", "yes", "part", "no"],
      docs: ["beans-16", "beans-17", "beans-18", "beans-19", "beans-10", "beans-3", "beans-2", "beans-1"],
      product: "beans-unwrapping-machine",
      next: "banana-pseudostem-shredder",
    },
  },
  {
    /**
     * A student project the owner mentored. Only the 3D assembly is shown: no readable 2D
     * drawing (the previews are blurred in the file itself), no sizing study,
     * no CAD downloads, no names. The one workshop photo is the display image
     * (the dismantled unit, owner's choice); the page opens on the render.
     */
    slug: "helical-gear-reducer",
    category: "mechanical",
    year: "2026",
    tools: ["Reverse engineering", "SolidWorks", "AutoCAD", "Blender"],
    image: `${IMG}/reducer-photo.webp`,
    gallery: ["photo", 1, 2, 4].map((n) => `${IMG}/reducer-${n}.webp`),
    video: {
      src: { en: "/videos/gear-reducer-walkthrough-en.mp4", fr: "/videos/gear-reducer-walkthrough-fr.mp4" },
      poster: `${IMG}/reducer-film.webp`,
    },
    lockedPlans: Array.from({ length: 4 }, (_, i) => `${IMG}/reducer-plan-${i + 1}.webp`),
    /**
     * reducer-11 to reducer-15 are the final renders of the redesigned unit on
     * a white studio; 11 and 12 share one camera. Not built yet, so the photo
     * beside the result is the unit as it arrived, and its caption says so.
     */
    opening: { layout: "cover", shot: "reducer-11", exploded: "reducer-12", rendered: true },
    story: [
      { kind: "chapter", part: "problem", layout: "right", shot: "reducer-13", whole: true, tint: true },
      { kind: "chapter", part: "approach", layout: "left", shot: "reducer-15", whole: true, tint: true },
      { kind: "chapter", part: "results", layout: "right", shot: "reducer-photo", framed: true },
    ],
    machine: {
      parts: {
        shot: "reducer-14",
        points: [
          { at: [45, 37], label: [15, 20] },
          { at: [33.6, 52], label: [11, 62] },
          { at: [45, 71], label: [18, 90] },
          { at: [71, 47], label: [87, 28] },
          { at: [60.5, 76], label: [86, 84] },
        ],
      },
      steps: ["yes", "yes", "yes", "no", "no"],
      docs: ["reducer-1", "reducer-2", "reducer-4"],
      next: "beans-unwrapping-machine",
    },
    onPaper: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
