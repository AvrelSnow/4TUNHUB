"use client";

import { lazy, Suspense, type ComponentProps } from "react";

/**
 * EmailCapture as one file that every page shares.
 *
 * The form left the footer, so it is no longer in the site-wide script, and
 * a plain import would put a copy of it (field, bot check, server action) in
 * each page that shows it. The HTML still holds the whole form; only its
 * script comes a moment later.
 */
const Form = lazy(() => import("./EmailCapture").then((m) => ({ default: m.EmailCapture })));

export function EmailCapture(props: ComponentProps<typeof Form>) {
  return (
    <Suspense>
      <Form {...props} />
    </Suspense>
  );
}
