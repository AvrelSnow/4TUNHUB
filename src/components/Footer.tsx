import { Link } from "@/components/ui/Link";
import { Container } from "./ui/Container";
import { Logo } from "./ui/Logo";
import { CONSENT_ANCHOR } from "@/lib/consent";
import { EmailCapture } from "./EmailCapture";
import { UntilJoined } from "./UntilJoined";
import { KEEP_POSTED } from "./catalog/Ebooks";
import { flattenTree } from "@/lib/sitemap";
import {
  CONTACT_EMAIL,
  SITE_LOCATION,
  WHATSAPP_COMMUNITY_URL,
  YOUTUBE_URL,
  MEDIUM_URL,
} from "@/lib/site";
import { HUB_LINKEDIN_URL } from "@/lib/site";
import { LogoChip } from "./ui/LogoChip";
import { Glyph, type GlyphName } from "./ui/Glyph";
import {
  partners,
  awards,
  memberships,
  type Affiliation,
} from "@/lib/trust";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";

/**
 * Footer — the closing scene on the white page, its cards in Ghost White:
 * the list, the map, the partners, and the fine print.
 * Trust content is REAL-ONLY: partner/award/membership rows render only
 * when populated.
 */

/** A footer link: a sitemap key (localised, hidden pages dropped) or an
 *  external channel. */
type FooterLink = { key: string } | { label: (d: Dictionary) => string; href: string };

/** The map, in the same groups as the nav's menus (Bonsai/Fapshi pattern). */
const columns: { title: (d: Dictionary) => string; links: FooterLink[] }[] = [
  {
    title: (d) => d.nav.menus.work,
    links: [{ key: "services" }, { key: "research" }, { key: "academy" }, { key: "projects" }],
  },
  {
    title: (d) => d.nav.menus.forLearners,
    links: [
      { key: "community" },
      { label: (d) => d.nav.menus.youtube, href: YOUTUBE_URL },
      { label: (d) => d.nav.menus.rem, href: MEDIUM_URL },
      { key: "waitlist" },
    ],
  },
  {
    title: (d) => d.nav.menus.company,
    links: [{ key: "about" }, { key: "founder" }, { key: "contact" }],
  },
];

const socials: { name: string; href: string; icon: GlyphName }[] = [
  { name: "LinkedIn", href: HUB_LINKEDIN_URL, icon: "linkedin" },
  { name: "YouTube", href: YOUTUBE_URL, icon: "youtube" },
  { name: "WhatsApp", href: WHATSAPP_COMMUNITY_URL, icon: "whatsapp" },
  { name: "Medium", href: MEDIUM_URL, icon: "medium" },
];

function CredibilityRow({ title, items }: { title: string; items: Affiliation[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <p className="font-semibold text-foreground">{title}</p>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
        {items.map((it) => (
          <li key={it.name}>
            <span className="text-foreground">{it.name}</span>
            {it.role ? ` · ${it.role}` : ""}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const byKey = new Map(flattenTree().map((n) => [n.key, n]));

  return (
    <footer className="mt-auto overflow-hidden bg-background text-2xs text-muted">
      <Container size="wide" className="pt-6 sm:pt-10">
        {/* The list, first, as a card: the one thing we ask for on every
            page. The track is fixed to `academy` because the line above
            the field promises course dates, nothing else. Gone once the
            visitor has joined. */}
        <div id={KEEP_POSTED} className="scroll-mt-28">
        <UntilJoined>
          <div className="spotlight flex flex-col gap-6 rounded-3xl bg-surface p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
            <div className="max-w-md">
              <p className="text-headline text-foreground">{dict.waitlist.inline.footer.title}</p>
              <p className="mt-2 text-sm leading-6">{dict.waitlist.inline.footer.body}</p>
            </div>
            <EmailCapture
              t={dict.waitlist}
              track="academy"
              tone="footer"
              privacyHref={localizeHref(locale, "/privacy")}
              moreHref={localizeHref(locale, "/waitlist")}
              className="lg:w-[28rem] lg:shrink-0"
            />
          </div>
        </UntilJoined>
        </div>

        {/* Who we are, the map, and how to reach us. */}
        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo href={localizeHref(locale, "/")} size="md" />
            <p className="mt-5 max-w-xs text-sm leading-6">{dict.footer.blurb}</p>
            <ul className="mt-6 flex gap-2">
              {socials.map((x) => (
                <li key={x.name} className="group">
                  <a
                    href={x.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${x.name} (${dict.footer.newTab})`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-[color,border-color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:border-hairline group-hover:text-foreground"
                  >
                    <Glyph name={x.icon} className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-8">
            {columns.map((col) => (
              <nav key={col.title(dict)} aria-label={col.title(dict)}>
                <p className="text-sm font-semibold text-foreground">{col.title(dict)}</p>
                <ul className="mt-2">
                  {col.links.map((link) => {
                    if ("href" in link) {
                      return (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block py-2 text-sm transition-colors hover:text-foreground"
                          >
                            {link.label(dict)} <span aria-hidden="true">{"\u2197"}</span>
                          </a>
                        </li>
                      );
                    }
                    const node = byKey.get(link.key);
                    if (!node || node.hidden) return null;
                    return (
                      <li key={link.key}>
                        <Link
                          href={localizeHref(locale, node.href)}
                          className="inline-block py-2 text-sm transition-colors hover:text-foreground"
                        >
                          {link.key === "founder" ? dict.nav.menus.founder : (dict.routes[link.key] ?? node.label)}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            ))}

            <div>
              <p className="text-sm font-semibold text-foreground">{dict.footer.reach}</p>
              <ul className="mt-2 text-sm">
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="inline-block py-2 break-all text-foreground hover:underline hover:underline-offset-4">
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_COMMUNITY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-2 transition-colors hover:text-foreground"
                  >
                    {dict.footer.whatsapp} {"\u2197"}
                  </a>
                </li>
                <li className="py-2">{SITE_LOCATION}</li>
              </ul>
            </div>
          </div>
        </div>

        {/* The Hub's own partners. The founder's record is on his page only
            (one link, in the map above). */}
        {partners.length > 0 && (
          <div className="mt-16 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-8">
            <p className="text-sm">{dict.footer.partnersNote}</p>
            {partners.map((a) => (
              <LogoChip key={a.name} {...a} wide />
            ))}
          </div>
        )}

        {(awards.length > 0 || memberships.length > 0) && (
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <CredibilityRow title="Awards" items={awards} />
            <CredibilityRow title="Memberships" items={memberships} />
          </div>
        )}

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 pb-10 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} 4TUNHub. {dict.footer.rights}
            <span className="hidden md:inline"> · {dict.footer.motto}</span>
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link href={localizeHref(locale, "/privacy")} className="inline-block py-2 transition-colors hover:text-foreground">
              {dict.routes.privacy}
            </Link>
            {/* Withdrawing permission has to be as easy as giving it, so the
                switch is one click from every page, not only from the bar
                that asked once. */}
            <Link
              href={localizeHref(locale, `/privacy#${CONSENT_ANCHOR}`)}
              className="inline-block py-2 transition-colors hover:text-foreground"
            >
              {dict.privacy.storage.title}
            </Link>
            <Link href={localizeHref(locale, "/terms")} className="inline-block py-2 transition-colors hover:text-foreground">
              {dict.routes.terms}
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
