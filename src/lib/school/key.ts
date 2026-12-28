"use client";

/**
 * Where the machine school keeps its record, without the rules that read it:
 * those need every lesson (record.ts), and the pages that only save a copy
 * or show how far someone is must not download them.
 */
export const SCHOOL_KEY = "4tun.school";
export const SCHOOL_EVENT = "4tun:school";

let inMemory: string | null = null;

/** The saved text, or null. Whoever reads it checks it field by field. */
export function rawSchool(): string | null {
  try {
    return localStorage.getItem(SCHOOL_KEY) ?? inMemory;
  } catch {
    // Private window: this visit only.
    return inMemory;
  }
}

export function writeSchool(text: string | null) {
  inMemory = text;
  try {
    if (text === null) localStorage.removeItem(SCHOOL_KEY);
    else localStorage.setItem(SCHOOL_KEY, text);
  } catch {
    // Kept for this visit only.
  }
  window.dispatchEvent(new Event(SCHOOL_EVENT));
}

export function onSchool(onChange: () => void) {
  window.addEventListener(SCHOOL_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(SCHOOL_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
