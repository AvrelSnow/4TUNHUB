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
    <section className="pb-20 pt-10 sm:pb-28 sm:pt-16">
      <Container>
        <h1 className="text-display text-foreground">{t.title}</h1>
        <p className="mt-6 max-w-xl text-lead text-muted">{t.body}</p>
        {error?.digest && (
          <p className="mt-4 text-sm text-muted">
            {t.reference} {error.digest}
          </p>
        )}
        <div className="mt-10 flex flex-wrap gap-3">
          <Button size="lg" onClick={() => retry()} className="max-sm:w-full">
            {t.tryAgain}
          </Button>
          <Button as="a" href={localizeHref(locale, "/")} size="lg" variant="secondary" className="max-sm:w-full">
            {backHome}
          </Button>
        </div>
      </Container>
    </section>
  );
}
