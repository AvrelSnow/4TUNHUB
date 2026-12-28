/**
 * ============================================================
 * 4TUN HUB — INFORMATION ARCHITECTURE (single source of truth)
 * ============================================================
 * The full ecosystem vision, tagged by launch status and by
 * where each node lives (header vs footer). The /blueprint page
 * renders this; navigation reads the primary set from here too.
 *
 * status:
 *   active   = real content exists / launches first
 *   building = product being developed, shown as "coming"
 *   planned  = part of the long-term ecosystem, not built yet
 *
 * placement:
 *   primary  = appears in the top navigation bar (keep to ~6)
 *   footer   = appears in the footer / utility nav
 *   utility  = contact / legal style links
 *
 * hidden:
 *   the page still exists at its URL, but nothing links to it and it is
 *   left out of sitemap.xml. For pillars with nothing real in them yet
 *   (Products, Resources, Blog, Careers): an empty room in the
 *   menu makes the whole organisation read as a plan. Delete the flag
 *   the day a pillar has something real in it.
 * ============================================================
 */

export type NodeStatus = "active" | "building" | "planned";
export type Placement = "primary" | "footer" | "utility";

export type SiteNode = {
  key: string;
  label: string;
  href: string;
  status: NodeStatus;
  placement?: Placement;
  hidden?: boolean;
  desc?: string;
  children?: SiteNode[];
};

export const siteTree: SiteNode[] = [
  {
    key: "home",
    label: "Home",
    href: "/",
    status: "active",
    placement: "primary",
    desc: "The ecosystem in five seconds: who 4TUNHub is and the value it creates.",
  },
  {
    key: "products",
    label: "Products",
    href: "/products",
    status: "building",
    hidden: true,
    placement: "primary",
    desc: "Software & AI 4TUNHub is building. Things you use or buy.",
    children: [
      {
        key: "edu-assistant",
        label: "Cameroon Educational Assistant",
        href: "/products/educational-assistant",
        status: "building",
        desc: "AI tutor tailored to the Cameroonian engineering curriculum.",
      },
      {
        key: "digital-twin",
        label: "Digital Twin Platform",
        href: "/products/digital-twin",
        status: "planned",
        desc: "3D digital-twin tooling for industrial facilities & equipment.",
      },
      {
        key: "mech-ai",
        label: "Mechanical AI Assistant",
        href: "/products/mechanical-ai",
        status: "planned",
        desc: "AI copilot for mechanical design, FEA and calculations.",
      },
      {
        key: "future-products",
        label: "Future Products",
        href: "/products#future",
        status: "planned",
        desc: "New tools slot in here without a redesign.",
      },
    ],
  },
  {
    key: "services",
    label: "Services",
    href: "/services",
    status: "active",
    placement: "primary",
    desc: "Engineering consulting: mechanical design, FEA simulation, renewable-energy systems.",
  },
  {
    key: "academy",
    label: "Academy",
    href: "/academy",
    status: "active",
    placement: "primary",
    desc: "Technical training, CAD/SolidWorks workshops, courses & professional development.",
    children: [
      {
        key: "school",
        label: "Machine school",
        href: "/academy/learn",
        status: "active",
        desc: "Mechanical engineering learnt on one machine: the pedal-power phone charger, part by part.",
      },
      {
        key: "lsdyna",
        label: "YouTube videos",
        href: "/academy/youtube",
        status: "active",
        desc: "The @4TUNHUB YouTube tutorials, one page each, with the files to follow along.",
      },
      {
        key: "path",
        label: "Engineering Thinking",
        href: "/academy/engineering-thinking",
        status: "active",
        desc: "Branch 1 of the 4TUNHub Lab as a guided path: from a hanging load to a sized steel plate.",
      },
      // Out of the Academy since 2026-12-28 (Fortune): both pages keep their code
      // in folders Next does not serve (_library, _free-resources)
      // and their addresses lead to the Academy (next.config.ts) until an ebook page opens.
      {
        key: "shelf",
        label: "Library",
        href: "/academy/library",
        status: "active",
        hidden: true,
        desc: "Engineering books, free to read, shown by their covers.",
      },
      {
        key: "free-resources",
        label: "Free resources",
        href: "/academy/free-resources",
        status: "active",
        hidden: true,
        desc: "The best free courses, software and textbooks for SolidWorks, simulation and mechanics.",
      },
    ],
  },
  {
    key: "research",
    label: "Research",
    href: "/research",
    status: "active",
    placement: "primary",
    desc: "Renewable energy, sustainability, R&D initiatives and publications.",
  },
  {
    key: "projects",
    label: "Projects",
    href: "/projects",
    status: "active",
    placement: "primary",
    desc: "Engineering portfolio & case studies — the proof behind the ecosystem.",
  },
  {
    key: "catalog",
    label: "Catalog",
    href: "/catalog",
    status: "active",
    // Top bar since 2026-12-16 (owner): it is what we sell, so it is never
    // inside a menu. It replaces the hidden /store page.
    placement: "primary",
    desc: "Our machines as packs of files, with a page, a 3D model and a price each, and our own ebooks to come.",
  },
  {
    key: "solutions",
    label: "Solutions",
    href: "/solutions",
    status: "planned",
    hidden: true,
    placement: "footer",
    desc: "Industry-framed outcomes (energy, manufacturing, education). Deferred until multiple products exist.",
  },
  {
    key: "resources",
    label: "Resources",
    href: "/resources",
    status: "active",
    hidden: true,
    placement: "footer",
    desc: "E-books, templates, engineering references & downloadable tools.",
  },
  {
    key: "community",
    label: "Community",
    href: "/community",
    status: "active",
    // Primary since 2026-09-20. The Academy sells; the community is free
    // and live today, and a visitor who cannot tell those apart reads the
    // whole site as a paid course catalogue. With the catalog the phone list
    // holds seven, which is the ceiling.
    placement: "primary",
    desc: "Engineers, students & partners — forums, events, collaboration.",
  },
  {
    key: "blog",
    label: "Blog",
    href: "/blog",
    status: "active",
    hidden: true,
    placement: "footer",
    desc: "Engineering insight, project write-ups & thought leadership.",
  },
  {
    key: "careers",
    label: "Careers",
    href: "/careers",
    status: "active",
    hidden: true,
    placement: "footer",
    desc: "Grow the team as the ecosystem expands.",
  },
  {
    key: "about",
    label: "About",
    href: "/about",
    status: "active",
    placement: "primary",
    desc: "The organization first — mission, vision, team — then the founder as credibility.",
    children: [
      { key: "mission", label: "Mission", href: "/about#mission", status: "active" },
      { key: "vision", label: "Vision", href: "/about#vision", status: "active" },
      { key: "team", label: "Team", href: "/about/team", status: "planned" },
      { key: "partners", label: "Partners", href: "/about/partners", status: "planned" },
      // NOT "active": there is no /about/timeline page and no timeline
      // section on /about. Marked active, it was emitted into sitemap.xml,
      // which handed search engines two guaranteed 404s (en + fr) — the
      // /about subtree is owned by real files, so the catch-all placeholder
      // never covers it. `planned` is the honest status until one is built.
      { key: "timeline", label: "Timeline", href: "/about/timeline", status: "planned" },
      {
        key: "founder",
        label: "Founder — Donfack Fortune",
        href: "/about/founder",
        status: "active",
        desc: "Presented as founder & visionary — evidence the ecosystem is credible.",
        children: [
          { key: "biography", label: "Biography", href: "/about/founder#biography", status: "active" },
          { key: "experience", label: "Experience", href: "/about/founder#experience", status: "active" },
          { key: "certifications", label: "Certifications", href: "/about/founder#certifications", status: "active" },
          { key: "awards", label: "Awards", href: "/about/founder#awards", status: "active" },
          { key: "resume", label: "Résumé", href: "/about/founder#resume", status: "active" },
          { key: "media", label: "Media", href: "/about/founder#media", status: "active" },
        ],
      },
    ],
  },
  {
    key: "contact",
    label: "Contact",
    href: "/contact",
    status: "active",
    placement: "utility",
    desc: "Start a project, a partnership, or a conversation.",
  },
  {
    key: "waitlist",
    label: "Waitlist",
    href: "/waitlist",
    status: "active",
    placement: "utility",
    desc: "One address, for the Lab, the courses, the REM or the tools — whichever you choose.",
  },
  {
    key: "privacy",
    label: "Privacy",
    href: "/privacy",
    status: "active",
    placement: "utility",
    desc: "What the forms collect, why, for how long, and how to have it deleted.",
  },
  {
    key: "terms",
    label: "Terms",
    href: "/terms",
    status: "active",
    placement: "utility",
    desc: "The rules of the site and of the training: a free seat's conditions, recorded sessions, the exam voucher, whose work is whose.",
  },
];

/** Flatten helper for counting / iteration. */
export function flattenTree(nodes: SiteNode[] = siteTree): SiteNode[] {
  return nodes.flatMap((n) => [n, ...(n.children ? flattenTree(n.children) : [])]);
}

export const primaryNav = siteTree.filter(
  (n) => n.placement === "primary" && n.key !== "home" && !n.hidden,
);
export const footerNav = siteTree.filter((n) => n.placement === "footer" && !n.hidden);
