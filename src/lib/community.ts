/**
 * COMMUNITY — the live spaces where 4TUNHub's community gathers.
 * Structure only; all copy lives in the dictionaries (bilingual).
 * REAL-ONLY: every channel points to a space that exists today.
 */

import { WHATSAPP_COMMUNITY_URL, MEDIUM_URL } from "@/lib/site";
import { HUB_LINKEDIN_URL } from "@/lib/cohort";

export type CommunityChannel = {
  key: string;
  href: string;
  /** Rendered with the amber "Live now" badge. */
  live?: boolean;
};

export const communityChannels: CommunityChannel[] = [
  { key: "whatsapp", href: WHATSAPP_COMMUNITY_URL, live: true },
  { key: "rem", href: MEDIUM_URL },
  { key: "linkedin", href: HUB_LINKEDIN_URL },
];
