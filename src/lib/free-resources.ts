/**
 * FREE RESOURCES — official and reputable places to learn, free, that the
 * Academy points to. We link; we never host, copy or mirror someone else's
 * course.
 *
 * Rules that keep the list honest:
 *  - Only free resources are listed; paid courses are left out.
 *  - Every entry links to the owner's own page.
 *  - `checked` is the date the page was last opened and read. A free offer
 *    can end, so re-open the links before each release.
 *  - What we say about each resource is in both languages. `lang` says what
 *    the resource itself is taught in.
 *  - The long working list, with what was and was not verified, is in
 *    docs/free-resources.md.
 */

export const FREE_RESOURCES_PATH = "/academy/free-resources";

export type Cost = "free" | "account" | "audit";

export type FreeResource = {
  /** As its owner writes it. */
  name: string;
  /** Our own pages have a French name. */
  nameFr?: string;
  by: string;
  url: string;
  /** True for a path on this site, so the page localises it. */
  internal?: boolean;
  cost: Cost;
  lang: "en" | "fr" | "both";
  note: string;
  noteFr: string;
  /** Page opened and read on this date (YYYY-MM-DD). Omitted = not opened. */
  checked?: string;
  /** Short facts that read the same in English and French, and were checked: "PDF · 80 pages". */
  facts?: string[];
};

export type FreeResourceGroupKey =
  | "solidworks"
  | "francais"
  | "simulation"
  | "mechanics"
  | "drawing"
  | "cad"
  | "code";

export type FreeResourceGroup = {
  key: FreeResourceGroupKey;
  items: FreeResource[];
};

export const freeResourceGroups: FreeResourceGroup[] = [
  {
    key: "solidworks",
    items: [
      {
        name: "SOLIDWORKS Tutorials: Getting Started",
        by: "SOLIDWORKS",
        url: "https://help.solidworks.com/2024/english/swconntutorial/c_swtut_getting_started_online.htm",
        cost: "free",
        lang: "en",
        note: "SOLIDWORKS' own step-by-step lessons, open without an account: an introduction (a part and a drawing), then parts, assemblies and drawings. About two and a half hours in all. The same tutorials ship inside the software, under Help. Start here if you have never modelled a part.",
        noteFr: "Les leçons pas à pas de SOLIDWORKS lui-même, sans compte : une introduction (une pièce et un plan), puis pièces, assemblages et mises en plan. Environ deux heures et demie au total. Les mêmes tutoriels sont fournis dans le logiciel, menu Aide. À commencer si vous n'avez jamais modélisé une pièce. En anglais.",
        facts: ["2 h 30"],
        checked: "2026-11-24",
      },
      {
        name: "Mastering CSWA certifications",
        by: "Douala City SOLIDWORKS User Group",
        url: "https://community.swugn.org/events/details/solidworks-douala-city-solidworks-user-group-presents-mastering-cswa-certifications-focus-on-cad-design-amp-additive-manufacturing/",
        cost: "free",
        lang: "en",
        note: "The user group's own CSWA exam-prep session: what the exam asks, and how to approach CAD design and additive manufacturing questions.",
        noteFr: "La séance du groupe pour préparer le CSWA : ce que l'examen demande, et comment aborder les questions de CAO et de fabrication additive.",
      },
      {
        name: "Practice problems database",
        by: "SOLIDWORKS",
        url: "https://www.solidworks.com/solution/education/practice-problems",
        cost: "free",
        lang: "en",
        note: "Ready-to-use CAD exercises aimed at the CSWA and CSWP exams.",
        noteFr: "Des exercices de CAO prêts à l'emploi, pensés pour les examens CSWA et CSWP.",
      },
      {
        name: "CSWA practice exam walk-through",
        by: "SOLIDWORKS Education",
        url: "https://www.youtube.com/watch?v=XdWYW4HOLT4",
        cost: "free",
        lang: "en",
        note: "The education team goes through the sample test: its structure and sample questions.",
        noteFr: "L'équipe éducation parcourt l'examen d'exemple : sa structure et des questions types.",
      },
    ],
  },
  {
    key: "francais",
    items: [
      {
        name: "Guide et examen blanc CSWA",
        by: "SOLIDWORKS",
        url: "https://www.solidworks.com/fr/media/solidworks-certification-exam-guide-practice-test",
        cost: "free",
        lang: "fr",
        note: "The official CSWA guide in French: the exam explained, tips, and practice exercises with answers. A direct download.",
        noteFr: "Le guide officiel du CSWA en français : l'examen expliqué, des conseils, et des exercices avec corrigés. Téléchargement direct.",
        checked: "2026-11-23",
      },
      {
        name: "Tolérancement ISO GPS",
        by: "Éducation nationale (CERPET)",
        url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/ressources/techniques/3787/3787-tolerancement-gps.pdf",
        cost: "free",
        lang: "fr",
        facts: ["PDF · 80 pages"],
        note: "An 80-page teaching document from the French education ministry: the ISO GPS concept, dimensional and geometric tolerances, and reading and writing exercises. The best French answer to GD&T.",
        noteFr: "Un document pédagogique de 80 pages de l'Éducation nationale : le concept GPS, les tolérances dimensionnelles et géométriques, et des exercices de lecture et d'écriture de spécifications. La meilleure réponse française au GD&T.",
        checked: "2026-11-23",
      },
      {
        name: "Cours Mécanique et Ingénierie",
        by: "Université de Lille",
        url: "https://pro.univ-lille.fr/fileadmin/user_upload/pages_pros/michael_baudoin/Cours_compressed.pdf",
        cost: "free",
        lang: "fr",
        facts: ["PDF · 71 pages"],
        note: "University lecture notes in French: statics (the equilibrium of forces) and dynamics. A PDF from the university's own staff pages. Read it beside our Engineering Thinking path.",
        noteFr: "Des notes de cours universitaires en français : la statique (l'équilibre des forces) et la dynamique. Un PDF hébergé par l'université. À lire avec notre parcours « Raisonner en ingénieur ».",
      },
      {
        name: "Thermoptim : thermodynamique appliquée",
        by: "Mines Paris - PSL",
        url: "https://direns.minesparis.psl.eu/Sites/Thopt/fr/co/ctc-ms.html",
        cost: "free",
        lang: "fr",
        note: "An open-access course and simulation package on applied thermodynamics: steam plants, gas turbines, engine cycles, refrigeration, heat pumps, solar and geothermal systems. Updated in 2026.",
        noteFr: "Un cours et un logiciel de simulation en accès libre sur la thermodynamique appliquée : centrales à vapeur, turbines à gaz, cycles moteurs, froid, pompes à chaleur, solaire et géothermie. Mis à jour en 2026.",
        checked: "2026-11-23",
      },
      {
        name: "Python pour les scientifiques",
        by: "Jérémy Fix",
        url: "https://jeremyfix.github.io/Python-for-scientists/",
        cost: "free",
        lang: "fr",
        note: "A French course on scientific computing: NumPy for calculation, SciPy for signals, matplotlib for plotting results, with slides and practical exercises. Closer to engineering work than a general beginner course.",
        noteFr: "Un cours en français sur le calcul scientifique : NumPy pour le calcul, SciPy pour les signaux, matplotlib pour tracer les résultats, avec des diapositives et des travaux pratiques. Plus proche du travail d'ingénieur qu'un cours général pour débutants.",
        checked: "2026-11-23",
      },
      {
        name: "FUN MOOC",
        by: "France Université Numérique",
        url: "https://www.fun-mooc.fr/",
        cost: "free",
        lang: "fr",
        note: "French university courses. Many engineering courses there, including mechanics and strength of materials, are archived sessions with no open enrolment: look for the courses marked as running.",
        noteFr: "Des cours universitaires français. Beaucoup de cours d'ingénierie, dont la mécanique et la résistance des matériaux, n'existent qu'en sessions archivées sans inscription ouverte : cherchez les cours marqués « en cours ».",
        checked: "2026-11-23",
      },
    ],
  },
  {
    key: "simulation",
    items: [
      {
        name: "The 4TUNHub YouTube videos",
        nameFr: "Les vidéos YouTube de 4TUNHub",
        by: "4TUNHub",
        url: "/academy/youtube",
        internal: true,
        cost: "free",
        lang: "en",
        note: "Every tutorial from the @4TUNHUB channel, in order, with the keyword decks and model files used on camera. Start here.",
        noteFr: "Tous les tutoriels de la chaîne @4TUNHUB, dans l'ordre, avec les fichiers keyword et les modèles utilisés à l'écran. Commencez ici.",
      },
      {
        name: "LS-PrePost",
        by: "Ansys",
        url: "https://lsdyna.ansys.com/download-install-overview/",
        cost: "free",
        lang: "en",
        note: "The free pre- and post-processor every 4TUNHUB tutorial uses. The LS-DYNA solver itself needs a licence.",
        noteFr: "Le pré- et post-processeur gratuit utilisé dans tous les tutoriels 4TUNHUB. Le solveur LS-DYNA, lui, demande une licence.",
      },
      {
        name: "LS-DYNA tutorials",
        by: "Ansys",
        url: "https://lsdyna.ansys.com/tutorial/",
        cost: "free",
        lang: "en",
        note: "Getting started, contact modelling, the user's guide, and a suite for explicit and implicit analysis in LS-PrePost.",
        noteFr: "Premiers pas, modélisation des contacts, guide de l'utilisateur, et une série sur l'analyse explicite et implicite dans LS-PrePost.",
        checked: "2026-11-19",
      },
      {
        name: "LS-DYNA manuals",
        by: "Ansys",
        url: "https://lsdyna.ansys.com/manuals-3/",
        cost: "free",
        lang: "en",
        note: "The examples manual, theory and database manuals. Heavy reading, the real reference.",
        noteFr: "Le manuel d'exemples, le manuel théorique et celui des bases de données. Une lecture lourde, mais la vraie référence.",
      },
      {
        name: "Ansys Innovation Courses",
        by: "Ansys",
        url: "https://innovation.ansys.com/public/learning",
        cost: "account",
        lang: "en",
        note: "Free, self-paced courses with videos, homework and quizzes: solid mechanics, strain, bolted joints, fluids.",
        noteFr: "Des cours gratuits à suivre à son rythme, avec vidéos, exercices et quiz : mécanique des solides, déformation, assemblages boulonnés, fluides.",
        checked: "2026-11-19",
      },
      {
        name: "Ansys Student",
        by: "Ansys",
        url: "https://ansys.synopsys.com/academic/students/ansys-student",
        cost: "free",
        lang: "en",
        note: "Workbench simulation software for verified students, limited to 128K nodes or elements for structural models. LS-DYNA is not part of it.",
        noteFr: "Le logiciel de simulation Workbench pour les étudiants vérifiés, limité à 128 000 nœuds ou éléments pour les modèles de structure. LS-DYNA n'en fait pas partie.",
        checked: "2026-11-19",
      },
      {
        name: "Ansys Learning Forum",
        by: "Ansys",
        url: "https://innovation.ansys.com/public/forum",
        cost: "account",
        lang: "en",
        note: "Search thousands of answered questions, or ask your own.",
        noteFr: "Cherchez parmi des milliers de questions déjà résolues, ou posez la vôtre.",
        checked: "2026-11-19",
      },
      {
        name: "SimCafe, with free Cornell courses",
        by: "Cornell University",
        url: "https://confluence.cornell.edu/spaces/SIMULATION/pages/86081825/Home",
        cost: "free",
        lang: "en",
        note: "Two free self-paced eCornell courses (FEA with Ansys Mechanical, CFD with Ansys Fluent) and worked tutorials from Cornell classes.",
        noteFr: "Deux cours eCornell gratuits à suivre à son rythme (éléments finis avec Ansys Mechanical, fluides avec Ansys Fluent) et des tutoriels résolus tirés des cours de Cornell.",
        checked: "2026-11-19",
      },
      {
        name: "Finite Element Procedures for Solids and Structures",
        by: "MIT OpenCourseWare",
        url: "https://ocw.mit.edu/courses/res-2-002-finite-element-procedures-for-solids-and-structures-spring-2010/",
        cost: "free",
        lang: "en",
        note: "Full video lectures on the theory behind the solver.",
        noteFr: "Un cours complet en vidéo sur la théorie derrière le solveur.",
      },
    ],
  },
  {
    key: "mechanics",
    items: [
      {
        name: "Engineering Thinking",
        nameFr: "Raisonner en ingénieur",
        by: "4TUNHub Lab",
        url: "/academy/engineering-thinking",
        internal: true,
        cost: "free",
        lang: "both",
        note: "Our own path: thirteen short lessons from a hanging load to a force and a bending moment, then a steel plate sized for strength and stiffness. A check at every step, no account. In English and in French.",
        noteFr: "Notre propre parcours : treize leçons courtes, d'une charge suspendue jusqu'à la force et au moment de flexion, puis une plaque d'acier dimensionnée en résistance et en rigidité. Un exercice à chaque étape, sans compte. En français et en anglais.",
      },
      {
        name: "MIT OpenCourseWare: mechanical engineering",
        by: "MIT OpenCourseWare",
        url: "https://ocw.mit.edu/courses/mechanical-engineering/",
        cost: "free",
        lang: "en",
        note: "Start with Mechanics and Materials, Engineering Dynamics and Thermodynamics. Notes, exams and video lectures, openly licensed; the lectures are also on MIT's YouTube channel.",
        noteFr: "Commencez par Mechanics and Materials, Engineering Dynamics et Thermodynamics. Notes, examens et cours en vidéo, sous licence libre ; les cours sont aussi sur la chaîne YouTube du MIT.",
      },
      {
        name: "Open textbooks: OpenStax and LibreTexts",
        by: "OpenStax, Rice University",
        url: "https://openstax.org/",
        cost: "free",
        lang: "en",
        note: "Free peer-reviewed textbooks, among them University Physics (mechanics, thermodynamics, waves). LibreTexts (libretexts.org) adds open engineering texts such as Mechanics of Materials.",
        noteFr: "Des manuels gratuits relus par des pairs, dont University Physics (mécanique, thermodynamique, ondes). LibreTexts (libretexts.org) ajoute des manuels d'ingénierie libres comme Mechanics of Materials.",
        checked: "2026-11-19",
      },
    ],
  },
  {
    key: "drawing",
    items: [
      {
        name: "Engineering drawing fundamentals",
        by: "Excedify",
        url: "https://www.excedify.com/courses/free-engineering-drawing-online-course",
        cost: "account",
        lang: "en",
        note: "A real free beginner course (individual licence): drawing sheets, orthographic projection, sections, dimensioning, tolerances and fits, and an introduction to GD&T. Needs an account.",
        noteFr: "Un vrai cours gratuit pour débuter (licence individuelle) : formats de plan, projection orthogonale, coupes, cotation, tolérances et ajustements, et une introduction au GD&T. Demande un compte.",
      },
      {
        name: "GD&T Basics",
        by: "GD&T Basics",
        url: "https://www.gdandtbasics.com/gdt-advice/",
        cost: "free",
        lang: "en",
        note: "Free articles and training on geometric dimensioning and tolerancing.",
        noteFr: "Des articles et des formations gratuits sur la cotation et le tolérancement géométriques.",
      },
      {
        name: "GD&T basics",
        by: "CNC Cookbook",
        url: "https://www.cnccookbook.com/gdt-basics/",
        cost: "free",
        lang: "en",
        note: "Symbols, rules and practical applications in one readable guide.",
        noteFr: "Les symboles, les règles et des applications pratiques dans un seul guide facile à lire.",
      },
    ],
  },
  {
    key: "cad",
    items: [
      {
        name: "Onshape Learning Center",
        by: "Onshape",
        url: "https://learn.onshape.com/",
        cost: "account",
        lang: "en",
        note: "Official training for the browser-based CAD system.",
        noteFr: "La formation officielle du logiciel de CAO qui fonctionne dans le navigateur.",
      },
      {
        name: "Onshape for students",
        by: "Onshape",
        url: "https://www.onshape.com/en/education/plans",
        cost: "free",
        lang: "en",
        note: "A free, private Education plan for students and educators. The separate Free plan is non-commercial and every document is public.",
        noteFr: "Une offre Éducation gratuite et privée pour les étudiants et les enseignants. L'offre Free, différente, est non commerciale et tous ses documents sont publics.",
        checked: "2026-11-19",
      },
      {
        name: "FreeCAD",
        by: "FreeCAD",
        url: "https://www.freecad.org/",
        cost: "free",
        lang: "en",
        note: "Open-source parametric 3D modeller. It runs offline on a modest PC.",
        noteFr: "Un modeleur 3D paramétrique libre. Il fonctionne hors ligne, sur un PC modeste.",
      },
    ],
  },
  {
    key: "code",
    items: [
      {
        name: "MATLAB Academy",
        by: "MathWorks",
        url: "https://matlabacademy.mathworks.com/",
        cost: "account",
        lang: "en",
        note: "MATLAB Onramp and short courses on Simscape, optimisation and statistics. The courses are free; a MATLAB licence is not.",
        noteFr: "MATLAB Onramp et des cours courts sur Simscape, l'optimisation et les statistiques. Les cours sont gratuits ; la licence MATLAB ne l'est pas.",
      },
      {
        name: "CS50's Introduction to Programming with Python",
        by: "Harvard",
        url: "https://pll.harvard.edu/course/cs50s-introduction-programming-python",
        cost: "audit",
        lang: "en",
        note: "A rigorous Python start. Free to take; the certificate is extra.",
        noteFr: "Un départ rigoureux en Python. Gratuit à suivre ; le certificat est en supplément.",
      },
      {
        name: "Claude Academy",
        by: "Anthropic",
        url: "https://academy.claude.com/",
        cost: "free",
        lang: "en",
        note: "Free courses on working with Claude and AI: Claude 101, AI Fluency.",
        noteFr: "Des cours gratuits pour travailler avec Claude et l'IA : Claude 101, AI Fluency.",
        checked: "2026-11-19",
      },
    ],
  },
];

export const freeResourceCount = freeResourceGroups.reduce((n, g) => n + g.items.length, 0);
