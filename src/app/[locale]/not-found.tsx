"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { fallbackCopy } from "@/lib/i18n/fallback-copy";
import { localizeHref } from "@/lib/i18n/routing";
import { useLocale } from "@/lib/i18n/use-locale";

/** A client page because a not-found file receives no params to read the language from. */
export default function NotFound() {
  const locale = useLocale();
  const { notFound: t, backHome } = fallbackCopy[locale];

  return (
    <section className="flex flex-1 flex-col justify-center py-28 sm:py-36">
      <Container size="narrow" className="text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-display text-foreground">{t.title}</h1>
        <p className="mx-auto mt-6 max-w-md text-lead text-muted">{t.body}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <Button as="a" href={localizeHref(locale, "/")} size="lg">
            {backHome}
          </Button>
          <ArrowLink href={localizeHref(locale, "/contact")}>{t.report}</ArrowLink>
        </div>
      </Container>
    </section>
  );
}
