"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { LinkRows } from "@/components/ui/LinkRows";
import { fallbackCopy } from "@/lib/i18n/fallback-copy";
import { localizeHref } from "@/lib/i18n/routing";
import { useLocale } from "@/lib/i18n/use-locale";

/** A client page because a not-found file receives no params to read the language from. */
export default function NotFound() {
  const locale = useLocale();
  const { notFound: t, backHome } = fallbackCopy[locale];

  return (
    <section className="pb-20 pt-10 sm:pb-28 sm:pt-16">
      <Container>
        <h1 className="text-display text-foreground">{t.title}</h1>
        <p className="mt-6 max-w-xl text-lead text-muted">{t.body}</p>
        <LinkRows rows={t.rows.map((row) => ({ ...row, href: localizeHref(locale, row.href) }))} />
        <Button as="a" href={localizeHref(locale, "/")} size="lg" className="mt-10 max-sm:w-full">
          {backHome}
        </Button>
      </Container>
    </section>
  );
}
