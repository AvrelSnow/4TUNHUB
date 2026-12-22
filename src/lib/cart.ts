"use client";

import { useSyncExternalStore } from "react";

/**
 * The cart: which packs the visitor put aside, on this device only. A pack is
 * a set of files, so each is in the cart once or not at all.
 */
export const CART_KEY = "4tun.cart";
const EVENT = "4tun:cart";
const EMPTY: string[] = [];

let inMemory: string[] = EMPTY;
let cachedRaw: string | null | undefined;
let cached: string[] = EMPTY;

function read(): string[] {
  let raw: string | null;
  try {
    raw = localStorage.getItem(CART_KEY);
  } catch {
    return inMemory;
  }
  if (raw === null) return inMemory;
  if (raw === cachedRaw) return cached;
  cachedRaw = raw;
  try {
    const list: unknown = JSON.parse(raw);
    cached = Array.isArray(list) ? list.filter((x): x is string => typeof x === "string") : EMPTY;
  } catch {
    cached = EMPTY;
  }
  return cached;
}

function write(next: string[]) {
  inMemory = next;
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(next));
  } catch {
    // Kept for this visit only.
  }
  window.dispatchEvent(new Event(EVENT));
}

export const addToCart = (sku: string) => {
  if (!read().includes(sku)) write([...read(), sku]);
};
export const removeFromCart = (sku: string) => write(read().filter((s) => s !== sku));

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

export const useCart = () => useSyncExternalStore(subscribe, read, () => EMPTY);

/** Opens the cart panel from anywhere on the page. */
export const OPEN_CART = "4tun:cart-open";
export const openCart = () => window.dispatchEvent(new Event(OPEN_CART));
