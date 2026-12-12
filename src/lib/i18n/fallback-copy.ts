import type { Locale } from "./config";

/**
 * The words of the error page and the 404, in both languages. Kept out of
 * the dictionaries because both pages run in the browser, where importing a
 * dictionary would ship every sentence of the site with them.
 */
type FallbackCopy = {
  error: { eyebrow: string; title: string; body: string; reference: string; tryAgain: string };
  notFound: { title: string; body: string; report: string };
  backHome: string;
};

export const fallbackCopy: Record<Locale, FallbackCopy> = {
  en: {
    error: {
      eyebrow: "Error",
      title: "Something went wrong.",
      body: "The fault is on our side, not yours. Try again; if it keeps happening, tell us and we'll fix it.",
      reference: "Reference:",
      tryAgain: "Try again",
    },
    notFound: {
      title: "This page isn't here.",
      body: "It doesn't exist, or it has moved. Start again from the home page, or tell us which link brought you here.",
      report: "Report a broken link",
    },
    backHome: "Back to home",
  },
  fr: {
    error: {
      eyebrow: "Erreur",
      title: "Une erreur est survenue.",
      body: "Le problème vient de chez nous, pas de vous. Réessayez ; s'il persiste, dites-le-nous et nous le corrigerons.",
      reference: "Référence :",
      tryAgain: "Réessayer",
    },
    notFound: {
      title: "Cette page est introuvable.",
      body: "Elle n'existe pas ou a été déplacée. Repartez de l'accueil, ou dites-nous quel lien vous a amené ici.",
      report: "Signaler un lien brisé",
    },
    backHome: "Retour à l'accueil",
  },
};
