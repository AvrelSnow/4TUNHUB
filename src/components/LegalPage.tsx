import { Container } from "@/components/ui/Container";
import { CONTACT_EMAIL } from "@/lib/site";

type LegalCopy = {
  title: string;
  updated: string;
  intro: string;
  shortTitle: string;
  short: string[];
  contact: string;
};

const linkStyle = "text-accent underline decoration-brand-500 decoration-2 underline-offset-4 transition-colors hover:decoration-foreground";

/**
 * Privacy and Terms (owner, 2026-12-25): a short summary, the list of
 * sections on the left of a computer screen, then the full text. The
 * summary only repeats what the full text says; the full text is the rule.
 */
export function LegalPage({
  t,
  sections,
  extra,
}: {
  t: LegalCopy;
  sections: { title: string; body: string }[];
  /** A last part with its own layout, already carrying `id`. */
  extra?: { id: string; title: string; content: React.ReactNode };
}) {
  const parts = sections.map((s, i) => ({ ...s, id: `part-${i + 1}` }));
  return (
    <section className="pb-20 pt-10 sm:pb-28 sm:pt-16">
      <Container className="grid grid-cols-[minmax(0,1fr)] gap-x-16 lg:grid-cols-[14rem_minmax(0,44rem)]">
        <nav aria-label={t.title} className="max-lg:hidden">
          <ul className="sticky top-24">
            {[...parts, ...(extra ? [extra] : [])].map((p) => (
              <li key={p.id}>
                <a href={`#${p.id}`} className="flex min-h-11 items-center leading-snug text-muted transition-colors hover:text-foreground">
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h1 className="text-display text-foreground">{t.title}</h1>
          <p className="mt-4 text-sm text-muted">{t.updated}</p>
          <p className="mt-6 text-lead text-muted">{t.intro}</p>

          <div className="mt-8 rounded-2xl bg-surface p-6 sm:p-8">
            <h2 className="text-headline text-foreground">{t.shortTitle}</h2>
            <ul className="mt-4 divide-y divide-border border-t border-border">
              {t.short.map((line) => (
                <li key={line} className="py-3.5 text-foreground last:pb-0">{line}</li>
              ))}
            </ul>
          </div>

          {parts.map((p) => (
            <div key={p.id} id={p.id} className="scroll-mt-24 pt-11">
              <h2 className="text-headline text-foreground">{p.title}</h2>
              <p className="mt-3 text-muted">{p.body}</p>
            </div>
          ))}

          {extra?.content}

          <p className="mt-12 text-foreground">
            {t.contact}{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className={linkStyle}>
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
