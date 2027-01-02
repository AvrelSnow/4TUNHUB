import { Container } from "@/components/ui/Container";
import { Keep } from "@/components/ui/Keep";
import { Logo } from "@/components/ui/Logo";
import { EmailCapture } from "@/components/EmailCaptureShared";
import { UntilJoined } from "@/components/UntilJoined";
import { KEEP_POSTED } from "@/components/catalog/Ebooks";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import "./keep-posted.css";

/**
 * "Be told when something opens": the one card that asks for an address.
 *
 * It used to sit in the footer, so on every page. The owner found that
 * tiring (2026-12-29): it now closes only the pages that announce things to
 * come, which are the home page, the Academy and the catalog. Do not put it
 * back in the footer or on a lesson.
 *
 * The rings spread from the small 4 like a signal as the card scrolls in
 * (CSS only; still under reduced motion). The track is fixed to `academy`
 * because the line above the field promises course dates and releases,
 * nothing else. The card leaves once the visitor has joined.
 */
export function KeepPosted({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.waitlist.inline.footer;
  return (
    <div id={KEEP_POSTED} className="scroll-mt-24">
      <UntilJoined>
        <section className="pt-6 pb-16 sm:pb-24">
          <Container>
            <div className="posted relative isolate grid gap-9 overflow-hidden rounded-3xl bg-secondary p-7 text-secondary-foreground sm:p-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16 lg:p-16">
              <div>
                <span aria-hidden="true" className="posted-mark relative inline-grid">
                  <i /><i /><i /><i />
                  <Logo href={null} variant="mark" size="lg" className="relative" />
                </span>
                <h2 className="mt-8 max-w-md text-display-sm text-balance sm:mt-12">{t.title}</h2>
                <p className="mt-4 max-w-md text-white/75"><Keep>{t.body}</Keep></p>
              </div>
              <EmailCapture
                t={dict.waitlist}
                track="academy"
                tone="dark"
                privacyHref={localizeHref(locale, "/privacy")}
                moreHref={localizeHref(locale, "/waitlist")}
              />
            </div>
          </Container>
        </section>
      </UntilJoined>
    </div>
  );
}
