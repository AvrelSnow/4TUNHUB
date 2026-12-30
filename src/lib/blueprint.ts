/**
 * ============================================================
 * 4TUN HUB — EXECUTION BLUEPRINT (spec layer)
 * ============================================================
 * This file turns the information architecture (sitemap.ts) into
 * a precise build contract. Anyone picking up a page should be able
 * to read its PageSpec and know EXACTLY what to build, for whom,
 * and how "done" is measured — without asking a question.
 *
 * Rendered by /blueprint. Edit here, the blueprint updates.
 * ============================================================
 */

export type Priority = "P0" | "P1" | "P2";

export const priorityMeta: Record<
  Priority,
  { label: string; note: string }
> = {
  P0: { label: "P0 · Launch-critical", note: "Required for first public release." },
  P1: { label: "P1 · Fast-follow", note: "Ships shortly after launch." },
  P2: { label: "P2 · Ecosystem growth", note: "Built as the ecosystem matures." },
};

export type PageSpec = {
  key: string; // matches a SiteNode key in sitemap.ts
  route: string;
  title: string;
  priority: Priority;
  objective: string; // the single job of this page
  audience: string; // who it must serve
  sections: string[]; // required blocks, in order, top → bottom
  primaryCTA: string; // the ONE action this page drives
  contentSource: string; // where the real content comes from
  dependencies: string[]; // what must exist before this is buildable
  acceptance: string[]; // Definition of Done — each item testable
};

export const pageSpecs: PageSpec[] = [
  {
    key: "home",
    route: "/",
    title: "Home",
    priority: "P0",
    objective:
      "In five seconds, make a first-time visitor understand 4TUNHub is an engineering ECOSYSTEM (not a personal portfolio), then route them to the right pillar.",
    audience:
      "First-time visitors: practicing engineers, students, companies, and potential partners.",
    sections: [
      "Hero — one-sentence value proposition + primary CTA + supporting visual",
      "Trust strip — credibility signals (CAMRAIL, ENSET/Dschang, projects delivered)",
      "What we do — 4 pillar cards (Services, Academy, Research, Products)",
      "Proof — 2–3 featured engineering projects with outcomes",
      "Founder teaser — org-first, one line, links into /about (never the headline)",
      "Ecosystem outlook — what's coming (Resources, Community, Catalog)",
      "Conversion band — 'Work with us' CTA",
    ],
    primaryCTA: "Work with us → /contact (secondary: Explore services → /services)",
    contentSource:
      "Positioning statement; pillar summaries from sitemap.ts; proof from Projects.",
    dependencies: ["Design system (Phase 0)", "Pillar routes exist (even as stubs)"],
    acceptance: [
      "Above-the-fold communicates 'engineering ecosystem' with no scrolling on a 375px screen",
      "Every pillar card links to a live route (no dead links)",
      "LCP < 2.5s on mid-tier mobile; CLS < 0.1",
      "All text passes WCAG AA contrast (≥ 4.5:1 body)",
      "Renders correctly at 360, 768, 1024, 1440, 1920px",
    ],
  },
  {
    key: "services",
    route: "/services",
    title: "Engineering Services",
    priority: "P0",
    objective:
      "Convert companies and individuals who need engineering work into qualified inquiries by presenting offerings + proof with clarity.",
    audience:
      "Companies, engineering firms, and entrepreneurs needing mechanical design, FEA, or renewable-energy consulting.",
    sections: [
      "Hero — what 4TUNHub engineers, in one line",
      "Offerings — Mechanical design · FEA/Simulation · Renewable-energy systems · Technical consulting (each: outcome, not just feature)",
      "How we work — the engagement process (discovery → delivery)",
      "Proof — linked case studies from /projects",
      "Engagement models — freelance / project / retainer (optional at launch)",
      "Conversion — 'Request a consultation'",
    ],
    primaryCTA: "Request a consultation → /contact",
    contentSource:
      "donfackfortune.me services; SolidWorks/FEA + energy expertise; CAMRAIL context.",
    dependencies: ["/projects for case-study links", "Contact form"],
    acceptance: [
      "Each offering has: title, plain-language outcome, and who it's for",
      "At least 2 offerings link to a real project as proof",
      "Primary CTA is reachable without scrolling on mobile (sticky or repeated)",
      "No jargon left undefined for a non-expert buyer",
    ],
  },
  {
    key: "projects",
    route: "/projects",
    title: "Projects",
    priority: "P0",
    objective:
      "Establish credibility with real engineering case studies — the evidence layer the whole ecosystem leans on.",
    audience: "Prospective clients, students, recruiters, and partners evaluating capability.",
    sections: [
      "Hero — framing: engineering delivered, not just designed",
      "Filter — by category (Simulation-Driven, Sustainability, Mechanical Design, Electronics, User-Centered)",
      "Project grid — cards with thumbnail, title, category, one-line outcome",
      "Project detail template (/projects/[slug]) — Problem · Approach · Tools · Results · Media",
    ],
    primaryCTA: "Discuss a similar project → /contact",
    contentSource:
      "Portfolio: FSAE car, banana-pseudostem shredder, motorised wheelbarrow, train-braking reverse engineering, pedal charger, beans machine.",
    dependencies: ["Design system", "Project media assets"],
    acceptance: [
      "Every project states Problem, Approach, Tools, and Outcome",
      "Every project has at least one visual",
      "Category filter works with keyboard and on mobile",
      "Detail pages live at /projects/[slug] and are individually linkable",
    ],
  },
  {
    key: "about",
    route: "/about",
    title: "About",
    priority: "P0",
    objective:
      "Tell the ORGANIZATION's story (mission, vision) first, then present the founder as the credibility behind it.",
    audience: "Anyone deciding whether to trust 4TUNHub — clients, partners, students, press.",
    sections: [
      "Hero — mission in one sentence",
      "Vision — where 4TUNHub is heading",
      "Values / principles",
      "Timeline — the journey so far",
      "Team & Partners — (placeholders until real)",
      "Founder teaser — links to /about/founder",
    ],
    primaryCTA: "Meet the founder → /about/founder",
    contentSource: "Vision documents; mission/vision as defined with Fortune.",
    dependencies: ["/about/founder"],
    acceptance: [
      "Organization is introduced before the founder, on-page order",
      "Mission and vision are each a single, quotable sentence",
      "Timeline items have dates",
    ],
  },
  {
    key: "founder",
    route: "/about/founder",
    title: "Founder — Donfack Fortune",
    priority: "P0",
    objective:
      "Provide deep, verifiable credibility so the organization is trusted — presented as founder/visionary, not as the site's product.",
    audience: "Evaluators who want proof: clients, academic partners, recruiters, media.",
    sections: [
      "Biography — engineer, energy specialist, educator",
      "Experience — CAMRAIL (Senior Engineer), ENSET Douala & U. Dschang (Lecturer), REM (Energy Analyst)",
      "Projects — one link to /projects, never a copy of it",
      "Certifications",
      "Awards",
      "Résumé — downloadable",
      "Media — talks, features, press",
    ],
    primaryCTA: "Download résumé / Work with 4TUNHub → /contact",
    contentSource:
      "donfackfortune.me: roles, CAMRAIL 319B FCFA rail modernization, teaching, SolidWorks facilitation.",
    dependencies: ["Résumé PDF asset", "/projects"],
    acceptance: [
      "Experience entries carry role, organization, and dates",
      "Résumé is downloadable and the download works",
      "The projects link opens /projects; no project is shown twice",
      "Framing stays founder-of-org, never 'this website is about me'",
    ],
  },
  {
    key: "contact",
    route: "/contact",
    title: "Contact",
    priority: "P0",
    objective: "Make starting a project, partnership, or conversation effortless.",
    audience: "Anyone ready to engage — clients, students, partners.",
    sections: [
      "Hero — invitation + expectation (48h response)",
      "Contact form — name, email, topic, message",
      "Direct channels — email, LinkedIn, WhatsApp, location (Dschang, Cameroon)",
      "Response SLA — within 48 hours",
    ],
    primaryCTA: "Send message",
    contentSource: "4tunhub@gmail.com (CONTACT_EMAIL); LinkedIn/GrabCAD/WhatsApp; Dschang.",
    dependencies: ["Form handler / email endpoint (post-local)"],
    acceptance: [
      "Form validates required fields and shows inline errors",
      "No personal data placed in URL/query strings",
      "Clear success state after submit",
      "48-hour response commitment is visible",
    ],
  },
  {
    key: "academy",
    route: "/academy",
    title: "Academy",
    priority: "P1",
    objective:
      "Present technical training and courses, and capture enrollment interest.",
    audience: "Students, junior engineers, and professionals upskilling in CAD/FEA/energy.",
    sections: [
      "Hero — learn engineering that ships",
      "Catalog — tracks/courses (SolidWorks/CAD, FEA, energy systems)",
      "Formats — online, in-person, workshops",
      "Instructor credibility — links to /about/founder",
      "Enrollment CTA — join / waitlist",
    ],
    primaryCTA: "Browse courses / Join a workshop",
    contentSource: "CAD training, SolidWorks workshops, mechanical tutoring.",
    dependencies: ["Course data model", "/about/founder"],
    acceptance: [
      "Each course states level, format, and outcome",
      "A clear enrollment or waitlist action exists per course",
    ],
  },
  {
    key: "research",
    route: "/research",
    title: "Research",
    priority: "P1",
    objective:
      "Establish 4TUNHub's R&D and thought leadership in renewable energy and sustainability.",
    audience: "Researchers, partners, students, and industry followers.",
    sections: [
      "Hero — research with industrial purpose",
      "Focus areas — renewable energy, sustainability, industrial R&D",
      "Publications & newsletter — REM",
      "Initiatives",
      "Collaborate CTA",
    ],
    primaryCTA: "Collaborate on research → /contact",
    contentSource: "REM newsletter; sustainability projects; energy analysis work.",
    dependencies: ["Publication list"],
    acceptance: [
      "Each focus area explains why it matters and what's being done",
      "Newsletter/publication links resolve",
    ],
  },
  {
    key: "products",
    route: "/products",
    title: "Products",
    priority: "P1",
    objective:
      "Communicate the product vision and capture early interest before products ship.",
    audience: "Engineers, students, and companies who would use the tools.",
    sections: [
      "Hero — the product vision of 4TUNHub",
      "Product cards — Educational Assistant, Digital Twin, Mechanical AI",
      "Status & roadmap — honest build stage per product",
      "Early-access CTA — waitlist",
    ],
    primaryCTA: "Join the waitlist",
    contentSource: "Product concepts as defined with Fortune.",
    dependencies: ["Waitlist capture"],
    acceptance: [
      "Each product states the problem it solves, who it's for, and its status",
      "No product is presented as available before it is",
    ],
  },
];

/* ---------------- Build roadmap ---------------- */

export type Phase = {
  id: string;
  name: string;
  status: "done" | "active" | "next" | "later";
  goal: string;
  items: string[];
};

export const phases: Phase[] = [
  {
    id: "0",
    name: "Foundation & design system",
    status: "done",
    goal: "One reusable visual language so nothing gets rebuilt later.",
    items: ["Brand tokens", "Typography & spacing", "Motion", "Core components"],
  },
  {
    id: "1",
    name: "Architecture & blueprint",
    status: "done",
    goal: "A precise, single-source-of-truth map anyone can execute from.",
    items: ["Information architecture", "Nav layering", "Per-page specs", "This blueprint"],
  },
  {
    id: "1.5",
    name: "Architectural optimization",
    status: "done",
    goal: "Strengthen the foundation before content — the approved Phase-1.5 review.",
    items: ["i18n (en→fr)", "CTA repositioning", "Trust hub", "Perf budgets", "Motion system", "Logo standards"],
  },
  {
    id: "2",
    name: "Homepage",
    status: "done",
    goal: "The first-impression that sets the tone every pillar inherits.",
    items: ["Hero + FEA schematic", "Trust strip", "Pillars", "Proof", "Founder", "Outlook", "Conversion"],
  },
  {
    id: "3",
    name: "Launch-critical pillars (P0)",
    status: "done",
    goal: "The pages required to go public credibly. Projects shipped first — Services leans on it for proof.",
    items: ["Projects (+ detail) ✓", "Services ✓", "About ✓", "Founder ✓", "Contact (+ form) ✓"],
  },
  {
    id: "4",
    name: "Fast-follow pillars (P1)",
    status: "done",
    goal: "Round out the ecosystem's core value.",
    items: ["Academy ✓", "Research ✓", "Products (+ detail) ✓"],
  },
  {
    id: "5",
    name: "Ecosystem growth (P2)",
    status: "done",
    goal: "Expand without redesign.",
    items: ["Resources ✓", "Community ✓", "Store ✓", "Blog ✓", "Careers ✓"],
  },
  {
    id: "6",
    name: "Hardening",
    status: "done",
    goal: "Make it unbreakable before it ships.",
    items: [
      "Responsive QA ✓",
      "Accessibility (AA) ✓",
      "Performance budget ✓ (enforced by the build gate)",
      "SEO/metadata ✓",
    ],
  },
  {
    id: "7",
    name: "Launch",
    status: "done",
    goal:
      "Public on Friday 25 September 2026 — permitted by the frozen checklist, not by the date. Full runbook: docs/launch-blueprint.md.",
    items: [
      "Domain ✓ · Netlify + Resend ✓ · deployed and serving ✓ (audited live 2026-09-20: every route 200, www→apex 301, headers verified)",
      "Email capture on every page ✓ · external design review actioned ✓ · testimonials ✓ · talks ✓",
      "B1 ✓ 2026-09-30 — og:image on every page (OG_IMAGE in site.ts, carried by all five code-defined openGraph objects); the card is served as an 80 KB JPEG instead of a 731 KB PNG. Still to do: a dedicated Cohort 0 card",
      "B2 — applications arrived in the inbox from the live form through October; a scripted EN + FR test from a phone is still owed before the next deploy",
      "B3 — the CSP and consent gate are ready for Umami; the site ID on the host is unconfirmed",
      "B4 ✓ 2026-10-02 — linkedin.com/company/4tunhub and MKV Academy's showcase page, both checked",
      "B5 — consent and the storage inventory ✓ shipped 2026-09-20 (gate verified: no script before a yes)",
      "B6 — rollback procedure read before it is needed",
      "Also swept: DMARC, account 2FA + domain lock, an application backup, uptime monitoring, testimonial permissions, a link check — and security.txt ✓",
      "Flovet review actioned \u2713 \u2014 Community into the primary nav, terms of use, the filmed testimonial in the deal; single-service home page and the founder move rejected, on the record",
      "Score 65/100 on 20 Sep, on a scorecard re-weighted the same evening. 80 is the permission; 95 is the Thursday target",
    ],
  },
  {
    id: "8",
    name: "Cohort 0",
    status: "done",
    goal:
      "Turn the launch into twenty seated students and, by mid-November, the first real evidence 4TUNHub has ever had: a pass rate and testimonials.",
    items: [
      "Content engine + launch campaign ✓ (docs/content-engine.md, docs/launch-campaign.md)",
      "Ambassador programme (10, selected by a 48-hour task)",
      "Seven campaign cards, one a day ✓",
      "Partner: MKV Academy under a written agreement (1 Oct); Joseph Celestine Donald, CSWE, co-teaches ✓",
      "Applications closed 11 October ✓ · selections sent by 11 October ✓",
      "Eight sessions, 21 Oct – 13 Nov",
      "Pages removed from the site on 2026-12-16 ✓",
    ],
  },
  {
    id: "10",
    name: "The Lab inside Engineering Thinking",
    status: "active",
    goal:
      "Stop running the Lab as a separate site: a visitor arrives on 4tunhub.com, tries the exercises and learns, with no account and no new server.",
    items: [
      "Step 1, every exercise works ✓: seven challenges, 13 lessons, 12 warm-up questions",
      "Step 2, it remembers ✓: continue where you stopped, stamps, a first-visit question, save and restore progress",
      "Step 3, it feels alive ✓: the bracket assembling, the stamp, the load test",
      "Not carried over: accounts, the STEP file check, the community; lab.4tunhub.com is untouched until Fortune decides",
    ],
  },
  {
    id: "11",
    name: "The Academy path",
    status: "done",
    goal:
      "Turn the 13 Engineering Thinking lessons into one path a learner follows on a phone, one step at a time, in English and in French.",
    items: [
      "The path ✓: five units, 13 lessons, four warm-ups, then the bracket",
      "The lesson player ✓: one step per screen, the formula beside its drawing, another try after a wrong answer",
      "Points and a forgiving daily streak, kept on the visitor's own device ✓",
      "Every lesson in French ✓, with the numbers filled by the Lab's engine, never typed by hand",
      "New 76-second tour, English and French ✓",
      "Live 2026-12-12 (pull request 16)",
      "Not tested yet: Safari, Firefox, a real screen reader",
    ],
  },
  {
    id: "12",
    name: "Site improvements",
    status: "active",
    goal:
      "Make the site clearer and more careful, the cheapest changes first, and release them in batches.",
    items: [
      "Steps 1 to 4 ✓: quick fixes, words and order, small behaviour, the Library (pull request 17, live 2026-12-13)",
      "Project pages redesigned and moved to /projects, five small design details (pull request 18)",
      "Readable drawings off the project pages, seven projects counted (pull request 18)",
      "Project texts checked against their own documents (questions with Fortune)",
      "Home page with fewer choices: five or six proposals from real websites first",
      "Later: 3D renders of the charger, a photo-to-project transition, an exploded view",
      "The adult-size charger in 3D, and both machine packs priced on the catalog (pull request 19, live 2026-12-22)",
      "Every section redesigned, reducer in 3D, films, beans machine of 2026 (pull request 23, live 2026-12-28)",
    ],
  },
  {
    id: "13",
    name: "The machine school",
    status: "active",
    goal:
      "Teach mechanical engineering on one real machine at a time, in short lessons on a phone, and prove that people learn from it.",
    items: [
      "The pedal-power charger ✓: 16 lessons, 8 proofs, a last challenge, English and French (live 2026-12-28)",
      "Next: ten learners try it, and their mistakes change the lessons",
      "Not tested yet: a real phone, Safari, Firefox, a screen reader",
      "Later: a second machine; the ebook page, outside the Academy",
    ],
  },
];

/* ---------------- Decisions log ---------------- */

export type Decision = {
  decision: string;
  rationale: string;
  status: "locked" | "proposed";
};

export const decisions: Decision[] = [
  {
    decision:
      "The 3D viewer has its own weight limit (owner, 2026-12-16): 170 KB, next to the 246 KB for all the other code, which does not move.",
    rationale:
      "Turning the machine is what makes the catalog worth opening, and the library downloads only when a visitor asks for a 3D view. The build gate now measures the two apart, and fails if any prebuilt page asks for the viewer up front.",
    status: "locked",
  },
  {
    decision:
      "The cohorts are off the platform (owner, 2026-12-16). Cohort 1: no paid-seat terms, no refund rules for seats, and phase 9 is gone from the plan. Cohort 0: its pages, application form, banners and terms are removed, and its address leads to the Academy.",
    rationale:
      "The owner's decision. The site should not describe a sale that is not coming, nor a bootcamp whose applications closed in October. The privacy page still says what is held about the 2026 applicants, because the data is still held. What was promised to the participants still stands. The removed pages stay in git history. Selling a machine pack will need its own sale and refund terms, written for digital files. Older entries in this log that mention the cohorts are kept as history.",
    status: "locked",
  },
  {
    decision:
      "Redesign (2026-09-19): light by day, dark by night, Apple-grade restraint. Supersedes the dark instrument panel.",
    rationale:
      "Fortune judged the dark instrument site unappealing and asked for a design that reads as world-class, not AI-generated. The clock (06:00–18:00 light) is now the default, with Auto/Light/Dark in the footer. Removed: the eight canvas fields, the flow-ramp gradient text, corner ticks, mono labels and the photo grading. Added: Instrument Sans as the one typeface, a white/#f5f5f7 page with black-and-grey type, pill controls, large rounded media, and real photographs shown as taken. docs/art-direction.md was rewritten to govern it.",
    status: "locked",
  },
  {
    decision: "Header nav limited to 6 items; everything else in the footer.",
    rationale:
      "All five reference companies (Lumafield, Augury, Machina Labs, Prevu3D, Instrumental) run tight nav. Full vision preserved via layering.",
    status: "locked",
  },
  {
    decision: "Products = software you use · Services = human consulting · Projects = proof.",
    rationale: "Removes the Solutions/Products/Services/Projects overlap so visitors never get lost.",
    status: "locked",
  },
  {
    decision: "Defer 'Solutions'.",
    rationale: "Industry-framed solutions only pay off once multiple products are live.",
    status: "locked",
  },
  {
    decision:
      "One Catalog page holds what 4TUNHub sells: machine packs now, our own ebooks later (owner, 2026-12-16). It replaces the earlier rule that commerce is a capability and never a page of its own.",
    rationale:
      "The owner has real things to sell, and a buyer looks for one place to find them. The catalog sits in the menu between Projects and Community. Each item gets its own page: price, 3D model, pictures, animation, what the pack holds, add to cart. Project pages stay the proof and carry no price. Other authors' free books stay in the Library. The hidden /store page is gone and its address leads to /catalog.",
    status: "locked",
  },
  {
    decision:
      "The cart is a page, /cart, and no longer a side panel; the number on it is red (owner, 2026-12-24).",
    rationale:
      "A cart holds two packs at most, so a page reads better on a phone, and works with the back button. It is not indexed. Payment is closed, so the page says so and offers the sign-up instead of a Pay button.",
    status: "locked",
  },
  {
    decision:
      "The Community page has one job: bring people into the WhatsApp group (owner, 2026-12-24, chosen from three mockups).",
    rationale:
      "The group was one card among three. It now opens the page, with a QR code on computers. Below: what the group is for, two members in their own words, and the other places as a plain list. The Douala SOLIDWORKS group is named as independent.",
    status: "locked",
  },
  {
    decision:
      "The About page shows the machines first and the founder second; the founder's full record is folded under his story (owner, 2026-12-25, chosen from five mockups).",
    rationale:
      "Four machines were built and photographed, and the old page showed none of them. A visitor now sees proof before any promise. The founder page was a long CV: it now says who he is, then keeps every diploma, certificate and talk one tap away. Numbers without a page that proves them were removed.",
    status: "locked",
  },
  {
    decision: "Logo is the official vector SVG (public/4tunhub-logo.svg).",
    rationale:
      "Crisp at any size; cropped to the wordmark with a transparent background so it sits flush in nav/footer.",
    status: "locked",
  },
  {
    decision: "Stack: Next.js 16 (App Router) + Tailwind v4; local-first until mature.",
    rationale: "SEO + reusable components + room for commerce/auth/courses without a rebuild.",
    status: "locked",
  },
  {
    decision:
      "Logo palette unified: 24 auto-traced colors reduced to 5 brand tokens (amber, ink, shadow gray, deep amber, white).",
    rationale:
      "The traced SVG carried 4 ambers, 3 blacks and 14 grays — invisible noise that reads as 'off' at a glance. Elite brands ship exact colors.",
    status: "locked",
  },
  {
    decision: "/blueprint is noindexed and disallowed in robots.txt.",
    rationale: "It is an internal build spec, not public content — it must never compete with real pages in search.",
    status: "locked",
  },
  {
    decision:
      "Official designed logo artwork (light + dark lockups) integrated, brand-tokenized, theme-swapping.",
    rationale:
      "Fortune supplied the designed vectors for both themes; backgrounds stripped, palette mapped to exact brand tokens per the unified-colors decision. The Logo component swaps automatically when a dark theme is active.",
    status: "locked",
  },
  {
    decision:
      "Enterprise backend machinery (microservices, queues, circuit breakers, distributed caching, load balancing) is DEFERRED until a real backend feature exists.",
    rationale:
      "The site is statically generated with no backend or users; a CDN already serves unlimited concurrent reads. Building scale machinery now is negative ROI. We keep cheap future-open conventions (stateless, API versioning, direction-agnostic CSS) and add the machinery only when a dynamic feature has real load. Approved by Fortune.",
    status: "locked",
  },
  {
    decision:
      "Trust signals are real-only. No fabricated sponsors, partners, awards or partnership-implying institution logos.",
    rationale:
      "Craft contract §1 and basic integrity. The footer trust hub ships as data-driven STRUCTURE; slots render only when populated with genuine, correctly-attributed facts. Founder affiliations are attributed to the founder, never implied as org-level partnerships. Approved by Fortune.",
    status: "locked",
  },
  {
    decision:
      "Each section keeps its own content (2026-12-14). Projects holds the projects, at /projects/[slug]; Community the community; Academy the academy. Everything about the founder is on the About and founder pages. Replaces the earlier decision that project pages live in the founder portfolio.",
    rationale:
      "Fortune found that going back from a project led to the founder page. Project pages moved from /about/founder/projects, and the old addresses redirect for good. The founder page links to Projects once instead of repeating the seven cards; his employers' logos left the home page and the footer for his page; the organisation's LinkedIn links open the 4TUNHub page. Kept on purpose, because each proves who leads or teaches: the portrait block on the home page, one line on Research, the teacher on Cohort 0 and one line naming the engineer on each project.",
    status: "locked",
  },
  {
    decision:
      "An address can be left on every page (2026-09-20): a one-field waitlist block in the footer sitewide, and at the foot of Academy, Cohort 0, Research and the Blog.",
    rationale:
      "Most people who read a page on launch day are not ready to apply, and a visitor who leaves without leaving an address is gone for good. It posts to the same server action as /waitlist \u2014 one list, one pipeline \u2014 and the track is fixed by the page and named in the copy above the field, which is what keeps the consent honest when there are no checkboxes to tick. The Cohort 0 block matters most: twenty seats, and everyone who misses one is the warmest audience Cohort 1 will ever have.",
    status: "locked",
  },
  {
    decision:
      "Analytics is cookieless, provider-agnostic, and off until the host configures it (2026-09-20). Umami or Plausible, cloud or self-hosted, via ANALYTICS_PROVIDER + ANALYTICS_SITE_ID.",
    rationale:
      "Launch-day traffic is the one number that never comes back. Unset, no script loads and no third-party origin enters the CSP; set, next.config.ts adds that one origin to script-src and connect-src by itself. Cookieless is the constraint that keeps the privacy note true and means no consent banner. Three named conversions, none carrying anything personal: a waitlist signup, an application, a contact message. The privacy note was rewritten in both languages \u2014 it had promised no analytics at all.",
    status: "locked",
  },
  {
    decision:
      "Cohort 0 runs WITH the Douala City SOLIDWORKS User Group (2026-09-20): in English, on Bevy, and every participant who finishes receives a free CSWA exam voucher.",
    rationale:
      "The group has 483 members on SWUGN's own network, which turns launch day from a solo post into one with a real distribution list behind it. The voucher, confirmed by Fortune, removes the $99 objection that is the actual reason most students he teaches never sit the exam \u2014 it is now the strongest line in the offer, and a promise that has to arrive in November, when the same people are being asked for testimonials. The site was corrected end to end: language, platform, the exam card, the partnership under the title, and the Course JSON-LD.",
    status: "locked",
  },
  {
    decision:
      "A seat has conditions, stated on the page before the form asks for anything: join the SWUG on Bevy, follow it on LinkedIn, follow 4TUNHub on LinkedIn and YouTube, then apply and send a screenshot of each membership.",
    rationale:
      "A free seat that costs nothing to claim is a seat someone does not show up for. The application form takes a LinkedIn profile, because that is what the two follows are checked against, and the confirmation screen asks for the screenshots while the applicant is still looking at it \u2014 an instruction buried in an email nobody opens is not an instruction. Screenshots come by email because the form takes no uploads.",
    status: "locked",
  },
  {
    decision:
      "The campaign cards are generated from the site (scripts/make-postcards.mjs), not designed in Canva. Seven cards, one a day, at 1080x1350 and 1080x1920.",
    rationale:
      "Same renderer as the site's own share card, so the type, the palette and the amber are the page's rather than an approximation of them. More importantly, several of the facts on those cards are still moving: a card that outlives its facts is worse than no card, and the whole set rebuilds in a minute. The PNGs are gitignored \u2014 they are output, the script is the source. Words in docs/cohort-0-campaign.md.",
    status: "locked",
  },
  {
    decision:
      "Ten ambassadors, selected by a 48-hour task rather than by interview, holding ten of the twenty Cohort 0 seats, on a four-week term.",
    rationale:
      "Fortune's idea, with one correction: an ambassador who is IN the cohort has something of their own to post every week, which beats anything written about the Hub from outside. Thirty warm candidates are invited directly and asked to share the launch post and send a screenshot within 48 hours; the ten who do it are in. That selects on the only trait that predicts survival \u2014 doing the thing \u2014 and costs no interviews. The reward costs no cash: a guaranteed seat and voucher, a name on the site, a signed letter of recommendation, reposts to the SWUG's 483, and first refusal on a free seat in the paid Cohort 1. Their reveal cards are the campaign, not overhead: ten people sharing a card with their own face on it reaches further than anything posted from one account.",
    status: "locked",
  },
  {
    decision:
      "External design review actioned (2026-09-20). Reviewer: a web designer and developer, a friend of Fortune's, on the live site.",
    rationale:
      "Verdict was that the design is strong; the fixes were specific. Actioned: the announcement ribbon is amber with ink type instead of a grey surface bar; the hero fan is five machines with the founder's portrait removed; the exam voucher was lifted out of a list into its own band; the screenshots step became a page; the Powered by Netlify badge was switched off in the Netlify project (a hosting setting, not code — it is injected at the edge). Raised and NOT yet done, because each needs content that does not exist yet: a testimonial on the landing page (structure shipped, empty), the founder's conferences and a post per conference for SEO, short video, and a general pass on hierarchy. The reviewer's instinct about the founder appearing twice matched the org-first positioning exactly, which is why it was taken as written.",
    status: "locked",
  },
  {
    decision:
      "Amber is the site's one loud colour, and it is spent in exactly two places: the Cohort 0 ribbon and the exam-voucher band.",
    rationale:
      "The palette comment has always said the brand amber is a fill, never small text on white. Used as a fill with ink-900 type it measures 9.2:1 and carries the same colours in both themes, which is right for the two things on the site that are time-limited and must not be skipped: the deadline, and the $99 the cohort removes. Spending it anywhere else would make both of them ordinary.",
    status: "locked",
  },
  {
    decision:
      "The home page hero is five machines. The founder appears once on the page, below the work, as the proof behind it.",
    rationale:
      "His portrait held the fifth slot in the hero fan AND the founder teaser lower down. Two photographs of the same man on one page reads as a personal portfolio, which is the single thing the ecosystem positioning cannot afford — and the per-page spec already says the founder teaser is one line that links into /about, never the headline. The FSAE car took the empty slot.",
    status: "locked",
  },
  {
    decision:
      "Three real testimonials shipped on the home page (2026-09-20): Mikel K. Ngueajio, Tanga Jatsa Lewouhdem Fran\u00e7oise Maelle and Tatsinda Mathias Allan — named, photographed, and each carrying the role that makes the quote mean something.",
    rationale:
      "Collected by Fortune the day the reviewer asked for them, which is how fast this can move when the community is real. The card shows ONE sentence, taken whole from the top of what each person wrote, because a card is read in two seconds and three paragraphs on it are three paragraphs nobody finishes; the complete statement is kept in `full` so shortening the card never loses the words. ONE edit was made and is recorded in the file rather than hidden: all three wrote \u201cFortune Hub\u201d, the name people use for him rather than the organisation's, and it is printed as \u201c4TUNHub\u201d. Worth confirming that substitution with each of them.",
    status: "locked",
  },
  {
    decision:
      "Talks & conferences on the founder page: twelve public sessions, each linked to the page that proves it.",
    rationale:
      "The reviewer's strongest SEO point, and it turned out to be the most under-used asset on the whole site. Eleven SOLIDWORKS sessions on SWUGN's network — CSWA, CSWP mechanical design, CSWP sheet metal, CSWE, topology optimisation, assembly modelling, essentials, AFRISWUG, plus chapters in Mansoura, Benin and Buea — and the African Young Generation in Nuclear panel on the nuclear fuel cycle, alongside Eskom's Koeberg station, Malawi's regulator and R\u00f6ssing Uranium. `role` distinguishes what he organised from what he co-hosted from what he was invited onto, because claiming the wrong one is what a peer in the same network notices first. Dates are left blank rather than guessed: SWUGN's list view does not carry them and a wrong year is worse than no year. Next, and it needs his writing rather than code: a post per session, which is what turns twelve titles into twelve indexable pages.",
    status: "locked",
  },
  {
    decision:
      "Testimonials ship as empty structure, and the section renders nothing until there are real, named quotes.",
    rationale:
      "Same rule as the trust hub: real-only, no composites, no representative quotes. The reviewer is right that voices build credibility, and the honest sources exist — members of the 483-strong SWUG and the WhatsApp community can speak to the group today, and Cohort 0's participants will speak to the teaching in November with a pass rate attached. An empty frame is better than an invented quote, and a fabricated one is the mistake an engineer in the same city spots first.",
    status: "locked",
  },
  {
    decision:
      "Handing in the two membership screenshots is a page (/academy/cohort-0/screenshots), not a mailto: link.",
    rationale:
      "A mailto opens nothing on a phone with no mail client, and even where it works the applicant faces an empty message with no idea what counts as proof. The page shows what each screenshot must contain, links to the two places to get them, pre-writes the email, and states the deadline and the name rule. It is also a URL that can be pasted into WhatsApp, which is where this conversation actually happens. Noindexed: it is one step for one person at one moment.",
    status: "locked",
  },
  {
    decision:
      "The launch date holds at Friday 25 September; the APPLICATION WINDOW is what moves. Applications close Sunday 11 October, the cohort runs 21 October to 13 November, results mid-November.",
    rationale:
      "Fortune was right that six days was too short \u2014 four hoops stand in front of that form, and ambassador recruitment had nowhere to live. But the thing to move is the deadline, not the launch: the site is ready, the partnership is real, the cards exist, and 'more time to prepare before anyone sees it' is the exact shape of the twelve scripts written and never shipped. Three and a half weeks of promotion instead of six days, ambassadors recruited OUT of the launch instead of before it, rolling selection to keep urgency in a longer window, and Cohort 1 still opens in January.",
    status: "locked",
  },
  {
    decision:
      "Every section on a page carries symmetric vertical padding (py-24 sm:py-32). A section may not use pb- alone and lean on its neighbour for the space above it.",
    rationale:
      "The home page's founder card was the one exception, and it showed: with no top padding it sat flush against the grey testimonials band and floated over 128px of emptiness below, so the gap read as a hole punched under the card rather than as rhythm. Fortune drew the two band edges and asked for the card centred between them, which is what symmetric padding gives for free. Borrowing space from the section above only looks right until that section's padding changes, and it hides the real spacing in a file the reader is not looking at.",
    status: "locked",
  },
  {
    decision:
      "The launch blueprint (docs/launch-blueprint.md) is the permission to go public: five named blockers, a frozen twelve-line scorecard out of 100, an hour-by-hour launch day, a rollback procedure and a deploy budget. The site launches at ≥ 80. It scored 65 on 20 September.",
    rationale:
      "launch-plan.md already promised a ‘frozen checklist’ and an 80/100 rule, and the checklist itself did not exist — which means the rule was decorative, and on Friday morning the decision would have been made by feeling. Frozen means the weights are not adjusted to make the number go up the night before. The scorecard weights what a launch actually runs on rather than what is pleasant to score: forms delivering is 14 points, link-preview cards 8, measurement 8, while accessibility — already swept once — is 6. It also names the five points deliberately left on the table, so that nobody invents a reason to wait for them. The audit behind the number was run against the live domain from outside, not read out of the repository: a gate closes when an HTTP response, an email or a rendered preview card says it closed.",
    status: "locked",
  },
  {
    decision:
      "Found in that audit and fixed before launch: no page carries an og:image. The card renders at /opengraph-image but `generateMetadata` in the locale layout defines `openGraph` in code, which replaces the file-convention image instead of merging with it.",
    rationale:
      "Every channel in the campaign is a link-preview channel — the WhatsApp community, the SWUG's group, LinkedIn, Facebook — and a link with no image is a grey rectangle that gets scrolled past. It would have been discovered by 483 strangers on launch morning, when preview caches make it unfixable for days. Two things travel with the fix: the PNG is 731 KB, which WhatsApp's fetcher drops silently and would have reproduced the same bug on the channel that matters most, so it comes under 300 KB; and Cohort 0 gets its own card, because a free voucher for a $99 exam with a deadline on it deserves better than the site card. Verified from outside afterwards, never from the code.",
    status: "locked",
  },
  {
    decision:
      "Reversed within the hour: the launch blueprint said no cookie banner. The site now ships a consent system \u2014 a one-time privacy bar, a real gate in front of the analytics script, a permanent switch at /privacy#storage linked from every footer, and a table naming everything stored on the device.",
    rationale:
      "Fortune pushed back on the \u2018no banner\u2019 line and he was right, though not for the reason either of us said first. The original argument was correct about cookies \u2014 there are none \u2014 and wrong about the visitor, who has no way of knowing that unless the site tells them. Three things decided the shape. (1) A banner that says Accept and loads the script either way is worse than no banner: it is a false claim on a site whose whole argument is that its engineering is honest. So Accept and Decline both do exactly what they say, and `AnalyticsScripts` renders nothing until one is pressed \u2014 verified with the provider configured locally: zero scripts and zero requests to cloud.umami.is before a choice, one script after Accept, gone again after Refuse. (2) Opt-in rather than notice-only, even though cookieless audience measurement can qualify for an exemption: the exemption dies the day the first YouTube replay, payment form or booking widget lands, and that day is January. The cost is a fraction of the visit count, and what the launch needs \u2014 which channel converts \u2014 survives a consistent fraction. (3) It is a bottom bar, not a modal, refusing is exactly as easy as accepting, and neither button is amber: the site spends its one loud colour on the ribbon and the voucher, and a privacy question is not a deadline. On a phone the long copy took 41% of the screen and sat on the hero, so it carries a one-sentence `short` like the ribbon does. Cost: 1.8 KB gzip, 205.9 \u2192 207.7 of a 220 KB budget. Global Privacy Control is honoured as a refusal, and CONSENT_VERSION means adding a category re-asks everyone \u2014 consent to count visits is not consent to load a video player.",
    status: "locked",
  },
  {
    decision:
      "The frozen scorecard was re-weighted the same evening it was frozen: privacy, consent and legal identity goes from 6 points to 10, one point each coming off forms, content, SEO and performance. The total stayed 65.",
    rationale:
      "Six points for privacy on a site that asks secondary-school students for a WhatsApp number, and was four days from switching on a third-party script nobody had been told about, was the wrong weight \u2014 and the fact that the category scored 5 of 6 while the consent work did not exist is precisely how an underweighted line hides work. Changing it an hour after freezing it is what \u00a73 says is allowed: argued, on the record, with the reason. What is not allowed is moving weights on Thursday night to clear 80. The number not moving is the honest part: the four points the category gained were gained for work still undone, so the banner bought back exactly what the missing line had been hiding. A scorecard that had risen tonight would have been measuring effort instead of readiness.",
    status: "locked",
  },
  {
    decision:
      "The privacy note now names the controller, the three processors (Netlify, Resend, Umami), a thirty-day answer, the right to complain, and a line for applicants under 18. security.txt shipped.",
    rationale:
      "A note that says what is collected but not who answers for it leaves the one question a serious client or a parent actually asks. The controller line is \u20184TUNHub, Dschang \u2014 Donfack Fortune decides and answers personally\u2019, which is true today and is the line that changes if the business-entity question, open since 18 September, is ever closed. The retention promises \u2014 three months for applications not selected, twelve after the cohort \u2014 are now published, which means they have to happen in February rather than be intended. The under-18 line exists because the cohort is taught to secondary-school students and the form asks for a phone number. security.txt closes a gate the scorecard has carried since July.",
    status: "locked",
  },
  {
    decision:
      "Flovet review (2026-09-20, 43-minute call): three of five points adopted, two rejected with reasons. Adopted \u2014 Community into the primary nav, terms of use written, and the video testimonial moved into the deal a seat is given on. Rejected \u2014 a single-service home page, and moving a founder biography that is not there.",
    rationale:
      "Taking the good half of an outside review costs nothing; taking all of it four days before a launch is how a reviewed site gets churned. COMMUNITY: the page already existed but sat in the footer, so a visitor could not tell the paid Academy from the free WhatsApp group \u2014 which is exactly the confusion he named. It is now the sixth primary item, which is the locked ceiling: nothing else joins without something leaving. TERMS: the one genuine gap on his checklist (consent shipped the night before, accessibility swept, responsive verified 360\u20131920, 404 branded). It exists because of what the site now promises, not because a list asked \u2014 a free seat with conditions, sessions recorded and republished, a $99 voucher owed to twenty people in November, and a bootcamp named after Dassault's certification, which needed the non-affiliation line before 483 of their user-group members read it. VIDEO TESTIMONIALS: right idea, wrong moment and wrong length. Consent to be filmed is cheapest when it is a condition of a free seat, not a favour begged in November, so the deal now asks for half a minute on camera instead of a written line; 15 seconds is too short to say anything credible, and twenty near-identical clips shot in one week read as manufactured, so the ask is one specific question \u2014 what can you do now that you could not do in October \u2014 and five or six get published, not twenty. The three written testimonials shipped on the 19th stay: they are real, named and photographed, and they are what exists on Friday. The player itself waits for November, when it turns on the `embeds` consent category that shipped inactive for exactly this.",
    status: "locked",
  },
  {
    decision:
      "Rejected: 'the home page should sell one service (project consulting)'. Kept: the diagnosis under it. The hero eyebrow now says what the organisation does instead of what it calls itself \u2014 'Mechanical design, simulation & CAD training' in place of 'Engineering ecosystem'.",
    rationale:
      "The observation was right and the prescription was wrong. Right: a stranger could not tell what is sold, and the page carries several competing asks. Wrong as a fix, for three reasons \u2014 Friday's launch drives applications to a free bootcamp, so a consulting-only home page would fight its own campaign; 'ecosystem, not portfolio' is the locked positioning and the whole architecture exists so pillars can be added without a redesign, which makes this a strategy change dressed as a design note; and /services already exists to do precisely that job. What survives is one line: 'ecosystem' is a word a company uses about itself, never a word a buyer searches for, and it sat in the first line a visitor reads. Restructuring a page that was reviewed and refined twice in the same week, four days before it is announced, is the risk this project can least afford.",
    status: "locked",
  },
  {
    decision:
      "Rejected: 'move the founder's biography from the home page to About'. There is no biography on the home page \u2014 one sentence, one portrait, one link, decided on 19 September after the previous review raised the same instinct.",
    rationale:
      "If the point is the biography, it was already actioned before the meeting and Flovet was probably describing a version of the site that no longer exists \u2014 worth asking him which one he opened, because two reviews landing on the same paragraph means it is still reading as heavier than it is. If the point is to remove the founder entirely, it is refused: trust.ts holds zero partners, zero awards and zero client logos, the statistics strip is explicitly labelled 'the founder's track record', and an anonymous organisation in Dschang asking students for a WhatsApp number is a worse trade than a company whose founder is visible once, below the work. Org-first has never meant founder-absent.",
    status: "locked",
  },
  {
    decision:
      "A production rebuild on Monday 12 October is mandatory and budgeted, because the application deadline is baked in at build time.",
    rationale:
      "`applicationsOpen()` is evaluated while each page is prerendered, so /academy, /academy/cohort-0, /waitlist and the screenshots page will keep saying applications are open after they close on 11 October. Only the ribbon re-reads the clock in the browser, and apply-action.ts already refuses late submissions — so no bad data can enter, but the site would be lying to its readers. Moving the checks client-side would cost a 15-credit deploy now to save one later, and the ‘applications closed, Cohort 1 in January’ copy needs a deploy anyway. So: rebuild, in the same push, on the 12th.",
    status: "locked",
  },
  {
    decision:
      "Once applications close, the Cohort 0 page stops recruiting (2026-10-20): no seat conditions, no form, the dates and the instructors stay, and the one button goes to the Cohort 1 waitlist instead of WhatsApp.",
    rationale:
      "The 12 October rebuild never happened, so for nine days the live pages invited applications the server refused. Found by the 20 October audit; the closed state was already in the code and only needed a build. The page then still carried 'How to get a seat' and 'Apply for Cohort 0', so those now give way to 'Under way' and 'Who teaches Cohort 0'. The people who missed the deadline are the warmest list Cohort 1 will have, and an e-mail list is something we own; a WhatsApp invite is not.",
    status: "locked",
  },
  {
    decision:
      "The brand is written 4TUNHub (2026-09-27): one word, Hub in title case, in every piece of copy, metadata, schema and caption. Not “4TUN Hub”, not “Fortune Hub”.",
    rationale:
      "Fortune's direction. The site had drifted into two spellings (141 of “4TUN Hub” against a handful of “4TUNHub”), and auto-captions on video will produce a third. One spelling is what makes the name searchable and ownable. The old spelling is kept only as a search keyword in site.ts so anyone who types it still lands here. The logo artwork and the @4TUNHUB YouTube handle are official assets and stay as they are.",
    status: "locked",
  },
  {
    decision:
      "Launch sequence (2026-09-27): two days of platform-first posts, Cohort 0 opens on day three with Douala City SWUG, and the new partners (MKV Academy, Benin SWUG) are revealed mid-window, gated on their assets. Proposed instead of five days of platform-only posts before partners and cohort.",
    rationale:
      "The live site's ribbon already announces the cohort on every page, so platform-only posts would send people to a page whose first line is the thing the posts avoid. Five quiet days would spend 36% of a fourteen-day window, and the four entry conditions punish late applicants. The cohort is the most concrete proof of what 4TUNHub is, and putting the partner reveal mid-window means the campaign no longer depends on other people's response times. 11 October stays the application deadline (it is a Sunday; sessions are midweek), and session 1 stays 21 October. Channels are LinkedIn and X (no TikTok), and Fortune never appears on camera: his photograph is on the postcards only, and videos are screen recordings with his voice. Full reasoning in docs/launch-campaign.md; the reusable system in docs/content-engine.md and the 4tunhub-content project skill.",
    status: "proposed",
  },
  {
    decision:
      "MKV Academy on the site (2026-10-02): an org-level PARTNER of 4TUNHub, shown in its own Partners group beside the founder's affiliations, never inside them; Joseph Celestine Donald, CSWE, listed as Cohort 0 co-instructor; MKV's LinkedIn and YouTube added to the follow step; and every affiliation logo now opens that organisation's official page. Ships only once Fortune has signed the agreement.",
    rationale:
      "The written agreement (signed by MKV's two co-founders on 1 October) makes Cohort 0 a joint delivery: shared teaching (clause 2), following both organisations as a seat condition (clause 4), and jointly owned participant data (clause 6). The first two are the three asks MKV made. The third made two published sentences untrue, so they changed with it: the consent box now names MKV Academy and future sessions, and the privacy note says applications are seen by MKV. Putting MKV in the affiliations row would have broken the real-only rule twice, because that row is captioned 'not corporate partnerships' and this is one, so it gets the Partners slot that had been kept empty until earned. Clickable logos turn a list of names into claims a visitor can check in one click. CAMRAIL links to its LinkedIn page because camrail.net serves a broken certificate chain and would open on a browser warning. Joseph's portrait, sent by MKV, replaced his initials on 3 October.",
    status: "proposed",
  },
  {
    decision:
      "Cohort 0 no longer mentions Douala City SWUG (2026-10-02). Joining the group on Bevy and following it on LinkedIn are gone as seat conditions; the seat now asks for four follows, 4TUNHub and MKV Academy on LinkedIn and YouTube, proven by four screenshots, and an application without all four is not reviewed. The CSWA voucher stays, with no supplier named. The founder's own record with the group (footer affiliation, talks, community) is untouched.",
    rationale:
      "Fortune's direction: the cohort should carry no obligation to, or claim about, a community group it is not formally tied to, so nothing on it can become a dispute later. The screenshots were already the real selection filter, so they are now said plainly, three times: in the steps, in an amber 'No screenshots, no seat' band under them, and on the screenshots page with one card per follow. The voucher promise is kept on his word that the vouchers can be obtained without the group; the terms still say we will announce it publicly if the supply fails. The platform reads 'online, link sent to you' until he and MKV pick one (Jitsi Meet is the likely choice, clause 5). The 4TUNHub LinkedIn link moved from a guessed numeric ID to the page's public address, linkedin.com/company/4tunhub, now that following it is a condition of a seat.",
    status: "proposed",
  },
  {
    decision:
      "Payments start with a provider-hosted payment link, and Fapshi is the first provider (2026-11-11): an individual account, MTN MoMo and Orange Money, 3% per payment. 4tunhub.com only links to the payment page; it gets no webhook, no order store and no payment code. Registering an établissement and moving to CinetPay or Notch Pay come later.",
    rationale:
      "4TUNHub is not a registered business yet, and the providers that need a trade register (CinetPay asks for a tax ID and bank details; Notch Pay's docs ask for registration documents) cannot open before the January pre-sale. Fapshi is the only one of the four compared whose own pages accept a seller who is 'Not Legally Registered'. For 10–20 seats the fee difference between providers is about 10,000 FCFA in total, so it does not decide anything. A hosted link adds no attack surface to the site and keeps card and wallet data off our servers, as the security contract already required; an integrated checkout (webhook, signatures, order store) is deferred until volume asks for it. The link can only point at fapshi.com: paymentUrl() refuses anything else, so a slipped-in personal number or look-alike page cannot receive a buyer's money. Full comparison and the gap list in docs/security/09-payment-readiness.md.",
    status: "locked",
  },
  {
    decision:
      "Terms of sale (2026-11-11, approved as drafted): the price lives on the cohort page, not in the terms; payment by Mobile Money through Fapshi, no cards; the seller is Donfack Fortune trading as 4TUNHub in a personal capacity. Refunds: in full within 7 days of paying and before the second session, half after that until the second session, nothing from the second session on; if we cancel or postpone, the buyer chooses a full refund or a seat in the next cohort. A 'pay only through this site' warning sits in the terms and will sit next to the Pay button. The privacy note names Fapshi and keeps payment records ten years (OHADA).",
    rationale:
      "Keeping the price off the terms means a price change is never a terms change. Saying plainly that 4TUNHub is not yet a registered company is truer than implying otherwise, and buyers' Mobile Money receipts will show a person's name. The refund rule gives a buyer a real week to change their mind but stops a seat being taken through the sessions that matter and then refunded. Cohort announcements are easy to clone in WhatsApp groups, so the cheapest defence against someone collecting money in our name is to say, where buyers read it, that we only take payment through the site.",
    status: "locked",
  },
  {
    decision:
      "Academy restructure (2026-11-24): the Academy page shows only what exists. The empty course catalogue, the \u201cHow you learn\u201d block and the instructor block are gone (the founder page carries the founder). In their place: \u201cStart here\u201d, three goal cards (Engineering Thinking, the YouTube library, Free places to learn), each with a real preview, then the sessions we hosted.",
    rationale:
      "Fortune's direction: a visitor should find their way, and a card should show what is behind it, not a bare link. Previews are our own files, never hot-linked: the CSP allows images only from this site, and a third-party image would tell that third party who is reading. The page and the founder page each keep to their own subject: the session cards are on the Academy page only, and the founder page's talks list is unchanged. Previews exist on five Free places cards; the rest stay text on purpose, because the page is read on slow phones.",
    status: "locked",
  },
  {
    decision:
      "The LS-DYNA library is now the YouTube library, at /academy/youtube (2026-11-24). The old address, with or without a language prefix and for every episode, redirects permanently.",
    rationale:
      "The channel will not stay about LS-DYNA, and the name should say where the material comes from. The files under /library/ls-dyna/ did not move, because video descriptions already link to them.",
    status: "locked",
  },
  {
    decision:
      "Sessions we hosted are cards that play here (2026-11-24): a picture, the date, the speaker, and a pop-up player with what the session covers and its chapters. Five recordings from the Douala City SWUG channel; a session with no recording is not shown on the Academy page (2026-11-25).",
    rationale:
      "Fortune asked for a visual of what was taught, played on 4TUNHub rather than by sending the visitor to YouTube. The pop-up loads YouTube's no-cookie player only when a session is opened, so nothing is contacted before. The event pages and recordings name Fortune as host and someone else as the speaker, so the cards say both and the heading says \u201chosted\u201d, not \u201ctaught\u201d. Dates, speakers, chapters and the \u201cwhat it covers\u201d lines are taken from those pages, never written by us. Full record: docs/sessions.md.",
    status: "locked",
  },
  {
    decision:
      "No route page (2026-11-25): the ordered page at /academy/route and its on-device ticks are removed before it ever reached production. The Academy offers its three “Start here” doors only.",
    rationale:
      "Fortune reviewed it on the Deploy Preview and did not like it. The design record stays in docs/academy-route.md, marked as removed.",
    status: "locked",
  },
  {
    decision:
      "The Lab moves inside Engineering Thinking and runs in the visitor's browser (2026-11-25): numbers are drawn and answers checked on the device, progress is kept there, and nothing new is hosted.",
    rationale:
      "Fortune wants to stop continuing the Lab separately and asked for no server and nothing complicated. The formulas are rewritten for the browser and held to the Lab's Python engine by scripts/check-lab-parity.mjs. The accepted cost: answers can be found by someone who looks, so a cleared challenge proves nothing to a third party, and no certificate or ranking may rest on it. The Lab's three tries per step are kept.",
    status: "locked",
  },
  {
    decision:
      "The video tour is offered, not pushed (2026-11-26): on each visit to the home page, 3 seconds after it opens and once the privacy bar is answered, a small corner card asks, in the page's language, whether the visitor wants a free walkthrough (yes or no). The YouTube player loads only when pressed (moved off Netlify 2026-12-09 to save credits). The question stops after the fifth no, counted on the device (4tun.tour); watching does not stop it (changed 2026-11-27).",
    rationale:
      "Fortune wanted a walkthrough offered every time someone comes to the home page; asking once, after a scroll, was missed. A video that starts by itself would be silenced by the browser, cost data nobody asked to spend, and cover the page being read. Recorded again 2026-12-12 for the Academy path, one image at a time, because the first version stuttered. The videos show real pages, so they must be recorded again when those pages change.",
    status: "locked",
  },
  {
    decision:
      "Engineering Thinking is a path (2026-12-12): five units, 13 short lessons and four warm-ups in a fixed order, ending on the wall bracket. The other practice challenges stay on their own page, open at any time.",
    rationale:
      "The lessons were long pages with no clear next step. One step per screen works on a phone, and the learner answers questions along the way. The path scrolls inside its own window because Fortune found the full-length page too long. A locked step only hides its Start button: lesson pages stay public, and nothing a learner has started is ever locked.",
    status: "locked",
  },
  {
    decision:
      "Points and the streak reward work, never replays, and forgive one missed day in any seven (2026-12-12). Points never go down. Everything stays on the visitor's device, with no account.",
    rationale:
      "A streak that breaks on one bad day punishes the learner who has a job or no network that day. A forgiven day keeps the streak alive but does not add to it. Because the record is on the device it proves nothing to a third party, so no certificate or ranking may rest on it.",
    status: "locked",
  },
  {
    decision:
      "Lessons are translated in the Lab and exported in both languages (2026-12-12). No number, formula or answer band is ever typed by hand on the site, and the export stops if a French lesson is missing or older than its English.",
    rationale:
      "Two hand-kept copies of the same calculation drift apart, and a wrong number in a lesson costs more trust than a missing translation. Translating also caught a real mistake in the English stress lesson, now corrected in both languages.",
    status: "locked",
  },
  {
    decision:
      "Once a visitor joins the list, the site stops asking (2026-12-12): the thank-you stays six seconds, then every “get notified” block folds away and the page closes up, on that visit and the next ones. The full form on the waitlist page stays.",
    rationale:
      "Fortune's direction: a block whose job is done should give its space back. The browser keeps only the fact that someone joined (4tun.joined), never the address, and the privacy note says so. The waitlist page keeps its form so that a person can still add a subject or sign up another address.",
    status: "locked",
  },
  {
    decision:
      "Refund rule (2026-12-12, replaces the 7-day one of 2026-11-11): a full refund within 15 days of paying, unless the buyer has already attended two live sessions; then half until the second session; then nothing.",
    rationale:
      "Article 20 of Cameroon's e-commerce law (2010/021) gives a buyer 15 days from the contract to withdraw from a service, so 7 days fell short. Article 22 removes that right once a service asked for early has been provided, which is the basis of the two-session limit. A lawyer still has to confirm it before the first paid seat.",
    status: "proposed",
  },
  {
    decision:
      "The home page shows the built machines before the beam exercise (2026-12-12), and the waitlist offers new Engineering Thinking lessons instead of a Lab beta. Leaving the list is a reply of “stop”, because no unsubscribe link exists.",
    rationale:
      "Proof comes before play. The Lab was folded into Engineering Thinking on 2026-11-25, so its December date could not be kept, and the site must not promise a link it does not have.",
    status: "locked",
  },
  {
    decision:
      "The cohort application asks for five answers (2026-12-12): name, email, WhatsApp, SolidWorks version and why. LinkedIn profile and school or employer are gone; the four follow screenshots stay.",
    rationale:
      "The profile was asked only to check the follows, which the screenshots already show, and school or employer decides no seat. What is typed is kept on the device (4tun.apply) until it is sent, erased or 14 days old, because a dropped connection used to replace the form with the error page and lose it.",
    status: "locked",
  },
  {
    decision:
      "The first-visit question counts as the course's first exercise (2026-12-12): the home board shows how many of the card's exercises are done.",
    rationale:
      "A course that shows a real first step done is more likely to be continued (Nunes and Dreze, 2006). The bar counts passed checks and nothing else, so no progress is ever invented.",
    status: "locked",
  },
  {
    decision:
      "The Engineer's Shelf is now the Library, at /academy/library (2026-12-13): engineering books only, shown by their real covers with no card around them. A press opens the cover like a book to who it is for, what is inside and the link. The old address redirects.",
    rationale:
      "Fortune's direction. A shelf of covers is read at a glance, and the words wait inside the book. Our course and our videos left it, because each has its own place on the Academy page. A book whose cover we could not get is not listed: the Centrale Nantes strength of materials course and the fluid mechanics lab manual, for now. Covers are small copies that only point at the book on its owner's page; permission for each was not asked one by one.",
    status: "locked",
  },
  {
    decision:
      "The YouTube videos have their own section on the Academy page (2026-12-13): the six newest by their thumbnails, then a link to all of them. The YouTube library is called YouTube videos from now on; its address, /academy/youtube, does not change.",
    rationale:
      "Two things called library would confuse. The thumbnails are our own files, so YouTube learns nothing until someone presses play.",
    status: "locked",
  },
  {
    decision:
      "A learner who finishes a unit can make a picture of it to share (2026-12-13). It says finished and says it is not a certificate. The name is optional, typed on the device, never saved and never sent.",
    rationale:
      "A finished unit is worth showing, and a picture in a WhatsApp status is how people here share. The picture is drawn when the site is built and turned into a PNG in the browser, so there is nothing to store and nothing to protect.",
    status: "locked",
  },
  {
    decision:
      "Manufacturing drawings are shown on request only (2026-12-14): blurred previews on the shredder and the wheelbarrow, as on the charger, the beans machine and the reducer. The braking page shows no drawing at all.",
    rationale:
      "A readable drawing gives away the work, so a visitor writes to see it. The blur is in the picture file itself and the readable files are gone from the site. Diagrams that explain how a machine works stay open. The braking drawing carried the title block of the railway company, so not even a blurred version is shown.",
    status: "locked",
  },
  {
    decision:
      "Project facts confirmed by the owner (2026-12-16): the wheelbarrow runs on a reconditioned petrol scooter engine, and its 3D models and drawings were made after the build. The charger stand carries a 100 kg rider (981 N) on a 10 kg bicycle, 1,079.1 N in total.",
    rationale:
      "The texts said e-scooter and no CAD while the pictures showed a carburettor and 3D models. A page whose text and pictures disagree loses an engineer's trust.",
    status: "locked",
  },
  {
    decision:
      "The site counts seven engineering projects, and no longer calls them delivered (2026-12-14).",
    rationale:
      "Projects shows seven pages while the home and founder pages still said six. The seventh, the gear reducer, is a finished study that has not been manufactured, so delivered would claim too much.",
    status: "locked",
  },
  {
    decision:
      "Both machine packs, beans and pedal charger, cost 99 999 FCFA, shown alone (owner, 2026-12-22). Payment is not open yet.",
    rationale:
      "Fortune set the price. A first version showed 150 000 FCFA struck through; it was removed the same day, because no buyer was ever charged it.",
    status: "locked",
  },
  {
    decision:
      "The charger on the site is the adult-bicycle version in 3D, always labelled as not built yet; the 2023 photos stay as the record of what was built (2026-12-22).",
    rationale:
      "The first 3D model carried a child's bicycle. The new one is a design: designed and calculated, never built, and its roller and chain have no guard, which the catalog page says.",
    status: "locked",
  },
  {
    decision:
      "The charger's project page tells both machines, each under its own name: the 2023 machine, built, and the adult version, a 3D model (owner, 2026-12-22).",
    rationale:
      "New pictures beside the old text would have given the 2023 results to a machine that was never built. Every caption now says which machine it shows, and the workshop photo stands beside the result.",
    status: "locked",
  },
  {
    decision:
      "The catalog pages carry no note about terms still to be written (owner, 2026-12-22). Payment stays closed.",
    rationale:
      "Fortune's direction: nothing can be bought yet, so the page should not talk about what comes later. It still says the charger is not built and its roller and chain have no guard.",
    status: "locked",
  },
  {
    decision:
      "Five projects share one format, the machine page: charger, reducer, beans machine, shredder and wheelbarrow. The race car and the train brakes keep their page, and the project list was redesigned the next day (owner, 2026-12-24).",
    rationale:
      "Chosen from HTML mockups. The film and the 3D model were too far down, large pictures did not name the parts, and nothing showed how far each project got. The format puts them first, names the parts, and shows the same five steps on every machine. Missing renders have fixed places, held by older renders and workshop photos until the final pictures arrive. Rules: docs/visual-experience.md, The machine page.",
    status: "locked",
  },
  {
    decision:
      "The project list opens with one lead project, then pairs. No filter: each project says how far it got (owner, 2026-12-25, chosen from three mockups).",
    rationale:
      "Seven projects do not need a filter; three of the five filters led to a single project. What a visitor wants to know is which machines were really built.",
    status: "locked",
  },
  {
    decision:
      "Services opens with what to send us, Research opens with The REM, and Contact asks what the visitor needs before the message (owner, 2026-12-25, chosen from mockups). Resources, Blog, Careers and Products stay hidden.",
    rationale:
      "Each page has one job on its first screen. The four hidden pages have almost nothing to show yet, so a new design would only dress up empty pages.",
    status: "locked",
  },
  {
    decision:
      "The catalog shows the packs with a price as two large cards, machines to come as quieter wide ones, then the resources to come, ebooks included (renamed 2026-12-28). The same block follows the catalog band on the home page, whose layout stays as it is (owner, 2026-12-24).",
    rationale:
      "Three equal cards did not tell what has a price from what is coming. The ebook covers carry subjects, not titles, because no book is announced yet. Rules: docs/visual-experience.md, The catalog and the ebooks.",
    status: "locked",
  },
  {
    decision:
      "The Academy is the machine school, the basics, the SOLIDWORKS sessions and the LS-DYNA videos (2026-12-28). The library, the free places and the student offer are out of it for now; an ebook page will open later, outside the Academy.",
    rationale:
      "Fortune's choice. A school page should lead to lessons, not to lists of links. The hidden pages keep their code and their addresses lead to the Academy.",
    status: "locked",
  },
  {
    decision:
      "The Academy teaches mechanical engineering on our own machines, one part at a time (2026-12-28). First machine: the pedal-power charger, in eight stages. A part gets its colour only after a proof without help. No account: progress stays on the device.",
    rationale:
      "Real numbers from a real design teach the decisions, not only the formulas. A proof with no help is the only honest sign that someone understood.",
    status: "locked",
  },
  {
    decision:
      "The site asks before anything else (owner, 2026-12-30): a message on arrival says what we do with a visitor's information. Agreeing opens everything; not agreeing leaves the pages and lessons open and every form closed, on the page and on the server. This replaces the bar at the bottom, which could be ignored.",
    rationale:
      "Someone should know what happens to their name and email before they type them. The two answers are the same size and colour, and the visit count is a separate box that is never ticked in advance, so a yes to the forms is not a yes to being counted. The privacy page can be read before answering, and the answer can be changed there.",
    status: "locked",
  },
  {
    decision:
      "Accounts are approved (2026-12-30, docs/accounts-plan.md): optional, 18 and over at first, a code by email and no password, progress saved in Europe. Joining two devices never removes what a learner did.",
    rationale:
      "An account does one job: progress follows the learner to another device. Every lesson stays open without one. Built in eight steps on invented records; the joining rules are done, and nothing is visible on the site yet.",
    status: "locked",
  },
];

/* ============================================================
   LOGO STANDARDS (R4) — the brand-mark contract.
   ============================================================ */

export type LogoFormat = {
  format: string;
  use: string;
  verdict: "primary" | "raster-only" | "avoid";
};

export const logoFormats: LogoFormat[] = [
  { format: "SVG", use: "The logo, everywhere — nav, footer, hero, mark", verdict: "primary" },
  { format: "PNG", use: "Apple touch icon; OG raster fallback only", verdict: "raster-only" },
  { format: "WebP", use: "Only if a raster lockup is ever unavoidable", verdict: "raster-only" },
  { format: "AVIF", use: "Photographic OG art only — never the logo", verdict: "avoid" },
];

export const logoRules: Rule[] = [
  { t: "SVG is the logo", d: "Pure vector: infinite scale, crisp at every density, tiny file, animatable. Raster is favicon/OG only." },
  { t: "Two lockups, one component", d: "Light + dark artwork, brand-tokenized, transparent. <Logo> swaps under `.dark` automatically." },
  { t: "Mark for tight spaces", d: "variant=\"mark\" is the amber roundel (public/4tunhub-mark.svg) — favicons, avatars, narrow screens." },
  { t: "Fixed sizes, a real floor", d: "sm 28px (minimum — never smaller) · md 36px (nav/footer) · lg 48px (hero). No arbitrary heights." },
  { t: "Clear-space", d: "Leave ≥ the roundel's radius of empty space on all sides. The logo never touches text or edges." },
  { t: "Hover & focus", d: "As a home link: a subtle opacity dip on hover, a visible focus ring. Never stretch, recolor, or rotate the artwork." },
  { t: "Always named", d: "Every instance carries aria-label \"4TUNHub — home\" (link) or alt \"4TUNHub\" (image)." },
];

/* ============================================================
   OPTIMIZATION REVIEW (Phase 1.5) — approved 2026-07-18.
   The prioritized register from the architectural review.
   Progress is tracked on `status`.
   ============================================================ */

export type ReviewPriority = "Critical" | "High" | "Medium" | "Defer";
export type Effort = "XS" | "S" | "M" | "L";
export type RecStatus = "approved" | "in-progress" | "done" | "deferred";

export type Recommendation = {
  id: string;
  area: string;
  priority: ReviewPriority;
  effort: Effort;
  problem: string;
  solution: string;
  impact: string;
  tradeoff: string;
  status: RecStatus;
};

/** The four strategic challenges that framed the review. */
export const reviewChallenges: Rule[] = [
  {
    t: "'One million users' is the wrong target today",
    d: "A static, backend-less site on a CDN already serves unlimited concurrent reads. Microservices / queues / circuit breakers solve problems we cannot have until a dynamic backend exists. Stay static + edge-cacheable; adopt only cheap future-open conventions now.",
  },
  {
    t: "A trust hub can't fabricate credibility",
    d: "Sponsors, awards and partner logos we don't have would be fabrication (craft §1). Build the structure; populate real-only; attribute founder affiliations to the founder, never as org partnerships.",
  },
  {
    t: "Animated backgrounds were the highest-risk item — revisited, then removed",
    d: "Removed entirely by the 19 September redesign: decorative backgrounds are on the art direction's list of AI tics, and the page is now a quiet surface the work is laid on. Kept for the record — the original call was one restrained motif: multiple per-section engines threatened the perf budget AND risked reading as generic tech-startup noise. Deliberately superseded — eight fields now ship, one per context. Both risks were answered rather than assumed away. Payload: the simulations are dynamically imported so they never sit on the critical path — 205.8 KB of a 220 KB budget, +7.3 KB for all eight, versus 20 KB+ for any particle library. Noise: each field is the actual phenomenon its page is about (CFD flow on home, load paths on services, branching biomass on the shredder case study), so it argues for the work instead of decorating it. Contrast over every field is measured against real canvas pixels, the loop stops offscreen and on tab-hide, and reduced motion renders a still frame.",
  },
  {
    t: "Only i18n is expensive to retrofit",
    d: "Don't block all content behind all 14 workstreams. Locale routing must be set up before content multiplies; everything else layers in progressively alongside real pages.",
  },
];

export const optimizationReview: Recommendation[] = [
  {
    id: "R1",
    area: "Internationalization (en → fr)",
    priority: "Critical",
    effort: "M",
    problem: "No locale system; retrofitting routing + SEO after content exists means rewriting every route.",
    solution: "/[locale] routing (en default, fr), typed dictionaries, locale-aware metadata/hreflang, Intl date/number/currency (XAF/USD), pluralization. Manual FR copy only — no machine translation.",
    impact: "Unlocks the French market; prevents a costly future rewrite.",
    tradeoff: "Small per-string tax on every new copy block.",
    status: "done",
  },
  {
    id: "R2",
    area: "Primary CTA repositioning",
    priority: "Critical",
    effort: "S",
    problem: "The primary business action lived in the footer — lowest-visibility position on the page.",
    solution: "Three integrated placements: hero CTA + persistent nav CTA + a dedicated 'Start a project' section before the footer. Remove the footer CTA. No floating/adaptive gimmicks.",
    impact: "Direct conversion lift; action meets intent at every scroll depth.",
    tradeoff: "Uses nav real-estate (already allocated).",
    status: "in-progress",
  },
  {
    id: "R3",
    area: "Performance budgets as CI gates",
    priority: "High",
    effort: "S",
    problem: "Budgets are documented but not enforced — perf regresses silently.",
    solution: "performance-budgets.json (single source) + a build gate (scripts/check-bundle-size.mjs) that fails on JS regression, @next/bundle-analyzer (ANALYZE=true), and Lighthouse-CI (.lighthouserc.json) asserting LCP<2.5s / CLS<0.1 / TBT<200ms / scores at deploy.",
    impact: "Locks in performance permanently.",
    tradeoff: "Minor CI friction.",
    status: "done",
  },
  {
    id: "R4",
    area: "Logo asset system",
    priority: "High",
    effort: "S",
    problem: "One SVG in use, no documented standards.",
    solution: "SVG-primary policy; PNG only for favicon/Apple-touch/OG; <Logo> enforces sizes (sm/md/lg), full+mark variants, hover/focus, a11y name, light/dark swap. See blueprint §01.",
    impact: "Crisp, consistent brand at every density and surface.",
    tradeoff: "Minor asset upkeep.",
    status: "done",
  },
  {
    id: "R5",
    area: "Footer → trust hub (structure, real-only)",
    priority: "High",
    effort: "M",
    problem: "Footer was a long link list with no authority signals.",
    solution: "Data-driven affiliations / partners / awards / memberships; slots render only when populated with genuine, correctly-attributed facts.",
    impact: "Communicates credibility before it's consciously evaluated.",
    tradeoff: "Most slots stay empty until real — by design.",
    status: "in-progress",
  },
  {
    id: "R6",
    area: "Motion system formalization",
    priority: "High",
    effort: "M",
    problem: "Sweep + Reveal exist but there's no cohesive, documented motion language.",
    solution: "One spec: durations, curves, purpose-per-motion, enforced budget, reduced-motion everywhere.",
    impact: "Premium, handcrafted feel that stays consistent.",
    tradeoff: "Discipline overhead.",
    status: "approved",
  },
  {
    id: "R7",
    area: "SEO / AI-discovery depth",
    priority: "High",
    effort: "M",
    problem: "Org schema + sitemap done, but per-page schema, breadcrumbs and entity linking are missing.",
    solution: "Per-page metadata factory; Breadcrumb/Course/Article/Project schema; canonical per route; internal-link mesh; llms.txt for AI crawlers.",
    impact: "Stronger rankings and presence in AI answers.",
    tradeoff: "Content-gated — needs the pages.",
    status: "approved",
  },
  {
    id: "R8",
    area: "Design-token / system audit",
    priority: "Medium",
    effort: "S",
    problem: "Tokens are strong but a few raw values have slipped into components.",
    solution: "Enforced: scripts/check-design-tokens.mjs fails on raw hex / arbitrary font-size / arbitrary z-index. Added micro type-scale (text-3xs/2xs) + elevation tokens (shadow-e1/e2); z-scale finalized 0/10/40/50; 30 arbitrary sizes removed.",
    impact: "Total visual consistency.",
    tradeoff: "—",
    status: "done",
  },
  {
    id: "R9",
    area: "Accessibility formalization",
    priority: "Medium",
    effort: "S",
    problem: "Strong a11y but no automated audit.",
    solution: "axe-core in CI; focus-visible audit; form-error patterns; live-region conventions.",
    impact: "Inclusion, legal safety, and an SEO signal.",
    tradeoff: "—",
    status: "approved",
  },
  {
    id: "R10",
    area: "Living section backgrounds (eight fields shipped, then removed by the 2026-09-19 redesign)",
    priority: "Medium",
    effort: "M",
    problem: "Risk of over-animation degrading perf and craft.",
    solution: "The original call was one restrained motif. Superseded deliberately: eight canvas simulations ship, one per context, because a single motif repeated everywhere is the lattice problem again. Each field is the phenomenon its page is actually about, so it argues for the work rather than decorating it.",
    impact: "Distinct identity, and no two neighbouring pages share a background.",
    tradeoff: "Both original risks were answered, not assumed away. Perf: dynamically imported, off the critical path, +7.3 KB for all eight versus 20 KB+ for any particle library. Craft: contrast measured against real canvas pixels across 26 page loads; the field scrim now ships inside Field so it cannot be omitted.",
    status: "done",
  },
  {
    id: "R11",
    area: "Component architecture for scale",
    priority: "Medium",
    effort: "S",
    problem: "Fine today; needs guardrails as it grows.",
    solution: "Dynamic-import heavy client islands; server components stay default; formalize image (AVIF/WebP via next/image) + subset-font pipeline.",
    impact: "Sustained performance as the app expands.",
    tradeoff: "—",
    status: "approved",
  },
  {
    id: "R12",
    area: "Security posture for the dynamic era",
    priority: "Medium",
    effort: "S",
    problem: "Static-safe now; auth/forms will change the threat model.",
    solution: "Activated with the Contact form: server-side validation of every field, honeypot, per-IP rate limiting, generic error codes (no internals leaked), framework CSRF origin checks. Delivery is a single integration point (deliverMessage) for post-local wiring.",
    impact: "The first dynamic surface ships hardened; a reusable pattern for future forms/auth.",
    tradeoff: "—",
    status: "done",
  },
  {
    id: "R13",
    area: "Backend scale machinery",
    priority: "Defer",
    effort: "L",
    problem: "Microservices/queues/circuit-breakers/load-balancing for a site with no backend.",
    solution: "DEFER. Adopt only stateless + API-versioning conventions now; build machinery at the first real backend feature.",
    impact: "Avoids months of over-engineering.",
    tradeoff: "Revisit trigger: first dynamic feature with real load.",
    status: "deferred",
  },
  {
    id: "R14",
    area: "RTL support",
    priority: "Defer",
    effort: "XS",
    problem: "No RTL language is planned.",
    solution: "Don't build RTL; just stay direction-agnostic (CSS logical properties: ms/me, not ml/mr).",
    impact: "Cheap future-proofing.",
    tradeoff: "—",
    status: "deferred",
  },
];

/* ============================================================
   PRECISION & POSITIONING — the geometry contract.
   Nothing on any page may violate these numbers.
   ============================================================ */

export type Rule = { t: string; d: string };

export const precisionRules: Rule[] = [
  {
    t: "4px base unit — no arbitrary values",
    d: "Every margin, padding, gap and size is a multiple of 4px. Allowed spacing steps: 4, 8, 12, 16, 20, 24, 32, 48, 64, 80, 96, 112px. If a value isn't on the scale, it doesn't ship.",
  },
  {
    t: "One container, one measure",
    d: "All content lives in Container: max-width 1152px (max-w-6xl), padding 24px mobile / 32px ≥640px. Body text never exceeds ~65ch; section intros are capped at max-w-2xl.",
  },
  {
    t: "12-column mental grid",
    d: "Cards span 12 (mobile), 6 (sm) or 4 (lg) columns. Grid gaps are 20px (gap-5) or 24px (gap-6) — never mixed within one section.",
  },
  {
    t: "Vertical rhythm",
    d: "Sections breathe at py-80px (py-20) mobile, py-112px (sm:py-28) up. Heading stack is fixed: eyebrow → mt-12px title → mt-16px intro → mt-32/40px content.",
  },
  {
    t: "Line-height on the 4px grid",
    d: "Leading values are multiples of 4px (20/24/28/32/40). Baselines of adjacent columns align at section top.",
  },
  {
    t: "Radius scale",
    d: "Corners: 8px (inputs/small), 12px (chips), 14px (lg), 20px (xl), 28px (2xl, hero cards). One radius per component family — never per instance.",
  },
  {
    t: "Z-index scale",
    d: "Only 0 (content), 10 (dropdowns), 40 (sticky nav / mobile panel), 50 (skip-link / modals — tops everything). No arbitrary z-[..].",
  },
  {
    t: "Two shadows, two type-floor tokens",
    d: "Elevation is shadow-e1 (resting) or shadow-e2 (raised/hover) — nothing else. Micro labels use text-3xs (10px) / text-2xs (11px); never arbitrary text-[..px]. Enforced by `npm run lint:tokens`.",
  },
  {
    t: "Optical alignment over mathematical",
    d: "Icons align to text cap-height, not bounding box. Numbers in stat displays use tabular-nums so digits never shift. Amber dots center on the x-height of their label.",
  },
  {
    t: "Touch targets",
    d: "Every interactive element is ≥44×44px on touch screens. Focus rings are 2px brand-500 with 2px offset — always visible, never removed.",
  },
];

/* ============================================================
   CRAFT & ART DIRECTION — the anti-generic contract.
   The site must read as engineered by hand, not generated.
   ============================================================ */

export const craftRules: Rule[] = [
  {
    t: "Real work, not stock",
    d: "Every visual comes from actual 4TUNHub output: FSAE CAD renders, FEA stress plots, the shredder build, CAMRAIL context — or custom diagrams drawn in the brand style. Stock photos and generic 3D illustrations are banned.",
  },
  {
    t: "Specificity over superlatives",
    d: "Banned words: 'world-class', 'cutting-edge', 'seamless', 'innovative solutions', 'unlock', 'empower'. Required instead: numbers, names, places — 319B FCFA rail modernization, 560+ km of track, Douala, ENSET, 8-subsystem FSAE design.",
  },
  {
    t: "Typographic finish",
    d: "Real apostrophes (') and em-dashes (—), sentence-case headings, no orphan words in headlines (balance manually), tabular numerals in data, no double spaces. Details a reader feels without seeing.",
  },
  {
    t: "Composition variety",
    d: "Adjacent sections never share the same layout skeleton. Alternate: full-bleed band → asymmetric split → card grid → editorial column. Intentional asymmetry beats centered-everything.",
  },
  {
    t: "One signature motion",
    d: "The amber underline-sweep on links and CTAs is the brand's one memorable move. Everything else: fades ≤700ms on the quart curve, 16px max translate, nothing bounces, nothing loops, reduced-motion always respected.",
  },
  {
    t: "A human voice",
    d: "Microcopy sounds like Fortune: first person, direct, technically confident. No emoji in UI. No exclamation marks in headings. Lorem ipsum never ships — placeholder pages say plainly what is coming.",
  },
  {
    t: "Engineering texture",
    d: "Depth comes from the discipline itself: fine blueprint-grid backgrounds, measured drop shadows (like the logo's), mono-font data labels, dimension-line motifs — never default component-library gloss.",
  },
];

/* ============================================================
   SECURITY — the trust contract.
   Implemented items are marked ✓ IMPLEMENTED.
   ============================================================ */

export const securityRules: Rule[] = [
  {
    t: "Hardened HTTP headers — ✓ IMPLEMENTED",
    d: "next.config.ts ships HSTS (2y, preload), X-Frame-Options DENY, nosniff, strict-origin-when-cross-origin referrer, minimal Permissions-Policy, and a production CSP (default-src 'self', frame-ancestors 'none', object-src 'none'). poweredByHeader off.",
  },
  {
    t: "Forms assume hostility",
    d: "Contact form: server-side validation of every field, honeypot field, rate limiting per IP, generic error messages (never echo internals). Client validation is UX only — the server is the gate.",
  },
  {
    t: "Privacy by architecture",
    d: "No PII ever appears in URLs or query strings. Analytics (if added) must be cookieless and consent-respecting. The résumé PDF is served statically — no upload paths exist.",
  },
  {
    t: "Secrets hygiene",
    d: "All secrets live in environment variables (.env.local, gitignored). Nothing sensitive is ever committed; keys are separate per environment and rotatable.",
  },
  {
    t: "Supply-chain discipline",
    d: "package-lock.json is committed; npm audit runs before every deploy; framework upgrades are deliberate and read release notes first. No script tags from third-party CDNs.",
  },
  {
    t: "Fail without leaking",
    d: "Custom 404/500 pages in the brand voice; stack traces never reach users; external links carry rel='noopener noreferrer'.",
  },
  {
    t: "Future auth & commerce",
    d: "When accounts/payments arrive: authorization checked server-side per request, least privilege, payments via a hosted provider (Fapshi first, Mobile Money) — card and wallet data never touch our servers, and payment links are allow-listed to the provider's domain (paymentUrl() in lib/commerce.ts).",
  },
];

/* ============================================================
   SEO — the discoverability contract.
   Goal: own engineering queries for Cameroon, then wider.
   ============================================================ */

export const seoRules: Rule[] = [
  {
    t: "Single source of truth feeds search — ✓ IMPLEMENTED",
    d: "sitemap.xml is generated from src/lib/sitemap.ts (active routes only); robots.txt allows all but /blueprint (noindexed internal spec). The nav and the crawler can never disagree.",
  },
  {
    t: "Structured data — ✓ IMPLEMENTED",
    d: "Organization + founder Person JSON-LD sitewide (name, Dschang address, expertise). As pillars ship: Course schema (Academy), Article (Research/Blog), Product (Products), CreativeWork (Projects).",
  },
  {
    t: "Metadata discipline — ✓ IMPLEMENTED",
    d: "metadataBase + title template + per-page unique titles/descriptions, OpenGraph and Twitter cards. Every page exports its own metadata — enforced by the add-a-page recipe.",
  },
  {
    t: "Semantic skeleton",
    d: "Exactly one h1 per page; landmarks (header/main/footer/nav); descriptive alt text on every image; kebab-case descriptive URLs (/projects/banana-pseudostem-shredder, never /p?id=7).",
  },
  {
    t: "One page, one query",
    d: "Each pillar owns a primary query: Services → 'mechanical engineering services Cameroon'; Academy → 'SolidWorks training Cameroon'; Research → 'renewable energy Cameroon'; Projects → long-tail engineering case studies. Home owns the brand.",
  },
  {
    t: "E-E-A-T is our moat",
    d: "Google rewards demonstrated experience: real projects with real outcomes, the founder's verifiable roles (CAMRAIL, ENSET, Dschang), consistent name-address-email across the web, and outbound links to legitimate institutions.",
  },
  {
    t: "Performance is ranking",
    d: "Core Web Vitals are an SEO budget, not just UX: LCP < 2.5s, CLS < 0.1, INP < 200ms on mid-tier mobile. Static generation everywhere; images sized and lazy; fonts subset via next/font.",
  },
  {
    t: "Internal link mesh",
    d: "Every project links to the service that produced it; every service cites proof projects; the founder page links outward to every pillar. No orphan pages — ever.",
  },
];

/* ============================================================
   SCORECARD — honest 0–100 per aspect, current vs target.
   Updated at every major milestone. No vanity numbers:
   unbuilt content scores low because it should.
   ============================================================ */

export type Score = {
  aspect: string;
  current: number;
  target: number;
  note: string;
};

export const scorecard: Score[] = [
  { aspect: "Information architecture", current: 98, target: 98, note: "AT TARGET. Data-driven, layered, all decisions locked. Since 2026-12-16 what is sold has one home, /catalog (lib/catalog.ts, lib/packs.ts)." },
  { aspect: "Brand & logo", current: 96, target: 96, note: "AT TARGET, re-stated 2026-10-20 for the light/dark redesign. Two drawn SVG lockups, one per theme (wordmark #14181D by day, #A8B0B8 by night), both in the markup and chosen by CSS so the logo never arrives a frame late. Official artwork, transparent, favicon and apple-icon shipped. One spelling everywhere: 4TUNHub." },
  { aspect: "Color system", current: 97, target: 97, note: "AT TARGET, re-measured 2026-10-20 in both themes (docs/art-direction.md holds the table). Day: foreground 16.8:1, muted 5.1:1, accent #b25000 5.2:1. Night: foreground 19.3:1, muted 8.2:1, accent #ffb340 11.8:1. Amber keeps three roles only: the logo, links and eyebrows, small live indicators; buttons are black by day and white by night. Third-party mark colours stay confined to their own icons." },
  { aspect: "Typography", current: 95, target: 95, note: "AT TARGET. Fluid display scale shipped sitewide: display-lg 52-136px held for short statements, display 44-88px for page H1, display-sm 36-52px for section H2, tracking tightening as size grows. Weight and tracking live in the tokens, so no utility fights them. Balanced headlines, orphan-free body, tabular numerals." },
  { aspect: "Layout precision", current: 98, target: 98, note: "AT TARGET. All values on the 4px scale; container measured at exactly 1152px; zero horizontal overflow at any width." },
  { aspect: "Components", current: 96, target: 96, note: "AT TARGET. Primitives: Button, ArrowLink, Badge, Card, Container, Section, PageHero, CtaPanel, EmptyState, Media (with the .media-doc document treatment), Rail, Reveal and the form Field set. The canvas field engine and the animated counter went with the 19 Sep redesign: decorative backgrounds and counting figures are on the art direction's list of AI tics." },
  { aspect: "Motion", current: 94, target: 94, note: "AT TARGET, rescoped by the redesign. Content rises 24px and fades in once on entry with the Apple ease; nothing above the fold is ever hidden. Cards lift 4px on hover and their images scale 3.5%. Colours cross-fade on a theme change. Reduced motion switches all of it off. No canvas, no counters." },
  { aspect: "Craft / art direction", current: 95, target: 97, note: "Redesigned 2026-09-19 (docs/art-direction.md governs): light by day and dark by night on the visitor's clock, one typeface, quiet white and grey surfaces, pill controls, large rounded media, and real photographs shown as taken. Remaining: professional photography of the machines, and vector logo assets for the affiliations row." },
  { aspect: "Responsiveness", current: 98, target: 98, note: "AT TARGET. Verified at 360 / 636 / 768 / 1024 / 1440 / 1920 — no overflow, no wraps; mobile nav panel shipped." },
  { aspect: "Accessibility", current: 97, target: 97, note: "AT TARGET. Re-swept on the light/dark redesign 2026-10-20: 4,068 text runs across 24 routes (EN + FR), each in BOTH themes, colours resolved through a canvas so oklab tokens and alpha layers composite exactly. One failure, the struck-through $99 on the voucher (2.52:1 for large text, now 3.63:1); single h1, no heading skips, no missing alt, no unnamed control anywhere. Earlier: programmatic re-audit after the inversion and the animated backgrounds: 3,891 text runs across 26 page loads (20 EN routes + 6 FR), each measured against the REAL composited background including live canvas pixels, worst-pixel not average. Zero contrast failures; worst passing run 5.35:1. Single h1 and no heading skips on every page; zero images without alt; zero controls without an accessible name. Two genuine failures found and fixed in this pass — see Craft." },
  { aspect: "Performance", current: 92, target: 98, note: "First Lighthouse run against the redesign, 2026-10-20, production build. Desktop: performance 85-99, accessibility 100 after the inline-link fix, best practices 100, SEO 100, LCP ~1 s. Mobile (simulated slow phone on a busy PC, so pessimistic): performance 57-63, LCP 3.4-4.5 s. Found and fixed: the mobile menu was being sent the WHOLE dictionary, every page — the inline payload halved (/en 134 -> 64 KB). What remains is the framework floor (React + the server-rendered tree); the next gain is fewer client components, not a quick fix. Budget ENFORCED: 239.6 KB of 246 KB gzip across the whole site (2026-12-12, raised for the Academy path), largest chunk capped at 90 KB. Lighthouse has not been re-run since the Academy path." },
  { aspect: "SEO", current: 90, target: 97, note: "B1 closed 2026-09-30: every page carries og:image and twitter:image (an 80 KB JPEG, verified live 2026-10-20). Sitemap (hreflang-paired), robots, schema graph and canonicals verified live; placeholders stay noindex. Still missing: Search Console and Bing verification (DNS TXT, on Fortune), a dedicated cohort preview card, and posts per talk. The final points need inbound signals." },
  { aspect: "Privacy & consent", current: 93, target: 97, note: "Since 2026-12-30 a message on arrival replaces the bar described here (see the decisions). NEW 2026-09-20, after Fortune asked where the site told people about cookies \u2014 it did not, beyond a paragraph. Shipped: a one-time bottom bar (Accept and Decline identical in size and weight, neither amber, no X because not answering is not consent), a real gate that renders no analytics script until a yes, a permanent switch at /privacy#storage linked from every footer, a table naming all three stored items, Global Privacy Control honoured as a refusal, and a versioned record so a new category re-asks everyone. Verified end to end with a provider configured locally. Terms of use added 2026-09-20 in both languages: the conditions of a free seat, the recorded sessions, the voucher and what happens if its supply fails, whose work is whose, and the Dassault non-affiliation line a CSWA bootcamp needs before the user group reads it. Remaining: the controller line depends on the open business-entity question, and the published retention promises have to actually happen in February." },
  { aspect: "Security", current: 96, target: 96, note: "AT TARGET. Headers verified live (CSP without unsafe-eval, frame-ancestors none, HSTS, nosniff), leak-free branded 404/500, no secrets in the repo, /.well-known/security.txt shipped 2026-09-20. All four forms: server-side validation, honeypot, per-IP rate limit (in-memory, so per instance on serverless: accepted), generic error codes, framework origin checks, and a loud failure instead of a silent drop." },
  { aspect: "Content depth", current: 94, target: 95, note: "Every primary pillar ships, bilingual, plus Resources, Community and Store. Three named testimonials with photographs on the home page, and twelve public talks on the founder page, each linked to its own event. Remaining: deeper per-item copy, a post per talk (the SEO lever), and Blog and Careers, which are still honest placeholders." },
  { aspect: "Documentation", current: 99, target: 99, note: "AT TARGET. v1.12 (2026-12-22): two decisions added (machine pack prices; the charger shown as the adult-size version). Before it, v1.11 (2026-12-16): phase 12 opened, three decisions added, project facts corrected, docs/NEXT-SESSION.md and docs/PROJECT-STATE.md rewritten. Previously v1.10 (2026-12-12, the Academy path): phase 11 recorded as done, three decisions added and the video tour locked; the build log is docs/academy-path-build-log.md. Previously v1.9 (2026-11-11, payment readiness): phase 9 opened and two payment decisions locked (Fapshi first through a hosted link; the terms of sale and refund rule), with the provider comparison in docs/security/09-payment-readiness.md. Previously v1.8 (2026-09-20, after the Flovet review) \u2014 three of its five points adopted and two rejected with the reasoning kept, so neither half can be quietly re-litigated. Previously v1.7 (after the consent build) \u2014 docs/launch-blueprint.md gained B5 (consent), the seven-item wider sweep (DMARC, account 2FA and domain lock, an application backup, uptime monitoring, testimonial permissions, a link check, security.txt) and a re-weighted scorecard whose change is argued in the document rather than silently applied. Previously v1.6 (after the live launch audit) — docs/launch-blueprint.md is now the permission to go public: five blockers, a frozen scorecard out of 100, the launch-day runbook, the rollback procedure and the deploy budget through mid-November. Previously v1.5 (after the review and the first real testimonials) — current with every locked decision and verified number. Phases 6 and 7 closed out; Cohort 0 opened as phase 8. The launch, the partnership, the ambassador programme and the revised window are in the decision log; the campaign itself is docs/cohort-0-campaign.md, the plan of record docs/launch-plan.md." },
];
