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
 * plate   · one picture across the whole screen; `focus` is its object-position.
 */
export type StoryBlock =
  | { kind: "chapter"; part: StoryPart; layout: "statement" }
  | { kind: "chapter"; part: StoryPart; layout: "right" | "left" | "under"; shot: string; paper?: boolean; whole?: boolean }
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
  /** Self-hosted animation (public/videos/…) and the still shown before it plays. */
  video?: { src: string; poster: string };
  /** Drawings that are not published: only blurred stills, offered on request. */
  lockedPlans?: string[];
  /** Design work not manufactured yet: stays off the home page's "built" rail. */
  onPaper?: boolean;
  /** Deep link to this project on the founder's personal portfolio. */
  portfolioUrl?: string;
  featured?: boolean;
};

/** The founder's personal portfolio (redirects to donfackfortune.me). */
const PORTFOLIO = "https://donfackfortune.com/projects";

export const projectCategories: ProjectCategory[] = [
  "simulation",
  "sustainability",
  "mechanical",
  "electronics",
  "user-centered",
];

const IMG = "/images/projects";

/**
 * The canonical, enriched project case studies live inside the founder's
 * portfolio (About section). The /projects pillar and every proof card link
 * here — one detail page per project, no duplicates.
 */
export const PROJECT_DETAIL_BASE = "/about/founder/projects";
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
    portfolioUrl: `${PORTFOLIO}/project-fsae-car.html`,
    featured: true,
  },
  {
    slug: "banana-pseudostem-shredder",
    category: "sustainability",
    year: "2025",
    tools: ["SolidWorks", "Mechanical sizing", "Lab testing"],
    image: `${IMG}/banana-hero.webp`,
    gallery: Array.from({ length: 14 }, (_, i) => `${IMG}/banana-${i + 1}.webp`),
    opening: { layout: "cover" },
    story: [
      { kind: "chapter", part: "problem", layout: "statement" },
      { kind: "chapter", part: "approach", layout: "left", shot: "banana-3", paper: true },
      { kind: "chapter", part: "results", layout: "under", shot: "banana-2", paper: true },
    ],
    portfolioUrl: `${PORTFOLIO}/project-banana-shredder.html`,
    featured: true,
  },
  {
    slug: "locomotive-braking-analysis",
    category: "simulation",
    year: "2023",
    tools: ["Reverse engineering", "2D/3D drawings", "MIG-MAG welding"],
    image: `${IMG}/braking-hero.webp`,
    gallery: [`${IMG}/braking-1.webp`, `${IMG}/braking-2.webp`, `${IMG}/braking-3.webp`],
    opening: { layout: "cover" },
    story: [
      { kind: "chapter", part: "problem", layout: "statement" },
      { kind: "chapter", part: "approach", layout: "right", shot: "braking-2", whole: true },
      { kind: "chapter", part: "results", layout: "under", shot: "braking-1" },
    ],
    portfolioUrl: `${PORTFOLIO}/project-train-braking-system.html`,
    featured: true,
  },
  {
    slug: "motorised-wheelbarrow",
    category: "mechanical",
    year: "2024",
    tools: ["Hands-on fabrication", "Welding", "Ergonomic design"],
    image: `${IMG}/wheelbarrow-hero.webp`,
    gallery: Array.from({ length: 8 }, (_, i) => `${IMG}/wheelbarrow-${i + 1}.webp`),
    opening: { layout: "wide" },
    story: [
      { kind: "chapter", part: "problem", layout: "statement" },
      { kind: "chapter", part: "approach", layout: "statement" },
      { kind: "chapter", part: "results", layout: "statement" },
    ],
    portfolioUrl: `${PORTFOLIO}/project-wheelbarrow.html`,
  },
  {
    slug: "pedal-power-charger",
    category: "electronics",
    year: "2023",
    tools: ["SolidWorks weldment", "FEA", "Electronics"],
    image: `${IMG}/pedal-hero.webp`,
    /** Sheets 3–5 were readable drawings: now offered on request. */
    gallery: [1, 2, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((n) => `${IMG}/pedal-${n}.webp`),
    video: { src: "/videos/pedal-power-charger.mp4", poster: `${IMG}/pedal-poster.webp` },
    lockedPlans: Array.from({ length: 4 }, (_, i) => `${IMG}/pedal-plan-${i + 1}.webp`),
    /**
     * When the 3D rendering is ready: opening → add shot: "<file>", rendered: true
     * and exploded: "<file>"; then give "results" layout "left" and shot "pedal-hero",
     * so the workshop photo stands beside the result.
     */
    opening: { layout: "cover", dark: true },
    story: [
      { kind: "chapter", part: "problem", layout: "right", shot: "pedal-13", whole: true },
      { kind: "plate", shot: "pedal-12" },
      { kind: "chapter", part: "approach", layout: "left", shot: "pedal-9", paper: true },
      { kind: "chapter", part: "results", layout: "statement" },
    ],
    portfolioUrl: `${PORTFOLIO}/project-pedal-power.html`,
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
    opening: { layout: "cover" },
    story: [
      { kind: "chapter", part: "problem", layout: "statement" },
      { kind: "chapter", part: "approach", layout: "right", shot: "beans-9", whole: true },
      { kind: "chapter", part: "results", layout: "left", shot: "beans-8", whole: true },
    ],
    portfolioUrl: `${PORTFOLIO}/project-beans-unwrapping.html`,
  },
  {
    /**
     * A freelance project. Only the 3D assembly is shown: no readable 2D
     * drawing (the previews are blurred in the file itself), no sizing study,
     * no CAD downloads, no client name or workshop photos.
     */
    slug: "helical-gear-reducer",
    category: "mechanical",
    year: "2026",
    tools: ["Reverse engineering", "SolidWorks", "AutoCAD", "Blender", "Claude"],
    image: `${IMG}/reducer-hero.webp`,
    gallery: Array.from({ length: 4 }, (_, i) => `${IMG}/reducer-${i + 1}.webp`),
    video: { src: "/videos/helical-gear-reducer.mp4", poster: `${IMG}/reducer-poster.webp` },
    lockedPlans: Array.from({ length: 4 }, (_, i) => `${IMG}/reducer-plan-${i + 1}.webp`),
    opening: { layout: "stage", dark: true },
    story: [
      { kind: "chapter", part: "problem", layout: "statement" },
      { kind: "plate", shot: "reducer-3", focus: "100% 100%" },
      { kind: "chapter", part: "approach", layout: "left", shot: "reducer-2" },
      { kind: "plate", shot: "reducer-4" },
      { kind: "chapter", part: "results", layout: "right", shot: "reducer-1" },
    ],
    onPaper: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
