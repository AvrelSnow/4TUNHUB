import type { Locale } from "@/lib/i18n/config";
import { asset } from "@/lib/assets";

/**
 * What can go in the cart. `price` is in CFA francs; while it is null the
 * price is not decided and the site says it is coming. Never
 * show a higher price struck through unless buyers were really charged it.
 * Payment is not open yet, so nothing here can be paid for.
 */
export type Pack = { image: string; name: Record<Locale, string>; price: number | null };

export const packs: Record<string, Pack> = {
  "beans-machine-pack": {
    image: asset("/3d/beans-unwrapping-machine/front-sm.webp"),
    name: { en: "Beans machine, full pack", fr: "Machine à haricots, pack complet" },
    price: 99999,
  },
  "charger-machine-pack": {
    image: asset("/3d/pedal-power-charger/front-sm.webp"),
    name: { en: "Pedal-power charger, full pack", fr: "Chargeur à pédales, pack complet" },
    price: 99999,
  },
  "reducer-machine-pack": {
    image: asset("/3d/helical-gear-reducer/front-sm.webp"),
    name: { en: "Coaxial gear reducer, full pack", fr: "Réducteur coaxial, pack complet" },
    price: 99999,
  },
  "wheelbarrow-machine-pack": {
    image: asset("/3d/motorised-wheelbarrow/front-sm.webp"),
    name: { en: "Motorised wheelbarrow, full pack", fr: "Brouette motorisée, pack complet" },
    price: 99999,
  },
};

/** The page that lists what is in the cart. Here, not in cart.ts: the server cannot read a constant of a client file. */
export const CART_PATH = "/cart";

/** Read on the server and passed down: a visitor downloads one language, not two. */
export const cartWords = {
  en: {
    cart: "Cart", one: "Cart, 1 item", many: "Cart, {n} items",
    price: "Price coming soon", soon: "Payment is not open yet.", add: "Add to cart", see: "See your cart", added: "Added to your cart.",
  },
  fr: {
    cart: "Panier", one: "Panier, 1 article", many: "Panier, {n} articles",
    price: "Prix bientôt disponible", soon: "Le paiement n'est pas encore ouvert.", add: "Ajouter au panier", see: "Voir le panier", added: "Ajouté au panier.",
  },
};

/** The words of the cart page only, so that no other page carries them. */
export const cartPageWords = {
  en: {
    title: "Your cart", one: "1 pack", many: "{n} packs", holds: "Files to study it and change it.",
    remove: "Remove", removed: "{x} removed.", undo: "Put it back",
    summary: "Summary", total: "Total", closed: "Payment is not open yet.", closedBody: "You cannot buy today. Your cart stays on this device.",
    tell: "Tell me when it opens", back: "Back to the catalog",
    empty: "Your cart is empty.", emptyBody: "Add a machine pack and you will find it here.", catalog: "See the catalog", packs: "Our machine packs",
  },
  fr: {
    title: "Votre panier", one: "1 pack", many: "{n} packs", holds: "Les fichiers pour l'étudier et la modifier.",
    remove: "Retirer", removed: "{x} : retiré.", undo: "Le remettre",
    summary: "Récapitulatif", total: "Total", closed: "Le paiement n'est pas encore ouvert.", closedBody: "Vous ne pouvez pas acheter aujourd'hui. Votre panier reste sur cet appareil.",
    tell: "Prévenez-moi à l'ouverture", back: "Retour au catalogue",
    empty: "Votre panier est vide.", emptyBody: "Ajoutez un pack machine et vous le retrouverez ici.", catalog: "Voir le catalogue", packs: "Nos packs machines",
  },
};

export type CartPageWords = (typeof cartPageWords)[Locale];
export type CartWords = (typeof cartWords)[Locale];

export const cfa = (n: number, locale: Locale) => `${n.toLocaleString(locale)} FCFA`;

/** "99 999 FCFA", or that the price is coming. */
export const priceText = (pack: Pack, locale: Locale, t: CartWords) => (pack.price === null ? t.price : cfa(pack.price, locale));

