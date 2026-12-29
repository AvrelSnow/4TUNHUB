/**
 * ============================================================
 * TRUST & CREDIBILITY — real-only (locked decision).
 * ============================================================
 * The home page, the footer and the founder page render from this data. Rules:
 *  - Nothing here is fabricated. Empty arrays render nothing.
 *  - Founder affiliations are attributed to the FOUNDER, never
 *    implied as 4TUNHub corporate partnerships/sponsorships. They appear
 *    on the founder page only (2026-12-14).
 *  - Populate `partners`, `awards`, `memberships` only when a
 *    genuine, correctly-attributed item exists.
 */

import { MEDIUM_URL } from "@/lib/site";
import { asset } from "@/lib/assets";

/**
 * The founder's verifiable professional network — real, attributed.
 * `href` is the organisation's own official page, so a logo can be checked
 * by clicking it; one without a verified address renders as plain art.
 */
export type Affiliation = { name: string; role: string; logo?: string; href?: string };

/**
 * Shown as LOGOS (not names). Only organisations with a genuine logo asset
 * appear in the strip; text-only affiliations (ENSET Douala, Université de
 * Dschang) are presented on the Founder page instead.
 */
export const founderAffiliations: Affiliation[] = [
  {
    name: "CAMRAIL",
    role: "Former Senior Engineer",
    logo: asset("/images/logos/camrail.webp"),
    // camrail.net serves an incomplete certificate chain (checked 2 Oct
    // 2026): browsers warn before opening it. The company's own LinkedIn
    // page is official and opens cleanly. Swap back once the site is fixed.
    href: "https://www.linkedin.com/company/camrail-sa",
  },
  {
    name: "University of Douala",
    role: "Lecturer",
    logo: asset("/images/logos/univ-douala.webp"),
    href: "https://www.univ-douala.cm",
  },
  {
    name: "ENSET Douala",
    role: "Lecturer",
    logo: asset("/images/logos/enset.webp"),
    href: "https://enset-douala.cm",
  },
  {
    name: "Institut Universitaire de la Côte",
    role: "Lecturer",
    logo: asset("/images/logos/iuc.webp"),
    href: "https://myiuc.com",
  },
  {
    name: "Douala City SolidWorks User Group",
    role: "Facilitator",
    logo: asset("/images/logos/solidworks-ug.webp"),
    href: "https://community.swugn.org/douala-city-solidworks-user-group/",
  },
  {
    name: "Renewable Energy Mall & Engineering Reviews",
    role: "Renewable-energy analyst",
    logo: asset("/images/logos/rem.webp"),
    href: MEDIUM_URL,
  },
];

/**
 * Org-level credibility slots — empty until genuinely earned.
 * MKV Academy: a signed agreement with 4TUNHub (1 Oct 2026).
 * A partnership of the Hub, so it is listed here and
 * never among the founder's affiliations.
 */
export const partners: Affiliation[] = [
  { name: "MKV Academy", role: "Training partner", logo: asset("/images/logos/mkv-academy.webp"), href: "https://www.mkvacademy.online" },
];
export const awards: Affiliation[] = [];
export const memberships: Affiliation[] = [];
