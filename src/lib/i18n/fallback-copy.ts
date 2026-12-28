import type { Locale } from "./config";

/**
 * The words of the error page and the 404, in both languages. Kept out of
 * the dictionaries because both pages run in the browser, where importing a
 * dictionary would ship every sentence of the site with them.
 */
type FallbackCopy = {
  error: { title: string; body: string; reference: string; tryAgain: string };
  notFound: { title: string; body: string; rows: { title: string; body: string; href: string }[] };
  backHome: string;
};

export const fallbackCopy: Record<Locale, FallbackCopy> = {
  en: {
    error: {
      title: "Something went wrong.",
      body: "The fault is on our side, not yours. Try again; if it keeps happening, tell us and we'll fix it.",
      reference: "Reference:",
      tryAgain: "Try again",
    },
    notFound: {
      title: "This page does not exist.",
      body: "The address may be wrong, or the page has moved. Try one of these.",
      rows: [
        { title: "The projects", body: "The machines we design", href: "/projects" },
        { title: "The catalog", body: "The complete files of our machines", href: "/catalog" },
        { title: "The Academy", body: "Free lessons and tutorials", href: "/academy" },
        { title: "Contact", body: "Tell us what you were looking for", href: "/contact" },
      ],
    },
    backHome: "Back to the home page",
  },
  fr: {
    error: {
      title: "Une erreur est survenue.",
      body: "Le problème vient de chez nous, pas de vous. Réessayez ; s'il persiste, dites-le-nous et nous le corrigerons.",
      reference: "Référence :",
      tryAgain: "Réessayer",
    },
    notFound: {
      title: "Cette page n'existe pas.",
      body: "L'adresse est peut-être fausse, ou la page a changé de place. Essayez l'une de celles-ci.",
      rows: [
        { title: "Les projets", body: "Les machines que nous concevons", href: "/projects" },
        { title: "Le catalogue", body: "Les dossiers complets de nos machines", href: "/catalog" },
        { title: "L'Académie", body: "Leçons et tutoriels gratuits", href: "/academy" },
        { title: "Contact", body: "Dites-nous ce que vous cherchiez", href: "/contact" },
      ],
    },
    backHome: "Retour à l'accueil",
  },
};
