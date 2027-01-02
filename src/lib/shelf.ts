/**
 * THE LIBRARY — engineering books, shown by their covers.
 *
 * Rules that keep it honest:
 *  - Books only. Our videos have their own place on the Academy page, and
 *    our course its own card there.
 *  - A book by someone else is listed only if it is free to read, as a link
 *    to its owner's own page. We never host, copy or sell it.
 *  - Only our own work (or work we hold written permission for) carries a
 *    `product`, which is how a price and a Pay button appear. The payment
 *    link goes through `paymentUrl()` in commerce.ts.
 *  - The descriptions are our own words: no invented reviews, no fake
 *    urgency, nothing copied from a publisher.
 *  - The cover is the book's real one, or the first page of a set of course
 *    notes, as a small copy that only serves to point at the book. A book
 *    without one is not listed.
 */

import type { Purchasable } from "@/lib/commerce";
import type { Locale } from "@/lib/i18n/config";
import type { ShelfLang, ShelfSubject } from "@/lib/shelf-filters";
import { asset } from "@/lib/assets";

export const SHELF_PATH = "/academy/library";

export type ShelfItem = {
  title: string;
  by: string;
  subject: ShelfSubject;
  lang: ShelfLang;
  /** The owner's own page. */
  url: string;
  /** Who it is for: the line that makes someone stop. */
  hook: Record<Locale, string>;
  /** What is inside, and how hard it is. */
  about: Record<Locale, string>;
  /**
   * Under /public/images/covers (the CSP allows no image from elsewhere), with its size so its place is kept.
   * The files left the site on 2026-12-30, because this page is closed: a cover belongs to its author or
   * publisher, so each one needs a yes, or a free licence, before the page opens again.
   */
  cover: { src: string; width: number; height: number };
  /** Set only for something 4TUNHub sells. */
  product?: Purchasable;
};

/* Books with a designed cover first, then the course notes. */
export const shelfItems: ShelfItem[] = [
  {
    title: "Engineering Statics: Open and Interactive",
    by: "Daniel Baker, William Haynes",
    subject: "mechanical",
    lang: "en",
    url: "https://engineeringstatics.org/",
    cover: { src: asset("/images/covers/engineering-statics.webp"), width: 420, height: 529 },
    hook: {
      en: "For you if free-body diagrams still feel like guesswork.",
      fr: "Pour vous si les schémas du corps isolé ressemblent encore à de la devinette.",
    },
    about: {
      en: "A statics textbook you read in the browser, with interactive figures. First-year level.",
      fr: "Un manuel de statique à lire dans le navigateur, avec des figures interactives. Niveau première année. En anglais.",
    },
  },
  {
    title: "Introduction to Engineering Thermodynamics",
    by: "Claire Yu Yan",
    subject: "mechanical",
    lang: "en",
    url: "https://pressbooks.bccampus.ca/thermo1/",
    cover: { src: asset("/images/covers/thermodynamics.webp"), width: 228, height: 336 },
    hook: {
      en: "For you if you want to understand engines, turbines and refrigerators.",
      fr: "Pour vous si vous voulez comprendre les moteurs, les turbines et les réfrigérateurs.",
    },
    about: {
      en: "An open textbook for a first thermodynamics course.",
      fr: "Un manuel libre pour un premier cours de thermodynamique. En anglais.",
    },
  },
  {
    title: "Think Python",
    by: "Allen B. Downey",
    subject: "programming",
    lang: "en",
    url: "https://greenteapress.com/wp/think-python-3rd-edition/",
    cover: { src: asset("/images/covers/think-python.webp"), width: 420, height: 551 },
    hook: {
      en: "For you if you have never written a line of code.",
      fr: "Pour vous si vous n'avez jamais écrit une ligne de code.",
    },
    about: {
      en: "A beginner's book, free to read online, each chapter a notebook you can run.",
      fr: "Un livre pour débutants, lisible gratuitement en ligne, chaque chapitre sous forme de carnet à exécuter. En anglais.",
    },
  },
  {
    title: "Apprendre à programmer avec Python 3",
    by: "Gérard Swinnen",
    subject: "programming",
    lang: "fr",
    url: "https://inforef.be/swi/python.htm",
    cover: { src: asset("/images/covers/python-swinnen.webp"), width: 413, height: 584 },
    hook: {
      en: "For you if you want to learn programming in French.",
      fr: "Pour vous si vous voulez apprendre à programmer, en français.",
    },
    about: {
      en: "A well-known French introduction to programming, free to download from the author's page.",
      fr: "Une introduction reconnue à la programmation, à télécharger gratuitement sur la page de l'auteur.",
    },
  },
  {
    title: "University Physics, Volume 1",
    by: "OpenStax: W. Moebs, S. J. Ling, J. Sanny",
    subject: "maths",
    lang: "en",
    url: "https://openstax.org/details/books/university-physics-volume-1",
    cover: { src: asset("/images/covers/physics-1.webp"), width: 336, height: 336 },
    hook: {
      en: "For you if you want to understand why things move before you simulate them.",
      fr: "Pour vous si vous voulez comprendre le mouvement avant de le simuler.",
    },
    about: {
      en: "A full first-year physics textbook, free from the publisher. Read it with a pencil in hand.",
      fr: "Un manuel complet de physique de première année, gratuit chez l'éditeur. À lire un crayon à la main. En anglais.",
    },
  },
  {
    title: "Calculus, Volume 1",
    by: "OpenStax: G. Strang, E. Herman",
    subject: "maths",
    lang: "en",
    url: "https://openstax.org/details/books/calculus-volume-1",
    cover: { src: asset("/images/covers/calculus-1.webp"), width: 336, height: 336 },
    hook: {
      en: "For you if the derivatives in your engineering courses slow you down.",
      fr: "Pour vous si les dérivées vous ralentissent dans vos cours d'ingénierie.",
    },
    about: {
      en: "A first calculus textbook, free from the publisher.",
      fr: "Un premier manuel d'analyse, gratuit chez l'éditeur. En anglais.",
    },
  },
  {
    title: "Lessons in Electric Circuits",
    by: "Tony R. Kuphaldt",
    subject: "electronics",
    lang: "en",
    url: "https://www.ibiblio.org/kuphaldt/electricCircuits/",
    cover: { src: asset("/images/covers/electric-circuits.webp"), width: 420, height: 280 },
    hook: {
      en: "For you if you want to start electronics from zero.",
      fr: "Pour vous si vous voulez commencer l'électronique à zéro.",
    },
    about: {
      en: "A series of volumes: direct current, alternating current, semiconductors, digital circuits and experiments.",
      fr: "Une série de volumes : courant continu, courant alternatif, semi-conducteurs, circuits numériques et expériences. En anglais.",
    },
  },
  {
    title: "Tolérancement ISO GPS",
    by: "Éducation nationale (CERPET)",
    subject: "design",
    lang: "fr",
    url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/ressources/techniques/3787/3787-tolerancement-gps.pdf",
    cover: { src: asset("/images/covers/iso-gps.webp"), width: 420, height: 594 },
    hook: {
      en: "For you if a drawing's tolerance frames look like a secret code.",
      fr: "Pour vous si les cadres de tolérance d'un plan ressemblent à un code secret.",
    },
    about: {
      en: "80 pages (PDF) in French on dimensional and geometric tolerances, with reading and writing exercises.",
      fr: "80 pages (PDF) sur les tolérances dimensionnelles et géométriques, avec des exercices de lecture et d'écriture.",
    },
  },
  {
    title: "Cours Mécanique et Ingénierie",
    by: "Université de Lille",
    subject: "mechanical",
    lang: "fr",
    url: "https://pro.univ-lille.fr/fileadmin/user_upload/pages_pros/michael_baudoin/Cours_compressed.pdf",
    cover: { src: asset("/images/covers/mecanique-lille.webp"), width: 420, height: 594 },
    hook: {
      en: "For you if you need statics and dynamics in French, in one place.",
      fr: "Pour vous si vous cherchez la statique et la dynamique au même endroit.",
    },
    about: {
      en: "University lecture notes, 71 pages (PDF): the equilibrium of forces, then dynamics.",
      fr: "Des notes de cours universitaires, 71 pages (PDF) : l'équilibre des forces, puis la dynamique.",
    },
  },
  {
    title: "Cours d'électronique analogique",
    by: "Christophe Adessi",
    subject: "electronics",
    lang: "fr",
    url: "https://ilm-perso.univ-lyon1.fr/~cadessi/Doc/CM_Elec_Analog.pdf",
    cover: { src: asset("/images/covers/electronique-lyon.webp"), width: 420, height: 297 },
    hook: {
      en: "For you if you want a short French course on analogue electronics.",
      fr: "Pour vous si vous voulez un cours d'analogique court et en français.",
    },
    about: {
      en: "Lecture notes of 36 pages (PDF), written for audioprosthesis students: filtering and amplifying a signal.",
      fr: "Un cours de 36 pages (PDF), écrit pour des étudiants en audioprothèse : filtrer et amplifier un signal.",
    },
  },
  {
    title: "Résistance des matériaux : comportement mécanique",
    by: "Damien André, Université de Limoges",
    subject: "mechanical",
    lang: "fr",
    url: "https://www.unilim.fr/pages_perso/damien.andre/cours/meca/poly.pdf",
    cover: { src: asset("/images/covers/rdm-limoges.webp"), width: 420, height: 594 },
    hook: {
      en: "For you if you want to know how a material behaves before you load it.",
      fr: "Pour vous si vous voulez savoir comment un matériau se comporte avant de le charger.",
    },
    about: {
      en: "Course notes of 74 pages (PDF) in French, short enough to finish.",
      fr: "Un polycopié de 74 pages (PDF), assez court pour être lu en entier.",
    },
  },
];
