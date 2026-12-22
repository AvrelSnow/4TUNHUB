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
 * plate   · one picture across the whole screen; `focus` is its object-position.
 */
export type StoryBlock =
  | { kind: "chapter"; part: StoryPart; layout: "statement" }
  | { kind: "chapter"; part: StoryPart; layout: "right" | "left" | "under"; shot: string; paper?: boolean; whole?: boolean; framed?: boolean }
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

export type Project = {
  slug: string;
  category: ProjectCategory;
  /** Display year. */
  year: string;
  tools: string[];
  /** Real photo/render (public/images/projects/…). Absent → generative visual. */
  image?: string;
  /** Extra real documentation shots; captions live in the dictionary. */
  gallery?: string[];
  opening: Opening;
  story: StoryBlock[];
  /** True when `image` illustrates the subject but isn't the engineer's own output. */
  imageIllustrative?: boolean;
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

const IMG = "/images/projects";

/**
 * One page per project, inside the Projects section. Until 2026-12-14 they
 * lived under /about/founder/projects; next.config.ts redirects that address.
 */
export const PROJECT_DETAIL_BASE = "/projects";
export const projectDetailPath = (slug: string) => `${PROJECT_DETAIL_BASE}/${slug}`;

/** The file of a picture, and back: "pedal-13" ⇄ "/images/projects/pedal-13.webp". */
export const pictureSrc = (name: string) => `${IMG}/${name}.webp`;
export const pictureName = (src: string) => src.slice(IMG.length + 1, -".webp".length);

export const projects: Project[] = [
  {
    slug: "fsae-race-car",
    category: "simulation",
    year: "2025",
    tools: ["SolidWorks", "FEA", "CFD"],
    image: `${IMG}/fsae-hero.webp`,
    /** The photo illustrates the vehicle class; the real work is CAD + FEA/CFD. */
    imageIllustrative: true,
    opening: { layout: "cover" },
    story: [
      { kind: "chapter", part: "problem", layout: "statement" },
      { kind: "chapter", part: "approach", layout: "statement" },
      { kind: "chapter", part: "results", layout: "statement" },
    ],
    featured: true,
  },
  {
    slug: "banana-pseudostem-shredder",
    category: "sustainability",
    year: "2025",
    tools: ["SolidWorks", "Mechanical sizing", "Lab testing"],
    image: `${IMG}/banana-hero.webp`,
    /** Sheets 1 and 7 to 14 were readable drawings: now offered on request. */
    gallery: [2, 3, 4, 5, 6].map((n) => `${IMG}/banana-${n}.webp`),
    lockedPlans: Array.from({ length: 4 }, (_, i) => `${IMG}/banana-plan-${i + 1}.webp`),
    opening: { layout: "cover" },
    story: [
      { kind: "chapter", part: "problem", layout: "statement" },
      { kind: "chapter", part: "approach", layout: "left", shot: "banana-3", paper: true },
      { kind: "chapter", part: "results", layout: "under", shot: "banana-2", paper: true },
    ],
    featured: true,
  },
  {
    slug: "locomotive-braking-analysis",
    category: "simulation",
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
    tools: ["Hands-on fabrication", "Welding", "Ergonomic design"],
    image: `${IMG}/wheelbarrow-hero.webp`,
    /** Sheets 1 to 3 were readable drawings: now offered on request. */
    gallery: [4, 5, 6, 7, 8].map((n) => `${IMG}/wheelbarrow-${n}.webp`),
    lockedPlans: Array.from({ length: 3 }, (_, i) => `${IMG}/wheelbarrow-plan-${i + 1}.webp`),
    opening: { layout: "wide" },
    story: [
      { kind: "chapter", part: "problem", layout: "statement" },
      { kind: "chapter", part: "approach", layout: "statement" },
      { kind: "chapter", part: "results", layout: "statement" },
    ],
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
      { kind: "chapter", part: "problem", layout: "right", shot: "charger-white-station", whole: true },
      { kind: "plate", shot: "charger-white-plate" },
      { kind: "chapter", part: "approach", layout: "left", shot: "charger-white-drive", whole: true },
      { kind: "chapter", part: "results", layout: "right", shot: "pedal-workshop-2023", framed: true },
    ],
  },
  {
    slug: "beans-unwrapping-machine",
    category: "user-centered",
    year: "2023",
    tools: ["SolidWorks", "Power transmission", "Mechanical design"],
    image: `${IMG}/beans-hero.webp`,
    /** Sheets 5 and 6 were readable drawings: now offered on request. */
    gallery: [1, 2, 3, 4, 7, 8, 9, 10].map((n) => `${IMG}/beans-${n}.webp`),
    video: { src: "/videos/beans-unwrapping-machine.mp4", poster: `${IMG}/beans-poster.webp` },
    lockedPlans: Array.from({ length: 4 }, (_, i) => `${IMG}/beans-plan-${i + 1}.webp`),
    /**
     * Laid out like the pedal charger. beans-11 to beans-15 are STAND-INS taken
     * from the web model, painted like the machine as built: the final renders
     * replace them file for file, from the same cameras
     * (scripts/stand-ins/shots.json, brief in docs/renders/beans-render-brief.md).
     * The result keeps the workshop photo: the proof is the real machine.
     */
    opening: { layout: "cover", shot: "beans-11", exploded: "beans-12", rendered: true },
    story: [
      { kind: "chapter", part: "problem", layout: "right", shot: "beans-13", whole: true },
      { kind: "plate", shot: "beans-14" },
      { kind: "chapter", part: "approach", layout: "left", shot: "beans-15", whole: true },
      { kind: "chapter", part: "results", layout: "right", shot: "beans-hero" },
    ],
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
    gallery: [`${IMG}/reducer-photo.webp`, `${IMG}/reducer-12.webp`],
    video: {
      src: { en: "/videos/gear-reducer-walkthrough-en.mp4", fr: "/videos/gear-reducer-walkthrough-fr.mp4" },
      poster: `${IMG}/reducer-film.webp`,
    },
    lockedPlans: Array.from({ length: 4 }, (_, i) => `${IMG}/reducer-plan-${i + 1}.webp`),
    /**
     * Laid out like the pedal charger. reducer-11 to reducer-15 are renders of
     * the redesigned unit on a white studio. Not built yet, so the result stays
     * a statement, with no picture.
     */
    opening: { layout: "cover", shot: "reducer-11", rendered: true },
    story: [
      { kind: "chapter", part: "problem", layout: "right", shot: "reducer-13", whole: true },
      { kind: "plate", shot: "reducer-14" },
      { kind: "chapter", part: "approach", layout: "left", shot: "reducer-15", whole: true },
      { kind: "chapter", part: "results", layout: "statement" },
    ],
    onPaper: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
