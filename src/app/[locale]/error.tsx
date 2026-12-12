"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { fallbackCopy } from "@/lib/i18n/fallback-copy";
import { localizeHref } from "@/lib/i18n/routing";
import { useLocale } from "@/lib/i18n/use-locale";

/**
 * Error boundary for every page: plain words in the page's language, zero
 * internals leaked (security contract §6). The digest is safe to show: an
 * opaque reference for server logs, not a stack trace.
 *
 * `retry` fetches the page again; the older `reset` only re-rendered it, so
 * a failed server render stayed failed.
 */
export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const locale = useLocale();
  const { error: t, backHome } = fallbackCopy[locale];

  return (
    <section className="flex flex-1 flex-col justify-center py-28 sm:py-36">
      <Container size="narrow" className="text-center">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1 className="mt-3 text-display text-foreground">{t.title}</h1>
        <p className="mx-auto mt-6 max-w-md text-lead text-muted">{t.body}</p>
        {error?.digest && (
          <p className="mt-4 text-2xs text-muted">
            {t.reference} {error.digest}
          </p>
        )}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button size="lg" onClick={() => retry()}>
            {t.tryAgain}
          </Button>
          <Button as="a" href={localizeHref(locale, "/")} size="lg" variant="secondary">
            {backHome}
          </Button>
        </div>
      </Container>
    </section>
  );
}
