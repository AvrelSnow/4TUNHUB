/**
 * COMMUNITY: the WhatsApp group first, then the other places to follow us.
 * Structure only; the words are in the dictionaries.
 * REAL-ONLY: every place exists today, and no number is shown that was not
 * read on the place itself.
 */
import type { GlyphName } from "@/components/ui/Glyph";
import { HUB_LINKEDIN_URL, MEDIUM_URL, WHATSAPP_COMMUNITY_URL, YOUTUBE_URL } from "@/lib/site";
import { TALKS_ARCHIVE_URL } from "@/lib/talks";
import { testimonials } from "@/lib/testimonials";
import { asset } from "@/lib/assets";

/** The name the group carries in WhatsApp: what a visitor sees after the link. */
export const GROUP_NAME = "4TUNhub Design";

/** Named after the invitation, so a new invitation cannot keep the old code (a test checks the file). */
export const groupQr = asset(`/images/community/whatsapp-${new URL(WHATSAPP_COMMUNITY_URL).pathname.slice(1)}.svg`);

/** Those who said they are members, in their own words. */
export const members = testimonials.filter((t) => t.role.endsWith("4TUNHub member"));

export type PlaceKey = "youtube" | "linkedin" | "rem" | "sessions" | "swug";

/** `href` without a host is a page of this site. */
export const places: { key: PlaceKey; icon: GlyphName; href: string }[] = [
  { key: "youtube", icon: "youtube", href: YOUTUBE_URL },
  { key: "linkedin", icon: "linkedin", href: HUB_LINKEDIN_URL },
  { key: "rem", icon: "letter", href: MEDIUM_URL },
  { key: "sessions", icon: "play", href: "/academy#sessions" },
  // Independent of 4TUNHub: its text must keep saying so (owner, 2026-10-02).
  { key: "swug", icon: "people", href: TALKS_ARCHIVE_URL },
];
