"use client";

import { useSyncExternalStore } from "react";

/**
 * Whether this browser has already joined the list. Once it has, the email
 * blocks have nothing left to ask, so they leave every page
 * (UntilJoined.tsx). The mark is a plain "1": the address itself is never
 * kept on the device. The full form on /waitlist always stays, for someone
 * who wants another subject or typed the wrong address.
 *
 * Right after a signup the blocks do not vanish under the reader: the
 * thank-you stands for THANKS_MS, then they fold away.
 */

/** Listed in the privacy note's storage table; keep the two in step. */
const JOINED_KEY = "4tun.joined";
const JOINED_EVENT = "4tun:joined";
const THANKS_MS = 6000;
/** A little longer than the fold in UntilJoined. */
const FOLD_MS = 350;

export type JoinedPhase = "asking" | "thanking" | "folding" | "gone";

/** This visit's phase; also the answer when storage refuses (private windows). */
let phase: JoinedPhase = "asking";

function read(): JoinedPhase {
  if (phase !== "asking") return phase;
  try {
    return localStorage.getItem(JOINED_KEY) === "1" ? "gone" : "asking";
  } catch {
    return "asking";
  }
}

function move(next: JoinedPhase) {
  phase = next;
  window.dispatchEvent(new Event(JOINED_EVENT));
}

/** Call only when the server has accepted the address. */
export function markJoined() {
  if (phase !== "asking") return;
  move("thanking");
  try {
    localStorage.setItem(JOINED_KEY, "1");
  } catch {
    // Costs the question again on the next visit, nothing on this one.
  }
  window.setTimeout(() => {
    move("folding");
    window.setTimeout(() => move("gone"), FOLD_MS);
  }, THANKS_MS);
}

function subscribe(onChange: () => void) {
  window.addEventListener(JOINED_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(JOINED_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export const useJoinedPhase = (): JoinedPhase => useSyncExternalStore(subscribe, read, () => "asking");
