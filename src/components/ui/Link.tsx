"use client";

import NextLink from "next/link";
import { useState, type ComponentProps } from "react";

/**
 * The link of the whole site. Next's own link downloads every page it points
 * to as soon as it is on screen: 90 of the 152 files of a four-page visit
 * (2026-12-29), and the host counts each one. This one waits for a sign that
 * the visitor is about to go there: the mouse over it, a finger on it, or the
 * keyboard reaching it.
 */
export function Link({ onPointerEnter, onFocus, ...props }: ComponentProps<typeof NextLink>) {
  const [wanted, setWanted] = useState(false);
  return (
    <NextLink
      prefetch={wanted ? null : false}
      {...props}
      onPointerEnter={(e) => {
        setWanted(true);
        onPointerEnter?.(e);
      }}
      onFocus={(e) => {
        setWanted(true);
        onFocus?.(e);
      }}
    />
  );
}
