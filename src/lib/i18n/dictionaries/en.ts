/**
 * English dictionary — the SOURCE of truth for copy shape.
 * `type Dictionary = typeof en` drives every other locale, so a
 * missing/renamed key in another language is a compile error.
 */

/** One product of the catalog (src/lib/catalog.ts), in words. */
type CatalogCopy = {
  name: string;
  lead: string;
  /** A warning or status that must be read with the price. */
  note?: string;
  /** What each picture shows, in the order of `pictures`. */
  pictures: string[];
  /** What the pack will hold. A draft until the owner fixes the content. */
  files: { name: string; format: string; free: boolean }[];
  programs: string[];
  figures: { label: string; value: string }[];
};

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
    catalog: "Catalog",
    careers: "Careers",
    contact: "Contact",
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
      academy: "Free lessons, SOLIDWORKS sessions, books and videos.",
      youtube: "YouTube tutorials",
      youtubeDesc: "Free LS-DYNA and simulation lessons on the 4TUNHUB channel.",
      rem: "The REM newsletter",
      remDesc: "Renewable-energy analysis, one written episode at a time.",
      aboutOrg: "About 4TUNHub",
      aboutOrgDesc: "What we do, how we work, and who started it.",
      founder: "The founder",
      founderDesc: "Donfack Fortune: machine design, simulation and teaching.",
      camrail: "CAMRAIL story",
      camrailDesc: "His work on locomotive brakes and compressors at Cameroon's national railway.",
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


  /** Asked once, on arrival, before anything else (components/Agreement.tsx). */
  consent: {
    title: "Before you start",
    intro: "This is what we do with your information. Please read it and choose.",
    points: [
      "Your lessons and progress stay on your device. They are not sent to us.",
      "When you send a form, we receive what you write, such as your name, your email and your message. We use it only to answer you, or to send you the news you asked for.",
      "Companies outside Cameroon carry it for us: Resend, Google and Netlify.",
      "You can ask us at any time to show, correct or delete it. It is free.",
      "If you are under 18, a parent or guardian must agree too.",
    ],
    /** Good to know, not part of the question above: it needs no answer. */
    packs: "Our machine packs are study packs: files to learn how a machine is designed, the same for everyone.",
    terms: "Read the terms",
    count: "Also count my visits, without my name (optional)",
    refuse: "If you do not agree, you can still read and learn, but our forms stay closed.",
    accept: "I agree",
    decline: "I do not agree",
    more: "Read the privacy page",
  },

  home: {
    title: "We design machines. And teach you how.",
    subtitle:
      "Mechanical design, FEA simulation and hands-on CAD training from Dschang, Cameroon. The lessons follow a machine we designed.",

    primaryCta: "Work with us",
    secondaryCta: "Explore services",
    learnMore: "Learn more",
    /** Beside the WhatsApp button, so it names where it goes. */
    communityMore: "About the community",

    /** The machine school; its title and its button are in `academy.school`. */
    academyBody: "The machine school: {n} short lessons and {m} proofs on a pedal-power phone charger. Free, no account.",

    /** The small section that presents the catalog. No price, no file list here. */
    catalog: {
      eyebrow: "Catalog",
      title: "Our machines, as files to study.",
      body: "See our machines in 3D and what a pack will hold.",
      cta: "See the catalog",
    },

    doEyebrow: "What we do",
    doTitle: "Four ways the ecosystem creates value.",
    doIntro:
      "Each is a working part of 4TUNHub today — not a promise. Explore the one you need.",

    pillars: {
      community:
        "Engineers and students learning together, in an open WhatsApp group.",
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
      title: "Machines that were built.",
      intro:
        "A few of the projects behind 4TUNHub. Each page says what was built, what was tested and what was not.",
      viewAll: "See all projects",
    },

    outlook: {
      eyebrow: "On the way",
      title: "The ecosystem keeps growing.",
      intro:
        "New parts of 4TUNHub open as they're ready — no redesign, just more value.",
      items: [
        { key: "resources", title: "Resources", desc: "E-books, templates and engineering references." },
        { key: "community", title: "Community", desc: "A place for engineers and students to build together. The group is already open." },
      ],
    },

    heroCaption: "CFD · pressure distribution",

    partner: "Partner of 4TUNHub",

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

    conversion: {
      title: "Have an engineering problem worth solving?",
      subtitle:
        "Start a project with 4TUNHub — from mechanical design and simulation to energy systems and training.",
      primaryCta: "Start a project",
      secondaryCta: "Explore services",
    },
  },

  projects: {
    title: "The machines we design.",
    intro: "Each page shows the problem, the design, and how far it got: calculated, drawn, built, tested.",
    see: "See the project",
    /** Short names, for the list only. */
    names: {
      "pedal-power-charger": "Pedal-power phone charger",
      "helical-gear-reducer": "Helical gear reducer",
      "beans-unwrapping-machine": "Beans unwrapping machine",
      "locomotive-braking-analysis": "Locomotive brake triangles",
      "banana-pseudostem-shredder": "Banana stem shredder",
      "motorised-wheelbarrow": "Motorised wheelbarrow",
      "fsae-race-car": "Race car design, in progress",
    } as Record<string, string>,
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
      ctaBody: "Tell us what you're building. We'll tell you how we'd approach it.",
      cta: "Discuss a project",
      visualNote: "Project photography coming soon",
      zoom: "View full size",
      close: "Close",
      explode: "See the parts",
      renderedNote: "3D rendering",
      plansTitle: "The drawings",
      plansHint: "A blurred preview. To see the drawings, write to me.",
      plansBadge: "Write to see",
      engineer: "By",
    },
    /** The machine page. */
    machine: {
      nav: "Sections of this page",
      sections: { problem: "Problem", parts: "Parts", approach: "Approach", film: "Film", result: "Result", documents: "Documents" },
      getFiles: "Get the files",
      /** No pack in the catalog: the files are a question, by message. */
      ask: "Ask about it",
      modelSoon: "3D model: coming soon",
      filmSoon: "The film is coming soon.",
      watchFilm: "Watch the film",
      partsTitle: "Part by part",
      stepsTitle: "How far it got",
      steps: ["3D model", "Calculations", "Drawings", "Built", "Tested"],
      stepStates: { yes: "done", part: "partly done", no: "not done" },
      seePack: "See the pack",
      next: "Next project",
    },
    items: {
      "fsae-race-car": {
        title: "Race car design, in progress",
        outcome:
          "A virtual race car, designed step by step on the Formula SAE rules. The steel frame is drawn; the rest is in progress.",
        lead: "A race car on the computer only, designed step by step on the Formula SAE rules.",
        state: ["Design in progress.", "Virtual only, not built."],
        headlines: [
          "A race car, on the computer only.",
          "One part at a time, starting with the frame.",
          "The frame is drawn. The rest is in progress.",
        ],
        facts: [
          { label: "Status", value: "In progress" },
          { label: "Drawn so far", value: "Steel tube frame" },
          { label: "Rules used", value: "Formula SAE 2027" },
          { label: "Built", value: "No, virtual only" },
        ],
        problem:
          "Design a car to the Formula SAE rules, as a 3D model and calculations. It is an exercise in design: there is no plan to build it.",
        approach:
          "The work starts from an existing chassis model, used as a reference and changed step by step. The tubes are compared with the 2027 rules. Not every part is ours: the pedal box is a 3D model by Phil Jordan, published on GrabCAD, used for its size and its place.",
        results:
          "The frame is drawn, and we compared it with the rules ourselves: no official has reviewed it. The steering, the fuel tank and the firewall, among others, are still to be drawn. Nothing has been built or tested. Formula SAE is a trademark of SAE International, which has no link with this project.",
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
        state: ["Built in 2025.", "Tested in the laboratory."],
        facts: [
          { label: "Cutter", value: "1 disc" },
          { label: "Drive", value: "Belt" },
          { label: "Tested on", value: "Real pseudostem" },
          { label: "Where", value: "University of Douala" },
        ],
        machine: {
          factsTitle: "The prototype",
          parts: [
            { name: "Shredding chamber", value: "It holds the blade disc" },
            { name: "Driven pulley", value: "It turns the disc shaft" },
            { name: "Belt", value: "Flexible drive, little maintenance" },
            { name: "Electric motor", value: "At the foot of the frame" },
            { name: "Collecting box", value: "The shredded stem falls here" },
          ],
          steps: ["Made in SolidWorks", "Shaft, blades, bearings, frame", "A2 sheets and parts list", "One prototype", "In the laboratory, on real stem"],
          files: [
            { name: "Drawings", value: "A2 sheets" },
            { name: "Parts list", value: "Complete" },
            { name: "Kinematic scheme", value: "On this page" },
          ],
        },
        problem:
          "Cameroon is a leading banana producer, yet the fibrous pseudostem left after harvest is routinely burned or dumped — lost biomass and needless waste. The shredding equipment on offer is either imported at high cost or built for conditions that don't match local realities. What was needed was a machine designed from the ground up to be built with locally available materials and tooling.",
        approach:
          "I supervised the project alongside Dr. Betene Achille at the University of Douala, guiding students from constraint analysis to prototype. We chose a mono-disc, belt-driven architecture for simplified construction, flexible power transmission, a compact footprint and low maintenance, then sized it rigorously — shaft dimensioning, blade geometry, bearing selection and frame rigidity — to handle real pseudostem.",
        results:
          "The machine was validated in laboratory trials that confirmed its shredding effectiveness on actual pseudostem, and fully documented — bill of materials, A2 drawings and kinematic scheme — for local manufacture and replication. It proved that high-impact agricultural machinery doesn't need industrial tools or imported parts, only rigorous engineering applied to accessible means.",
        ctaTitle: "Questions about this machine?",
        ctaBody:
          "This was a university project, so the 2D drawings are not published here. If you have a question, write to me directly.",
        cta: "Write to me",
      },
      "locomotive-braking-analysis": {
        title: "Reverse engineering of train braking systems",
        outcome:
          "Brake triangles reproduced locally for CC2200 and CC3300-AC locomotives at CAMRAIL — reverse-engineered from worn originals.",
        lead: "Brake triangles for CC2200 and CC3300-\u2060AC locomotives, remade locally from worn originals.",
        state: ["Built in 2023.", "One ran the full Douala\u2060–\u2060Yaoundé route."],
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
          "I did this work at CAMRAIL, Cameroon's railway company, in 2023, during my internship for my master's degree. For the CC2200 and CC3300-AC locomotives, the original brake triangles were no longer on the market. A team of four was tasked with reproducing two functional units from locally available materials and tooling, matching the originals closely enough to drop straight into service, while transitioning from SMAW to MIG-MAG welding for higher structural standards.",
        approach:
          "My responsibility was every detailed 2D drawing and 3D model — holding dimensions and tolerances within manufacturable limits while guaranteeing compatibility with the original interfaces. For the CC3300 we used bent-and-cut UPN profiles with end caps to reach the right mass and diameter; for the CC3300-AC, rectangular iron bars machined into circular forms. Throughout, traditional reverse engineering — calipers, tapes, geometric analysis, tolerance verification — iterating closely with the machinists so what was drawn was actually buildable with the machines on hand.",
        results:
          "Both brake triangles were manufactured, assembled and validated — the CC3300-AC unit completed the full Douala–Yaoundé route under real operating conditions. The lasting lesson was about the limits of design-office thinking: tolerances that assumed unavailable workshop capabilities cost rework, and consulting the manufacturer before finalising dimensions resolved it fast. The designer and the manufacturer aren't opponents in a tolerance negotiation — they're collaborators on the same problem.",
      },
      "motorised-wheelbarrow": {
        title: "Motorised wheelbarrow",
        outcome: "A motorised wheelbarrow built by hand in three weeks in 2024, with a reconditioned petrol scooter engine. Then checked part by part and redesigned in 3D.",
        lead: "Built by hand in 2024 with a reconditioned petrol scooter engine. Then redesigned in 3D.",
        headlines: [
          "A manual wheelbarrow tires people fast.",
          "Built by hand first. Checked part by part after.",
          "Redesigned and drawn. The next step is to build it.",
        ],
        state: [
          "Built in 2024.",
          "The new version is in 3D, not built yet.",
        ],
        facts: [
          { label: "Tray", value: "93 litres, tips to 76°" },
          { label: "Load limit, calculated", value: "145 kg" },
          { label: "Mass without the engine", value: "111 kg" },
          { label: "Status", value: "New version, not built yet" },
        ],
        machine: {
          factsTitle: "New version, design values",
          parts: [
            { name: "Handles", value: "Grips 0.93 m above the ground" },
            { name: "Tray", value: "93 litres, held by two latches" },
            { name: "Scooter engine", value: "Petrol, not modified" },
            { name: "Engine wheel", value: "It drives and brakes the machine" },
            { name: "Trolley", value: "The operator rides on it. It turns 30° to each side" },
          ],
          steps: [
            "257 parts, complete machine",
            "Three points must be settled before building",
            "28 sheets",
            "The 2024 machine only",
            "New version: not yet",
          ],
          files: [
            { name: "Drawings", value: "28 sheets, PDF and DWG" },
            { name: "3D model", value: "STEP" },
            { name: "Calculation document", value: "7 pages, PDF" },
            { name: "Parts list", value: "CSV" },
          ],
        },
        problem: "On Cameroon's building sites and farms, a manual wheelbarrow asks for heavy, constant effort. It tires workers fast and leaves out anyone with less strength in the arms and shoulders. The goal: a motorised wheelbarrow, easy to use for people from 1.5 m to 1.9 m tall, on a tight budget, and at that time with no 3D or simulation tools.",
        approach: "The first machine was made entirely by hand: weld, cut, try it, correct it. After three weeks of searching, I found a reconditioned petrol scooter engine with its wheel. Badou, who worked with me, saw that shorter users were badly served, so we used a larger wheel. Later I made a 3D model of it and checked that model part by part. In the model, the tray held 213 litres: full of damp sand, almost twice what the tyre should carry. The bar that pulls the trolley was too thin. In the new version the tray holds 93 litres, the bar and its joint are stronger, and a stop with two rollers carries the side load. The engine is held at its own fixing points and has a guard. The engine itself is not modified.",
        results: "The machine of 2024 was finished in three weeks and tried by users from 1.50 to 1.90 m tall. The photo shows it. The new version is complete in 3D, with 28 drawing sheets, and nothing touches when the tray tips or the trolley turns. It has not been built or tested yet. Three points come first: the trolley wheel hubs, the hold of the engine on its rod, and the load on the drive tyre.",
        mainCaption: "Photo: the wheelbarrow built in 2024",
        videoNote: "The new version, a 3D model. Music: “Sauropod Spotting”, Kevin MacLeod (incompetech.com), CC BY 4.0, shortened. The joint and the latches use Ganter's 3D models. Some bought parts use models from GrabCAD: the wheels by J. Ismael, the brake lever by Stephane Meunier, the switches by Glen Preuss.",
        ctaTitle: "The complete files are in the catalog.",
        ctaBody: "The files of the new version, to study it and change it. It has not been built or tested. Payment is not open yet.",
        cta: "Write to me",
      },
      "pedal-power-charger": {
        title: "Pedal-power mobile phone charger",
        outcome:
          "A bicycle that charges phones where power is unreliable: a prototype built in 2023, then a new 3D design for a normal adult bicycle.",
        lead: "A bicycle that charges phones when the power is out.",
        state: ["Built in 2023.", "New version in 3D, not built yet."],
        facts: [
          { label: "Charges", value: "2 phones" },
          { label: "Electrical output", value: "10 W" },
          { label: "Bicycle wheels", value: "26 inches" },
          { label: "Length of the base", value: "2.29", unit: "m" },
        ],
        machine: {
          factsTitle: "New 3D version, design values",
          parts: [
            { name: "Generator", value: "24 V, 100 W. The rear tyre turns it." },
            { name: "Adult bicycle", value: "26-inch wheels" },
            { name: "Cabinet", value: "Two phones charge here" },
            { name: "Chain", value: "96 links, on 38 and 14 teeth" },
            { name: "Steel base", value: "2,290 mm long" },
          ],
          steps: ["Adult version, 330 components", "Done for the adult size", "34 sheets for the adult version", "The 2023 version only", "Adult version: not yet"],
          files: [
            { name: "Drawings", value: "34 sheets, PDF and DWG" },
            { name: "3D model", value: "SOLIDWORKS 2023" },
            { name: "Build and user manual", value: "64 pages, PDF" },
            { name: "Calculations", value: "Word, Python, text" },
          ],
        },
        mainCaption: "Photo: the 2023 prototype in the workshop",
        headlines: [
          "Power cuts left students unable to charge their phones.",
          "Built once in 2023, then redrawn for an adult bicycle.",
          "A working prototype in 2023. A new design in 3D today.",
        ],
        problem:
          "Frequent power cuts at the University of Douala regularly left students unable to charge their phones. In 2023, I led a team of three at HTTTC with a hard goal: design and build a human-powered charger in three weeks for the Science & Engineering Festival, on a tight budget.",
        /** Two machines, never mixed: the 2023 one was built, the adult one is a 3D model. */
        approach:
          "The 2023 machine. We sized the stand for a 100 kg rider on a 10 kg bicycle: 1,079.1 N in total. FEA showed stress concentrations at critical joints above 800 N, so I added gussets there.\n\nThe adult version. I then redesigned the whole machine around a normal adult bicycle. From the 3D model, its mass is 95.3 kg.",
        results:
          "The photo shows the 2023 prototype, presented at the HTTTC Festival. The adult version has not been built, so its figures are design values, not measurements.",
        videoNote: "3D model of the adult version, with calculated values. The motor, the chain links, the fuse holder and the diodes use 3D models by Sachin Kumar, Nikhil Chavan, Dawson Dueck and Hieu Nguyen, on GrabCAD. Music: “Inspired”, Kevin MacLeod (incompetech.com), CC BY 4.0, shortened.",
        ctaTitle: "The complete files are in the catalog.",
        ctaBody:
          "The files of the adult version, to study it and change it. It has not been built or tested. Payment is not open yet.",
        cta: "Write to me",
      },
      "beans-unwrapping-machine": {
        title: "Beans unwrapping machine",
        outcome:
          "A machine that opens dry bean pods and blows the husks away. First built in 2023, then checked part by part and redesigned in 2026.",
        lead: "It opens dry bean pods and blows the husks away. Built in 2023, redesigned in 2026.",
        headlines: [
          "In Maroua, farmers were opening beans by hand.",
          "Three years later, I checked my own design part by part.",
          "Redesigned and drawn. The next step is to build it.",
        ],
        state: ["Built in 2023.", "The 2026 redesign is in 3D, not built yet."],
        facts: [
          { label: "Motor", value: "2.2 kW" },
          { label: "Rotor speed", value: "459 rpm" },
          { label: "Length × width × height", value: "1.67 × 1.16 × 1.45 m" },
          { label: "Status", value: "Redesign, not built yet" },
        ],
        machine: {
          factsTitle: "2026 redesign, design values",
          parts: [
            { name: "Rotor", value: "30 blades and 3 paddles, 459 rpm" },
            { name: "Cover", value: "It carries the hopper and opens on a hinge" },
            { name: "Belt guard", value: "It covers the pulleys and the belts" },
            { name: "Beans outlet", value: "The beans come out here" },
            { name: "Emergency stop", value: "With a safety switch on the cover" },
          ],
          steps: ["57 parts, complete machine", "Speeds and main sizes. The blade weld must be made stronger.", "31 sheets", "The 2023 machine only", "2026 version: not yet"],
          files: [
            { name: "Drawings", value: "31 sheets, PDF and DWG" },
            { name: "3D model", value: "STEP" },
            { name: "Calculation report", value: "4 pages, PDF" },
            { name: "Parts list", value: "CSV" },
          ],
        },
        problem:
          "In Maroua, in northern Cameroon, I watched farmers open dry beans by hand, or beat them in a bag with a pestle. It is slow, hard work. Machines for it were not available there, or cost too much for a small producer. Ours had to use materials found locally and be simple to repair. The target was a yield of more than 70%.",
        approach:
          "I worked on the first machine with Nepitimbaye, Grace and Tatsinda. In 2026 I went back to its 3D model and checked every part. Two ribs of the cover were in the way of the blades, by 23 mm. The fan shaft had no bearings. The belts had no guard in the model. The edge of the trough was 1.38 m high, too high to load with ease. In the new version, the ribs pass between the blades, the fan shaft turns in two bearings, and there is a belt guard, a cover switch and an emergency stop. The machine is 30 cm lower. The motor is larger, and the rotor turns at 459 rpm, so the blade tips move at 14.4 m/s.",
        results:
          "The new version is complete in 3D, with 31 drawing sheets. In the model, nothing touches when the rotor turns or the cover opens. The speeds and the main sizes are calculated. This version has not been built or tested yet. Two points come first: the force of the pods on the blades, and how the belt guard is fastened. The photo shows the machine of 2023.",
        videoNote:
          "The redesigned machine, in slow motion. Music: “Inspired”, Kevin MacLeod (incompetech.com), CC BY 4.0, shortened.",
        ctaTitle: "The complete files are in the catalog.",
        ctaBody:
          "The files of the 2026 redesign, to study it and change it. It has not been built or tested. Payment is not open yet.",
        cta: "Write to me",
      },
      "helical-gear-reducer": {
        title: "Reverse engineering of a helical gear reducer",
        outcome:
          "A student project I mentored: a two-stage reducer that arrived in pieces, with no drawings, rebuilt in 3D, checked and redesigned.",
        lead: "A student project I mentored: a two-stage reducer, rebuilt in 3D, checked and redesigned.",
        headlines: [
          "It arrived in pieces, with no drawings.",
          "We rebuilt it in 3D, then questioned every part.",
          "Every shaft now guided, retained, sealed and lubricated.",
        ],
        state: ["Design finished.", "Not built yet."],
        facts: [
          { label: "Stages", value: "2" },
          { label: "Drawings received", value: "None" },
          { label: "Overall ratio", value: "5.84" },
          { label: "My role", value: "Mentor" },
        ],
        machine: {
          factsTitle: "The redesigned unit",
          parts: [
            { name: "Output wheel", value: "57 teeth" },
            { name: "Ball bearings", value: "Angular contact" },
            { name: "Intermediate shaft", value: "17-tooth pinion" },
            { name: "Input shaft", value: "27-tooth pinion" },
            { name: "Intermediate wheel", value: "47 teeth" },
          ],
          steps: ["Every part modelled", "Gears, shafts, bearings, heat", "Complete set", "Not yet", "Not yet"],
          files: [
            { name: "3D model", value: "On this site" },
            { name: "Film", value: "On this page" },
            { name: "2D drawings", value: "Not published" },
            { name: "Sizing study", value: "Not published" },
          ],
        },
        problem:
          "During an internship, a student was asked to study an industrial speed reducer. It had already been taken apart, and nobody had shown how it came apart or how it went back together: no drawings, no record of the assembly order and, at first, not even the motor power. What remained was a set of parts, workshop photos and hand sketches. The internship ended with the problem still open. My job was to mentor the student towards a better version.",
        approach:
          "I guided the work as mentor, and the design is ours. We worked in steps. First, we measured the parts and modelled each one in 3D. Next, we rebuilt the assembly and worked out how each part fits. Then we audited it piece by piece: how each shaft is guided, how every part is held, how the unit is sealed and lubricated, and we recorded the defects before changing anything. After that came the sizing: gears, shafts, bearings, efficiency and oil heating. Last, we redesigned what the checks showed was weak, and drew the complete set of drawings.",
        results:
          "A redesigned two-stage reducer where every shaft is properly guided, retained, sealed and lubricated, documented with a complete drawing set, a sizing study and an animation. It is a design-stage result: the improved version has not yet been manufactured or tested. The real lesson: strong gears are not enough. How the shafts are held, sealed and lubricated decides whether a machine survives.",
        videoNote: "3D model of the redesigned reducer. Music: “Impact Moderato”, Kevin MacLeod (incompetech.com), CC BY 4.0, shortened.",
        ctaTitle: "Questions about the drawings?",
        ctaBody:
          "This was a student project I mentored, so the 2D drawings and the sizing study are not disclosed here. If you have a question about them, write to me directly.",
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
        facts: { label: string; value: string; unit?: string }[];
        /** Where the machine stands, in two short sentences. */
        state?: [string, string];
        /** The words of the machine page, in the order of `machine` in src/lib/projects.ts. */
        machine?: {
          /** Says which machine the facts describe. */
          factsTitle: string;
          parts: { name: string; value: string }[];
          steps: string[];
          files: { name: string; value: string }[];
        };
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
      "charger-white-opening": "3D model, adult version: the whole machine",
      "charger-white-exploded": "3D model, adult version: the parts moved apart",
      "charger-white-station": "3D model, adult version: the cabinet where two phones charge",
      "charger-white-plate": "3D model, adult version: the rear wheel, the generator and the base",
      "charger-white-drive": "3D model, adult version: the pedals, the chain and the roller on the tyre",
      "pedal-workshop-2023": "Photo: the 2023 prototype in the workshop",
      "charger-white-whole": "3D model, adult version: the whole machine, three-quarter view",
      "charger-white-phones": "3D model, adult version: two phones on the wooden shelf",
      "charger-white-electronics": "3D model, adult version: the electronics, seen from above without the shelf",
      "banana-2": "Cutting tests at four angles of the pendulum",
      "banana-4": "How the disc cuts the stem",
      "banana-5": "The pendulum used for the cutting tests",
      "shredder-photo": "Photo: the prototype in the workshop",
      "shredder-chamber": "Photo: the blade disc, seen through the opening of the chamber",
      "shredder-drive": "Photo: the drive side, with its pulleys, belt, bearing and motor",
      "shredder-workshop": "Photo: the prototype, seen from the front",
      "shredder-white-opening": "3D model: the whole shredder",
      "shredder-white-exploded": "3D model: the parts moved apart",
      "shredder-white-problem": "3D model: the opening where the stem goes in, and the blade disc",
      "shredder-white-whole": "3D model: the whole shredder, three-quarter view",
      "shredder-white-approach": "3D model: the drive side, with its pulleys, belt, bearing and motor",
      "wheelbarrow-5": "3D model: the whole wheelbarrow",
      "wheelbarrow-6": "3D model: the engine under the tray",
      "wheelbarrow-tray": "Photo: the tray and the frame during the build",
      "wheelbarrow-white-opening": "3D model: the whole wheelbarrow",
      "wheelbarrow-white-exploded": "3D model: the parts moved apart",
      "wheelbarrow-white-problem": "3D model: the engine and its wheel, under the tray",
      "wheelbarrow-white-whole": "3D model: the whole wheelbarrow, three-quarter view",
      "wheelbarrow-white-approach": "3D model: the frame, the tray and the handles",
      "banana-3": "How the power reaches the blade disc",
      "braking-1": "The CC3300-AC brake triangle, after the Douala–Yaoundé route",
      "beans-13": "3D model: the cover open, with the rotor inside",
      "beans-14": "3D model: the rotor, with its 30 blades and 3 paddles",
      "beans-15": "3D model: the belt drive, with the guard removed",
      "beans-hero": "Photo: the machine built in 2023, before the redesign",
      "beans-3": "Kinematic scheme of the 2023 machine",
      "beans-10": "Bench test of 2023: the load that cracks one dry pod",
      "beans-11": "3D model: the whole machine, cover closed",
      "beans-1": "The four kinds of beans met in the north of Cameroon",
      "beans-2": "How pods are opened today: by hand, or by beating",
      "reducer-1": "3D model: the redesigned unit, closed",
      "reducer-2": "3D model, cut open: input and output on one axis",
      "reducer-4": "3D model, cut open: the intermediate pinion and the output wheel",
      "reducer-11": "3D model: the redesigned unit, closed",
      "reducer-photo": "Photo: the parts as they arrived in the workshop",
      "reducer-12": "3D model: the unit open, with its two shaft lines",
      "reducer-13": "3D model: every part, laid out along its shaft",
      "reducer-14": "3D model, cut open: the two helical stages in mesh",
      "reducer-15": "3D model, cut open: the redesigned unit, with its shafts and bearings in place",
    } as Record<string, string>,
    galleries: {
      "banana-pseudostem-shredder": [
        "Laboratory trial results — shredded pseudostem output",
        "Kinematic scheme of the power transmission",
        "Shredding principle diagram",
        "Pendulum weight test — impact-energy measurement",
        "FAST functional analysis diagram",
      ],
      "locomotive-braking-analysis": [
        "The assembled brake triangle",
        "Manufactured braking shoes (CC2200)",
      ],
      "motorised-wheelbarrow": [
        "Scooter engine: exploded view",
        "First 3D model, made after the 2024 build: the whole machine",
        "First 3D model: the engine under the tray",
        "Scooter engine: carburettor parts",
        "Scooter engine: transmission parts",
      ],
      "pedal-power-charger": [
        "2023 machine: power-transmission calculations and gear-ratio optimisation",
        "2023 machine: electrical circuit diagram and component layout",
        "2023 machine: simplified CAD model prepared for FEA",
        "2023 machine: forces on the bicycle with a 100 kg rider (981 N)",
        "2023 machine: support structure, with its parts, applied loads and fixed points",
        "2023 machine: support structure, another view",
        "2023 machine: 3D model, the whole charger",
        "2023 machine: 3D model, the rear wheel on its support",
        "2023 machine: 3D model, the box where the phones charge",
        "2023 machine: rear mount assembly",
        "2023 machine: total weight on the stand, 100 kg rider and 10 kg bicycle",
      ],
      "beans-unwrapping-machine": [
        "3D model: the side where the straw and the beans come out",
        "3D model: the beans outlet",
        "3D model: the fan and its shaft",
        "3D model: the trough, its fixed rods and its grid",
        "3D model: the cover",
        "The bean varieties found around Maroua",
        "How the pods were opened before: by hand, or beaten in a bag",
        "Kinematic scheme of the first machine",
        "Key to the kinematic scheme",
        "Bench test of 2023: the load that cracks one dry pod",
      ],
    } as Record<string, string[]>,
  },

  services: {
    /** The home page's tile keeps its own line. */
    tile: "From the idea to the workshop drawing.",
    title: "Send us the part, the drawing or the idea.",
    lead: "We tell you how we would do it, and what it takes.",
    reply: "We reply within 48 hours.",
    sendTitle: "Put this in your message",
    send: [
      "A drawing, a CAD file or a photo of the part",
      "The conditions: load, environment, budget",
      "Who will build it, and where",
    ],
    cta: "Write to us",
    doTitle: "What we do with it.",
    offerings: {
      "reverse-engineering": {
        kind: "Reverse engineering",
        title: "A part you can no longer buy",
        body: "We measure the old one, draw it again, and prepare what a local workshop needs to remake it.",
      },
      "mechanical-design": {
        kind: "Mechanical design",
        title: "A machine that does not exist yet",
        body: "From your need to complete drawings: parts sized, materials chosen, made for local repair.",
      },
      simulation: {
        kind: "Simulation",
        title: "A design you are not sure about",
        body: "We calculate strength, stress or airflow before the metal is cut, and tell you where it looks weak. A calculation does not replace a test.",
      },
      "energy-consulting": {
        kind: "Energy",
        title: "A place without reliable power",
        body: "We study the energy you need and what can supply it on site.",
      },
    } as Record<string, { kind: string; title: string; body: string }>,
    getTitle: "What you get back.",
    get: [
      "Drawings and models prepared for a local workshop",
      "A written check of the design, when simulation is included",
      "Clear advice: build it, change it or stop",
    ],
    howTitle: "How it goes.",
    how: [
      { title: "We talk.", body: "What the machine must do, the budget, and who will repair it." },
      { title: "We design and check.", body: "Drawings, sizes, materials and calculations, before anything is cut." },
      { title: "We deliver.", body: "Files for the workshop, corrected with the people who build." },
    ],
    ways: "One project, long-term support, or a review of your own work: all three are possible. Each paid job starts with a written agreement: what we do, what we do not, and what must still be tested.",
  },

  contact: {
    title: "What do you need?",
    subtitle: "A machine, a part, a calculation or a class. A few sentences are enough.",
    sla: "We reply within 48 hours.",
    write: "Then write a few sentences.",

    form: {
      name: { label: "Your name", placeholder: "Jane Doe" },
      email: { label: "Email", placeholder: "you@company.com" },
      topics: {
        services: { title: "A machine or a part", body: "Design, drawing, repair part" },
        simulation: { title: "A calculation", body: "Strength, stress, airflow" },
        training: { title: "A class or training", body: "SOLIDWORKS, simulation, GD&T" },
        other: { title: "Something else", body: "Research, a partnership, a question" },
      } as Record<string, { title: string; body: string }>,
      message: {
        label: "Message",
        placeholder: "What you need, for where, and by when.",
        hint: "This form takes no files. Say what you have, and we will ask for it by email.",
      },
      submit: "Send message",
      submitting: "Sending…",
      // Error codes returned by the server action, mapped to copy here.
      errors: {
        required: "This field is required.",
        emailInvalid: "Enter a valid email address.",
        topicRequired: "Please choose a topic.",
        messageTooShort: "Please add a little more detail.",
        messageTooLong: "That's a bit too long, please shorten it.",
        consent: "First agree to the message about your information, then send this again. Your text is kept.",
        botCheck: "We could not confirm that you are not a robot, so this was not sent. Your text is kept: wait a few seconds and send it again, or send it by email.",
        rateLimited: "Too many messages from this connection. Please wait a moment and try again.",
        offline: "The connection dropped, so your message may not have been sent. Your text is still here: check your connection and send it again.",
        failed: "Something went wrong sending your message. Please try again, or email us directly.",
        unavailable:
          "Our message service isn't switched on yet, so this didn't send. Your text is kept: send it by email instead.",
      } as Record<string, string>,
      closed: { body: "You did not agree to share your information, so this form is closed.", button: "Change my answer" },
      emailInstead: "Send it by email",
    },

    success: {
      title: "Message sent.",
      body: "Thanks for writing. We'll get back to you within 48 hours.",
      again: "Send another message",
    },

    channels: {
      title: "Or directly",
      email: "Email",
      whatsapp: "WhatsApp group",
      whatsappNote: "Open to everyone",
      linkedin: "LinkedIn",
      location: "Based in",
    },
  },

  about: {
    title: "Machines, from the idea to the workshop.",
    lead: "4TUNHub is an engineering hub in Dschang, Cameroon. We design machines, check them by calculation, and teach the method.",
    primary: "Work with us",
    projectsCta: "See the projects",
    /** Four machines that were built. Order and pictures: about/page.tsx. */
    machinesLabel: "Machines that were built",
    machines: {
      "pedal-power-charger": "Phone charger with pedals",
      "beans-unwrapping-machine": "Beans machine",
      "motorised-wheelbarrow": "Motorised wheelbarrow",
      "banana-pseudostem-shredder": "Banana stem shredder",
    } as Record<string, string>,
    photos: "Real photos. Each machine has its own page.",
    doTitle: "What we do.",
    does: [
      { title: "Design", body: "Machines and parts, down to the drawings for the workshop.", cta: "Services", href: "/services" },
      { title: "Check", body: "Strength and flow, calculated before the metal is cut.", cta: "Services", href: "/services" },
      { title: "Teach", body: "CAD and simulation, step by step.", cta: "Academy", href: "/academy" },
      { title: "Research", body: "Energy and engineering questions from the field.", cta: "Research", href: "/research" },
    ],
    missionLabel: "Why we exist",
    mission: "To turn engineering knowledge into machines that can be built, repaired and taught where they are needed most.",
    howTitle: "How we work.",
    how: [
      { title: "Built for reality", body: "We design for local materials, real budgets, and the people who will repair the machine." },
      { title: "Proof first", body: "Each project page says what was built, what was tested, and what was not." },
      { title: "Pass it on", body: "Tutorials, recorded sessions and an open group. What we learn, we teach." },
    ],
    founderTitle: "Who started it.",
    founderBody: "Donfack Fortune designs machines and teaches. He holds a master's degree in mechanical engineering and two state teaching diplomas, and he worked on locomotive brakes and compressors at CAMRAIL.",
    founderCta: "Meet the founder",
    /** Also closes the founder page and the CAMRAIL page. */
    endTitle: "Have a machine to design?",
    endBody: "Tell us the problem. We reply by email.",
  },

  founderPage: {
    back: "About",
    role: "Machine design, simulation and teaching, in Dschang, Cameroon.",
    intro: "He designs machines, checks them by calculation, and teaches others to do the same.",
    contactCta: "Work with Donfack",
    resumeCta: "Download a CV",
    /** {hosted} and {cohosted} are counted from src/lib/talks.ts. */
    whatTitle: "What he does",
    what: [
      { title: "Designer", body: "Seven projects, from a locomotive brake to a gear reducer. Four of the machines were built." },
      { title: "Teacher", body: "Two state diplomas in technical teaching, and lessons given in Douala's engineering schools." },
      { title: "Organiser", body: "Public sessions with the Douala City SOLIDWORKS User Group: {hosted} organised, {cohosted} more co-hosted." },
    ],
    railTitle: "On the national railway.",
    railBody: "At CAMRAIL he worked on locomotive brakes and on the bench that tests their compressors.",
    railCta: "Read the CAMRAIL story",
    pathTitle: "The path.",
    recordTitle: "The full record.",
    record: {
      education: "Diplomas",
      certifications: "Certificates",
      talks: "Talks and sessions",
      awards: "Awards",
      places: "Where he has worked and taught",
      skills: "Software and workshop",
    },
    /** Every entry links to the event that proves it: src/lib/talks.ts. */
    talks: {
      roles: { hosted: "Organised", cohosted: "Co-hosted", spoke: "Speaker" },
      archive: "The full programme on SWUGN",
      videos: "Watch the sessions",
    },
    skillGroups: { software: "Software", technical: "Technical", workshop: "Workshop" },
    connect: "Find him online.",
  },

  community: {
    // Also used by the home page, the menu and the route placeholder.
    join: "Join the WhatsApp group",
    note: "Open group · engineers, students and makers",
    live: "Live now",
    invite: "Come build with us.",

    title: "Bring your engineering questions.",
    intro: "Our WhatsApp group is open to engineers, students and makers. Joining is free.",
    cta: "Join on WhatsApp",
    other: "Other ways to follow us",
    phone: "Other members may see your phone number.",
    group: "WhatsApp group",
    scan: "On a computer? Scan it with your phone.",
    qrAlt: "QR code that opens the WhatsApp group",

    useTitle: "What the group is for.",
    use: [
      { title: "Ask", body: "Stuck on a drawing, a calculation or a simulation? Write your question and send a picture." },
      { title: "Show", body: "Share what you are building, finished or not, and ask for precise remarks." },
      { title: "Pass it on", body: "If you know the answer, give it. Explaining is also a way to learn." },
    ],
    rule: "One rule: respect. Students, professionals and hobbyists share the same group.",

    membersTitle: "In the words of two members.",
    // In the order of `members` in src/lib/community.ts. Their sentences are printed as written.
    roles: ["Mechanical engineering student", "Accredited state educator"],

    placesTitle: "Follow our work elsewhere.",
    places: {
      youtube: { name: "YouTube", body: "LS-DYNA and LS-PrePost tutorials, step by step. In English.", action: "Watch" },
      linkedin: { name: "LinkedIn", body: "4TUNHub's page: projects and news.", action: "Follow" },
      rem: { name: "The REM", body: "Energy and engineering analysis, in long articles.", action: "Read" },
      sessions: { name: "Recorded sessions", body: "SOLIDWORKS sessions, on our Academy page.", action: "Watch" },
      swug: { name: "Douala City SOLIDWORKS User Group", body: "An independent group, with more than 490 members. Free to join.", action: "See the group" },
    },

    endTitle: "A question before you join?",
    endBody: "Write to us. We reply by email.",
    endCta: "Write to us",
  },

  academy: {
    subtitle:
      "Learn mechanical engineering on a real machine design, with short lessons, exercises, recorded SOLIDWORKS sessions and LS-DYNA videos. Free, no account.",

    // The question on the first screen; its other words are in `board`.
    kick: "4TUNHub Academy. Free, no account.",
    lead: "Answer it here. The first lesson explains it.",
    skip: "Go straight to the lessons",
    back: "Welcome back.",
    cont: "Continue the lesson",
    all: "See all the lessons",

    jump: {
      label: "On this page",
      school: { title: "Learn on a machine", body: "{n} lessons, {m} proofs" },
      lessons: { title: "Calculate a part", body: "{n} short lessons" },
      sessions: { title: "Draw in SOLIDWORKS", body: "{n} recorded sessions" },
      "ls-dyna": { title: "Simulate with LS-DYNA", body: "{n} videos" },
    },

    /** The machine school: its part of this page, and its own page. */
    school: {
      title: "Learn on one machine, part by part.",
      lead: "A charger that turns pedalling into power for two phones. It starts white. Prove that you understand a part, and it gets its colour.",
      steps: [
        { title: "Short lessons", body: "A few questions each, on the real numbers of the design." },
        { title: "Then a proof", body: "Five questions with no help. Four right, and the part is yours." },
        { title: "Your own notebook", body: "One page for each lesson, with what is still not sure." },
      ],
      cta: "Start with the charger",
      cont: "Continue with the charger",
      note: "The machine is calculated and drawn. It is not built yet.",
      alt: "The pedal-power phone charger with the parts of three stages in colour and the rest still white",
      metaTitle: "Machine school: the phone charger",
      metaDescription:
        "Learn mechanical engineering on a pedal-power phone charger: 16 short lessons and 8 proofs, from the power a phone needs to the drawing of a part. Free, no account.",
      parts: "The eight parts of the course",
      noscript: "The lessons need JavaScript. Switch it on in your browser to start.",
    },

    path: {
      title: "From a hanging load to a finished part.",
      lead: "Thirteen short lessons, then one real part to size yourself: a wall bracket. School maths and a calculator are enough.",
      bracket: "The wall bracket",
      cta: "Open the lessons",
      note: "About 40 minutes of lessons. Your progress stays on this device.",
    },

    sessions: {
      title: "Learn SOLIDWORKS in five sessions.",
      intro: "Recorded live for the Douala City SOLIDWORKS User Group, hosted by Donfack Fortune. Each one has its own guest speaker.",
      archive: "The full programme",
    },

    videos: {
      title: "Simulate with LS-DYNA.",
      intro: "Thirteen videos from our YouTube channel, in the order to take them. Each plays here, with its chapters and, when there are some, the model files.",
      count: "{n} videos",
      all: "See the {n} videos",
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
    title: "Free places to learn.",
    intro: "Courses, software and guides we chose, all free. Each link opens its owner's own page.",
    jump: "Subjects",
    gift: { title: "SOLIDWORKS, free for students", body: "One year, on a Windows PC. Parts, assemblies and drawings.", cta: "See the offer" },
    rule: "Tell us if a link has moved or an offer has ended.",
    contact: "Write to us",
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
    title: "From the first click to a result you can trust.",
    intro: "Thirteen LS-DYNA videos, in the order to take them. Files are ready to download beside most of them.",
    languageNote: "",
    subscribe: "Subscribe on YouTube",
    startHere: "Start with the first video",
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
    withFiles: "With its files",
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
    title: "Engineering Thinking",
    intro: "From a load to a part, in thirteen short lessons. One unit at a time, then a wall bracket to size yourself.",
    needs: "You need school maths and a calculator. Free, no account.",
    need: "What you need",
    able: "What you will be able to do",
    start: "Start the path",
    resume: "Continue where you stopped",
    trail: {
      unit: "Unit {n}",
      units: "Units",
      lessons: "{n} lessons",
      oneLesson: "1 lesson",
      final: "Final challenge",
      progress: "{n} of {t} done",
      states: { done: "Done", current: "Next up", open: "Started", locked: "Locked" },
      minutes: "~{m} min",
      start: "Start",
      continue: "Continue",
      lockedBody: "Finish the steps before it to open it.",
      bossLocked: "Opens when the five units are done.",
      practise: "Practise: {t}",
      bracket: {
        titleFirst: "Your bracket starts white.",
        title: "Your bracket so far.",
        body: "The lessons work on this one part. Finish a unit, and one more piece of it becomes real.",
        alt: "The practice bracket: a steel plate bolted to a post, carrying 25 kg",
        sag: "1.2 mm",
        facts: [
          ["What pulls on it?", "245 N, turning the bolts with 107,910 N·mm"],
          ["How much may the steel take?", "110 MPa: S275 steel, safety factor 2.5"],
          ["How thick must it be?", "8 mm is strong enough"],
          ["Does it bend too much?", "At 8 mm, yes. The plate becomes 12 mm"],
          ["Can a workshop make it?", "Dimensions and tolerances, ready to send"],
        ],
      },
      own: "Now size your own.",
      ownBody:
        "You get your own load, from {m0} to {m1} kg, your own arm, from {l0} to {l1} mm, and a safety factor. Eight answers take you from the load to the plate you buy.",
      ownTest: "Then you see your bracket loaded: its stress, and how far it sags.",
      openBracket: "Open the wall bracket",
      steps: "{n} steps",
      xp: "+{n} XP",
      more: "Six more problems",
      moreBody: "Open any time. Three need only a calculator, three are best with SOLIDWORKS. Each is worth 30 XP the first time you clear it.",
      moreAll: "See them all",
      machine: "Learn on a whole machine",
      machineBody: "A charger that turns pedalling into power for two phones. You learn it part by part, on the real numbers of the design.",
      machineCta: "Open the machine",
      device: "Your progress lives on this device only.",
      cleared: "Cleared",
    },
    courses: {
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
      review: "Review: XP was earned the first time",
      toWarmup: "Next: the warm-up",
    },
    // The lessons that open on a working part (components/play).
    play: {
      answer: "Your answer",
      checkLabel: "Check",
      continue: "Continue",
      right: "Right.",
      notYet: "Not yet.",
      finished: "Lesson finished",
      oneDay: "1 day in a row",
      days: "{n} days in a row",
      // Monday first.
      week: "MTWTFSS",
      full: "Read the full lesson",
      fullBody: "The formula, where it comes from, the trap to avoid and a worked example.",
      fullTitle: "Full lesson",
      fullBack: "Back to the short lesson",
      noscript: "This lesson needs JavaScript. The full lesson can be read without it.",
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
    back: "All the problems",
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

  /** The first question, the way back to a place in the lessons, and the backup. */
  board: {
    question: "An 18 kg motor hangs from a hook. How hard does it pull?",
    given: "Take g = 9.81 m/s². A calculator is enough.",
    answer: "Your answer",
    check: "Check",
    miss: "Not yet.",
    missBody: "A mass is not a force: what turns one into the other?",
    right: "Right: 18 × 9.81 = 176.6 N.",
    rightBody: "That was your first exercise.",
    start: "Start the first lesson",
    skip: "Go straight to the first lesson",
    lessonNext: "Lesson {i} of {l}.",
    lessonPart: "Lesson {i} of {l}. You stopped at part {n} of {t}.",
    part: "Part {n} of {t}",
    challenge: "Practice challenge in progress",
    allRead: "Every lesson is read",
    allReadBody: "Practise on numbers of your own.",
    continue: "Continue",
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
      confirmReset: "Erase your lessons, answers and XP on this device? A saved file is not affected.",
      reset: "Progress erased. You are starting fresh.",
    },
  },

  research: {
    /** The home page's tile keeps its own line. */
    tile: "Research with industrial purpose.",
    fullName: "Renewable Energy Mall & Engineering Review",
    lead: "Our newsletter on energy: solar, storage and power where the grid does not reach. One written episode at a time.",
    read: "Read it on Medium",
    follow: "Follow on LinkedIn",
    topicsTitle: "What we work on.",
    topics: {
      energy: { title: "Energy off the grid", body: "Studied in The REM" },
      farm: { title: "Machines for farmers", body: "Banana stem shredder, beans machine" },
      parts: { title: "Parts nobody sells any more", body: "Locomotive brake triangles" },
    } as Record<string, { title: string; body: string }>,
    endTitle: "Have a question worth studying?",
    endBody: "Researcher, school or company: tell us what you are working on.",
    endCta: "Write to us",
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
      legal: "A Dassault Systèmes brand. SOLIDWORKS is a registered trademark of Dassault Systèmes. 4TUNHub is not affiliated with Dassault Systèmes and does not host the software.",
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
        desc: "Renewable Energy Mall & Engineering Review — first-principles energy and engineering analysis.",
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
      body: "As deeper courses, e-books and toolkits arrive, a few will be paid. What is ours to sell is in the catalog.",
      cta: "See the catalog",
    },

    cta: {
      title: "Want the next resource first?",
      subtitle:
        "Join the community and we'll share new resources — free and paid — as they're published.",
      primary: "Join the community",
      secondary: "Read The REM",
    },
  },

  catalog: {
    title: "Catalog",
    intro: "The files to study our machines and change them. Some first versions were built and tested. The packs hold new versions, not built or tested yet: have a design checked and tested before you build it or use it.",
    payment: "Payment is not open yet.",
    machines: "Machines",
    soon: "Coming soon",
    /** On a machine card, above the first lines of its file list. */
    holds: "The pack will hold",
    more: "and {n} more",
    seePack: "See the pack",
    /** Under a machine with a page of its own; its price is in src/lib/packs.ts. */
    machineKind: "Machine pack",
    see3d: "Turn it in 3D",
    seeProject: "See the project",
    ebook: {
      soon: "Coming soon",
      title: "Our resources.",
      body: "Ebooks and other practical resources on CAD, simulation (FEA) and design for manufacture, taken from our own work.",
      cta: "Tell me when they are out",
      /** On the drawn covers. Subjects, not titles: no book is announced yet. */
      subjects: ["CAD", "Simulation", "Design for manufacture"],
    },
    product: {
      back: "Catalog",
      onePayment: "One payment for the whole pack.",
      project: "See the project",
      filesTitle: "What the pack will hold",
      locked: "In the pack",
      sample: "Free, soon",
      programsTitle: "Programs that open the files",
      figuresTitle: "The machine in figures",
      ctaTitle: "Want it built, or changed for your needs?",
      ctaBody: "We can adapt the design and follow the build with you.",
      cta: "Write to us",
      others: "See the catalog",
    },
    gallery: {
      turn3d: "Turn it in 3D",
      help: "Drag to turn it. Click the machine to open it.",
      loading: "Loading the 3D model…",
      failed: "The 3D model could not start on this device.",
      open: "Open it", close: "Close it", stop: "Stop turning", turn: "Turn", zoomIn: "Zoom in", zoomOut: "Zoom out",
      playFilm: "Play the animation", stopFilm: "Stop the animation",
      model: "3D model", film: "Animation: the machine turns once", views: "Views of the machine",
    },
    items: {
      "beans-unwrapping-machine": {
        name: "Beans unwrapping machine",
        lead: "The full pack of a machine for small farmers: the files to study it and change it.",
        note:
          "The first machine was built and tested in 2023; its project page tells the story. This pack holds the 2026 redesign: designed and calculated, not built or tested yet. The weld at the foot of the 8 mm blades must be made stronger before building; the calculation report explains how. Have the whole design checked and tested before you build it or use it. Not in the pack: SOLIDWORKS files, wiring diagram, part prices, French drawings.",
        pictures: [
          "3D model: the cover open, with the rotor inside",
          "3D model: the machine opened into its parts",
          "3D model: the belt drive, with the guard removed",
          "3D model: the beans outlet",
        ],
        files: [
          { name: "31 drawing sheets, and one PDF with all of them", format: "PDF, DWG", free: false },
          { name: "Complete 3D model, and one file for each of the 57 parts", format: "STEP", free: false },
          { name: "Calculation report, 4 pages", format: "PDF", free: false },
          { name: "Parts list", format: "CSV", free: false },
          { name: "Safety sheet, model check and licence", format: "Markdown", free: false },
          { name: "15 pictures of the 3D model", format: "PNG", free: false },
          { name: "Film in English and in French, and a turning view", format: "MP4", free: false },
          { name: "Interactive 3D model, opens in a browser", format: "HTML", free: false },
        ],
        programs: [
          "The STEP model opens in most CAD programs, SOLIDWORKS and free ones included.",
          "The DWG drawings open in AutoCAD and most CAD programs.",
          "The PDF drawings open on any phone or computer.",
          "The pack is one ZIP file of 70 MB.",
        ],
        figures: [
          { label: "Motor", value: "2.2 kW" },
          { label: "Rotor speed, calculated", value: "459 rpm" },
          { label: "Length × width × height, closed", value: "1.67 × 1.16 × 1.45 m" },
          { label: "Mass, from the 3D model", value: "243 kg" },
          { label: "Output in kg per hour", value: "not measured yet" },
        ],
      },
      "pedal-power-charger": {
        name: "Pedal-power phone charger",
        lead: "The full pack of a stationary bicycle that charges two phones: the files to study it and change it.",
        note: "The first charger was built and tested in 2023; its photos are on the project page. This pack holds the new version, designed and calculated for an adult bicycle. This new version has not been built or tested yet. The roller and the chain have no guard. Have it checked and tested before you build it or use it. Four bought parts use 3D models by other designers on GrabCAD: the motor by Sachin Kumar, the chain links by Nikhil Chavan, the fuse holder by Dawson Dueck, the diodes by Hieu Nguyen. Not in the pack: guard drawings, part prices, French drawings, AR files.",
        pictures: [
          "3D model: the parts moved apart",
          "3D model: the cabinet where two phones charge",
          "3D model: the pedals, the chain and the roller on the tyre",
          "3D model: the electronics, seen from above without the shelf",
        ],
        files: [
          { name: "34 drawing sheets, and one PDF with all of them", format: "PDF, DWG", free: false },
          { name: "Complete 3D model: 330 components, 112 files", format: "SOLIDWORKS 2023", free: false },
          { name: "Build and user manual, 64 pages", format: "PDF", free: false },
          { name: "Calculations: the document and the calculation files", format: "Word, Python, text", free: false },
          { name: "Parts list", format: "CSV", free: false },
          { name: "Design notes, and credits of the 3D models made by others", format: "Markdown, text", free: false },
          { name: "10 pictures of the 3D model", format: "PNG", free: false },
          { name: "Interactive 3D model, opens in a browser", format: "HTML", free: false },
          { name: "Scripts used for the model and the drawings", format: "Python", free: false },
        ],
        programs: [
          "The SOLIDWORKS files need SOLIDWORKS 2023 or newer.",
          "The DWG drawings open in AutoCAD and most CAD programs.",
          "The PDF drawings and manual open on any phone or computer.",
        ],
        figures: [
          { label: "Charges", value: "2 phones" },
          { label: "Electrical output, design value", value: "5 V, 10 W" },
          { label: "Base length", value: "2.29 m" },
          { label: "Mass, from the 3D model", value: "95.3 kg" },
        ],
      },
      "helical-gear-reducer": {
        name: "Coaxial helical gear reducer",
        lead: "The full pack of a two-stage reducer with its input and output on one axis: the files to study it and change it.",
        note: "It began as a student project I mentored; the model was then corrected and every drawing redrawn. Designed and calculated. It has not been built or tested yet: have it checked and tested before you build it or use it. The pictures and the film show the revision before this one: the eye bolts, the dowel pins and some ring grooves are missing from them. Not in the pack: guards, motor, couplings, simulation of the housing, part prices, French drawings.",
        pictures: [
          "3D model: the unit open, with its two shaft lines",
          "3D model: every part, laid out along its shaft",
          "3D model, cut open: the two helical stages in mesh",
          "3D model, cut open: the shafts and bearings in place",
        ],
        files: [
          { name: "17 drawing sheets, and one PDF with all of them", format: "PDF, DWG", free: false },
          { name: "Complete 3D model: 66 components, 33 files", format: "SOLIDWORKS 2023", free: false },
          { name: "The same 3D model for other CAD programs", format: "STEP", free: false },
          { name: "Calculation report, 4 pages", format: "PDF", free: false },
          { name: "Parts list", format: "CSV", free: false },
          { name: "Safety sheet, model check and licence", format: "Markdown", free: false },
          { name: "5 pictures of the 3D model", format: "PNG", free: false },
          { name: "Film in English and in French, and a turning view", format: "MP4", free: false },
          { name: "Interactive 3D model, opens in a browser", format: "HTML", free: false },
        ],
        programs: [
          "The SOLIDWORKS files need SOLIDWORKS 2023 or newer.",
          "The STEP model opens in most CAD programs, free ones included.",
          "The DWG drawings open in AutoCAD and most CAD programs.",
          "The PDF drawings open on any phone or computer.",
          "The pack is one ZIP file of 239 MB.",
        ],
        figures: [
          { label: "Ratio", value: "5.837" },
          { label: "Input, design value", value: "2.2 kW, 1500 rpm" },
          { label: "Output, calculated", value: "257 rpm, 77.3 N·m" },
          { label: "Shaft ends, input and output", value: "Ø50 and Ø60 mm" },
          { label: "Length × width × height", value: "622 × 480 × 540 mm" },
          { label: "Mass without oil, from the 3D model", value: "259 kg" },
        ],
      },
      "motorised-wheelbarrow": {
        name: "Motorised wheelbarrow",
        lead: "The full pack of a wheelbarrow driven by a scooter engine: the files to study it and change it.",
        note: "The first wheelbarrow was built by hand in 2024; its project page tells the story. This pack holds the new version: designed and calculated, not built or tested yet. Three points must be settled before building: the trolley wheel hubs, the hold of the engine on its rod, and the load on the drive tyre. The calculation document explains each one. Have the whole design checked and tested before you build it or use it. Not in the pack: the 3D files of the engine, the joint, the wheels, the latches and the controls, which are bought parts (a list says where to find them), SOLIDWORKS files, wiring diagram, part prices, French drawings. The pictures use 3D models by others for some bought parts: Ganter for the joint and the latches; on GrabCAD, J. Ismael for the wheels, Stephane Meunier for the brake lever, Glen Preuss for the switches.",
        pictures: [
          "3D model: the parts moved apart",
          "3D model: the engine and its wheel, under the tray",
          "3D model: the frame, the tray and the handles",
          "3D model: the whole wheelbarrow, three-quarter view",
        ],
        files: [
          { name: "28 drawing sheets, and one PDF with all of them", format: "PDF, DWG", free: false },
          { name: "3D model without the engine and the bought parts, and 127 part files", format: "STEP", free: false },
          { name: "Calculation document, 7 pages", format: "PDF", free: false },
          { name: "Parts list", format: "CSV", free: false },
          { name: "Bought parts and where to find them, safety sheet, model check and licence", format: "Markdown", free: false },
          { name: "6 pictures of the 3D model", format: "PNG", free: false },
          { name: "Film in English and in French", format: "MP4", free: false },
          { name: "Interactive 3D model, opens in a browser", format: "HTML", free: false },
        ],
        programs: [
          "The STEP model opens in most CAD programs, SOLIDWORKS and free ones included.",
          "The DWG drawings open in AutoCAD and most CAD programs.",
          "The PDF drawings open on any phone or computer.",
          "The pack is one ZIP file of 39 MB.",
        ],
        figures: [
          { label: "Tray", value: "93 litres" },
          { label: "Load limit, calculated", value: "145 kg" },
          { label: "Length × width × height", value: "1.97 × 0.85 × 0.99 m" },
          { label: "Mass without the engine, from the 3D model", value: "111 kg" },
          { label: "Speed the design allows", value: "6 to 8 km/h" },
        ],
      },
    } as Record<string, CatalogCopy>,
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



  waitlist: {
    title: "Be told when it opens.",
    subtitle: "Tick what interests you. We write only when it is ready.",

    insteadCta: "Rather talk to a person? Write to us",

    success: {
      title: "You're on the list.",
      body: "You'll hear from us when there is something real to open.",
    },

    form: {
      tracksLabel: "What interests you?",
      tracks: {
        lab: { title: "New free lessons", desc: "Engineering Thinking", when: "No date yet" },
        academy: { title: "Academy courses", desc: "GD&T first", when: "Dates to come" },
        lsdyna: { title: "YouTube videos", desc: "LS-DYNA tutorials, with their files", when: "Running now" },
        rem: { title: "The REM", desc: "Our newsletter on energy", when: "Running now" },
        products: { title: "Software we are building", desc: "The AI tutor and other tools", when: "No date yet" },
      } as Record<string, { title: string; desc: string; when: string }>,
      email: { label: "Email", placeholder: "you@example.com" },
      submit: "Keep me posted",
      submitting: "Adding you…",
      closed: { body: "You did not agree to share your information, so this form is closed.", button: "Change my answer" },
      emailInstead: "Send it by email instead",
      promise: "One address, nothing else. Reply “stop” to any email to leave.",
      privacy: "Read the privacy note",
      errors: {
        required: "This field is required.",
        emailInvalid: "Enter a valid email address.",
        tracksRequired: "Choose at least one thing to hear about.",
        consent: "First agree to the message about your information, then send this again. Your text is kept.",
        botCheck: "We could not confirm that you are not a robot, so you are not on the list yet. Wait a few seconds and try again, or email us.",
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
          body: "Leave an address and you'll know the day a course opens, such as the GD&T course. One email, nothing in between.",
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
        body: "Course dates and new releases. One email when something opens.",
      },
    },
  },

  privacy: {
    title: "Privacy",
    updated: "Last updated 30 December 2026",
    intro:
      "This site collects personal details only when you send them through a form, and stores almost nothing in your browser. This note says what we keep, why, for how long, and how to have it removed.",
    shortTitle: "In short",
    short: [
      "We collect your details only when you send us a form.",
      "No cookies and no advertising.",
      "We do not sell your details.",
      "Write to us to see, correct or delete them.",
    ],
    sections: [
      {
        title: "What we collect",
        body: "The contact form asks for your name, your email and your message. People who applied to our free bootcamp in 2026 also gave us their WhatsApp number, their SolidWorks version, their reasons for applying, screenshots of their follows, their LinkedIn profile and their school or employer. That form is closed. The waitlist asks for an email address, a name if you care to give one, and which subjects you want to hear about. The YouTube videos asks for an email address before its files download: it joins the same list, for new episodes only.",
      },
      {
        title: "Why",
        body: "To reply to you. The bootcamp details served to choose the participants and to run the bootcamp with them. For the waitlist, to write to you when the thing you asked about opens — and about nothing else. To leave the list, reply “stop” to any email we send you, or write to the address below: we take you off the day we read it.",
      },
      {
        title: "Where it goes",
        body: "Four companies handle any of it, and only to do a job we asked them to do: Resend delivers form submissions to our inbox, which is a Gmail account run by Google, Netlify hosts the site and keeps ordinary server logs, and — only if you allow it — Umami counts anonymous visits. The YouTube videos's videos, and the recorded sessions on the Academy page, play from YouTube, which is contacted only when you press play or open a session. The applications to the 2026 bootcamp were also seen by MKV Academy, which ran it with us; both of us may write to you about later sessions and workshops, and either will stop if you ask. Beyond that we do not sell or share your details, and we never add you to a mailing list without asking.",
      },
      {
        title: "Outside Cameroon",
        body: "Resend, Google, Netlify and Umami are not Cameroonian companies: what they handle is kept outside Cameroon, in the United States for Resend. So when you send us a form, your details leave the country. In Cameroon, personal data is protected by Law No. 2024/017 of 23 December 2024.",
      },
      {
        title: "How long we keep it",
        body: "Messages sent through the contact form are deleted twelve months after our last exchange with you. Your waitlist details are kept until you leave the list, then deleted. Bootcamp applications that were not selected are deleted within three months. Participants' details are kept for twelve months after the bootcamp, unless you ask us to delete them sooner.",
      },
      {
        title: "Cookies",
        body: "None. Not an advertising cookie, not an analytics cookie, not one of our own. The full list of what is stored in your browser, all of which stays on your device, is at the bottom of this page, with the switch that controls the one optional thing we do.",
      },
      {
        title: "Your agreement",
        body: "When you arrive, a message says what we do with your information and asks if you agree. If you do not agree, you can read and learn as usual, but our forms stay closed and our server refuses them. Counting your visits is a separate question. You can change both answers at any time, at the bottom of this page.",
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
    /** Shown after "Where it goes" when pictures come from Cloudflare (src/lib/assets.ts). */
    pictures: {
      title: "Pictures and 3D models",
      body: "The pictures and 3D models of this site are kept by Cloudflare, an American company. To send them, it receives your internet address and technical details about your browser, on every page that shows one. It receives nothing you write in a form.",
    },
    /** Shown after "Where it goes" when the bot check is on (src/lib/bot-check.ts). */
    botCheck: {
      title: "Robot check",
      body: "When you start filling in a form, a tool from Cloudflare, an American company, checks that you are a person and not a robot. It reads your internet address and technical details about your browser, and also uses them to improve its detection of robots. It does not receive what you write in the form. If you would rather avoid it, write to us by email instead.",
    },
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
          why: "Remembers whether you agreed, whether we may count your visits, and the date, so you are not asked again on every page.",
          kept: "Your browser, on this device. When you send a form, we receive the version of the message you agreed to, with the form.",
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
          why: "Remembers which lessons of Engineering Thinking you finished, which checks you passed, the page you were on, the days you worked, the stamps an earlier version showed you and the XP you earned, with the day you earned it, so it picks up where you stopped and can count your streak.",
          kept: "Your browser, on this device. It is never sent anywhere.",
          refuse: "It only exists once you open a lesson or a challenge, or answer a question. “Start over” on that page, or clearing your browser data, removes its contents.",
        },
        {
          what: "Your place in the machine school",
          key: "4tun.school",
          why: "Remembers the lessons you finished, the question you stopped at, the questions to bring back, the days you worked, your notebook with your own sentences, the first name and avatar you chose, if you chose them, and when each of these last changed.",
          kept: "Your browser, on this device. It is never sent anywhere.",
          refuse: "It only exists once you start. “Delete my progress here”, on the Me page of the school, or clearing your browser data removes it.",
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
          what: "Your cart",
          key: "4tun.cart",
          why: "Remembers which machine packs you put in the cart, so they are still there on the next page.",
          kept: "Your browser, on this device. It is never sent anywhere.",
          refuse: "It only exists once you add a pack. Clearing your browser data removes it.",
        },
        {
          what: "Which machine the home page shows",
          key: "4tun.machine",
          why: "Lets the home page show a different machine the next time you come back to it.",
          kept: "Your browser, on this device, until you close the tab. It is never sent anywhere.",
          refuse: "It holds a number only. Closing the tab removes it.",
        },
        {
          what: "That you joined the list",
          key: "4tun.joined",
          why: "Remembers that you left your address, so the sign-up boxes stop asking for it. It holds a yes, not the address.",
          kept: "Your browser, on this device. It is never sent anywhere.",
          refuse: "It only exists once you join. Clearing your browser data removes it.",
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
          why: "Which pages are read, from which country, on what kind of device and which site sent you — plus three events: a waitlist signup, a message sent, a library file downloaded.",
          kept: "On the analytics provider's servers, as counts. No name, no address, nothing that identifies a person.",
          refuse: "Yes. It does not run at all until you accept, and you can switch it off here at any time.",
        },
      ],
      control: {
        label: "Privacy choices",
        categories: {
          info: {
            name: "Using what you send us",
            desc: "Lets you use our forms. We receive what you write in them, to answer you or to send you the news you asked for. If you refuse, the forms stay closed.",
          },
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
        notChosen: "You have not answered yet, so nothing optional is running and the forms ask for your agreement first.",
        gpc: "Your browser is sending a Global Privacy Control signal. We treat that as a refusal: your visits are not counted.",
      },
    },
    contact: "Write to",
  },

  terms: {
    title: "Terms of use",
    updated: "Last updated 30 December 2026",
    intro:
      "The rules of this site and of the training we run. Written plainly, because terms nobody reads protect nobody.",
    shortTitle: "In short",
    short: [
      "Read our pages, quote them with a link, share them. Do not resell them.",
      "The projects show our work, and name the people who shared it. They are not building instructions.",
      "Machine packs are study packs. Have a design checked and tested before you build it.",
      "Free training comes without a warranty. Paid work has its own contract.",
      "Cameroonian law applies.",
    ],
    sections: [
      {
        title: "Who we are",
        body: "4TUNHub is run by Donfack Fortune, in a personal capacity, from Dschang, Cameroon. It is not a registered company. Writing to the address at the foot of this page reaches a person, not a queue.",
      },
      {
        title: "What this site is",
        body: "Information about our engineering services, our training and our projects, plus forms for contacting us and joining a waiting list. Nothing here is engineering advice to build from without an engagement: the projects describe work done under conditions that were ours, not yours.",
      },
      {
        title: "Machine packs are study packs",
        body: "A machine pack holds drawings, 3D models and calculations of one machine. It is sold for study: to learn how the machine was designed, and to continue your own learning. Every buyer receives the same files. A pack is not a design made for you, not a finished machine, and not an approval to build. Have the design checked and tested before you build it or use it. The price and the conditions will be shown before you pay. Nothing here takes away a right the law gives you.",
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
        body: "SOLIDWORKS, CSWA and CSWP are trademarks of Dassault Systèmes; Ansys and LS-DYNA, of Ansys; AutoCAD, of Autodesk; MATLAB, of MathWorks; Formula SAE, of SAE International. Every other name belongs to its owner. 4TUNHub is not part of any of them, is not endorsed by them, and does not award their certifications. The companies and schools named on this site only say where someone worked, taught or studied.",
      },
      {
        title: "Other people's sites",
        body: "Links leave for LinkedIn, YouTube, WhatsApp, Bevy, GrabCAD and Medium, among others. What happens there is governed by their terms, not ours.",
      },
      {
        title: "What we do not promise",
        body: "The site is provided as it is. We keep it running and correct what we find, but we do not promise it is available at every moment or free of every error. Free training is given in good faith and carries no warranty. Paid work is governed by the contract signed for it, not by this page.",
      },
      {
        title: "Changes, and the law that applies",
        body: "These terms may change as the ecosystem grows. The date above says when they last did, and a change is never applied backwards to training already given or under way. Cameroonian law applies, and we would far rather settle anything by writing to each other first.",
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
    whatsapp: "WhatsApp group",
    backToTop: "Back to top",
  },
};

export type Dictionary = typeof en;
export default en;
