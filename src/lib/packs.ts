import type { Locale } from "@/lib/i18n/config";

/**
 * What can go in the cart. `price` is in CFA francs; while it is null the
 * price is not decided (owner, 2026-12-16) and the site says it is coming.
 * Payment is not open yet, so nothing here can be paid for.
 */
export type Pack = { image: string; name: Record<Locale, string>; price: number | null };

export const packs: Record<string, Pack> = {
  "beans-machine-pack": {
    image: "/3d/beans-unwrapping-machine/front-sm.webp",
    name: { en: "Beans machine, full pack", fr: "Machine à haricots, pack complet" },
    price: null,
  },
};

/** Read on the server and passed down: a visitor downloads one language, not two. */
export const cartWords = {
  en: {
    cart: "Cart", one: "Cart, 1 item", many: "Cart, {n} items", close: "Close", empty: "Your cart is empty.",
    price: "Price coming soon", remove: "Remove", pay: "Pay", soon: "Payment is not open yet.", add: "Add to cart", see: "See your cart", added: "Added to your cart.",
    toCatalog: "See the catalog",
  },
  fr: {
    cart: "Panier", one: "Panier, 1 article", many: "Panier, {n} articles", close: "Fermer", empty: "Votre panier est vide.",
    price: "Prix bientôt disponible", remove: "Retirer", pay: "Payer", soon: "Le paiement n'est pas encore ouvert.", add: "Ajouter au panier", see: "Voir le panier", added: "Ajouté au panier.",
    toCatalog: "Voir le catalogue",
  },
};

export type CartWords = (typeof cartWords)[Locale];

/** "15 000 FCFA", or that the price is coming. */
export const priceText = (pack: Pack, locale: Locale, t: CartWords) =>
  pack.price === null ? t.price : `${pack.price.toLocaleString(locale)} FCFA`;
