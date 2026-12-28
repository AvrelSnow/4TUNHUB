import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Chevron } from "@/components/ui/ArrowLink";
import { ContactForm } from "@/components/ContactForm";
import { HUB_LINKEDIN_URL } from "@/lib/site";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { CONTACT_EMAIL, SITE_LOCATION, WHATSAPP_COMMUNITY_URL } from "@/lib/site";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    title: dict.routes.contact,
    description: dict.contact.subtitle,
    alternates: { canonical: `/${locale}/contact` },
  };
}

export default async function ContactPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.contact;
  const c = t.channels;

  const channels = [
    { label: c.email, value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, external: false },
    {
      label: c.whatsapp,
      value: c.whatsappNote,
      href: WHATSAPP_COMMUNITY_URL,
      external: true,
    },
    { label: c.linkedin, value: "4TUNHub", href: HUB_LINKEDIN_URL, external: true },
  ];

  return (
    <section className="pb-20 pt-10 sm:pb-28 sm:pt-16">
      <Container>
        <h1 id="contact-title" className="animate-fade-up text-display text-foreground">
          {t.title}
        </h1>
        <p className="mt-6 max-w-xl animate-fade-up text-lead text-muted [animation-delay:80ms]">{t.subtitle}</p>
        <div className="mt-10">
          <ContactForm
            t={t}
            aside={
              <>
                <h2 className="text-headline text-foreground">{c.title}</h2>
                <ul className="mt-4 divide-y divide-border border-y border-border">
                  {channels.map((ch) => (
                    <li key={ch.label}>
                      <a
                        href={ch.href}
                        {...(ch.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group flex min-h-14 flex-wrap items-center justify-between gap-x-4 py-3"
                      >
                        <span className="text-muted">{ch.label}</span>
                        <span className="inline-flex items-center gap-2 font-medium text-foreground group-hover:underline group-hover:underline-offset-4">
                          {ch.value}
                          <Chevron external={ch.external} />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-muted">
                  {c.location} {SITE_LOCATION}
                </p>
              </>
            }
          />
        </div>
      </Container>
    </section>
  );
}
