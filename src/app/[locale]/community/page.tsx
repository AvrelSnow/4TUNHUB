import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Chevron } from "@/components/ui/ArrowLink";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Glyph } from "@/components/ui/Glyph";
import { Reveal } from "@/components/ui/Reveal";
import { GROUP_NAME, groupQr, members, places } from "@/lib/community";
import { WHATSAPP_COMMUNITY_URL } from "@/lib/site";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    title: dict.routes.community,
    description: dict.community.intro,
    alternates: { canonical: `/${locale}/community` },
  };
}

/**
 * One job: bring people into the WhatsApp group (owner, 2026-12-24, chosen
 * from three mockups). On a computer the group is one scan away; on a phone,
 * one tap. Then what the group is for, what members say, and the other places.
 */
export default async function CommunityPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = (await getDictionary(locale)).community;

  return (
    <>
      <section className="pb-20 pt-10 sm:pb-24 sm:pt-16">
        <Container className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-20">
          <div>
            <h1 className="animate-fade-up text-display text-foreground">{t.title}</h1>
            <p className="mt-6 max-w-lg animate-fade-up text-lead text-muted [animation-delay:80ms]">{t.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Button as="a" href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer" size="lg" className="max-sm:w-full">
                <Glyph name="whatsapp" />
                {t.cta}
              </Button>
              <a href="#places" className="inline-flex min-h-11 items-center font-semibold underline decoration-brand-500 decoration-2 underline-offset-4">{t.other}</a>
            </div>
            <p className="mt-4 text-sm text-muted">{t.phone}</p>
          </div>

          <div className="relative isolate overflow-hidden rounded-3xl bg-surface p-6 sm:p-12">
            <div aria-hidden="true" className="atmosphere atmosphere-strong" />
            <div className="relative mx-auto flex max-w-80 items-center gap-4 rounded-xl bg-background p-5 shadow-e2 md:flex-col md:gap-0 md:p-7 md:text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/4tunhub-mark.svg" alt="" width={64} height={64} className="h-13 w-13 shrink-0 md:h-16 md:w-16" />
              <div className="md:mt-3">
                <p className="text-headline text-foreground">{GROUP_NAME}</p>
                <p className="mt-1 text-sm text-muted">{t.group}</p>
              </div>
              {/* A phone cannot scan its own screen: it has the button. */}
              <div className="hidden md:block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={groupQr} alt={t.qrAlt} width={196} height={196} loading="lazy" className="mx-auto mt-3" />
                <p className="mt-2 text-sm text-muted">{t.scan}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container>
          <h2 className="text-display-sm text-foreground">{t.useTitle}</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-3">
            {t.use.map((u) => (
              <li key={u.title} className="border-t-2 border-foreground pt-5">
                <h3 className="text-headline text-foreground">{u.title}</h3>
                <p className="mt-2 text-muted">{u.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-2xl font-semibold text-foreground">{t.rule}</p>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <h2 className="text-display-sm text-foreground">{t.membersTitle}</h2>
          <ul className="mt-10 grid gap-5 lg:grid-cols-2">
            {members.map((m, i) => (
              <li key={m.name}>
                <Reveal delay={i * 80} className="h-full">
                  <figure className="flex h-full flex-col rounded-3xl bg-surface-2 p-7 sm:p-11">
                    <blockquote lang="en" className="flex-1 text-xl font-medium leading-snug tracking-tight text-foreground sm:text-2xl sm:leading-snug">“{m.quote}”</blockquote>
                    <figcaption className="mt-8 flex items-center gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {m.photo && <img src={m.photo} alt="" width={72} height={72} loading="lazy" className="h-18 w-18 shrink-0 rounded-full object-cover" />}
                      <span>
                        <span className="block font-semibold text-foreground">{m.name}</span>
                        <span className="mt-0.5 block text-sm text-muted">{t.roles[i]}</span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="places" className="scroll-mt-20 pt-20 sm:pt-28">
        <Container>
          <h2 className="text-display-sm text-foreground">{t.placesTitle}</h2>
          <ul className="mt-8 border-t border-border">
            {places.map(({ key, icon, href }) => {
              const external = href.startsWith("http");
              const place = t.places[key];
              return (
                <li key={key} className="border-b border-border">
                  <a
                    href={external ? href : localizeHref(locale, href)}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group -mx-3 grid grid-cols-[2.75rem_minmax(0,1fr)] items-center gap-x-4 gap-y-1 rounded-xl px-3 py-5 transition-colors hover:bg-surface lg:grid-cols-[2.75rem_minmax(0,19rem)_minmax(0,1fr)_auto]"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-surface text-foreground transition-colors group-hover:bg-surface-2">
                      <Glyph name={icon} />
                    </span>
                    <span className="text-headline text-foreground">{place.name}</span>
                    <span className="text-muted max-lg:col-start-2">{place.body}</span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground max-lg:col-start-2">
                      {place.action}
                      <Chevron external={external} />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <CtaPanel title={t.endTitle} subtitle={t.endBody} primary={{ label: t.endCta, href: localizeHref(locale, "/contact") }} quote={false} />
    </>
  );
}
