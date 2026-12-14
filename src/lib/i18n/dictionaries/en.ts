/**
 * English dictionary — the SOURCE of truth for copy shape.
 * `type Dictionary = typeof en` drives every other locale, so a
 * missing/renamed key in another language is a compile error.
 */

const en = {
  meta: {
    title: "4TUNHub — Engineering Ecosystem",
    description:
      "4TUNHub is an engineering ecosystem in Dschang, Cameroon — mechanical design, FEA simulation, renewable-energy consulting, technical training, and engineering research, founded by Donfack Fortune.",
  },

  a11y: {
    skipToContent: "Skip to content",
    previous: "Previous",
    next: "Next",
  },

  /** Display labels for every route, keyed by sitemap node key. */
  routes: {
    home: "Home",
    products: "Products",
    services: "Services",
    academy: "Academy",
    research: "Research",
    projects: "Projects",
    about: "About",
    solutions: "Solutions",
    resources: "Resources",
    community: "Community",
    blog: "Blog",
    store: "Store",
    careers: "Careers",
    contact: "Contact",
    cohort: "Cohort 0",
    lsdyna: "YouTube videos",
    path: "Engineering Thinking",
    waitlist: "Waitlist",
    privacy: "Privacy",
    terms: "Terms",
  } as Record<string, string>,

  nav: {
    workWithUs: "Work with us",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    primary: "Primary",
    mobile: "Mobile",
    language: "Language",
    /** Mega menus (Navbar). Descriptions are one line: what you get there. */
    menus: {
      work: "What we do",
      about: "About",
      forCompanies: "For companies",
      forLearners: "For learners",
      company: "4TUNHub",
      services: "Mechanical design, FEA simulation and energy systems for your project.",
      research: "Renewable energy and applied R&D from the field.",
      academy: "CAD and SolidWorks training, taught from machines that were built.",
      youtube: "YouTube tutorials",
      youtubeDesc: "Free LS-DYNA and simulation lessons on the 4TUNHUB channel.",
      rem: "The REM newsletter",
      remDesc: "Renewable-energy analysis, read by 3,200+ people.",
      aboutOrg: "About 4TUNHub",
      aboutOrgDesc: "Why the ecosystem exists and how it works.",
      founder: "The founder",
      founderDesc: "Donfack Fortune: engineer, energy specialist, educator.",
      camrail: "CAMRAIL story",
      camrailDesc: "His work as a senior mechanical engineer at Cameroon's national railway.",
      contact: "Contact",
      contactDesc: "Tell us about the problem. Replies within 48 hours.",
      projectsDesc: "Seven engineering projects, from problem to result: the proof.",
      featured: "Featured project",
      featuredCta: "Read the case study",
      communityTitle: "The community is open",
      communityBody: "Engineers and students learning together on WhatsApp. Free, live today.",
      communityCta: "Join on WhatsApp",
      sound: "Interface sound",
      soundOn: "Sound on",
      soundOff: "Sound off",
    },
  },


  /** The privacy bar, and the permanent version of it on /privacy. */
  consent: {
    banner: {
      label: "Privacy choices",
      title: "We count visits. That's all.",
      body:
        "This site sets no cookies and builds no profile of you. With your permission we count page views anonymously — the page, the country, the kind of device, and the site you arrived from — so we know which channels actually reach engineers. Nothing that identifies you, nothing sold, nothing shared with advertisers.",
      short:
        "No cookies, and no profile of you. May we count this visit anonymously?",
      accept: "Accept",
      decline: "Decline",
      more: "What we store",
    },
  },

  home: {
    title: "We design machines. And teach you how.",
    subtitle:
      "Mechanical design, FEA simulation and hands-on CAD training from Dschang, Cameroon. Every lesson comes from a machine that was actually built.",

    cohort: {
      eyebrow: "Applications open",
      title: "CSWA Bootcamp · Cohort 0",
      body: "Eight live evenings from 21 October to get ready for the Certified SolidWorks Associate exam, taught in partnership with MKV Academy. Free for 20 selected people, and a free exam voucher for everyone who finishes. In English.",
      cta: "Apply by 11 October",
      more: "See the programme",
    },
    primaryCta: "Work with us",
    secondaryCta: "Explore services",
    learnMore: "Learn more",
    /** Beside the WhatsApp button, so it names where it goes. */
    communityMore: "About the community",

    trust: {
      label: "The founder's track record",
      stats: [
        { value: "6", unit: "", label: "engineering projects delivered" },
        { value: "300+", unit: "", label: "students taught" },
        { value: "3,200+", unit: "", label: "readers of The REM newsletter" },
        { value: "2", unit: "", label: "universities taught at" },
      ],
    },

    doEyebrow: "What we do",
    doTitle: "Four ways the ecosystem creates value.",
    doIntro:
      "Each is a working part of 4TUNHub today — not a promise. Explore the one you need.",

    pillars: {
      community:
        "Engineers and students learning together — an open WhatsApp community, live today.",
      services:
        "Mechanical design, FEA simulation and renewable-energy systems for companies and teams.",
      academy:
        "Technical training, CAD and SolidWorks workshops, and professional development.",
      research: "Renewable energy, sustainability, and applied R&D from the field.",
      projects: "Real engineering case studies — the proof behind the ecosystem.",
      about: "The organization and the founder behind 4TUNHub.",
    } as Record<string, string>,

    /** Renders only when src/lib/testimonials.ts has real, named quotes. */
    testimonials: {
      eyebrow: "In their words",
      title: "What the people who were there say.",
    },

    proof: {
      eyebrow: "Proof",
      title: "Engineering that shipped, not slideware.",
      intro:
        "A few of the projects behind 4TUNHub — designed, simulated and built.",
      viewAll: "See all projects",
    },

    founder: {
      eyebrow: "The founder",
      line: "4TUNHub is founded by Donfack Fortune — mechanical engineer, energy specialist and educator, and formerly a senior mechanical engineer at CAMRAIL, Cameroon's national railway.",
      cta: "Read his story",
    },

    outlook: {
      eyebrow: "On the way",
      title: "The ecosystem keeps growing.",
      intro:
        "New parts of 4TUNHub open as they're ready — no redesign, just more value.",
      items: [
        { key: "resources", title: "Resources", desc: "E-books, templates and engineering references." },
        { key: "community", title: "Community", desc: "A place for engineers and students to build together. The group is already open." },
        { key: "store", title: "Store", desc: "Paid courses, tools and digital goods — sold in context." },
      ],
    },

    heroCaption: "CFD · pressure distribution",

    /** The logo strip under the hero. Worded for what the logos are. */
    strip: {
      founder: "Where the founder has worked and taught",
      partner: "Partner of 4TUNHub",
    },

    /** The ticker under the hero: the disciplines behind the work. */
    pauseTicker: "Pause the moving text",
    disciplines: [
      "Mechanical design",
      "FEA simulation",
      "CFD",
      "SolidWorks",
      "ANSYS",
      "AutoCAD",
      "MATLAB",
      "Welding & fabrication",
      "Technical drawing",
      "Renewable energy",
      "Design for manufacture",
    ],

    beam: {
      eyebrow: "Try it",
      title: "Load the beam. Watch the steel answer.",
      intro:
        "The hand calculation behind every FEA check, running in your browser. Drag the load and see bending stress, deflection and the safety margin respond.",
      load: "Load at the tip",
      deflection: "Tip deflection",
      stress: "Stress at the wall",
      safety: "Safety factor",
      spec: "Steel cantilever, 1 m span, 30 × 50 mm section, S235 (yield 235 MPa), E = 200 GPa. Euler–Bernoulli beam theory. Colour shows bending stress, highest at the wall.",
      scale: "Deflection drawn ×10",
      hint: "Use the slider or drag on the drawing.",
      states: {
        ok: "Holds, with margin to spare.",
        low: "Holds, but below a common 1.5 design margin.",
        yield: "Yields: the steel would bend for good.",
      },
      cta: "Learn this in the Academy",
    },

    conversion: {
      title: "Have an engineering problem worth solving?",
      subtitle:
        "Start a project with 4TUNHub — from mechanical design and simulation to energy systems and training.",
      primaryCta: "Start a project",
      secondaryCta: "Explore services",
    },
  },

  projects: {
    eyebrow: "Projects",
    title: "Engineering that shipped.",
    intro:
      "Real machines and real analysis — designed, simulated and built. Each one states the problem, the approach and what came out of it.",
    filterLabel: "Filter by category",
    filterAll: "All",
    categories: {
      simulation: "Simulation-driven",
      sustainability: "Sustainability",
      mechanical: "Mechanical design",
      electronics: "Electronics",
      "user-centered": "User-centred",
    } as Record<string, string>,
    detail: {
      problem: "The problem",
      approach: "The approach",
      results: "The result",
      tools: "Tools",
      year: "Year",
      category: "Category",
      back: "All projects",
      ctaTitle: "Have a similar problem?",
      ctaBody: "Tell us what you're building — we'll tell you how we'd approach it.",
      cta: "Discuss a project",
      visualNote: "Project photography coming soon",
      illustrativeNote: "Illustrative reference — the design work is CAD models and FEA/CFD analysis.",
      zoom: "View full size",
      close: "Close",
      explode: "See the parts",
      renderedNote: "3D rendering",
      plansTitle: "The drawings",
      plansHint: "A blurred preview. To see the drawings, write to me.",
      plansBadge: "Write to see",
      portfolio: "See more on the founder's portfolio",
    },
    items: {
      "fsae-race-car": {
        title: "Formula FSAE car design",
        outcome:
          "A complete Formula SAE vehicle taken from concept to simulation — eight sub-systems, solo, in full compliance with the competition rules.",
        lead: "A complete Formula SAE vehicle, taken from concept to simulation.",
        headlines: [
          "A full race car, designed alone.",
          "Eight systems, one by one.",
          "Every major system, checked in simulation.",
        ],
        facts: [
          { label: "Systems", value: "8" },
          { label: "Team", value: "Solo" },
          { label: "Checked with", value: "FEA and CFD" },
          { label: "Status", value: "Not built yet" },
        ],
        systems: [
          "FSAE rules",
          "Chassis",
          "Crash analysis",
          "Aerodynamics",
          "Suspension",
          "Powertrain",
          "Braking",
          "Steering",
        ],
        problem:
          "Design a competition-ready Formula SAE car from scratch, meeting the full FSAE rulebook — as an independent solo project, with limited funding that ruled out physical fabrication.",
        approach:
          "Worked through eight sub-systems as independent modules — FSAE-rules compliance, chassis, crash analysis, aerodynamics, suspension, powertrain, braking and steering — modelling each in SolidWorks and validating structure, safety and flow with FEA and CFD rather than physical prototypes.",
        results:
          "A complete engineering design record for a competition-ready vehicle: every major system modelled, analysed and regulation-checked in simulation with professional rigour. Fabrication is the next step once funded.",
      },
      "banana-pseudostem-shredder": {
        title: "Banana-pseudostem shredding machine",
        outcome:
          "A belt-driven mono-disc shredder that turns banana-harvest waste into usable biomass — designed for Cameroonian conditions and lab-validated on real pseudostem.",
        lead: "A belt-driven shredder that turns banana-harvest waste into usable biomass.",
        headlines: [
          "After the harvest, the stem is burned or dumped.",
          "One disc, one belt, little to maintain.",
          "Tested in the lab on real pseudostem.",
        ],
        facts: [
          { label: "Cutter", value: "1 disc" },
          { label: "Drive", value: "Belt" },
          { label: "Tested on", value: "Real pseudostem" },
          { label: "Where", value: "University of Douala" },
        ],
        problem:
          "Cameroon is a leading banana producer, yet the fibrous pseudostem left after harvest is routinely burned or dumped — lost biomass and needless waste. The shredding equipment on offer is either imported at high cost or built for conditions that don't match local realities. What was needed was a machine designed from the ground up to be built with locally available materials and tooling.",
        approach:
          "I supervised the project alongside Dr. Betene Achille at the University of Douala, guiding students from constraint analysis to prototype. We chose a mono-disc, belt-driven architecture for simplified construction, flexible power transmission, a compact footprint and low maintenance, then sized it rigorously — shaft dimensioning, blade geometry, bearing selection and frame rigidity — to handle real pseudostem.",
        results:
          "The machine was validated in laboratory trials that confirmed its shredding effectiveness on actual pseudostem, and fully documented — bill of materials, A2 drawings and kinematic scheme — for local manufacture and replication. It proved that high-impact agricultural machinery doesn't need industrial tools or imported parts, only rigorous engineering applied to accessible means.",
      },
      "locomotive-braking-analysis": {
        title: "Reverse engineering of train braking systems",
        outcome:
          "Brake triangles reproduced locally for CC2200 and CC3300-AC locomotives at CAMRAIL — reverse-engineered from worn originals.",
        lead: "Brake triangles for CC2200 and CC3300-\u2060AC locomotives, remade locally from worn originals.",
        headlines: [
          "The spare parts were no longer sold.",
          "Measured by hand, drawn to be built.",
          "Proven on the full Douala\u2060–\u2060Yaoundé route.",
        ],
        facts: [
          { label: "Units reproduced", value: "2" },
          { label: "Team", value: "4 people" },
          { label: "Locomotives", value: "CC2200 and CC3300-\u2060AC" },
          { label: "Run in service", value: "Douala–Yaoundé" },
        ],
        problem:
          "The CC2200 and CC3300-AC are veteran locomotives in CAMRAIL's fleet, and original spare parts are no longer on the market — every failed brake triangle became a maintenance crisis. A team of four was tasked with reproducing two functional units from locally available materials and tooling, matching the originals closely enough to drop straight into service, while transitioning from SMAW to MIG-MAG welding for higher structural standards.",
        approach:
          "My responsibility was every detailed 2D drawing and 3D model — holding dimensions and tolerances within manufacturable limits while guaranteeing compatibility with the original interfaces. For the CC3300 we used bent-and-cut UPN profiles with end caps to reach the right mass and diameter; for the CC3300-AC, rectangular iron bars machined into circular forms. Throughout, traditional reverse engineering — calipers, tapes, geometric analysis, tolerance verification — iterating closely with the machinists so what was drawn was actually buildable with the machines on hand.",
        results:
          "Both brake triangles were manufactured, assembled and validated — the CC3300-AC unit completed the full Douala–Yaoundé route under real operating conditions. The lasting lesson was about the limits of design-office thinking: tolerances that assumed unavailable workshop capabilities cost rework, and consulting the manufacturer before finalising dimensions resolved it fast. The designer and the manufacturer aren't opponents in a tolerance negotiation — they're collaborators on the same problem.",
      },
      "motorised-wheelbarrow": {
        title: "Motorised wheelbarrow",
        outcome:
          "A motorised wheelbarrow built by hand in three weeks — reconditioned e-scooter drive, comfortable for users from 1.5 m to 1.9 m.",
        lead: "Built by hand, with a reconditioned e-\u2060scooter motor.",
        headlines: [
          "A manual wheelbarrow tires people fast.",
          "Weld, cut, try it, correct it.",
          "Three weeks of work, and less effort for the operator.",
        ],
        facts: [
          { label: "Time to build", value: "3 weeks" },
          { label: "Fits users from", value: "1.5 to 1.9 m" },
          { label: "Motor", value: "Reconditioned e-\u2060scooter" },
          { label: "Made", value: "Entirely by hand" },
        ],
        problem:
          "On Cameroon's building sites and farms, a manual wheelbarrow demands heavy, sustained effort — it tires workers fast and excludes anyone with less upper-body strength. The brief: a motorised wheelbarrow that's easy and comfortable to use across heights from 1.5 m to 1.9 m, on a tight budget, and with no 3D modelling or simulation tools available.",
        approach:
          "Purely hands-on engineering — welding, cutting and assembling the frame from measurement and iteration, with no CAD or FEA to fall back on; every decision made physically and corrected in the workshop. A three-week sourcing hunt landed a reconditioned e-scooter motor with a pre-mounted 35–40 cm wheel, ideal for the height range. When a collaborator, Badou, flagged that shorter users were poorly served and an adjustable mechanism blew the budget, the fix was to enlarge the wheel diameter — raising the whole frame just enough. A constraint became a design principle.",
        results:
          "Completed in three weeks and validated as comfortable for men from 1.75–1.90 m and women from 1.50–1.90 m, the motor cutting operator effort and extending working time well beyond a manual barrow. The real lesson was about tool scope: a CAD-and-simulation route would have added four to six weeks here for no proportional gain. The right tool is the one the job actually needs.",
      },
      "pedal-power-charger": {
        title: "Pedal-power mobile phone charger",
        outcome:
          "A human-powered charging station for energy-scarce environments — FEA-validated weldment frame, sized for the 5th to 95th anthropometric percentile.",
        lead: "A human-powered charging station for energy-scarce environments.",
        facts: [
          { label: "Time to build", value: "3 weeks" },
          { label: "Team", value: "3 people" },
          { label: "Fits riders", value: "5th to 95th percentile" },
          { label: "Shown at", value: "HTTTC Festival, 2023" },
        ],
        mainCaption: "The prototype in the workshop",
        headlines: [
          "Power cuts left students unable to charge their phones.",
          "Most of the effort went into the frame.",
          "A working prototype, shown at the festival.",
        ],
        problem:
          "Frequent power cuts at the University of Douala regularly left students unable to charge their phones — part of a wider reality of unreliable electricity across Cameroon. As project leader I set a team of three at HTTTC a hard goal: design and build a human-powered charger in three weeks for the Science & Engineering Festival, on a tight budget, with no prior weldment or FEA experience, and comfortable for users from the 5th to the 95th percentile.",
        approach:
          "We worked to Design-for-Manufacturing and an Empathize–Define–Ideate–Prototype–Test loop; I taught myself advanced SolidWorks weldment and FEA in a week to hold the deadline. Most of the effort went into the frame — a double-groove pulley transmission and all the electronics packaged inside the structure. When FEA exposed stress concentrations at critical joints above 800 N, I added strategic gusset reinforcements against fatigue, and chose hollow steel tubing for its strength-to-weight ratio.",
        results:
          "A working prototype presented at the HTTTC Festival, proving human-powered charging as a viable answer for energy-scarce settings. The simulation-driven approach caught structural weaknesses before fabrication and cut costly physical iterations. It's also where a principle stuck: designing for anthropometric diversity isn't a constraint — it's the measure of a design's real-world value.",
        videoNote: "The project's own animation. On-screen text is in English.",
        ctaTitle: "Want the drawings?",
        ctaBody:
          "The 2D drawings are not published here. If you want them, write to me directly and we will agree on the payment.",
        cta: "Write to me",
      },
      "beans-unwrapping-machine": {
        title: "Beans unwrapping machine",
        outcome:
          "An automated double-groove-pulley machine for small farmers — portable, locally maintainable, and built to 85%+ yield with minimal operator effort.",
        lead: "A portable machine for small farmers that can be maintained locally.",
        headlines: [
          "In Maroua, farmers were opening beans by hand.",
          "Blades tuned to free the beans without breaking them.",
          "It can be built and maintained where it is needed.",
        ],
        facts: [
          { label: "Yield target", value: "85%+" },
          { label: "Blade spacing", value: "5 cm" },
          { label: "Blades set every", value: "120°" },
          { label: "Made for", value: "Small farmers" },
        ],
        problem:
          "During a visit to Maroua in northern Cameroon, I watched farmers unwrap beans entirely by hand — slow, punishing work that throttled their output. Machinery to do it was either unavailable locally or unaffordable for small and medium producers. Any real solution had to suit rural Central Africa: limited materials, no specialist maintenance, portability across dispersed communities — while still hitting 85%+ yield, cutting operator effort and meeting health-and-safety requirements on a tight budget.",
        approach:
          "I built competing prototype configurations before committing, choosing the final design on material availability and manufacturability. Variable-dimension blades at 120° intervals with 5 cm spacing were tuned — rotation speed against motor torque — to unwrap beans without breaking them, with a double-groove pulley partitioning drive between motor, shaft and fan. When the specified 1.1 kW motor proved unavailable, I adapted the design to an alternative while holding every performance target, and balanced steel thickness against machine weight for portability.",
        results:
          "A machine that meets its performance targets and can genuinely be built and maintained where it's needed. Working with Nepitimbaye, Grace and Tatsinda drove home that engineering in constrained environments has to absorb real-world unpredictability — and that setting teammates up through patient onboarding beats shouldering every task alone.",
        videoNote: "The project's own animation. On-screen text is in English.",
        ctaTitle: "Want the drawings?",
        ctaBody:
          "The 2D drawings are not published here. If you want them, write to me directly and we will agree on the payment.",
        cta: "Write to me",
      },
      "helical-gear-reducer": {
        title: "Reverse engineering of a helical gear reducer",
        outcome:
          "A freelance project: a two-stage reducer that arrived in pieces, with no drawings, rebuilt in 3D, checked and redesigned.",
        lead: "A freelance project: a two-stage reducer, rebuilt in 3D, checked and redesigned.",
        headlines: [
          "It arrived in pieces, with no drawings.",
          "We rebuilt it in 3D, then questioned every part.",
          "The same gears. Now guided, retained, sealed and lubricated.",
        ],
        facts: [
          { label: "Stages", value: "2" },
          { label: "Drawings received", value: "None" },
          { label: "Gear ratio", value: "Unchanged" },
          { label: "Status", value: "Design stage, not built yet" },
        ],
        problem:
          "A freelance client brought me an industrial speed reducer. It had already been taken apart: no drawings, no record of the assembly order and, at first, not even the motor power. What remained was a set of parts, workshop photos and hand sketches. The unit had to be understood, judged and corrected.",
        approach:
          "I took on the mechanical engineering. We modelled every part, rebuilt the assembly and audited it piece by piece: how each shaft is guided, how every part is held, how the unit is sealed and lubricated. Claude, an AI assistant, ran the CAD and calculation tools under my direction; the engineering decisions stayed mine. We recorded the existing version with its defects before changing anything, so the comparison stays honest.",
        results:
          "A redesigned reducer with the same gear teeth and overall ratio, where every shaft is properly guided, retained, sealed and lubricated, documented with a complete drawing set, a sizing study and an animation. It is a design-stage result: the improved version has not yet been manufactured or tested. The real lesson: you can keep the gears and still change everything that decides whether a machine survives.",
        videoNote: "Animation of the redesigned assembly. On-screen labels are in French.",
        ctaTitle: "Want the drawings?",
        ctaBody:
          "This was a freelance project, so the 2D drawings and the sizing study are not disclosed here. If you want them, write to me directly and we will agree on the payment.",
        cta: "Write to me",
      },
    } as Record<
      string,
      {
        title: string;
        outcome: string;
        problem: string;
        approach: string;
        results: string;
        /** One short line for the opening, when `outcome` is too long for it. */
        lead?: string;
        /** What each part says, set large above it: problem, approach, result. */
        headlines: string[];
        /** Key facts under the opening. Each one is stated in the story below. */
        facts: { label: string; value: string }[];
        /** The approach as a list, when the work is a set of separate systems. */
        systems?: string[];
        mainCaption?: string;
        videoNote?: string;
        ctaTitle?: string;
        ctaBody?: string;
        cta?: string;
      }
    >,

    videoTitle: "The assembly in motion",
    galleryTitle: "Technical documentation",
    /** Captions of the pictures used in the stories, by file name. */
    captions: {
      "pedal-12": "3D model: the rear wheel on its support",
      "pedal-13": "3D model: the box where the phones charge",
      "pedal-9": "Simulation: von Mises stress in the wheel support",
      "banana-2": "Cutting tests at four blade angles",
      "banana-3": "How the power reaches the blade disc",
      "braking-1": "The CC3300-AC brake triangle, after the Douala–Yaoundé route",
      "beans-8": "3D model: the machine, open",
      "beans-9": "3D model: the shaft and its blades",
    } as Record<string, string>,
    galleries: {
      "helical-gear-reducer": [
        "The redesigned reducer, closed",
        "Cutaway of the assembly: two helical stages, input and output on one axis",
        "First stage in mesh",
        "Second stage: the intermediate pinion and the output wheel",
      ],
      "fsae-race-car": ["CFD pressure field — illustrative"],
      "banana-pseudostem-shredder": [
        "A2 technical drawing — component dimensions and assembly",
        "Laboratory trial results — shredded pseudostem output",
        "Kinematic scheme of the power transmission",
        "Shredding principle diagram",
        "Pendulum weight test — impact-energy measurement",
        "FAST functional analysis diagram",
        "Blade locking mechanism — detail view",
        "Main shaft — dimensioned drawing",
        "Front plate — component drawing",
        "Machine frame — structural design",
        "Shredding blade — geometry and dimensions",
        "Blade box — folded plate component",
        "Blade box — back plate component",
        "Complete bill of materials",
      ],
      "locomotive-braking-analysis": [
        "The assembled brake triangle",
        "Manufactured braking shoes (CC2200)",
        "Reverse-engineered drawings (CC2200)",
      ],
      "motorised-wheelbarrow": [
        "Complete 2D assembly drawing",
        "Wheel, shaft and drive-organ assembly",
        "Chassis assembly drawing",
        "Motor assembly — exploded view",
        "3D model — full assembly",
        "3D model — detail view",
        "Motor components — view 2",
        "Motor components — view 1",
      ],
      "pedal-power-charger": [
        "Power-transmission calculations and gear-ratio optimisation",
        "Electrical circuit diagram and component layout",
        "Simplified CAD model prepared for FEA",
        "Load conditions applied to the frame in FEA",
        "Support structure — critical load-bearing components",
        "Von Mises stress under 800 N loading",
        "Support structure — alternate perspective",
        "3D model — view 1",
        "3D model — view 2",
        "3D model — view 3",
        "Rear mount assembly",
        "Force analysis of the pedal mechanism",
      ],
      "beans-unwrapping-machine": [
        "Explanation drawing — component layout and assembly",
        "Explanation drawing — power transmission and shaft",
        "Kinematic scheme of the drive",
        "Kinematic scheme — component legend",
        "3D CAD assembly — alternate perspective",
        "3D CAD assembly — perspective view",
        "Shaft 3D CAD assembly — alternate perspective",
        "Performance testing and validation results",
      ],
    } as Record<string, string[]>,
  },

  services: {
    eyebrow: "Engineering Services",
    title: "Engineering that gets built, not just drawn.",
    subtitle:
      "Mechanical design, simulation and reverse engineering for companies, teams and entrepreneurs — grounded in what can actually be manufactured and maintained, across Cameroon and beyond.",
    primaryCta: "Request a consultation",
    secondaryCta: "See the work",
    jumpLabel: "Jump to a service",

    brief: {
      eyebrow: "Starting a job",
      title: "What to send us, and what comes back.",
      bringTitle: "You bring",
      bring: [
        "A drawing, a CAD file or a photo of the part",
        "The conditions it works in: load, environment, budget",
        "Who will build it, and where",
      ],
      getTitle: "You get",
      get: [
        "Drawings and models a local workshop can build from",
        "A written check that the design holds, when simulation is in scope",
        "A clear recommendation: build it, change it or stop",
      ],
    },

    offeringsEyebrow: "What we do",
    offeringsTitle: "Four ways we turn a brief into hardware.",
    offeringsIntro:
      "Each service ends in something real — a machine, an analysis, a set of manufacturing drawings.",
    proofLabel: "See the project",

    offerings: {
      "mechanical-design": {
        title: "Mechanical design & fabrication",
        outcome:
          "From a brief to a machine that can actually be built and maintained locally — full 2D and 3D drawings, part sizing and material selection.",
        who: "For companies and entrepreneurs who need custom equipment designed for real, on-the-ground conditions.",
      },
      simulation: {
        title: "FEA & simulation",
        outcome:
          "We test strength, stress and airflow in software and catch failure points before anything is cut — FEA (finite-element analysis) means validating a design on screen, not on the workshop floor.",
        who: "For teams who want confidence in a design before committing budget to fabrication.",
      },
      "reverse-engineering": {
        title: "Reverse engineering",
        outcome:
          "We rebuild accurate drawings and models of parts that no longer have documentation or spares, so they can be re-made locally.",
        who: "For operators keeping ageing equipment running when the original parts are off the market.",
      },
      "energy-consulting": {
        title: "Renewable energy & consulting",
        outcome:
          "Energy-systems analysis and engineering guidance for sustainable, off-grid-friendly solutions.",
        who: "For organisations working on renewable energy and sustainability in energy-scarce settings.",
      },
    } as Record<string, { title: string; outcome: string; who: string }>,

    process: {
      eyebrow: "How we work",
      title: "A clear path from brief to delivery.",
      steps: [
        {
          title: "Discover",
          desc: "We map the real problem and its constraints — budget, materials, and who will build and maintain the result.",
        },
        {
          title: "Design",
          desc: "Concepts first, then detailed 2D and 3D drawings with part sizing and material choices.",
        },
        {
          title: "Validate",
          desc: "Simulation and analysis to confirm the design holds up — before anything is fabricated.",
        },
        {
          title: "Deliver",
          desc: "Manufacturing-ready documentation, iterated with the people actually building it.",
        },
      ],
    },

    proof: {
      eyebrow: "Proof",
      title: "Services, shipped as real projects.",
      intro: "Every offering here has already produced something real.",
      cta: "Browse all projects",
    },

    models: {
      eyebrow: "Ways to engage",
      title: "How we can work together.",
      items: [
        { title: "Freelance", desc: "Ongoing design and simulation support, remote or on-site." },
        { title: "Project", desc: "A defined deliverable — a machine, an analysis, a documentation set — scoped end to end." },
        { title: "Advisory", desc: "Technical review and guidance on your own engineering work." },
      ],
    },

    cta: {
      title: "Have something that needs engineering?",
      subtitle:
        "Tell us what you're building. We'll tell you how we'd approach it — and what it takes.",
      primary: "Request a consultation",
      secondary: "See the projects",
    },
  },

  contact: {
    eyebrow: "Contact",
    title: "Let's talk about what you're building.",
    subtitle:
      "Whether it's a machine to design, a part to reverse-engineer, an analysis to run, or a class to teach — tell us the essentials and we'll come back with how we'd approach it.",
    slaBadge: "Replies within 48 hours",

    form: {
      heading: "Send a message",
      name: { label: "Your name", placeholder: "Jane Doe" },
      email: { label: "Email", placeholder: "you@company.com" },
      topic: {
        label: "What's this about?",
        placeholder: "Choose a topic",
        options: {
          services: "Engineering services",
          simulation: "Simulation & FEA",
          energy: "Renewable energy",
          training: "Training & education",
          research: "Research collaboration",
          other: "Something else",
        } as Record<string, string>,
      },
      message: {
        label: "Message",
        placeholder: "Tell us what you're working on, the context, and any constraints — budget, timeline, materials.",
        hint: "A few sentences is plenty. The more concrete, the better we can help.",
      },
      submit: "Send message",
      submitting: "Sending…",
      // Error codes returned by the server action, mapped to copy here.
      errors: {
        required: "This field is required.",
        emailInvalid: "Enter a valid email address.",
        topicRequired: "Please choose a topic.",
        messageTooShort: "Please add a little more detail.",
        messageTooLong: "That's a bit too long — please shorten it.",
        rateLimited: "Too many messages from this connection. Please wait a moment and try again.",
        offline: "The connection dropped, so your message may not have been sent. Your text is still here: check your connection and send it again.",
        failed: "Something went wrong sending your message. Please try again, or email us directly.",
        unavailable:
          "Our message service isn't switched on yet, so this didn't send. Your text is kept: send it by email instead.",
      } as Record<string, string>,
      emailInstead: "Send it by email",
    },

    success: {
      title: "Message sent.",
      body: "Thanks for reaching out — we'll get back to you within 48 hours. For anything urgent, email works fastest.",
      again: "Send another message",
    },

    channels: {
      eyebrow: "Direct channels",
      title: "Or reach us directly.",
      intro: "Prefer email or a quick message? Use whichever is easiest.",
      email: "Email",
      whatsapp: "WhatsApp community",
      whatsappNote: "Open group — engineers, students and makers.",
      linkedin: "LinkedIn",
      location: "Based in",
    },
  },

  about: {
    eyebrow: "About 4TUNHub",
    title: "An engineering ecosystem, built from real practice.",
    lead: "4TUNHub exists to bring engineering services, education, research and products together in one place — and to make world-class engineering practical in the Cameroonian and wider African context.",
    missionEyebrow: "Mission",
    mission:
      "To turn engineering knowledge into solutions that can actually be built, maintained and taught where they're needed most.",
    visionEyebrow: "Vision",
    vision:
      "To become a recognisable engineering hub — the first place engineers, students and companies think of for engineering knowledge, services and collaboration across Cameroon and beyond.",
    principlesEyebrow: "What we stand for",
    principlesTitle: "Principles behind the work.",
    principles: [
      { title: "Built for reality", desc: "Designed for local materials, budgets and the people who maintain the result — not an idealised workshop." },
      { title: "Proof over promises", desc: "Every claim is backed by a real project, a real number, a real outcome." },
      { title: "Knowledge that spreads", desc: "Engineering only compounds when it's taught — so teaching is part of the mission, not an afterthought." },
    ],
    founderEyebrow: "The founder",
    founderTitle: "The engineer behind the ecosystem.",
    founderCta: "See the full portfolio",
  },

  founderPage: {
    back: "About",
    contactCta: "Work with Donfack",
    resumeCta: "Download résumé",
    sections: {
      experience: "Experience",
      education: "Education",
      portfolio: "Portfolio",
      skills: "Skills & tools",
      certifications: "Certifications",
      awards: "Awards & honours",
      connect: "Connect",
    },
    portfolioIntro: "The engineering projects behind 4TUNHub — each documented as a full case study.",

    /** Every entry links to the event that proves it — see src/lib/talks.ts. */
    talks: {
      title: "Talks & conferences",
      intro:
        "Sessions run for the Douala City SOLIDWORKS User Group and its sister chapters across Africa, and panels he has been invited onto. Every one is public, and every one links to its own page.",
      roles: { hosted: "Organised", cohosted: "Co-hosted", spoke: "Speaker" },
      archive: "The full programme on SWUGN",
      videos: "Watch the sessions",
    },
    skillGroups: { software: "Software", technical: "Technical", workshop: "Workshop" },
    viewProject: "View case study",
  },

  community: {
    // Shared micro-copy — also used by the home outlook + route placeholder.
    join: "Join the WhatsApp community",
    note: "Open group · engineers, students and makers",
    live: "Live now",

    eyebrow: "Community · Live now",
    title: "Engineers, students and makers — already building together.",
    subtitle:
      "4TUNHub isn't only a studio. It's a growing community across Cameroon and beyond — an open WhatsApp group, a 3,200-reader engineering newsletter and a SolidWorks user group. Everyone's welcome.",
    primaryCta: "Join the WhatsApp community",
    secondaryCta: "Follow on LinkedIn",

    channelsEyebrow: "Where we gather",
    channelsTitle: "Ways to plug in.",
    channelsIntro: "Pick the space that fits — every one of them is active today.",
    channels: {
      whatsapp: {
        title: "WhatsApp community",
        desc: "The day-to-day hub — questions, feedback, project help and announcements. An open group for engineers, students and makers.",
        action: "Join the group",
      },
      rem: {
        title: "The REM newsletter",
        desc: "Renewable Energy Mall & Engineering Review — first-principles energy and engineering analysis, read by 3,200+ engineers and policymakers.",
        action: "Read The REM",
      },
      linkedin: {
        title: "LinkedIn",
        desc: "Follow the founder for project write-ups, engineering insight and community updates.",
        action: "Follow on LinkedIn",
      },
    } as Record<string, { title: string; desc: string; action: string }>,

    whoEyebrow: "Who's here",
    whoTitle: "A community grounded in real practice.",
    whoBody:
      "Students sharpening CAD and simulation skills, working engineers comparing notes, and makers turning ideas into hardware — all in one place, from Dschang outward.",
    whoStats: [
      { value: "3,200+", label: "readers of The REM newsletter" },
      { value: "300+", label: "in the Douala SolidWorks user group" },
      { value: "Open", label: "WhatsApp group, free to join" },
    ],

    ethosEyebrow: "How it works",
    ethosTitle: "A few simple principles.",
    ethos: [
      { title: "Real help, real work", desc: "Share what you're building and get concrete engineering feedback — not vague encouragement." },
      { title: "Everyone teaches", desc: "The community compounds when people pass on what they know. Ask freely, answer generously." },
      { title: "Respect first", desc: "Students, professionals and hobbyists share the space. Keep it welcoming and on-topic." },
    ],

    cta: {
      title: "Come build with us.",
      subtitle:
        "The group is open and active. Join the conversation and introduce what you're working on.",
      primary: "Join the WhatsApp community",
      secondary: "Reach out directly",
    },
  },

  academy: {
    eyebrow: "4TUNHub Academy",
    title: "Learn engineering that actually ships.",
    subtitle:
      "Practical training in CAD, simulation and energy systems — taught from real delivered projects, built for engineers and students across Cameroon and beyond.",
    primaryCta: "Join the waitlist",
    secondaryCta: "Start free",

    sessions: {
      eyebrow: "Hosted in public",
      title: "Sessions we hosted, on video.",
      intro:
        "Before any course opens, these live sessions were run for the Douala City SOLIDWORKS User Group: each led by a certified speaker, hosted by Donfack Fortune, and recorded. Press one to watch it here, with what it covers and its chapters.",
      open: "See the session",
      archive: "The full programme",
    },

    start: {
      eyebrow: "Start here",
      title: "Pick what you want to do.",
      intro:
        "Three ways in, all free, none needs an account.",
      items: {
        path: {
          goal: "I want to think like an engineer",
          title: "Engineering Thinking.",
          body: "Thirteen short lessons from the 4TUNHub Lab: turn a hanging load into a force and a moment, then size a steel plate for strength and stiffness. A check at every step, then practice on numbers of your own.",
          cta: "Start the path",
          alt: "The first page of the Engineering Thinking path",
        },
        library: {
          goal: "I want a good book",
          title: "The Library.",
          body: "Engineering books, free to read, in English and French. Press a cover to open it: who it is for, what is inside and where to read it.",
          cta: "Open the Library",
          alt: "Four book covers from the Library",
        },
        free: {
          goal: "I want to go further, for free",
          title: "Free places to learn.",
          body: "The best free courses, software and textbooks for SolidWorks, simulation and mechanics, CSWA preparation included. Each links to its owner's own page.",
          cta: "Open the list",
          alt: "Covers of four of the resources on the list",
        },
      },
    },

    videos: {
      eyebrow: "On YouTube",
      title: "Watch how it is done.",
      intro:
        "The newest simulation tutorials from the @4TUNHUB channel. Each one plays here, with its chapters and the model files used on camera.",
      watch: "Watch",
      all: "See all {n} videos",
    },

    cta: {
      title: "Hear when a course opens.",
      subtitle:
        "The Academy is opening in stages. Join the waitlist and we'll reach out as each track goes live.",
      primary: "Join the waitlist",
      secondary: "See the projects",
    },
  },

  /** The Library: engineering books, shown by their covers. */
  shelf: {
    metaTitle: "Library: free engineering books",
    metaDescription:
      "Engineering books in English and French, free to read on their owners' own pages: mechanical, electronics, maths, programming and design.",
    eyebrow: "Academy",
    title: "Library",
    intro: "Engineering books, free to read. Press a cover to open it.",
    rule: "Each book opens on its owner's own page. We do not host or sell them.",
    searchLabel: "Search the Library",
    searchPlaceholder: "Search: statics, Python, circuits…",
    all: "All",
    results: "books",
    reset: "Clear filters",
    empty: "No book matches that yet.",
    free: "Free",
    readFree: "Read it free",
    buy: "Buy",
    close: "Close",
    filters: {
      subject: {
        label: "Subject",
        options: {
          mechanical: "Mechanical",
          electronics: "Electronics",
          maths: "Maths and physics",
          programming: "Programming",
          design: "Design and drawing",
        },
      },
      lang: { label: "Language", options: { en: "English", fr: "Français" } },
    },
    ctaTitle: "Not sure where to start?",
    ctaSubtitle: "The Academy has a guided path for beginners and a list of free places to learn.",
    ctaPrimary: "Back to the Academy",
    ctaSecondary: "Free places to learn",
  },

  /** Free resources: other people's free courses, linked, never copied. */
  freeResources: {
    metaTitle: "Free places to learn engineering",
    metaDescription:
      "Free courses, software and textbooks for SolidWorks, LS-DYNA and simulation, mechanics, drawing and CAD, free only.",
    eyebrow: "Academy · Free resources",
    title: "Free places to learn engineering.",
    intro:
      "The best free courses, software and textbooks we know for SolidWorks, simulation and mechanics. Every link goes to the owner's own page; we never host anyone's course.",
    rule: "Free offers change. If a link has moved or an offer has ended, tell us and we will fix it.",
    open: "Open",
    langLabel: "Taught in",
    costs: {
      free: "Free",
      account: "Free account",
      audit: "Free to audit",
    } as Record<string, string>,
    langs: { en: "English", fr: "Français", both: "English · Français" } as Record<string, string>,
    groups: {
      solidworks: {
        title: "SolidWorks and the CSWA exam",
        body: "Start here. SOLIDWORKS made its whole training library free in July 2026, and its student software too.",
      },
      francais: {
        title: "In French",
        body: "Free courses and guides in French. Several French university courses now exist only as archived sessions, so check each one before you plan around it.",
      },
      simulation: {
        title: "LS-DYNA and simulation",
        body: "The solver's own tutorials, free student software, and the university courses behind the method.",
      },
      mechanics: {
        title: "Mechanics, materials and physics",
        body: "The theory the software cannot do for you. French options are marked.",
      },
      drawing: {
        title: "Drawing and GD&T",
        body: "Reading and writing the language of a drawing. Lighter than a full course, but free.",
      },
      cad: {
        title: "Other CAD tools",
        body: "No powerful PC, or no licence: tools that run in a browser or offline for free.",
      },
      code: {
        title: "Code, computation and AI",
        body: "Python and MATLAB for engineers, and free courses on working with AI.",
      },
    } as Record<string, { title: string; body: string }>,
    ctaTitle: "Want to learn it with us?",
    ctaSubtitle:
      "These are free to take alone. For the Academy's own material, start at the Academy.",
    ctaPrimary: "See the Academy",
    ctaSecondary: "YouTube videos",
  },

  /** Session cards: a session we hosted, with its picture, speaker and a pop-up player. */
  session: {
    with: "With",
    watch: "Watch",
    eventPage: "Event page",
    onYoutube: "Open on YouTube",
    close: "Close",
    learnTitle: "What it covers",
    length: "Length",
    roles: { hosted: "Hosted", cohosted: "Co-hosted", spoke: "Speaker" } as Record<string, string>,
  },

  /** The YouTube videos: the YouTube tutorials, with their files. */
  library: {
    metaTitle: "YouTube videos: tutorials and files",
    metaDescription:
      "Every LS-DYNA and LS-PrePost tutorial from the @4TUNHUB channel, in order, with the keyword decks and model files used on camera. Free.",
    eyebrow: "Academy · YouTube videos",
    title: "Every tutorial, with the files used on camera.",
    intro:
      "Every tutorial from the @4TUNHUB YouTube channel, in the order to take them, with the files used on camera so you can build the model alongside. Physics first, software second. Free.",
    languageNote: "",
    subscribe: "Subscribe on YouTube",
    startHere: "Start with the first episode",
    series: {
      setup: {
        title: "Getting started",
        body: "Install LS-PrePost, get past the first crashes, and find your way around before building anything.",
      },
      "ball-plate": {
        title: "Ball-plate impact",
        body: "A steel ball hits a plate. One model, built from the mesh to the result, then read, edited by hand and checked.",
      },
      "bracket-static": {
        title: "Bracket static analysis",
        body: "An aluminium bracket bolted at four holes, under 10 MPa. A static answer from an explicit solver, done properly.",
      },
    } as Record<string, { title: string; body: string }>,
    episode: "Episode",
    withFiles: "Files",
    back: "All episodes",
    play: "Play the video",
    playerNote: "The video loads from YouTube only when you press play.",
    watchOnYoutube: "Watch on YouTube",
    learnTitle: "What you'll learn",
    chaptersTitle: "Chapters",
    chaptersHint: "Press a chapter to start the video there.",
    prev: "Previous",
    next: "Next",
    files: {
      title: "Files for this episode",
      none: "No files for this one: everything happens on your own install.",
      kinds: {
        keyword: "LS-DYNA keyword deck",
        geometry: "Geometry, IGES",
      } as Record<string, string>,
      gateTitle: "Leave an email to download.",
      gateBody:
        "The files are free. Your address is how you hear when the next episode and its files are up: one email per episode. Reply “stop” to any of them and it ends.",
      submit: "Get the files",
      submitting: "Opening…",
      download: "Download",
      unlocked: "The files are yours. Download them below.",
      unlockedLost: "We couldn't add you to the list just now, but the files are open.",
      privacy: "Privacy",
    },
  },

  /** Engineering Thinking: the Lab's Branch 1, as a guided path. */
  path: {
    metaTitle: "Engineering Thinking: a guided path",
    metaDescription:
      "Free, guided lessons from the 4TUNHUB Lab: turn a hanging load into a force and a moment, then size a steel plate for strength and stiffness. Every formula with its picture, its trap and a check.",
    eyebrow: "Academy · Guided path",
    title: "Engineering Thinking",
    tagline: "From a load to a part.",
    intro:
      "Short lessons, one part at a time. Every formula comes with a drawing, where it comes from, the trap, a worked example and a check you answer yourself. No account: your progress stays on this device.",
    free: "Free",
    need: "You need",
    able: "You will be able to",
    bossBody: "Size the wall bracket on numbers of your own: eight answers. Checking an uploaded part file is not available here yet.",
    start: "Start the path",
    resume: "Continue where you stopped",
    trail: {
      unit: "Unit {n}",
      lessons: "{n} lessons",
      oneLesson: "1 lesson",
      final: "Final challenge",
      boss: "Boss",
      progress: "{n} of {t} done",
      kinds: { lesson: "Lesson", warmup: "Warm-up", boss: "Final challenge" },
      states: { done: "Done", current: "Next up", open: "Started", locked: "Locked" },
      node: "{k}: {t}. {s}",
      part: "Part {n} of {t}",
      minutes: "~{m} min",
      start: "Start",
      continue: "Continue",
      review: "Review",
      open: "Open",
      lockedBody: "Finish the steps above to open it.",
      bossLocked: "Opens when every unit above is done.",
      doneBody: "Done. Open it any time: XP counts the first time only.",
      warmupBody: "The practice bracket, worked step by step, then a few checks.",
      xp: "+{n} XP",
      more: "More practice",
      moreBody: "Challenges beyond the bracket, open any time. Each is worth 30 XP the first time you clear it.",
      challenges: "{n} challenges · 30 XP each",
      window: "The path, unit by unit",
      steps: "{n} steps",
      cleared: "Cleared",
      device: "Your progress lives on this device only.",
    },
    courses: {
      label: "Courses",
      et: "Engineering Thinking",
      gdt: "GD&T",
      sw: "SOLIDWORKS",
      soon: "Soon",
      soonNote: "{c} is being written. It will open here, on the same path.",
      streak: "{n}-day streak",
      streakBody: "A day counts when you finish a lesson part or a practice step. One missed day in any 7 is forgiven.",
      streakToday: "Today already counts.",
      streakOpen: "Finish one part today to keep it going.",
      streakBest: "Your best: {n} days.",
      xp: "{n} XP",
      xpBody: "A finished part earns 10, a finished lesson 20 more, a warm-up or practice challenge 30, the bracket 100. Only the first time.",
      xpToday: "Today: {n} XP.",
    },
    // The picture a learner can make at the end of a unit (lib/share-card.ts).
    share: {
      title: "You finished this unit. Make a card of it.",
      body: "A picture for WhatsApp or LinkedIn. It is made on this device: your name is not saved and not sent to us.",
      name: "Your name (optional)",
      save: "Save the picture",
      share: "Share",
      failed: "The picture could not be made. Try again, or take a screenshot of it.",
      alt: "Preview of your card",
      // On the picture itself.
      headline: "Unit {n} finished",
      honest: "Finished online, not a certificate.",
    },
    player: {
      close: "Close the lesson: your place is kept",
      progress: "Lesson progress",
      xpNow: "XP earned in this lesson today",
      checkLabel: "Check",
      continue: "Continue",
      tryAgain: "Try again",
      praise: ["Right.", "Exactly.", "Spot on."],
      notYet: "Not yet",
      notYetBody: "Have another look, then try again.",
      workTitle: "Let's work it through",
      workNote: "Type the answer to go on. This check no longer counts toward the “Practised” stamp.",
      pickNote: "The right answer is marked. Pick it to go on. This check no longer counts toward the “Practised” stamp.",
      review: "Review: XP was earned the first time",
      complete: "Lesson complete",
      xp: "XP",
      firstTry: "First try",
      time: "Time",
      tally: "{n} parts × 10",
      bonus: "Lesson bonus",
      total: "This lesson",
      streak: "day streak!",
      // From two days on; French needs the plural.
      streakMany: "day streak!",
      streakBody: "Today counts. Come back tomorrow to make it {n}.",
      toWarmup: "Next: the warm-up",
      // One question the next lesson answers, keyed by that lesson. A lesson
      // reached through a warm-up has none: the warm-up comes first.
      teaserLabel: "A question for the next lesson",
      teasers: {
        units: "Why can engineers divide newtons by square millimetres and never convert the answer?",
        "turning-force": "Why does a door open with one finger at the handle, and barely move when you push beside the hinge?",
        cantilever: "A diving board is held at one end only. What does the wall have to do to keep it there?",
        allowable: "Bend a paper clip a little and it springs back. Bend it a lot and it stays bent. What changed?",
        bending: "When a plate bends, one edge is stretched and the other is squeezed. What happens in the middle?",
        section: "A ruler lying flat bends easily. Stand it on its edge and it hardly moves. Why?",
        thickness: "Your calculation gives a thickness that no shop sells. Which plate do you buy?",
        limit: "Your bracket is strong, but it sags. How far is too far?",
        export: "Your model is right. What can still go wrong in the file you send?",
      } as Record<string, string>,
    },
    lesson: {
      back: "The path",
      head: "Card {c} · Lesson {i} of {t} · ~{m} min",
      part: "Part {n} of {t}",
      minLeft: "~{m} min left",
      underMinute: "under a minute left",
      answerFirst: "Answer the check to go on",
      continue: "Continue",
      done: "Lesson done",
      cardDone: "Card finished",
      endSum: "Checks in tolerance: {n} of {t}",
      next: "Next lesson",
      toPath: "Back to the path",
      readAll: "Open every part",
    },
    check: {
      notYet: "Not yet.",
      right: "In tolerance. That's it.",
      show: "Show me the working",
      numberOnly: "Type just the number: the unit is already written.",
      unreadable: "That doesn't read as a number.",
      ambiguous: "Is that comma a decimal point or a thousands separator? Write decimals with a point.",
      empty: "Type an answer first.",
      choose: "Pick one first.",
      stamp: "In tolerance",
    },
  },

  practice: {
    metaTitle: "Practice: Engineering Thinking",
    metaDescription:
      "Free practice on numbers of your own: limits and fits, position at MMC, a solver hand check, CAD mass properties and the wall bracket. Each answer is checked, and a known slip is named.",
    finalEyebrow: "Final challenge",
    groups: {
      calculator: { title: "A calculator is enough", body: "Drawing-office and simulation arithmetic. Works on a phone." },
      cad: { title: "Best with SOLIDWORKS", body: "Model the part, then read its numbers from the mass properties. Working them by hand is possible too." },
    },
    warmup: {
      title: "Bracket warm-up",
      done: "Unit done",
      allDone: "Warm-up finished",
      next: "Next unit",
    },
    load: {
      eyebrow: "Load test",
      holds: "Your {t} mm bracket holds",
      fails: "Your {t} mm plate does not pass",
      summary:
        "Your bracket under {m} kg, {t} mm thick: stress {s} MPa of {sa} allowed, tip sag {d} mm of {dl} allowed.",
      stress: "Bending stress at the root",
      sag: "Sag at the load hole",
      of: "{a} of {b} {u}",
      within: "within",
      over: "over",
      scaleTop: "{s} MPa, allowed",
      stamp: "Load test passed",
      failBody:
        "A step can follow correctly from an earlier slip. Fix the earlier answer, or draw new numbers, and test again.",
      replay: "Load it again",
      scaleNote: "The sag is drawn {k} times larger. The dashed line is as far as the load hole may drop.",
      theory: "Beam theory, bending only: holes and bolts ignored, the plate's own weight left out as in the brief.",
    },
    run: {
      preparing: "Preparing your numbers…",
      needsScript: "This page needs JavaScript to draw your numbers and check your answers.",
      toAnswers: "Go to the answer boxes",
      newNumbers: "New numbers",
      confirmNew: "Draw new numbers? Your answers on these ones are cleared.",
      answers: "Your answers",
      cleared: "{n} of {t} cleared",
      rules: "{n} tries per step on these numbers. The same answer sent twice, or one that can't be read, costs nothing.",
      checkButton: "Check",
      hint: "Hint:",
      left: "Tries left on this step: {n}",
      spent: "No tries left on this step. New numbers give you a fresh start.",
      allClear: "Challenge cleared",
      allClearBody: "Every step is right on these numbers. New numbers let you prove it again.",
    },
  },

  /** The home board of Engineering Thinking: first visit, return, stamps, backup. */
  board: {
    tryNow: "Try one now",
    question: "An 18 kg motor hangs from a hook. How hard does it pull?",
    given: "Take g = 9.81 m/s². A calculator is enough.",
    answer: "Your answer",
    check: "Check",
    miss: "Not yet. A mass is not a force: what turns one into the other?",
    right: "In tolerance.",
    rightBody: "That was your first check. The lessons build from it to a real part.",
    cardBar: "Exercises done on card {c}: {n} of {t}",
    start: "Start the first lesson",
    skip: "Or go straight to the first lesson",
    welcome: "Continue where you stopped",
    newStamp: "New stamp: {s}",
    stampName: "Card {c}, {level}",
    part: "Part {n} of {t}",
    challenge: "Practice challenge in progress",
    allRead: "Every lesson is read",
    allReadBody: "Practise on numbers of your own.",
    continue: "Continue",
    nextStamp: "Next stamp",
    oneLesson: "1 lesson to “Seen” on card {c}",
    lessons: "{n} lessons to “Seen” on card {c}",
    oneCheck: "1 check to “Practised” on card {c}",
    checks: "{n} checks to “Practised” on card {c}",
    allStamps: "All cards Practised",
    stampsEarned: "Stamps earned",
    of: "{n} of {t}",
    days: "Days you worked here",
    levels: { seen: "Seen", practised: "Practised", proven: "Proven" },
    assembly: "Your bracket: {n} of {t} pieces fitted",
    stamps: {
      label: "Stamps",
      seen: "Seen",
      practised: "Practised",
      proven: "Proven",
      notYet: "not yet",
    },
    keep: {
      title: "Keep your progress",
      body: "Your work is kept in this browser only. Clearing its data, or using another device, starts from nothing: save a file to carry it with you.",
      save: "Save my progress",
      load: "Load a saved file",
      startOver: "Start over",
      saved: "A file with your progress was saved to your downloads.",
      loaded: "Your saved progress is back.",
      notOurs: "That is not a progress file from this page.",
      confirmLoad: "Replace the progress on this device with the file's?",
      confirmReset: "Erase your lessons, answers and stamps on this device? A saved file is not affected.",
      reset: "Progress erased. You are starting fresh.",
    },
  },

  research: {
    eyebrow: "Research & R&D",
    title: "Research with industrial purpose.",
    subtitle:
      "Applied engineering research in renewable energy, sustainability and industrial systems — grounded in West and Central African infrastructure realities, not abstractions.",
    primaryCta: "Collaborate on research",
    secondaryCta: "See the projects",
    jumpLabel: "Jump to a focus area",

    approach: {
      eyebrow: "How we work",
      steps: [
        {
          title: "Start in the field",
          desc: "A real gap: a part that cannot be bought, waste that is burned, power that is not there.",
        },
        {
          title: "Build and test",
          desc: "A design, a lab trial or an analysis that someone else can check.",
        },
        {
          title: "Publish and reuse",
          desc: "Results go to The REM, then back into services, machines and courses.",
        },
      ],
      ledBy: "Led by 4TUNHub's founder, a mechanical engineer and lecturer.",
      ledByLink: "Meet the founder",
    },

    focusEyebrow: "Focus areas",
    focusTitle: "Where we put the work.",
    focusIntro:
      "Three fronts where engineering research changes what actually gets built and used.",
    whyLabel: "Why it matters",
    doingLabel: "What we're doing",
    proofLabel: "See related work",
    areas: {
      "renewable-energy": {
        title: "Renewable & off-grid energy",
        why: "Across West and Central Africa, unreliable and off-grid power shapes every engineering decision. Getting energy systems right is the difference between a design that works on paper and one that works in the field.",
        doing: "Technical analysis of solar, storage and off-grid systems — translated into policy-relevant insight through The REM newsletter.",
      },
      "sustainable-machinery": {
        title: "Sustainable agricultural machinery",
        why: "Post-harvest waste and unaffordable imported equipment hold back small producers. Locally buildable machines turn waste into value and effort into output.",
        doing: "Designing and lab-validating machines — like the banana-pseudostem shredder — built from locally available materials and tooling.",
      },
      "industrial-rd": {
        title: "Industrial R&D & reverse engineering",
        why: "Ageing industrial equipment fails when spares leave the market. Reproducing parts locally keeps critical infrastructure running.",
        doing: "Reverse-engineering and re-manufacturing components — like locomotive brake triangles at CAMRAIL — to original tolerances.",
      },
    } as Record<string, { title: string; why: string; doing: string }>,

    pubEyebrow: "Publications",
    pubTitle: "The REM — Renewable Energy Mall & Engineering Review.",
    pubBody:
      "A newsletter read by 3,200+ engineers and policymakers, translating technical energy research into insight for West and Central Africa. Detailed, first-principles analysis, published regularly.",
    pubReadRem: "Read The REM on Medium",
    pubFollow: "Follow the newsletter on LinkedIn",

    initiativesEyebrow: "Initiatives",
    initiativesTitle: "Research that leaves the page.",
    initiativesBody:
      "Findings feed straight back into 4TUNHub's services, machines and courses — so research earns its keep in real deliverables, not just publications.",

    cta: {
      title: "Have a research problem worth solving?",
      subtitle:
        "We collaborate with researchers, partners and industry on energy and sustainability work. Tell us what you're working on.",
      primary: "Collaborate on research",
      secondary: "See the projects",
    },
  },

  products: {
    eyebrow: "Products",
    title: "The software 4TUNHub is building.",
    subtitle:
      "Engineering and education tools for African realities — in active development. Nothing here is sold before it's ready; this is the roadmap, honestly staged.",
    primaryCta: "Join the waitlist",
    secondaryCta: "Talk to us",

    cardsEyebrow: "In the pipeline",
    cardsTitle: "Three products, honestly staged.",
    cardsIntro:
      "Each one solves a problem we've hit first-hand. The build stage is stated plainly — concept, planned, or in development.",
    statusLabel: "Status",
    problemLabel: "The problem",
    whoLabel: "Who it's for",
    statuses: {
      "in-development": "In development",
      planned: "Planned",
      concept: "Concept",
    } as Record<string, string>,
    items: {
      "edu-assistant": {
        title: "Cameroon Educational Assistant",
        desc: "An AI tutor built around the Cameroonian curriculum — explaining, quizzing and guiding students in their own exam context.",
        problem:
          "Students preparing for the GCE O- and A-Levels rarely have access to affordable, curriculum-specific tutoring in science and engineering subjects.",
        who: "For Cameroonian secondary and pre-university students.",
      },
      "digital-twin": {
        title: "Digital Twin Platform",
        desc: "3D digital-twin tooling for facilities and equipment — bringing simulation-grade insight to day-to-day operations.",
        problem:
          "Industrial operators lack affordable tools to model, monitor and plan maintenance for their equipment and facilities.",
        who: "For industrial and infrastructure operators.",
      },
      "mech-ai": {
        title: "Mechanical AI Assistant",
        desc: "An AI copilot for mechanical design, FEA and engineering calculations.",
        problem:
          "Mechanical engineers spend hours on repetitive sizing, calculations and FEA setup that a domain-aware assistant could accelerate.",
        who: "For mechanical designers and simulation engineers.",
      },
    } as Record<string, { title: string; desc: string; problem: string; who: string }>,

    roadmapEyebrow: "How we ship",
    roadmapTitle: "Built in the open, released when ready.",
    roadmapBody:
      "New tools slot into this pillar without a redesign — 4TUNHub is built as an expandable ecosystem. We'd rather ship one product that works than three that don't.",

    detail: {
      status: "Status",
      backToProducts: "All products",
      waitlist: "Join the waitlist",
      body: "This product is on the 4TUNHub roadmap. Join the waitlist and we'll reach out the moment there's something real to try.",
    },

    cta: {
      title: "Want early access?",
      subtitle:
        "Join the waitlist and help shape what we build first. We'll only email you when there's something real to try.",
      primary: "Join the waitlist",
      secondary: "Talk to us",
    },
  },

  resources: {
    eyebrow: "Resources",
    title: "Engineering resources, free and practical.",
    subtitle:
      "References, CAD models, case studies and publications from real 4TUNHub work — some available today, more on the way. Built to be useful, not gated.",
    primaryCta: "Read The REM",
    secondaryCta: "Join the community",

    studentOffer: {
      eyebrow: "Free for students",
      title: "Get SOLIDWORKS free.",
      body: "SOLIDWORKS now gives qualified students its Design Standard edition at no cost. The sign-up is on SOLIDWORKS' own site: you never pay and never download from us.",
      cta: "Student sign-up, on solidworks.com",
      steps: [
        { n: "1", title: "Fill the form", body: "Your school name and a few details. Under a minute." },
        { n: "2", title: "Receive your serial number", body: "With the download link and an installation guide." },
        { n: "3", title: "Install it", body: "On a Windows PC. Access lasts 1 year, then you sign up again." },
      ],
      factsTitle: "Read before you plan around it",
      facts: [
        "For individual students. Proof of student status may be asked.",
        "Parts, assemblies, drawings, sheet metal and weldments. No Simulation.",
        "No CSWA or CSWP exam voucher: exams are $99 an attempt, unless you buy the paid Premium student plan.",
        "Windows only.",
      ],
      legal: "*A Dassault Systèmes brand. SOLIDWORKS is a registered trademark of Dassault Systèmes. 4TUNHub is not affiliated with Dassault Systèmes and does not host the software.",
    },

    availableEyebrow: "Available now",
    availableTitle: "Start with what's already open.",
    availableIntro: "Real, published material you can use today — no sign-up wall.",
    plannedEyebrow: "On the way",
    plannedTitle: "In preparation.",
    plannedIntro:
      "Resources in production. Join the community and we'll share them as they land.",
    availableBadge: "Available",
    plannedBadge: "In progress",
    open: "Open",
    kinds: {
      publication: "Publication",
      cad: "CAD models",
      "case-studies": "Case studies",
      ebook: "E-book",
      template: "Templates",
      reference: "Reference",
    } as Record<string, string>,
    items: {
      rem: {
        title: "The REM newsletter",
        desc: "Renewable Energy Mall & Engineering Review — first-principles energy and engineering analysis, read by 3,200+ engineers and policymakers.",
      },
      grabcad: {
        title: "CAD models on GrabCAD",
        desc: "Public 3D models and assemblies from real projects — free to download, study and reuse.",
      },
      "grabcad-library": {
        title: "The GrabCAD library",
        desc: "Millions of free CAD models from engineers worldwide: open them, take them apart, learn how they were built. Check each model's licence before reusing it.",
      },
      "case-studies": {
        title: "Project case studies",
        desc: "Seven engineering projects written up — problem, approach and results. A working reference library.",
      },
      ebooks: {
        title: "Engineering e-books & guides",
        desc: "Practical guides on CAD, FEA and design-for-manufacture — distilled from delivered work.",
      },
      templates: {
        title: "CAD & calculation templates",
        desc: "Reusable drawing templates, sizing sheets and checklists to speed up real design work.",
      },
      references: {
        title: "Engineering reference sheets",
        desc: "Quick-reference material for common mechanical and energy-system calculations.",
      },
    } as Record<string, { title: string; desc: string }>,

    commerceNote: {
      eyebrow: "Free and paid",
      title: "Most resources are free. Some will be paid.",
      body: "As deeper courses, e-books and toolkits arrive, a few will be paid — always sold in context, right where you find them. There's no separate paywall to navigate.",
      cta: "See how the store works",
    },

    cta: {
      title: "Want the next resource first?",
      subtitle:
        "Join the community and we'll share new resources — free and paid — as they're published.",
      primary: "Join the community",
      secondary: "Read The REM",
    },
  },

  store: {
    eyebrow: "Store",
    title: "Commerce, sold where it makes sense.",
    subtitle:
      "4TUNHub has no separate shop. When something's for sale — a course, an e-book, a tool — you buy it right where you find it. This page simply gathers everything purchasable in one view.",
    primaryCta: "Explore the ecosystem",
    secondaryCta: "Get notified",

    // The gauge label on the empty panel. Names the quantity being measured,
    // so the store, blog and careers zeros read as three different readings
    // rather than one template printed three times.
    emptyReadout: "0 items listed",
    emptyEyebrow: "Current status",
    emptyTitle: "Nothing's on sale yet — and that's deliberate.",
    emptyBody:
      "We won't list anything here until it's genuinely ready and worth paying for. The moment the first course, e-book or tool ships, it appears in its pillar and in this view automatically.",

    contextEyebrow: "Where commerce lives",
    contextTitle: "Buy things in context.",
    contextIntro:
      "Each purchasable item is sold inside the pillar it belongs to — no separate checkout silo.",
    context: {
      academy: { title: "Academy", desc: "Paid courses and workshops — bought alongside the free tracks." },
      resources: { title: "Resources", desc: "E-books, templates and toolkits — some free, some paid." },
      products: { title: "Products", desc: "Software licences and subscriptions when the tools ship." },
    } as Record<string, { title: string; desc: string }>,
    explore: "Explore",

    // When the catalog fills, these label the live grid.
    catalogEyebrow: "For sale now",
    catalogTitle: "Available to buy.",
    priceFrom: "From",

    cta: {
      title: "Want to know when something ships?",
      subtitle:
        "Join the community or drop us a line — we'll tell you the moment there's something worth buying.",
      primary: "Join the community",
      secondary: "Get in touch",
    },
  },

  blog: {
    eyebrow: "Writing",
    title: "The thinking behind the engineering.",
    subtitle:
      "Analysis of energy, simulation and industrial systems in West and Central Africa — written from delivered work, not from press releases.",
    primaryCta: "Read The REM",
    secondaryCta: "Work with us",

    emptyReadout: "0 posts published",
    emptyEyebrow: "Current status",
    emptyTitle: "Nothing is republished here yet — and that is deliberate.",
    emptyBody:
      "The writing already has an audience elsewhere, and a thin copy of it here would compete with the original in search rather than help it. Articles will appear on this page when they are written for it, with the original always credited as the canonical source.",

    hubEyebrow: "Where the writing lives",
    hubTitle: "Two places, both active.",
    hubIntro:
      "Until this page carries its own articles, these are the real publications — not announcements of future ones.",
    publications: {
      rem: {
        title: "The REM",
        desc: "Renewable Energy Mall & Engineering Review. First-principles analysis of solar, storage and off-grid systems, translated into insight for engineers and policymakers.",
        cta: "Follow on LinkedIn",
      },
      medium: {
        title: "Medium",
        desc: "Longer technical essays on simulation, mechanical design and engineering education.",
        cta: "Read on Medium",
      },
    } as Record<string, { title: string; desc: string; cta: string }>,
    readers: "readers",

    // Used once the index carries real articles.
    indexEyebrow: "Latest",
    indexTitle: "Recent writing.",
    readMore: "Read",
    minRead: "min read",
    originallyOn: "Originally published on",
    sources: {
      native: "4TUNHub",
      medium: "Medium",
      rem: "The REM",
    } as Record<string, string>,

    cta: {
      title: "Want this analysis applied to your problem?",
      subtitle:
        "The writing comes out of real projects. If one of them looks like yours, start a conversation.",
      primary: "Work with us",
      secondary: "See the work",
    },
  },

  /**
   * Per-post prose, keyed by slug. Empty until a real article exists —
   * the structural facts live in lib/blog.ts, the words live here, and
   * TypeScript keeps EN and FR in step.
   */
  blogPosts: {} as Record<string, { title: string; excerpt: string }>,

  careers: {
    eyebrow: "Careers",
    title: "No one works here yet.",
    subtitle:
      "4TUNHub is founder-led and pre-revenue. There is no salary to offer, so there is nothing to apply for — and inventing openings to look larger would waste the time of the people least able to spare it. So here is the real position, and the three doors that are genuinely open.",
    primaryCta: "Join the community",
    secondaryCta: "Propose a collaboration",

    emptyReadout: "0 roles open",
    emptyEyebrow: "Open positions",
    emptyTitle: "Zero — and that is the honest number.",
    emptyBody:
      "When the consulting and academy work can pay a second person properly, the first role appears here with its scope, its location and its pay range stated in the advert itself. Until then this page stays empty rather than collecting applications against a job that does not exist.",

    // Used the moment a real role is posted.
    rolesEyebrow: "Open now",
    rolesTitle: "Roles we are hiring for.",
    apply: "Read the role",
    posted: "Posted",
    kinds: {
      engineering: "Engineering",
      education: "Education",
      research: "Research",
      operations: "Operations",
    } as Record<string, string>,
    commitments: {
      "full-time": "Full-time",
      "part-time": "Part-time",
      contract: "Contract",
      internship: "Internship",
    } as Record<string, string>,

    /**
     * Per-role prose, keyed by the slug in lib/careers.ts. Empty because
     * `roles` is empty — but it exists so a role CANNOT be posted without
     * a title and a summary written in both languages. The index used to
     * render the raw slug, which would have shipped the first real advert
     * as "simulation-engineer" in EN and in FR alike.
     */
    roles: {} as Record<string, { title: string; summary: string }>,

    principlesEyebrow: "The terms, set in advance",
    principlesTitle: "How hiring will work when it starts.",
    principlesIntro:
      "Written down now, while there is nothing to be gained by writing them — which is the only moment such commitments are worth anything.",
    principles: {
      paid: {
        title: "Paid, always",
        desc: "No unpaid internships, no work traded for exposure, no equity offered in place of a wage. If a task is worth doing it carries a rate, agreed in writing before it starts.",
      },
      proof: {
        title: "Proof over credentials",
        desc: "A model you can open, a simulation you can defend, a class you have actually taught — these weigh more here than a certificate. The founder's own case is built from delivered work, and yours will be read the same way.",
      },
      local: {
        title: "Cameroonian first, remote by default",
        desc: "Hiring starts where the ecosystem already is. The work runs remotely today and will keep running that way, so location limits nobody inside the country.",
      },
      open: {
        title: "The scope is public",
        desc: "Every advert will state the responsibilities, who you report to and the pay range, up front. A role that cannot be described plainly is not ready to be filled.",
      },
    } as Record<string, { title: string; desc: string }>,

    entryEyebrow: "Open today",
    entryTitle: "Three doors, all of them real.",
    entryIntro:
      "None of these is a waiting list. Each one is a live surface you can walk into this week, and each is how the first team will actually be found.",
    entry: {
      community: {
        title: "The community",
        desc: "An open WhatsApp group of engineers and students — no application, no gatekeeping. Most of what 4TUNHub becomes will come from the people already in it.",
        cta: "Join on WhatsApp",
      },
      academy: {
        title: "The Academy",
        desc: "Train with us. The workshops are how most people meet this ecosystem, and the ones who go deepest are the ones who get the first call when a role does open.",
        cta: "See the training",
      },
      collaborate: {
        title: "A brief of your own",
        desc: "A project, a paper or a piece of teaching you want to build together — bring it. Collaboration is how a first team gets found, not a CV inbox.",
        cta: "Start a conversation",
      },
    } as Record<string, { title: string; desc: string; cta: string }>,
    live: "Open now",

    cta: {
      title: "Want to know when the first role opens?",
      subtitle:
        "Tell us what you do and what you want to build. When there is finally a job to post, the people who wrote first are the people we write to.",
      primary: "Get in touch",
      secondary: "See the work",
    },
  },

  /** The announcement bar above the header while Cohort 0 applications are open. */
  ribbon: {
    text: "CSWA Bootcamp · Cohort 0 is free, with 20 seats. Applications close 11 October.",
    short: "Free CSWA Bootcamp · Cohort 0",
    cta: "Apply",
  },

  cohort: {
    metaTitle: "CSWA Bootcamp · Cohort 0",
    metaDescription:
      "A free, eight-session CSWA preparation bootcamp taught live in English by Donfack Fortune and Joseph Celestine Donald, in partnership with MKV Academy. 20 seats by application, and a free exam voucher on finishing. October–November 2026.",
    back: "Academy",
    eyebrow: "4TUNHub Academy",
    title: "CSWA Bootcamp. Cohort 0.",
    /** Followed by the MKV Academy logo, which links to their site. */
    inPartnership: "In partnership with",
    subtitle:
      "Eight live evenings to get you ready for the Certified SolidWorks Associate exam. Free for the 20 people we select — and everyone who finishes leaves with a free exam voucher.",
    apply: "Apply for a seat",
    closesOn: "Applications close Sunday 11 October. Seats are given out as applications come in.",
    closed:
      "Applications closed on 11 October and Cohort 0 is under way. Leave your address and you hear first about what comes next.",
    closedCta: "Keep me posted",
    /** Replaces the application copy once applications have closed. */
    running: {
      eyebrow: "Under way",
      title: "The dates.",
      heading: "Who teaches Cohort 0.",
      intro:
        "Twenty engineers, eight evenings, two instructors. The results are published in the week of 16 November.",
    },
    facts: [
      { label: "Price", value: "Free" },
      { label: "Seats", value: "20, by application" },
      { label: "Dates", value: "21 Oct – 13 Nov 2026" },
      { label: "Schedule", value: "Wed & Fri, 19:30–20:30" },
      { label: "Where", value: "Online, link sent to you" },
      { label: "Language", value: "English" },
    ],
    outcome: {
      eyebrow: "What you leave with",
      title: "Ready to sit the CSWA.",
      body: "By the last Friday you will have modelled exam-style parts, built an assembly, answered mass-property questions in the format the exam checks, and passed two timed mock exams. Between sessions, one exercise a week in a small WhatsApp group. Finish the cohort and you also leave with a free CSWA exam voucher.",
    },
    syllabus: {
      eyebrow: "The programme",
      title: "Four weeks, mapped to what the exam tests.",
      wednesday: "Wednesday",
      friday: "Friday",
      exercise: "Exercise",
      weeks: [
        {
          label: "Week 1",
          dates: "21–23 Oct",
          wed: "Sketching, relations and fully defined sketches",
          fri: "Extrude, revolve and cut: a first exam-style part",
          ex: "Two parts from drawings",
        },
        {
          label: "Week 2",
          dates: "28–30 Oct",
          wed: "Fillets, patterns, shells and ribs",
          fri: "Materials and mass properties, in the answer format the CSWA checks",
          ex: "Three mass-property parts",
        },
        {
          label: "Week 3",
          dates: "4–6 Nov",
          wed: "Assemblies and mates",
          fri: "Coordinate systems and the centre of mass of an assembly",
          ex: "One assembly, three questions",
        },
        {
          label: "Week 4",
          dates: "11–13 Nov",
          wed: "Drawings, then exam strategy and timing",
          fri: "A timed mock exam, reviewed live",
          ex: "Mock exam 2, at home",
        },
      ],
    },
    deal: {
      eyebrow: "The deal",
      title: "Free, not casual.",
      intro:
        "A seat is free because we want the first results to be real. In return, we ask for three things.",
      items: [
        { title: "Be there", desc: "Attend at least 6 of the 8 sessions." },
        { title: "Do the work", desc: "Hand in the weekly exercise." },
        {
          title: "Share the result",
          desc: "Sit the final mock exam, share your score, and record a short video \u2014 half a minute, your own words, on what you can do now that you could not do in October.",
        },
      ],
      note: "Miss the commitment and the seat goes to the next person on the waiting list.",
    },
    /**
     * The conditions of a seat: follow both organisations that teach the
     * cohort, and prove it with screenshots. The words live here; the URLs
     * live in src/lib/cohort.ts.
     */
    requirements: {
      eyebrow: "How to get a seat",
      title: "Three steps, none of which cost money.",
      intro:
        "Cohort 0 is taught by 4TUNHub and MKV Academy, and following both is a condition of a seat. We check every follow: a seat goes to someone who has done it and can show it.",
      steps: {
        hub: {
          title: "Follow 4TUNHub",
          desc: "On LinkedIn and on YouTube. Cohort 0's results are announced there first.",
        },
        mkv: {
          title: "Follow MKV Academy",
          desc: "On LinkedIn and on YouTube. MKV Academy teaches Cohort 0 with us.",
        },
        proof: {
          title: "Apply, with four screenshots",
          desc: "One for each follow: 4TUNHub on LinkedIn, 4TUNHub on YouTube, MKV Academy on LinkedIn, MKV Academy on YouTube. You attach them to the application itself.",
        },
      },
      links: {
        hubLinkedin: "4TUNHub on LinkedIn",
        youtube: "4TUNHub on YouTube",
        mkvLinkedin: "MKV Academy on LinkedIn",
        mkvYoutube: "MKV Academy on YouTube",
        proof: "What counts as a screenshot",
      },
      /** The rule, said once and plainly, under the three steps. */
      warning: {
        title: "No screenshots, no seat.",
        body: "The application cannot be sent without all four screenshots. Following without showing it does not count, and neither does showing three of the four.",
      },
    },

    before: {
      eyebrow: "Before you apply",
      title: "What you need.",
      items: [
        {
          title: "SolidWorks on your computer",
          desc: "Any recent version. The Student Edition works.",
        },
        {
          title: "One hour, twice a week",
          desc: "Wednesday and Friday evenings, on a connection good enough for a video call. Replays cover a missed session.",
        },
      ],
    },

    /**
     * The strongest line in the whole offer, and the reason most of the
     * students Fortune teaches never sit this exam. It used to be the
     * third card in "what you need", which is both the wrong section \u2014
     * it is not a requirement, it is what you get \u2014 and far too quiet
     * for the one fact that removes the objection.
     */
    voucher: {
      eyebrow: "The best part",
      title: "The exam, paid for.",
      body: "Sitting the CSWA costs $99, and that single number is why most of the engineers who could pass it never take it. Everyone who finishes Cohort 0 receives a voucher for it, free, at the end of the four weeks.",
      note: "Whether and when you sit the exam is still your choice \u2014 the voucher is yours either way.",
      figure: { from: "$99", to: "$0" },
    },
    timeline: {
      eyebrow: "Key dates",
      items: [
        { date: "Sun 11 Oct", label: "Applications close" },
        { date: "Fri 16 Oct", label: "Every applicant gets a reply" },
        { date: "Wed 21 Oct", label: "First session" },
        { date: "Fri 13 Nov", label: "Timed mock exam" },
      ],
    },
    form: {
      heading: "Apply for Cohort 0.",
      intro: "Five minutes. Follow both organisations first, then attach the four screenshots to this form: we check every one. We read every application as it arrives and reply to everyone by Friday 16 October.",
      name: { label: "Full name", placeholder: "Jane Doe" },
      email: { label: "Email", placeholder: "you@example.com" },
      whatsapp: {
        label: "WhatsApp number",
        placeholder: "+237 6XX XX XX XX",
        hint: "With the country code. The cohort's exercises run in a WhatsApp group.",
      },
      sw: {
        label: "Your SolidWorks version",
        placeholder: "Choose one",
        options: {
          "2025": "SolidWorks 2025",
          "2024": "SolidWorks 2024",
          "2023": "SolidWorks 2023",
          older: "2022 or older",
          student: "Student Edition",
          none: "Not installed yet",
        } as Record<string, string>,
      },
      why: {
        label: "Why do you want a seat?",
        placeholder: "Where you are with SolidWorks today, and what the CSWA would change for you.",
        hint: "Two or three sentences is enough.",
      },
      proof: {
        legend: "Your four screenshots",
        hint: "One for each follow, showing Following or Subscribed with your own account visible. A screenshot from your phone is perfect; we shrink it before it is sent.",
        add: "Add screenshot",
        replace: "Replace",
        preparing: "Preparing…",
        added: "Added",
        guide: "What counts as a screenshot",
      },
      draft: {
        kept: "Your answers are kept on this device until you send them. The screenshots are not.",
        restored: "Your answers from last time are back. Add the screenshots again.",
        erase: "Erase my answers",
      },
      consent: "I agree that 4TUNHub and MKV Academy, who run Cohort 0 together, keep these details to review my application and may tell me about their future sessions.",
      privacy: "Read the privacy note",
      submit: "Send my application",
      submitting: "Sending…",
      emailInstead: "Send it by email",
      errors: {
        required: "This field is required.",
        emailInvalid: "Enter a valid email address.",
        whatsappInvalid: "Enter a WhatsApp number with its country code, e.g. +237 6XX XX XX XX.",
        choose: "Please choose one.",
        tooShort: "Please add a little more: two or three sentences.",
        tooLong: "That's a bit long. Please shorten it.",
        consent: "Please tick the box to continue.",
        proofMissing: "Add this screenshot.",
        proofType: "Use a JPG, PNG or WebP image.",
        proofTooLarge: "This image is too large. A screenshot works better than a photo of the screen.",
        proofUnreadable: "This image could not be read. Try a JPG or PNG screenshot.",
        closed: "Applications for Cohort 0 are closed.",
        rateLimited: "Too many submissions from this connection. Please wait a moment and try again.",
        offline: "The connection dropped, so your application may not have been sent. Your answers are still here: check your connection and send it again.",
        failed: "Something went wrong sending your application. Please try again, or send it by email.",
        unavailable:
          "Our application service isn't switched on yet, so this didn't send. Your answers are kept: send them by email instead.",
      } as Record<string, string>,
    },
    /**
     * The "send the screenshots" page. It exists because a mailto: link
     * opens nothing on a phone with no mail client, and because an empty
     * message tells nobody what counts as proof.
     */
    screenshots: {
      back: "Cohort 0",
      eyebrow: "One step left",
      title: "Send your four screenshots.",
      intro:
        "Your application is in. It cannot be selected until we can see that you follow 4TUNHub and MKV Academy, on LinkedIn and on YouTube. Four screenshots, about two minutes.",
      shots: {
        hubLinkedin: {
          title: "4TUNHub on LinkedIn",
          desc: "The 4TUNHub company page showing Following rather than Follow. Your own profile picture or name in the corner is what makes it yours.",
          cta: "Open 4TUNHub on LinkedIn",
        },
        hubYoutube: {
          title: "4TUNHub on YouTube",
          desc: "The 4TUNHUB channel showing Subscribed, signed in, with your account visible.",
          cta: "Open 4TUNHub on YouTube",
        },
        mkvLinkedin: {
          title: "MKV Academy on LinkedIn",
          desc: "The MKV Academy page showing Following rather than Follow, with your profile visible.",
          cta: "Open MKV Academy on LinkedIn",
        },
        mkvYoutube: {
          title: "MKV Academy on YouTube",
          desc: "MKV Academy's channel showing Subscribed, signed in, with your account visible.",
          cta: "Open MKV Academy on YouTube",
        },
      },
      send: {
        title: "All four to one address.",
        body:
          "Attach the four images and send. The subject and the text are already written \u2014 put the name you applied with in the message, and nothing else is needed.",
        cta: "Write the email",
      },
      mailSubject: "Screenshots",
      mailBody:
        "Name I applied with:\n\nAttached:\n1. My LinkedIn follow of 4TUNHub\n2. My YouTube subscription to 4TUNHUB\n3. My LinkedIn follow of MKV Academy\n4. My YouTube subscription to MKV Academy\n",
      notes: [
        {
          title: "All four, or none counts",
          body: "Selection only looks at applications whose four screenshots have arrived. Missing one is the same as missing all of them.",
        },
        {
          title: "By 11 October",
          body: "The same deadline as the application itself. Screenshots that arrive after it cannot be counted, because selection will already be under way.",
        },
        {
          title: "Use your own name",
          body: "Send them under the name you applied with. We match every screenshot to an application by hand, and an address we do not recognise is one we cannot place.",
        },
        {
          title: "If you cannot send them",
          body: "Write to us anyway and say why. We would rather sort it out than lose someone over a screenshot.",
        },
      ],
      notApplied: "Haven't applied yet? Start there",
    },

    success: {
      title: "Application received.",
      body: "Thank you: your details and your four screenshots are in. Seats are given out as applications come in, and we reply to every applicant by Friday 16 October, by email and on WhatsApp.",
      reference: "Your reference",
      receipt: "A copy is on its way to your inbox. If you write to us, keep this reference in the subject.",
      noReceipt: "Keep this reference. If you write to us, put it in the subject.",
    },
    /** The automatic receipt. {name} and {ref} are filled in by the server. */
    receipt: {
      subject: "Your application to 4TUNHub Cohort 0 · {ref}",
      body: "Dear {name},\n\nThank you for applying to 4TUNHub Cohort 0. We have your application and your four screenshots.\n\nYour reference is {ref}. If you need to write to us, simply reply to this email so it stays with your application.\n\nWe reply to every applicant by Friday 16 October.\n\nWarm regards,\nDonfack Fortune\n4TUNHub",
    },
    instructor: {
      eyebrow: "Who teaches",
      coEyebrow: "Co-instructor · MKV Academy",
      coBody: "Certified SOLIDWORKS Expert and co-founder of MKV Academy, which publishes technical e-books and courses for engineers. He shares the teaching of Cohort 0 and the guidance on its practical work.",
      coCta: "Visit MKV Academy",
      title: "Donfack Fortune",
      body: "Mechanical engineer and state-accredited educator: CSWP-certified and a CSWE candidate. He has taught more than 300 students.",
      cta: "Read his story",
    },
  },

  waitlist: {
    eyebrow: "Waitlist",
    title: "Be told when it opens.",
    subtitle:
      "Most of the 4TUNHub ecosystem is still being built. Choose what you want to hear about and we'll write when it's ready — not before.",

    openNow: {
      badge: "Open now",
      title: "CSWA Bootcamp · Cohort 0 is taking applications.",
      body: "Free, 20 seats, eight live evenings from 21 October. Don't wait for a list — apply.",
      cta: "Apply for a seat",
    },

    insteadCta: "Rather talk to a person? Write to us",

    success: {
      title: "You're on the list.",
      body: "You'll hear from us when there's something real to open — and nothing in between.",
    },

    form: {
      tracksLabel: "What should we tell you about?",
      tracksHint: "Pick as many as you like. We only email about what you tick here.",
      tracks: {
        lab: {
          title: "Engineering Thinking: new lessons",
          desc: "The next free lessons on the guided path, GD&T and SOLIDWORKS. No account: they run in your browser.",
          when: "No date yet",
        },
        academy: {
          title: "Academy courses",
          desc: "The CSWA bootcamp, and the GD&T and technical-drawing course. Dates are announced once they are fixed.",
          when: "Dates to come",
        },
        lsdyna: {
          title: "YouTube videos",
          desc: "Each new LS-DYNA tutorial on the @4TUNHUB channel, with the keyword decks and model files to follow along.",
          when: "Running now",
        },
        rem: {
          title: "REM — the engineering review",
          desc: "Renewable Energy Mall: one written engineering episode at a time, on energy systems that have to work where the grid doesn't.",
          when: "Running now",
        },
        products: {
          title: "Tools we're building",
          desc: "The AI tutor for the Cameroonian engineering curriculum, the mechanical-design assistant, and the digital-twin work behind them.",
          when: "No date yet",
        },
      } as Record<string, { title: string; desc: string; when: string }>,
      email: { label: "Email", placeholder: "you@example.com" },
      name: {
        label: "Name",
        placeholder: "Jane Doe",
        hint: "Optional — it just lets us write to you by name.",
      },
      submit: "Join the waitlist",
      submitting: "Adding you…",
      emailInstead: "Send it by email instead",
      promise:
        "One address, nothing else. No newsletter you didn't choose, no sharing with anyone. To leave the list, reply “stop” to any email we send you.",
      privacy: "Read the privacy note",
      errors: {
        required: "This field is required.",
        emailInvalid: "Enter a valid email address.",
        tracksRequired: "Choose at least one thing to hear about.",
        rateLimited: "Too many attempts. Please try again in a few minutes.",
        offline: "The connection dropped, so you may not be on the list yet. Check your connection and try again.",
        failed: "Something went wrong adding you to the list. Please try again, or email us directly.",
        unavailable: "The list isn't reachable right now. Email us and we'll add you by hand.",
      } as Record<string, string>,
    },

    /**
     * The one-field version, dropped at the foot of the pages people
     * actually land on. Same list, same server action, same promise — it
     * just doesn't ask anyone to walk to a page called "waitlist" first.
     * Each heading must name the one track that block signs you up for.
     */
    inline: {
      label: "Email address",
      placeholder: "you@example.com",
      submit: "Keep me posted",
      submitting: "Adding you…",
      done: "You're on the list. We'll write when it opens.",
      promise: "One address. Reply “stop” to any email to leave.",
      privacy: "Privacy",
      more: "Hear about the rest",
      bands: {
        academy: {
          title: "Hear when a course opens.",
          body: "Leave an address and you'll know the day a course opens — the CSWA bootcamp, or the GD&T course. One email, nothing in between.",
        },
        cohort: {
          title: "Twenty seats. If you don't get one, don't disappear.",
          body: "Leave your address and this list hears first about what comes next. One email, nothing in between.",
        },
        lsdyna: {
          title: "The next episode, with its files.",
          body: "One email when a new LS-DYNA tutorial goes up, with the link to its files. Nothing else.",
        },
        rem: {
          title: "The REM, the day an episode lands.",
          body: "One written engineering episode at a time, on energy systems that have to work where the grid doesn't. No digest, no filler.",
        },
      },
      footer: {
        title: "Be told when something opens.",
        body: "Course dates and cohort openings — one email when there's a seat to take.",
      },
    },
  },

  privacy: {
    title: "Privacy",
    updated: "Last updated 12 December 2026",
    intro:
      "This site collects personal details only when you send them through a form, and stores almost nothing in your browser. This note says what we keep, why, for how long, and how to have it removed.",
    sections: [
      {
        title: "What we collect",
        body: "The contact form asks for your name, your email and your message. A cohort application also asks for your WhatsApp number, your SolidWorks version, why you want a seat, and four screenshots of your follows. Cohort 0 applicants also gave us their LinkedIn profile and their school or employer. The waitlist asks for an email address, a name if you care to give one, and which subjects you want to hear about. The YouTube videos asks for an email address before its files download: it joins the same list, for new episodes only. If you pay for a seat, Fapshi handles the payment: we see your name, the Mobile Money number that paid, the amount, the date and the payment reference, never your PIN.",
      },
      {
        title: "Why",
        body: "To reply to you. For applications, also to select the cohort and to run it: the weekly exercises happen in a WhatsApp group of accepted participants. For the waitlist, to write to you when the thing you asked about opens — and about nothing else. To leave the list, reply “stop” to any email we send you, or write to the address below: we take you off the day we read it.",
      },
      {
        title: "Where it goes",
        body: "Five companies handle any of it, and only to do a job we asked them to do: Resend delivers form submissions to our inbox, which is a Gmail account run by Google, Netlify hosts the site and keeps ordinary server logs, Fapshi processes payments for paid seats under its own privacy terms, and — only if you allow it — Umami counts anonymous visits. The YouTube videos's videos, and the recorded sessions on the Academy page, play from YouTube, which is contacted only when you press play or open a session. A Cohort 0 application is also seen by MKV Academy, which runs the cohort with us; both of us may write to you about later sessions and workshops, and either will stop if you ask. Beyond that we do not sell or share your details, and we never add you to a mailing list without asking.",
      },
      {
        title: "Outside Cameroon",
        body: "Fapshi is Cameroonian. Resend, Google, Netlify and Umami are not: what they handle is kept outside Cameroon, in the United States for Resend. So when you send us a form, your details leave the country. In Cameroon, personal data is protected by Law No. 2024/017 of 23 December 2024.",
      },
      {
        title: "How long we keep it",
        body: "Applications that are not selected are deleted within three months. Participants' details are kept while the cohort runs and for twelve months after it, unless you ask us to delete them sooner. Payment records are the exception: we keep them for ten years, as OHADA accounting rules require, and use them for nothing else.",
      },
      {
        title: "Cookies",
        body: "None. Not an advertising cookie, not an analytics cookie, not one of our own. The full list of what is stored in your browser, all of which stays on your device, is at the bottom of this page, with the switch that controls the one optional thing we do.",
      },
      {
        title: "Your rights",
        body: "Ask us at any time to see, correct, delete or export what we hold about you, or to object to our holding it. Write to the address below; we answer within thirty days, and there is no charge.",
      },
      {
        title: "Who is responsible",
        body: "4TUNHub, Dschang, Cameroon. Donfack Fortune decides what is collected and answers for it personally. If you are in the European Union or the United Kingdom and you believe we have handled your details wrongly, you may also complain to your national data protection authority.",
      },
      {
        title: "If you are under 18",
        body: "Some of what we teach is taught to secondary-school students. If you are under 18, ask a parent or guardian before sending us your name, email or WhatsApp number — and if something was sent without that, tell us and we will delete it.",
      },
    ],
    storage: {
      title: "Cookies and storage",
      intro:
        "This site sets no cookies — not one, not even our own. The items below are kept in your browser and never leave your device, and one thing is counted, only if you allow it. That is the entire list.",
      columns: {
        what: "What",
        why: "Why",
        kept: "Where it is kept",
        refuse: "Can you refuse it?",
      },
      rows: [
        {
          what: "Your answer to this question",
          key: "4tun.consent",
          why: "Remembers whether you accepted or declined, so you are not asked again on every page.",
          kept: "Your browser, on this device. It is never sent anywhere.",
          refuse: "Without it we would have to ask the same question on every page. Clearing your browser data removes it.",
        },
        {
          what: "YouTube videos",
          key: "4tun.library",
          why: "Remembers that you already gave an address for the videos' files, so every episode's files stay open without asking again.",
          kept: "Your browser, on this device. It is never sent anywhere.",
          refuse: "It only exists once you ask for the files. Clearing your browser data removes it.",
        },
        {
          what: "Your place on the guided path",
          key: "4tun.path",
          why: "Remembers which lessons of Engineering Thinking you finished, which checks you passed, the page you were on, the days you worked, the stamps you were shown and the XP you earned, with the day you earned it, so it picks up where you stopped and can count your streak.",
          kept: "Your browser, on this device. It is never sent anywhere.",
          refuse: "It only exists once you open a lesson or a challenge, or answer a question. “Start over” on that page, or clearing your browser data, removes its contents.",
        },
        {
          what: "Your practice challenges",
          key: "4tun.practice",
          why: "Remembers the numbers each challenge gave you, your answers and which challenges you cleared, so they are there when you come back.",
          kept: "Your browser, on this device. It is never sent anywhere.",
          refuse: "It only exists once you open a challenge. Clearing your browser data removes it.",
        },
        {
          what: "The tour offer, once dealt with",
          key: "4tun.tour",
          why: "Counts how many times you said no to the video tour offered on the home page, so the question stops after the fifth.",
          kept: "Your browser, on this device. It is never sent anywhere.",
          refuse: "It only exists once you say no. Clearing your browser data removes it.",
        },
        {
          what: "That you joined the list",
          key: "4tun.joined",
          why: "Remembers that you left your address, so the sign-up boxes stop asking for it. It holds a yes, not the address.",
          kept: "Your browser, on this device. It is never sent anywhere.",
          refuse: "It only exists once you join. Clearing your browser data removes it.",
        },
        {
          what: "A cohort application you have started",
          key: "4tun.apply",
          why: "Keeps your name, email, WhatsApp number, SolidWorks version and reason for applying, so a dropped connection does not cost you your answers. The screenshots are not kept.",
          kept: "Your browser, on this device, until you send the application. After 14 days it is deleted the next time you open the form.",
          refuse: "Press “Erase my answers” on the form. Do that on a shared computer.",
        },
        {
          what: "Interface sounds",
          key: "4tun.sound",
          why: "Remembers whether you turned the sounds on or off.",
          kept: "Your browser, on this device. It is never sent anywhere.",
          refuse: "It only exists once you press the sound button. Clearing your browser data removes it.",
        },
        {
          what: "Anonymous visit counting",
          key: "Umami — no cookie, nothing stored on your device",
          why: "Which pages are read, from which country, on what kind of device and which site sent you — plus four events: a waitlist signup, an application, a message sent, a library file downloaded.",
          kept: "On the analytics provider's servers, as counts. No name, no address, nothing that identifies a person.",
          refuse: "Yes. It does not run at all until you accept, and you can switch it off here at any time.",
        },
      ],
      control: {
        label: "Privacy choices",
        categories: {
          analytics: {
            name: "Anonymous visit counting",
            desc: "Lets us see which pages are read and which channels bring engineers here. No cookie, no profile, nothing that identifies you.",
          },
          embeds: {
            name: "Embedded media",
            desc: "Video players and booking widgets loaded from other companies. The only one here is the YouTube player, used for our tutorials, recorded sessions and site tour, and it stays unloaded until you press play, so there is nothing to switch on or off.",
          },
        },
        allow: "Allow",
        refuse: "Refuse",
        chosenOn: "You chose this on",
        notChosen: "You have not answered yet, so nothing optional is running.",
        gpc: "Your browser is sending a Global Privacy Control signal. We treat that as a refusal: everything optional is off, and you will not be asked again.",
      },
    },
    contact: "Write to",
  },

  terms: {
    title: "Terms of use",
    updated: "Last updated 12 December 2026",
    intro:
      "The rules of this site and of the training we run. Written plainly, because terms nobody reads protect nobody.",
    sections: [
      {
        title: "Who we are",
        body: "4TUNHub is an engineering organisation based in Dschang, Cameroon, founded and run by Donfack Fortune. Writing to the address at the foot of this page reaches a person, not a queue.",
      },
      {
        title: "What this site is",
        body: "Information about our engineering services, our training and our projects, plus forms for contacting us, applying for a cohort and joining a waiting list. Nothing here is engineering advice to build from without an engagement: the projects describe work done under conditions that were ours, not yours.",
      },
      {
        title: "A Cohort 0 seat",
        body: "Seats are free and given by selection, not by order of arrival. A seat asks three things in return: attend at least 6 of the 8 sessions, hand in the weekly exercise, and sit the final mock exam, share your score and record a short video about it. Miss them and the seat passes to the waiting list \u2014 that is the whole of it, and there is nothing to pay at any point.",
      },
      {
        title: "Paying for a seat",
        body: "No paid training is on sale yet. When it is, it will be sold at the price shown on its page at the moment you pay, in CFA francs. Payment will be by MTN Mobile Money or Orange Money through Fapshi, a Cameroonian payment provider; we do not take cards yet. The seller is Donfack Fortune, trading as 4TUNHub in a personal capacity: 4TUNHub is not yet a registered company. Your seat is confirmed when we have matched your payment to your application and written to you, normally within two working days.",
      },
      {
        title: "Refunds",
        body: "You have 15 days from the day you pay to change your mind, without giving a reason, and we refund the full amount. There is one limit: once you have attended two live sessions, the full refund no longer applies, even within the 15 days. After the 15 days, we refund half until the second live session, and nothing from that session on. To ask, write to the address at the foot of this page. If we cancel or postpone a cohort, you choose: the full amount back, or a seat in the next one. Refunds go back by Mobile Money to the number that paid, within 7 days of your request.",
      },
      {
        title: "Pay only through this site",
        body: "When paid places open, we will take payment only through the payment link on this site, which opens a Fapshi page. We never ask you to send money to a personal Mobile Money number, by WhatsApp message, or to anyone who contacts you saying they are us. If someone does, do not pay, and tell us.",
      },
      {
        title: "The sessions are recorded",
        body: "Every live session is recorded so that anyone who misses one can catch up. Your name, your voice and anything you share on screen may be in that recording, and recordings may be published or reused in our teaching. If you would rather not appear, keep your camera off and say so in the group: we will not press you, and it costs you nothing in the cohort.",
      },
      {
        title: "The exam voucher",
        body: "Everyone who completes the cohort as described above receives a CSWA exam voucher at no cost. If our supply of vouchers changes or fails for reasons outside our control, we will say so publicly and immediately \u2014 and we will not have taken your money for it. Sitting the exam, and passing it, remains yours to do: we prepare you for it and promise nothing about the result.",
      },
      {
        title: "What you send us",
        body: "Send only what is yours to send: not an employer's work, a client's or a classmate's, without their permission. By giving a testimonial you allow us to publish it with your name, your role and, if you provide one, your photograph or video. Ask us to take it down at any time and we will, including from pages already published.",
      },
      {
        title: "What is ours",
        body: "The text, images, project write-ups, course material and exercises on this site belong to 4TUNHub or to the people credited. Read them, quote them with a link, share them with a colleague. Do not resell them, republish them as your own, or teach a paid course from them without asking first \u2014 the answer is often yes.",
      },
      {
        title: "Not affiliated, and a word about names",
        body: "SOLIDWORKS and CSWA are trademarks of Dassault Syst\u00e8mes. 4TUNHub is not part of Dassault Syst\u00e8mes, is not endorsed by them, and does not award their certifications: we prepare people to sit the exam, which they take with the certifying body. Cohort 0 is taught in partnership with MKV Academy.",
      },
      {
        title: "Other people's sites",
        body: "Links leave for LinkedIn, YouTube, WhatsApp, Bevy, GrabCAD and Medium, among others. What happens there is governed by their terms, not ours.",
      },
      {
        title: "What we do not promise",
        body: "The site is provided as it is. We keep it running and correct what we find, but we do not promise it is available at every moment or free of every error. Free training is given in good faith and carries no warranty. Paid training follows the sections on paying and refunds above; other paid work is governed by the contract signed for it, not by this page.",
      },
      {
        title: "Changes, and the law that applies",
        body: "These terms may change as the ecosystem grows. The date above says when they last did, and a change is never applied backwards to a cohort already running. Cameroonian law applies, and we would far rather settle anything by writing to each other first.",
      },
    ],
    contact: "Questions about any of this \u2014 write to",
  },

  /** The narrated tour offered on the home page. */
  tour: {
    label: "A tour of the site",
    question: "Would you like a free tour?",
    body: "A 75-second tour of what we do and how to use the platform.",
    note: "With sound · plays from YouTube",
    yes: "Yes, show me",
    no: "No, thanks",
    close: "Close",
  },

  stub: {
    badge: "In progress",
    beingBuilt: "This part of the ecosystem is being built.",
    intro:
      "It's part of the 4TUNHub roadmap and opens as soon as it's ready. In the meantime, let's talk about your project.",
    whatsComing: "What's coming here",
    workWithUs: "Work with us",
    backHome: "Back to home",
  },

  footer: {
    trustEyebrow: "The engineering behind 4TUNHub",
    founderLine:
      "Founded by Donfack Fortune — a mechanical engineer who has worked across Cameroon's railway, energy and engineering-education sectors.",
    meetFounder: "Meet the founder",
    affiliations: "Affiliations",
    affiliationsNote: "Founder affiliations — not corporate partnerships.",
    partners: "Partners",
    partnersNote: "Partners of 4TUNHub.",
    newTab: "opens in a new tab",
    blurb:
      "Mechanical design, simulation and engineering training, for engineers, students and companies.",
    groups: {
      ecosystem: "Ecosystem",
      company: "Company",
      resources: "Resources",
    },
    rights: "All rights reserved.",
    motto: "Engineering · Education · Innovation",
    /** The direct-contact column. */
    reach: "Reach us",
    whatsapp: "WhatsApp community",
    backToTop: "Back to top",
  },
};

export type Dictionary = typeof en;
export default en;
