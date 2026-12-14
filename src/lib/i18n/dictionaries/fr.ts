/**
 * French dictionary — manual, professional translation (no machine
 * translation). Typed against `Dictionary`, so it must stay complete
 * and structurally identical to the English source.
 */
import type { Dictionary } from "./en";

const fr: Dictionary = {
  meta: {
    title: "4TUNHub — Écosystème d'ingénierie",
    description:
      "4TUNHub est un écosystème d'ingénierie à Dschang, au Cameroun — conception mécanique, simulation par éléments finis, conseil en énergies renouvelables, formation technique et recherche en ingénierie, fondé par Donfack Fortune.",
  },

  a11y: {
    skipToContent: "Aller au contenu",
    previous: "Précédent",
    next: "Suivant",
  },

  routes: {
    home: "Accueil",
    products: "Produits",
    services: "Services",
    academy: "Académie",
    research: "Recherche",
    projects: "Projets",
    about: "À propos",
    solutions: "Solutions",
    resources: "Ressources",
    community: "Communauté",
    blog: "Blog",
    store: "Boutique",
    careers: "Carrières",
    contact: "Contact",
    cohort: "Cohorte 0",
    lsdyna: "Vidéos YouTube",
    path: "Raisonner en ingénieur",
    waitlist: "Liste d'attente",
    privacy: "Confidentialité",
    terms: "Conditions",
  },

  nav: {
    workWithUs: "Travailler avec nous",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    primary: "Principale",
    mobile: "Mobile",
    language: "Langue",
    menus: {
      work: "Ce que nous faisons",
      about: "À propos",
      forCompanies: "Pour les entreprises",
      forLearners: "Pour apprendre",
      company: "4TUNHub",
      services: "Conception mécanique, simulation par éléments finis et systèmes énergétiques pour votre projet.",
      research: "Énergies renouvelables et R&D appliquée, depuis le terrain.",
      academy: "Formation CAO et SolidWorks, enseignée à partir de machines réellement construites.",
      youtube: "Tutoriels YouTube",
      youtubeDesc: "Cours gratuits de LS-DYNA et de simulation sur la chaîne 4TUNHUB.",
      rem: "La newsletter The REM",
      remDesc: "Analyses sur les énergies renouvelables, lues par plus de 3 200 personnes.",
      aboutOrg: "À propos de 4TUNHub",
      aboutOrgDesc: "Pourquoi l'écosystème existe et comment il fonctionne.",
      founder: "Le fondateur",
      founderDesc: "Donfack Fortune : ingénieur, spécialiste de l'énergie, enseignant.",
      camrail: "L'histoire CAMRAIL",
      camrailDesc: "Son travail d'ingénieur mécanique principal au chemin de fer national du Cameroun.",
      contact: "Contact",
      contactDesc: "Parlez-nous du problème. Réponse sous 48 heures.",
      projectsDesc: "Sept projets d'ingénierie, du problème au résultat : la preuve.",
      featured: "Projet à la une",
      featuredCta: "Lire l'étude de cas",
      communityTitle: "La communauté est ouverte",
      communityBody: "Ingénieurs et étudiants apprennent ensemble sur WhatsApp. Gratuit, en ligne aujourd'hui.",
      communityCta: "Rejoindre sur WhatsApp",
      sound: "Son de l'interface",
      soundOn: "Son activé",
      soundOff: "Son coupé",
    },
  },


  /** Le bandeau de confidentialité, et sa version permanente sur /privacy. */
  consent: {
    banner: {
      label: "Choix de confidentialité",
      title: "Nous comptons les visites. Rien d'autre.",
      body:
        "Ce site ne dépose aucun cookie et ne constitue aucun profil vous concernant. Avec votre accord, nous comptons les pages vues de manière anonyme — la page, le pays, le type d'appareil et le site d'où vous venez — afin de savoir quels canaux atteignent réellement les ingénieurs. Rien qui vous identifie, rien qui soit vendu, rien qui soit transmis à des annonceurs.",
      short:
        "Aucun cookie, aucun profil. Pouvons-nous compter cette visite de manière anonyme ?",
      accept: "Accepter",
      decline: "Refuser",
      more: "Ce que nous conservons",
    },
  },

  home: {
    title: "Nous concevons des machines. Apprenez à le faire.",
    subtitle:
      "Conception mécanique, simulation par éléments finis et formation pratique en CAO, depuis Dschang au Cameroun. Chaque leçon vient d'une machine réellement construite.",

    cohort: {
      eyebrow: "Candidatures ouvertes",
      title: "Bootcamp CSWA · Cohorte 0",
      body: "Huit soirées en direct à partir du 21 octobre pour se préparer à l'examen Certified SolidWorks Associate, en partenariat avec MKV Academy. Gratuit pour 20 personnes sélectionnées, et un bon d'examen offert à qui va au bout. Cours en anglais.",
      cta: "Postuler avant le 11 octobre",
      more: "Voir le programme",
    },
    primaryCta: "Travailler avec nous",
    secondaryCta: "Découvrir les services",
    learnMore: "En savoir plus",
    communityMore: "À propos de la communauté",

    trust: {
      label: "Le parcours du fondateur",
      stats: [
        { value: "6", unit: "", label: "projets d'ingénierie livrés" },
        { value: "300+", unit: "", label: "étudiants formés" },
        { value: "3 200+", unit: "", label: "lecteurs de la newsletter The REM" },
        { value: "2", unit: "", label: "universités où il enseigne" },
      ],
    },

    doEyebrow: "Ce que nous faisons",
    doTitle: "Quatre façons dont l'écosystème crée de la valeur.",
    doIntro:
      "Chacune est un pan actif de 4TUNHub aujourd'hui — pas une promesse. Explorez celle qu'il vous faut.",

    pillars: {
      community:
        "Ingénieurs et étudiants qui apprennent ensemble — une communauté WhatsApp ouverte, active dès aujourd'hui.",
      services:
        "Conception mécanique, simulation par éléments finis et systèmes d'énergie renouvelable pour les entreprises et les équipes.",
      academy:
        "Formation technique, ateliers CAO et SolidWorks, et développement professionnel.",
      research: "Énergies renouvelables, durabilité et R&D appliquée, issues du terrain.",
      projects:
        "Études de cas d'ingénierie réelles — la preuve derrière l'écosystème.",
      about: "L'organisation et le fondateur derrière 4TUNHub.",
    },

    testimonials: {
      eyebrow: "Leurs mots",
      title: "Ce qu’en disent ceux qui y étaient.",
    },

    proof: {
      eyebrow: "Preuve",
      title: "De l'ingénierie livrée, pas des diapositives.",
      intro:
        "Quelques-uns des projets derrière 4TUNHub — conçus, simulés et construits.",
      viewAll: "Voir tous les projets",
    },

    founder: {
      eyebrow: "Le fondateur",
      line: "4TUNHub est fondé par Donfack Fortune — ingénieur mécanicien, spécialiste de l'énergie et enseignant, ancien ingénieur mécanicien senior chez CAMRAIL, le chemin de fer national du Cameroun.",
      cta: "Lire son parcours",
    },

    outlook: {
      eyebrow: "À venir",
      title: "L'écosystème ne cesse de grandir.",
      intro:
        "De nouveaux pans de 4TUNHub s'ouvrent dès qu'ils sont prêts — sans refonte, juste plus de valeur.",
      items: [
        { key: "resources", title: "Ressources", desc: "E-books, modèles et références d'ingénierie." },
        { key: "community", title: "Communauté", desc: "Un espace où ingénieurs et étudiants construisent ensemble. Le groupe est déjà ouvert." },
        { key: "store", title: "Boutique", desc: "Cours, outils et produits numériques payants — vendus en contexte." },
      ],
    },

    heroCaption: "CFD · répartition de pression",

    strip: {
      founder: "Là où le fondateur a travaillé et enseigné",
      partner: "Partenaire de 4TUNHub",
    },

    pauseTicker: "Mettre en pause le texte qui défile",
    disciplines: [
      "Conception mécanique",
      "Simulation par éléments finis",
      "CFD",
      "SolidWorks",
      "ANSYS",
      "AutoCAD",
      "MATLAB",
      "Soudure & fabrication",
      "Dessin technique",
      "Énergies renouvelables",
      "Conception pour la fabrication",
    ],

    beam: {
      eyebrow: "Essayez",
      title: "Chargez la poutre. Regardez l'acier répondre.",
      intro:
        "Le calcul à la main derrière chaque vérification par éléments finis, dans votre navigateur. Faites varier la charge : contrainte, flèche et marge de sécurité réagissent.",
      load: "Charge en bout",
      deflection: "Flèche en bout",
      stress: "Contrainte à l'encastrement",
      safety: "Coefficient de sécurité",
      spec: "Poutre console en acier, portée 1 m, section 30 × 50 mm, S235 (limite élastique 235 MPa), E = 200 GPa. Théorie des poutres d'Euler–Bernoulli. La couleur montre la contrainte de flexion, maximale à l'encastrement.",
      scale: "Flèche dessinée ×10",
      hint: "Utilisez le curseur ou faites glisser sur le dessin.",
      states: {
        ok: "Elle tient, avec de la marge.",
        low: "Elle tient, mais sous une marge de calcul courante de 1,5.",
        yield: "Elle plastifie : l'acier resterait déformé.",
      },
      cta: "Apprenez-le à l'Académie",
    },

    conversion: {
      title: "Un problème d'ingénierie qui mérite d'être résolu ?",
      subtitle:
        "Lancez un projet avec 4TUNHub — de la conception mécanique et la simulation aux systèmes énergétiques et à la formation.",
      primaryCta: "Lancer un projet",
      secondaryCta: "Découvrir les services",
    },
  },

  projects: {
    eyebrow: "Projets",
    title: "De l'ingénierie livrée.",
    intro:
      "Des machines et des analyses réelles — conçues, simulées et construites. Chaque projet expose le problème, la démarche et le résultat obtenu.",
    filterLabel: "Filtrer par catégorie",
    filterAll: "Tous",
    categories: {
      simulation: "Pilotée par la simulation",
      sustainability: "Durabilité",
      mechanical: "Conception mécanique",
      electronics: "Électronique",
      "user-centered": "Centrée sur l'usage",
    },
    detail: {
      problem: "Le problème",
      approach: "La démarche",
      results: "Le résultat",
      tools: "Outils",
      year: "Année",
      category: "Catégorie",
      back: "Tous les projets",
      ctaTitle: "Un problème similaire ?",
      ctaBody: "Dites-nous ce que vous construisez — nous vous dirons comment nous l'aborderions.",
      cta: "Discuter d'un projet",
      visualNote: "Photographies du projet à venir",
      illustrativeNote: "Illustration de référence — le travail de conception est en CAO et en analyse FEA/CFD.",
      zoom: "Voir en grand",
      close: "Fermer",
      explode: "Voir les pièces",
      renderedNote: "Rendu 3D",
      plansTitle: "Les plans",
      plansHint: "Un aperçu flouté. Pour voir les plans, écrivez-moi.",
      plansBadge: "Écrire pour voir",
      portfolio: "Voir plus sur le portfolio du fondateur",
    },
    items: {
      "fsae-race-car": {
        title: "Conception d'une voiture Formule FSAE",
        outcome:
          "Une voiture Formule SAE complète menée du concept à la simulation — huit sous-systèmes, en solo, en pleine conformité avec le règlement de la compétition.",
        lead: "Une voiture Formule SAE complète, du concept à la simulation.",
        headlines: [
          "Une voiture de course complète, conçue en solo.",
          "Huit systèmes, un par un.",
          "Chaque système majeur, vérifié en simulation.",
        ],
        facts: [
          { label: "Systèmes", value: "8" },
          { label: "Équipe", value: "Solo" },
          { label: "Vérifié par", value: "FEA et CFD" },
          { label: "Statut", value: "Pas encore fabriquée" },
        ],
        systems: [
          "Règlement FSAE",
          "Châssis",
          "Analyse de crash",
          "Aérodynamique",
          "Suspension",
          "Motopropulseur",
          "Freinage",
          "Direction",
        ],
        problem:
          "Concevoir de A à Z une voiture Formule SAE prête à concourir, respectant l'intégralité du règlement FSAE — en projet solo indépendant, avec un financement limité excluant toute fabrication physique.",
        approach:
          "Traitement de huit sous-systèmes en modules indépendants — conformité au règlement FSAE, châssis, analyse de crash, aérodynamique, suspension, groupe motopropulseur, freinage et direction — chacun modélisé sous SolidWorks et validé en structure, sécurité et écoulement par FEA et CFD plutôt que par prototypes physiques.",
        results:
          "Un dossier d'ingénierie complet pour un véhicule prêt à concourir : chaque système majeur modélisé, analysé et vérifié vis-à-vis du règlement, en simulation et avec une rigueur professionnelle. La fabrication est l'étape suivante, une fois financée.",
      },
      "banana-pseudostem-shredder": {
        title: "Broyeur de pseudo-tronc de bananier",
        outcome:
          "Un broyeur mono-disque à entraînement par courroie qui transforme les déchets de récolte du bananier en biomasse utilisable — conçu pour le contexte camerounais et validé en laboratoire sur du pseudo-tronc réel.",
        lead: "Un broyeur à courroie qui transforme les déchets de récolte du bananier en biomasse utilisable.",
        headlines: [
          "Après la récolte, le tronc est brûlé ou jeté.",
          "Un disque, une courroie, peu d'entretien.",
          "Testé en laboratoire sur du pseudo-tronc réel.",
        ],
        facts: [
          { label: "Coupe", value: "1 disque" },
          { label: "Transmission", value: "Courroie" },
          { label: "Testé sur", value: "Pseudo-tronc réel" },
          { label: "Lieu", value: "Université de Douala" },
        ],
        problem:
          "Le Cameroun est un grand producteur de bananes, mais le pseudo-tronc fibreux laissé après récolte est le plus souvent brûlé ou jeté — une biomasse perdue et un gaspillage inutile. Les équipements de broyage disponibles sont soit importés à coût élevé, soit conçus pour des conditions étrangères aux réalités locales. Il fallait une machine pensée dès l'origine pour être construite avec des matériaux et un outillage disponibles sur place.",
        approach:
          "J'ai encadré le projet aux côtés du Dr Betene Achille à l'Université de Douala, guidant les étudiants de l'analyse des contraintes jusqu'au prototype. Nous avons retenu une architecture mono-disque à courroie pour sa construction simplifiée, sa transmission souple, son encombrement réduit et sa faible maintenance, puis l'avons dimensionnée rigoureusement — arbre, géométrie des lames, choix des roulements et rigidité du châssis — pour traiter du pseudo-tronc réel.",
        results:
          "La machine a été validée par des essais en laboratoire confirmant son efficacité de broyage sur du pseudo-tronc réel, et entièrement documentée — nomenclature, plans A2 et schéma cinématique — en vue d'une fabrication et d'une reproduction locales. Elle a prouvé qu'une machine agricole à fort impact n'exige ni outillage industriel ni pièces importées, seulement une ingénierie rigoureuse appliquée à des moyens accessibles.",
      },
      "locomotive-braking-analysis": {
        title: "Rétro-ingénierie de systèmes de freinage ferroviaire",
        outcome:
          "Triangles de frein reproduits localement pour les locomotives CC2200 et CC3300-AC chez CAMRAIL — rétro-conçus à partir d'originaux usés.",
        lead: "Des triangles de frein pour les locomotives CC2200 et CC3300-\u2060AC, refaits localement à partir d'originaux usés.",
        headlines: [
          "Les pièces d'origine n'étaient plus vendues.",
          "Mesuré à la main, dessiné pour être fabriqué.",
          "Validé sur tout le trajet Douala\u2060–\u2060Yaoundé.",
        ],
        facts: [
          { label: "Unités reproduites", value: "2" },
          { label: "Équipe", value: "4 personnes" },
          { label: "Locomotives", value: "CC2200 et CC3300-\u2060AC" },
          { label: "Essai en service", value: "Douala–Yaoundé" },
        ],
        problem:
          "Les CC2200 et CC3300-AC sont des locomotives vétérans du parc de CAMRAIL, et leurs pièces d'origine ne sont plus sur le marché — chaque triangle de frein défaillant devenait une crise de maintenance. Une équipe de quatre devait reproduire deux unités fonctionnelles à partir de matériaux et d'outillages disponibles localement, suffisamment fidèles aux originaux pour s'intégrer directement en service, tout en passant du soudage SMAW au soudage MIG-MAG pour des exigences structurelles plus élevées.",
        approach:
          "Ma responsabilité : l'ensemble des plans 2D et modèles 3D détaillés — maintenir cotes et tolérances dans les limites du fabricable tout en garantissant la compatibilité avec les interfaces d'origine. Pour le CC3300, profilés UPN pliés et coupés avec embouts pour atteindre la masse et le diamètre voulus ; pour le CC3300-AC, barres de fer rectangulaires usinées en formes circulaires. Tout du long, rétro-ingénierie traditionnelle — pieds à coulisse, mètres, analyse géométrique, vérification des tolérances — en itérant étroitement avec les usineurs pour que ce qui était dessiné soit réellement réalisable avec les machines disponibles.",
        results:
          "Les deux triangles de frein ont été fabriqués, assemblés et validés — l'unité CC3300-AC a parcouru l'intégralité de l'itinéraire Douala–Yaoundé via Eséka en conditions réelles d'exploitation. La leçon durable a porté sur les limites de la pensée du bureau d'études : des tolérances supposant des capacités d'atelier indisponibles ont coûté des reprises, et consulter le fabricant avant de figer les cotes a tout résolu rapidement. Le concepteur et le fabricant ne sont pas des adversaires dans une négociation de tolérances — ce sont des collaborateurs sur le même problème.",
      },
      "motorised-wheelbarrow": {
        title: "Brouette motorisée",
        outcome:
          "Une brouette motorisée construite à la main en trois semaines — moteur de trottinette électrique reconditionné, confortable pour des utilisateurs de 1,5 m à 1,9 m.",
        lead: "Construite à la main, avec un moteur de trottinette électrique reconditionné.",
        headlines: [
          "Une brouette manuelle fatigue vite.",
          "Souder, couper, essayer, corriger.",
          "Trois semaines de travail, et moins d'effort pour l'opérateur.",
        ],
        facts: [
          { label: "Construite en", value: "3 semaines" },
          { label: "Utilisateurs de", value: "1,5 à 1,9 m" },
          { label: "Moteur", value: "Trottinette électrique reconditionnée" },
          { label: "Fabrication", value: "Entièrement à la main" },
        ],
        problem:
          "Sur les chantiers et dans les exploitations agricoles au Cameroun, une brouette manuelle exige un effort lourd et soutenu — elle fatigue vite et exclut quiconque dispose de moins de force dans le haut du corps. Le cahier des charges : une brouette motorisée facile et confortable pour des tailles de 1,5 m à 1,9 m, à budget serré et sans aucun outil de modélisation 3D ni de simulation.",
        approach:
          "De l'ingénierie purement manuelle — soudure, découpe et assemblage du châssis à la mesure et par itérations, sans CAO ni FEA en secours ; chaque décision prise physiquement et corrigée à l'atelier. Trois semaines de recherche ont permis de trouver un moteur de trottinette électrique reconditionné avec roue pré-montée de 35–40 cm, idéal pour la plage de tailles. Lorsqu'un collaborateur, Badou, a signalé que les utilisateurs plus petits étaient mal servis et qu'un mécanisme réglable dépassait le budget, la solution a été d'augmenter le diamètre de la roue — rehaussant tout le châssis juste ce qu'il fallait. Une contrainte est devenue un principe de conception.",
        results:
          "Achevée en trois semaines et validée comme confortable pour des hommes de 1,75–1,90 m et des femmes de 1,50–1,90 m, avec un moteur qui réduit l'effort de l'opérateur et prolonge nettement la durée de travail par rapport à une brouette manuelle. La vraie leçon a porté sur l'échelle des outils : une approche CAO-et-simulation aurait ajouté quatre à six semaines ici, sans gain proportionné. Le bon outil est celui dont le travail a réellement besoin.",
      },
      "pedal-power-charger": {
        title: "Chargeur de téléphone à pédales",
        outcome:
          "Une station de recharge à énergie humaine pour les milieux à faible accès à l'électricité — châssis mécano-soudé validé par FEA, dimensionné du 5ᵉ au 95ᵉ percentile anthropométrique.",
        lead: "Une station de recharge à énergie humaine pour les milieux à faible accès à l'électricité.",
        facts: [
          { label: "Construit en", value: "3 semaines" },
          { label: "Équipe", value: "3 personnes" },
          { label: "Utilisateurs", value: "du 5ᵉ au 95ᵉ percentile" },
          { label: "Présenté au", value: "Festival de l'HTTTC, 2023" },
        ],
        mainCaption: "Le prototype dans l'atelier",
        headlines: [
          "Sans courant, impossible de recharger son téléphone.",
          "L'essentiel de l'effort a porté sur le châssis.",
          "Un prototype fonctionnel, présenté au festival.",
        ],
        problem:
          "Les coupures fréquentes à l'Université de Douala empêchaient régulièrement les étudiants de recharger leur téléphone — le reflet d'une électricité peu fiable partout au Cameroun. En tant que chef de projet, j'ai fixé à une équipe de trois à l'HTTTC un objectif exigeant : concevoir et construire un chargeur à énergie humaine en trois semaines pour le Festival Sciences & Ingénierie, à budget serré, sans expérience préalable en mécano-soudure ni en FEA, et confortable du 5ᵉ au 95ᵉ percentile.",
        approach:
          "Nous avons travaillé selon le Design-for-Manufacturing et une boucle Empathize–Define–Ideate–Prototype–Test ; j'ai appris seul, en une semaine, la mécano-soudure avancée sous SolidWorks et la FEA pour tenir le délai. L'essentiel de l'effort a porté sur le châssis — une transmission par poulie à double gorge et toute l'électronique intégrée dans la structure. Lorsque la FEA a révélé des concentrations de contraintes aux jonctions critiques au-delà de 800 N, j'ai ajouté des goussets de renfort stratégiques contre la fatigue, et retenu du tube acier creux pour son rapport résistance/poids.",
        results:
          "Un prototype fonctionnel présenté au Festival de l'HTTTC, prouvant la recharge à énergie humaine comme réponse viable en milieu à faible accès énergétique. L'approche pilotée par la simulation a détecté les faiblesses structurelles avant fabrication et réduit les itérations physiques coûteuses. C'est aussi là qu'un principe s'est ancré : concevoir pour la diversité anthropométrique n'est pas une contrainte — c'est la mesure de la valeur réelle d'une conception.",
        videoNote: "L'animation d'origine du projet. Les textes à l'écran sont en anglais.",
        ctaTitle: "Vous voulez les plans ?",
        ctaBody:
          "Les plans 2D ne sont pas publiés ici. Si vous les voulez, écrivez-moi directement et nous conviendrons du paiement.",
        cta: "M'écrire",
      },
      "beans-unwrapping-machine": {
        title: "Machine à décortiquer les haricots",
        outcome:
          "Une machine automatisée à poulie double gorge pour petits agriculteurs — portable, entretenable localement et conçue pour un rendement de plus de 85 % avec un effort minimal.",
        lead: "Une machine portable pour petits agriculteurs, entretenable sur place.",
        headlines: [
          "À Maroua, les haricots se décortiquaient à la main.",
          "Des lames réglées pour décortiquer sans casser les grains.",
          "Construite et entretenue là où elle est nécessaire.",
        ],
        facts: [
          { label: "Rendement visé", value: "85 %+" },
          { label: "Espacement des lames", value: "5 cm" },
          { label: "Une lame tous les", value: "120°" },
          { label: "Conçue pour", value: "Petits agriculteurs" },
        ],
        problem:
          "Lors d'une visite à Maroua, dans le nord du Cameroun, j'ai vu des agriculteurs décortiquer les haricots entièrement à la main — un travail lent et éprouvant qui bridait leur production. Les machines pour le faire étaient soit indisponibles localement, soit inabordables pour les petites et moyennes exploitations. Toute vraie solution devait convenir à l'Afrique centrale rurale : matériaux limités, pas de maintenance spécialisée, portabilité entre communautés dispersées — tout en atteignant plus de 85 % de rendement, en réduisant l'effort et en respectant l'hygiène et la sécurité, à budget serré.",
        approach:
          "J'ai construit des configurations de prototype concurrentes avant de trancher, en choisissant la conception finale selon la disponibilité des matériaux et la fabricabilité. Des lames à dimensions variables à intervalles de 120° et 5 cm d'espacement ont été réglées — vitesse de rotation contre couple moteur — pour décortiquer sans casser les grains, avec une poulie double gorge répartissant l'entraînement entre moteur, arbre et ventilateur. Le moteur de 1,1 kW prévu étant indisponible, j'ai adapté la conception à un modèle alternatif sans céder sur les objectifs, et équilibré l'épaisseur d'acier face au poids pour la portabilité.",
        results:
          "Une machine qui atteint ses objectifs de performance et peut réellement être construite et entretenue là où elle est nécessaire. Travailler avec Nepitimbaye, Grace et Tatsinda m'a montré que l'ingénierie en milieu contraint doit absorber l'imprévu — et que préparer ses coéquipiers par un accompagnement patient vaut mieux que tout porter seul.",
        videoNote: "L'animation d'origine du projet. Les textes à l'écran sont en anglais.",
        ctaTitle: "Vous voulez les plans ?",
        ctaBody:
          "Les plans 2D ne sont pas publiés ici. Si vous les voulez, écrivez-moi directement et nous conviendrons du paiement.",
        cta: "M'écrire",
      },
      "helical-gear-reducer": {
        title: "Rétro-conception d'un réducteur à engrenages hélicoïdaux",
        outcome:
          "Un projet en freelance : un réducteur à deux étages arrivé en pièces, sans plans, reconstruit en 3D, vérifié et reconçu.",
        lead: "Un projet en freelance : un réducteur à deux étages, reconstruit en 3D, vérifié et reconçu.",
        headlines: [
          "Il est arrivé en pièces, sans aucun plan.",
          "Reconstruit en 3D, puis audité pièce par pièce.",
          "Les mêmes engrenages. Enfin guidés, arrêtés, étanches et lubrifiés.",
        ],
        facts: [
          { label: "Étages", value: "2" },
          { label: "Plans reçus", value: "Aucun" },
          { label: "Rapport global", value: "Inchangé" },
          { label: "Statut", value: "Étude, pas encore fabriqué" },
        ],
        problem:
          "En freelance, on m'a confié un réducteur de vitesse industriel. Il était déjà démonté : aucun plan, aucune trace de l'ordre de montage et, au début, même pas la puissance du moteur. Il restait des pièces, des photos d'atelier et des croquis à la main. Il fallait comprendre la machine, la juger et la corriger.",
        approach:
          "J'ai pris en charge la partie mécanique. Nous avons modélisé chaque pièce, reconstitué l'assemblage et l'avons audité élément par élément : comment chaque arbre est guidé, comment chaque pièce est maintenue, comment l'ensemble est étanche et lubrifié. Claude, un assistant d'IA, a piloté les outils de CAO et de calcul sous ma direction ; les décisions d'ingénierie sont restées les miennes. La version existante a été consignée avec ses défauts avant toute modification, pour que la comparaison reste honnête.",
        results:
          "Un réducteur reconçu, avec les mêmes dentures et le même rapport global, où chaque arbre est correctement guidé, arrêté, étanche et lubrifié, documenté par un jeu de plans complet, une note de dimensionnement et une animation. C'est un résultat d'étude : la version améliorée n'a pas encore été fabriquée ni essayée. La vraie leçon : on peut garder les engrenages et changer tout ce qui décide de la survie d'une machine.",
        videoNote: "Animation de l'assemblage reconçu.",
        ctaTitle: "Vous voulez les plans ?",
        ctaBody:
          "C'est un projet réalisé en freelance : les plans 2D et le dimensionnement ne sont pas divulgués ici. Si vous les voulez, écrivez-moi directement et nous conviendrons du paiement.",
        cta: "M'écrire",
      },
    },

    videoTitle: "L'assemblage en mouvement",
    galleryTitle: "Documentation technique",
    /** Captions of the pictures used in the stories, by file name. */
    captions: {
      "pedal-12": "Modèle 3D : la roue arrière sur son support",
      "pedal-13": "Modèle 3D : le coffre où les téléphones se rechargent",
      "pedal-9": "Simulation : contrainte de von Mises dans le support de roue",
      "banana-2": "Essais de coupe à quatre angles de lame",
      "banana-3": "Comment la puissance arrive au disque à lames",
      "braking-1": "Le triangle de frein CC3300-AC, après le trajet Douala–Yaoundé",
      "beans-8": "Modèle 3D : la machine, ouverte",
      "beans-9": "Modèle 3D : l'arbre et ses lames",
    },
    galleries: {
      "helical-gear-reducer": [
        "Le réducteur reconçu, fermé",
        "Coupe de l'assemblage : deux étages hélicoïdaux, entrée et sortie sur le même axe",
        "L'engrènement du premier étage",
        "Deuxième étage : le pignon intermédiaire et la roue de sortie",
      ],
      "fsae-race-car": ["Champ de pression CFD — illustratif"],
      "banana-pseudostem-shredder": [
        "Plan technique A2 — cotes et assemblage des composants",
        "Résultats des essais en laboratoire — pseudo-tronc broyé",
        "Schéma cinématique de la transmission de puissance",
        "Diagramme du principe de broyage",
        "Essai au pendule pesant — mesure de l'énergie d'impact",
        "Diagramme d'analyse fonctionnelle FAST",
        "Mécanisme de verrouillage de la lame — détail",
        "Arbre principal — plan coté",
        "Plaque avant — plan de la pièce",
        "Châssis de la machine — conception structurelle",
        "Lame de broyage — géométrie et dimensions",
        "Boîte à lames — tôle pliée",
        "Boîte à lames — plaque arrière",
        "Nomenclature complète",
      ],
      "locomotive-braking-analysis": [
        "Le triangle de frein assemblé",
        "Sabots de frein fabriqués (CC2200)",
        "Plans rétro-conçus (CC2200)",
      ],
      "motorised-wheelbarrow": [
        "Plan d'assemblage 2D complet",
        "Ensemble roue, arbre et organe d'entraînement",
        "Plan d'assemblage du châssis",
        "Ensemble moteur — vue éclatée",
        "Modèle 3D — assemblage complet",
        "Modèle 3D — vue de détail",
        "Composants du moteur — vue 2",
        "Composants du moteur — vue 1",
      ],
      "pedal-power-charger": [
        "Calculs de transmission et optimisation du rapport de démultiplication",
        "Schéma du circuit électrique et implantation des composants",
        "Modèle CAO simplifié préparé pour la FEA",
        "Conditions de charge appliquées au châssis en FEA",
        "Structure de support — composants porteurs critiques",
        "Contrainte de von Mises sous charge de 800 N",
        "Structure de support — autre perspective",
        "Modèle 3D — vue 1",
        "Modèle 3D — vue 2",
        "Modèle 3D — vue 3",
        "Ensemble de montage arrière",
        "Analyse des efforts du mécanisme de pédalage",
      ],
      "beans-unwrapping-machine": [
        "Plan explicatif — implantation et assemblage des composants",
        "Plan explicatif — transmission de puissance et arbre",
        "Schéma cinématique de l'entraînement",
        "Schéma cinématique — légende des composants",
        "Assemblage CAO 3D — autre perspective",
        "Assemblage CAO 3D — vue en perspective",
        "Assemblage CAO 3D de l'arbre — autre perspective",
        "Résultats des tests de performance et de validation",
      ],
    },
  },

  services: {
    eyebrow: "Services d'ingénierie",
    title: "De l'ingénierie qui se construit, pas seulement qui se dessine.",
    subtitle:
      "Conception mécanique, simulation et rétro-ingénierie pour les entreprises, les équipes et les entrepreneurs — ancrées dans ce qui peut réellement être fabriqué et entretenu, au Cameroun et au-delà.",
    primaryCta: "Demander une consultation",
    secondaryCta: "Voir les réalisations",
    jumpLabel: "Aller à un service",

    brief: {
      eyebrow: "Démarrer une mission",
      title: "Ce que vous nous envoyez, et ce que vous recevez.",
      bringTitle: "Vous apportez",
      bring: [
        "Un plan, un fichier CAO ou une photo de la pièce",
        "Les conditions d'usage : charge, environnement, budget",
        "Qui la fabriquera, et où",
      ],
      getTitle: "Vous recevez",
      get: [
        "Des plans et des modèles qu'un atelier local peut fabriquer",
        "Une vérification écrite que la conception tient, quand la simulation est prévue",
        "Une recommandation claire : la fabriquer, la modifier ou s'arrêter",
      ],
    },

    offeringsEyebrow: "Ce que nous faisons",
    offeringsTitle: "Quatre façons de transformer un cahier des charges en matériel.",
    offeringsIntro:
      "Chaque service aboutit à quelque chose de concret — une machine, une analyse, un jeu de plans de fabrication.",
    proofLabel: "Voir le projet",

    offerings: {
      "mechanical-design": {
        title: "Conception mécanique & fabrication",
        outcome:
          "D'un cahier des charges à une machine réellement constructible et entretenable localement — plans 2D et 3D complets, dimensionnement des pièces et choix des matériaux.",
        who: "Pour les entreprises et entrepreneurs qui ont besoin d'équipements sur mesure conçus pour des conditions de terrain réelles.",
      },
      simulation: {
        title: "FEA & simulation",
        outcome:
          "Nous testons résistance, contraintes et écoulement d'air par logiciel et détectons les points de rupture avant toute découpe — la FEA (analyse par éléments finis) valide une conception à l'écran, pas à l'atelier.",
        who: "Pour les équipes qui veulent avoir confiance en une conception avant d'engager le budget de fabrication.",
      },
      "reverse-engineering": {
        title: "Rétro-ingénierie",
        outcome:
          "Nous reconstituons des plans et modèles fidèles de pièces sans documentation ni pièces de rechange, afin de pouvoir les refabriquer localement.",
        who: "Pour les exploitants qui maintiennent en service des équipements vieillissants quand les pièces d'origine ne sont plus sur le marché.",
      },
      "energy-consulting": {
        title: "Énergie renouvelable & conseil",
        outcome:
          "Analyse des systèmes énergétiques et accompagnement en ingénierie pour des solutions durables, adaptées au hors-réseau.",
        who: "Pour les organisations œuvrant dans les énergies renouvelables et la durabilité en contexte de pénurie énergétique.",
      },
    } as Record<string, { title: string; outcome: string; who: string }>,

    process: {
      eyebrow: "Notre méthode",
      title: "Un chemin clair, du cahier des charges à la livraison.",
      steps: [
        {
          title: "Comprendre",
          desc: "Nous cartographions le vrai problème et ses contraintes — budget, matériaux, et qui construira et entretiendra le résultat.",
        },
        {
          title: "Concevoir",
          desc: "D'abord les concepts, puis des plans 2D et 3D détaillés avec dimensionnement des pièces et choix des matériaux.",
        },
        {
          title: "Valider",
          desc: "Simulation et analyse pour confirmer que la conception tient — avant toute fabrication.",
        },
        {
          title: "Livrer",
          desc: "Une documentation prête pour la fabrication, itérée avec ceux qui la construisent réellement.",
        },
      ],
    },

    proof: {
      eyebrow: "Preuve",
      title: "Des services livrés sous forme de projets réels.",
      intro: "Chaque offre ici a déjà produit quelque chose de concret.",
      cta: "Parcourir tous les projets",
    },

    models: {
      eyebrow: "Modes de collaboration",
      title: "Comment travailler ensemble.",
      items: [
        { title: "Freelance", desc: "Appui continu en conception et simulation, à distance ou sur site." },
        { title: "Projet", desc: "Un livrable défini — une machine, une analyse, un jeu de documents — cadré de bout en bout." },
        { title: "Conseil", desc: "Revue technique et accompagnement sur vos propres travaux d'ingénierie." },
      ],
    },

    cta: {
      title: "Un besoin qui demande de l'ingénierie ?",
      subtitle:
        "Dites-nous ce que vous construisez. Nous vous dirons comment nous l'aborderions — et ce qu'il faut pour y arriver.",
      primary: "Demander une consultation",
      secondary: "Voir les projets",
    },
  },

  contact: {
    eyebrow: "Contact",
    title: "Parlons de ce que vous construisez.",
    subtitle:
      "Une machine à concevoir, une pièce à rétro-concevoir, une analyse à mener ou un cours à donner — donnez-nous l'essentiel et nous reviendrons vers vous avec notre approche.",
    slaBadge: "Réponse sous 48 heures",

    form: {
      heading: "Envoyer un message",
      name: { label: "Votre nom", placeholder: "Jean Dupont" },
      email: { label: "E-mail", placeholder: "vous@entreprise.com" },
      topic: {
        label: "De quoi s'agit-il ?",
        placeholder: "Choisissez un sujet",
        options: {
          services: "Services d'ingénierie",
          simulation: "Simulation & FEA",
          energy: "Énergie renouvelable",
          training: "Formation & éducation",
          research: "Collaboration de recherche",
          other: "Autre chose",
        } as Record<string, string>,
      },
      message: {
        label: "Message",
        placeholder: "Décrivez votre projet, son contexte et les contraintes — budget, délais, matériaux.",
        hint: "Quelques phrases suffisent. Plus c'est concret, mieux nous pouvons aider.",
      },
      submit: "Envoyer le message",
      submitting: "Envoi…",
      errors: {
        required: "Ce champ est obligatoire.",
        emailInvalid: "Saisissez une adresse e-mail valide.",
        topicRequired: "Veuillez choisir un sujet.",
        messageTooShort: "Veuillez ajouter un peu plus de détails.",
        messageTooLong: "C'est un peu trop long — veuillez raccourcir.",
        rateLimited: "Trop de messages depuis cette connexion. Patientez un instant et réessayez.",
        offline: "La connexion a été coupée : votre message n'est peut-être pas parti. Votre texte est toujours là ; vérifiez votre connexion et renvoyez-le.",
        failed: "L'envoi de votre message a échoué. Réessayez, ou écrivez-nous directement.",
        unavailable:
          "Notre service de messagerie n'est pas encore activé : le message n'est pas parti. Votre texte est conservé ; envoyez-le plutôt par e-mail.",
      } as Record<string, string>,
      emailInstead: "L'envoyer par e-mail",
    },

    success: {
      title: "Message envoyé.",
      body: "Merci de nous avoir contactés — nous reviendrons vers vous sous 48 heures. Pour toute urgence, l'e-mail reste le plus rapide.",
      again: "Envoyer un autre message",
    },

    channels: {
      eyebrow: "Canaux directs",
      title: "Ou contactez-nous directement.",
      intro: "Vous préférez l'e-mail ou un message rapide ? Utilisez ce qui vous convient le mieux.",
      email: "E-mail",
      whatsapp: "Communauté WhatsApp",
      whatsappNote: "Groupe ouvert — ingénieurs, étudiants et créateurs.",
      linkedin: "LinkedIn",
      location: "Basé à",
    },
  },

  about: {
    eyebrow: "À propos de 4TUNHub",
    title: "Un écosystème d'ingénierie, bâti sur la pratique réelle.",
    lead: "4TUNHub réunit services d'ingénierie, formation, recherche et produits en un seul lieu — et rend une ingénierie de haut niveau concrète dans le contexte camerounais et africain au sens large.",
    missionEyebrow: "Mission",
    mission:
      "Transformer le savoir en ingénierie en solutions réellement constructibles, entretenables et transmissibles là où on en a le plus besoin.",
    visionEyebrow: "Vision",
    vision:
      "Devenir un pôle d'ingénierie de référence — le premier réflexe des ingénieurs, étudiants et entreprises pour le savoir, les services et la collaboration en ingénierie, au Cameroun et au-delà.",
    principlesEyebrow: "Nos convictions",
    principlesTitle: "Les principes derrière le travail.",
    principles: [
      { title: "Pensé pour le réel", desc: "Conçu pour les matériaux, les budgets et les personnes qui entretiennent le résultat — pas pour un atelier idéalisé." },
      { title: "La preuve avant les promesses", desc: "Chaque affirmation s'appuie sur un projet réel, un chiffre réel, un résultat réel." },
      { title: "Un savoir qui se diffuse", desc: "L'ingénierie ne se démultiplie que lorsqu'elle s'enseigne — la formation fait donc partie de la mission." },
    ],
    founderEyebrow: "Le fondateur",
    founderTitle: "L'ingénieur derrière l'écosystème.",
    founderCta: "Voir le portfolio complet",
  },

  founderPage: {
    back: "À propos",
    contactCta: "Travailler avec Donfack",
    resumeCta: "Télécharger le CV",
    sections: {
      experience: "Expérience",
      education: "Formation",
      portfolio: "Portfolio",
      skills: "Compétences & outils",
      certifications: "Certifications",
      awards: "Prix & distinctions",
      connect: "Contact",
    },
    portfolioIntro: "Les projets d'ingénierie derrière 4TUNHub — chacun documenté sous forme d'étude de cas complète.",

    talks: {
      title: "Conférences & sessions",
      intro:
        "Les sessions animées pour le Douala City SOLIDWORKS User Group et ses chapitres frères à travers l'Afrique, et les panels auxquels il est invité. Toutes sont publiques, et chacune renvoie à sa propre page.",
      roles: { hosted: "Organisée", cohosted: "Co-organisée", spoke: "Intervenant" },
      archive: "Le programme complet sur SWUGN",
      videos: "Voir les sessions",
    },
    skillGroups: { software: "Logiciels", technical: "Technique", workshop: "Atelier" },
    viewProject: "Voir l'étude de cas",
  },

  community: {
    // Micro-copie partagée — aussi utilisée par la page d'accueil et le gabarit de route.
    join: "Rejoindre la communauté WhatsApp",
    note: "Groupe ouvert · ingénieurs, étudiants et créateurs",
    live: "En ligne",

    eyebrow: "Communauté · En ligne",
    title: "Ingénieurs, étudiants et créateurs — déjà à l'œuvre ensemble.",
    subtitle:
      "4TUNHub n'est pas qu'un studio. C'est une communauté grandissante, au Cameroun et au-delà — un groupe WhatsApp ouvert, une infolettre d'ingénierie suivie par 3 200 lecteurs et un groupe d'utilisateurs SolidWorks. Chacun y est le bienvenu.",
    primaryCta: "Rejoindre la communauté WhatsApp",
    secondaryCta: "Suivre sur LinkedIn",

    channelsEyebrow: "Où l'on se retrouve",
    channelsTitle: "Comment nous rejoindre.",
    channelsIntro: "Choisissez l'espace qui vous convient — tous sont actifs aujourd'hui.",
    channels: {
      whatsapp: {
        title: "Communauté WhatsApp",
        desc: "Le point de rencontre au quotidien — questions, retours, entraide sur les projets et annonces. Un groupe ouvert aux ingénieurs, étudiants et créateurs.",
        action: "Rejoindre le groupe",
      },
      rem: {
        title: "L'infolettre The REM",
        desc: "Renewable Energy Mall & Engineering Review — analyses d'énergie et d'ingénierie fondées sur les premiers principes, lues par plus de 3 200 ingénieurs et décideurs.",
        action: "Lire The REM",
      },
      linkedin: {
        title: "LinkedIn",
        desc: "Suivez le fondateur pour des comptes rendus de projets, des analyses d'ingénierie et l'actualité de la communauté.",
        action: "Suivre sur LinkedIn",
      },
    } as Record<string, { title: string; desc: string; action: string }>,

    whoEyebrow: "Qui en fait partie",
    whoTitle: "Une communauté ancrée dans la pratique réelle.",
    whoBody:
      "Des étudiants qui affûtent leurs compétences en CAO et en simulation, des ingénieurs en exercice qui échangent, et des créateurs qui transforment leurs idées en machines — tous au même endroit, depuis Dschang et bien au-delà.",
    whoStats: [
      { value: "3 200+", label: "lecteurs de l'infolettre The REM" },
      { value: "300+", label: "au sein du groupe SolidWorks de Douala" },
      { value: "Ouvert", label: "groupe WhatsApp, gratuit" },
    ],

    ethosEyebrow: "Comment ça marche",
    ethosTitle: "Quelques principes simples.",
    ethos: [
      { title: "De la vraie aide, du vrai travail", desc: "Partagez ce que vous concevez et recevez des retours d'ingénierie concrets — pas des encouragements vagues." },
      { title: "Chacun transmet", desc: "La communauté se renforce quand chacun partage ce qu'il sait. Demandez librement, répondez généreusement." },
      { title: "Le respect d'abord", desc: "Étudiants, professionnels et amateurs partagent l'espace. Gardons-le accueillant et pertinent." },
    ],

    cta: {
      title: "Venez construire avec nous.",
      subtitle:
        "Le groupe est ouvert et actif. Rejoignez la conversation et présentez ce sur quoi vous travaillez.",
      primary: "Rejoindre la communauté WhatsApp",
      secondary: "Nous écrire directement",
    },
  },

  academy: {
    eyebrow: "4TUNHub Academy",
    title: "Apprendre une ingénierie qui se concrétise.",
    subtitle:
      "Une formation pratique en CAO, simulation et systèmes énergétiques — enseignée à partir de projets réellement livrés, pour les ingénieurs et les étudiants au Cameroun et au-delà.",
    primaryCta: "Rejoindre la liste d'attente",
    secondaryCta: "Commencer gratuitement",

    sessions: {
      eyebrow: "Organisé en public",
      title: "Des séances que nous avons organisées, en vidéo.",
      intro:
        "Avant l'ouverture d'un cours, ces sessions en direct ont été animées pour le Douala City SOLIDWORKS User Group : chacune par un intervenant certifié, organisée par Donfack Fortune et enregistrée. Appuyez sur l'une d'elles pour la regarder ici, avec ce qu'elle couvre et ses chapitres.",
      open: "Voir la session",
      archive: "Le programme complet",
    },

    start: {
      eyebrow: "Par où commencer",
      title: "Choisissez ce que vous voulez faire.",
      intro:
        "Trois portes d'entrée, toutes gratuites, sans compte.",
      items: {
        path: {
          goal: "Je veux penser en ingénieur",
          title: "Raisonner en ingénieur.",
          body: "Treize courtes leçons issues du Lab 4TUNHub : transformer une charge suspendue en une force et un moment, puis dimensionner une plaque d'acier en résistance et en rigidité. Une vérification à chaque étape, puis de la pratique sur vos propres valeurs.",
          cta: "Commencer le parcours",
          alt: "La première page du parcours Engineering Thinking",
        },
        library: {
          goal: "Je veux un bon livre",
          title: "La bibliothèque.",
          body: "Des livres d'ingénierie à lire gratuitement, en français et en anglais. Appuyez sur une couverture pour l'ouvrir : à qui il s'adresse, ce qu'il contient et où le lire.",
          cta: "Ouvrir la bibliothèque",
          alt: "Quatre couvertures de livres de la bibliothèque",
        },
        free: {
          goal: "Je veux aller plus loin, gratuitement",
          title: "Des endroits gratuits pour apprendre.",
          body: "Les meilleurs cours, logiciels et manuels gratuits pour SolidWorks, la simulation et la mécanique, préparation au CSWA comprise. Chacun renvoie vers la page de son auteur.",
          cta: "Ouvrir la liste",
          alt: "Les couvertures de quatre des ressources de la liste",
        },
      },
    },

    videos: {
      eyebrow: "Sur YouTube",
      title: "Regardez comment on fait.",
      intro:
        "Les derniers tutoriels de simulation de la chaîne @4TUNHUB, en anglais. Chacun se regarde ici, avec ses chapitres et les fichiers utilisés à l'écran.",
      watch: "Regarder",
      all: "Voir les {n} vidéos",
    },

    cta: {
      title: "Soyez prévenu à l'ouverture d'un cours.",
      subtitle:
        "L'Academy ouvre par étapes. Rejoignez la liste d'attente et nous vous contacterons dès qu'un parcours démarre.",
      primary: "Rejoindre la liste d'attente",
      secondary: "Voir les projets",
    },
  },

  /** La bibliothèque : des livres d'ingénierie, montrés par leur couverture. */
  shelf: {
    metaTitle: "Bibliothèque : livres d'ingénierie gratuits",
    metaDescription:
      "Des livres d'ingénierie en français et en anglais, à lire gratuitement sur la page de leur propriétaire : mécanique, électronique, maths, programmation et conception.",
    eyebrow: "Académie",
    title: "Bibliothèque",
    intro: "Des livres d'ingénierie à lire gratuitement. Appuyez sur une couverture pour l'ouvrir.",
    rule: "Chaque livre s'ouvre sur la page de son propriétaire. Nous ne les hébergeons pas et ne les vendons pas.",
    searchLabel: "Chercher dans la bibliothèque",
    searchPlaceholder: "Chercher : statique, Python, circuits…",
    all: "Tout",
    results: "livres",
    reset: "Effacer les filtres",
    empty: "Aucun livre ne correspond pour l'instant.",
    free: "Gratuit",
    readFree: "Lire gratuitement",
    buy: "Acheter",
    close: "Fermer",
    filters: {
      subject: {
        label: "Matière",
        options: {
          mechanical: "Mécanique",
          electronics: "Électronique",
          maths: "Maths et physique",
          programming: "Programmation",
          design: "Conception et dessin",
        },
      },
      lang: { label: "Langue", options: { en: "English", fr: "Français" } },
    },
    ctaTitle: "Vous ne savez pas par où commencer ?",
    ctaSubtitle: "L'Académie propose un parcours guidé pour débuter et une liste de lieux pour apprendre gratuitement.",
    ctaPrimary: "Retour à l'Académie",
    ctaSecondary: "Apprendre gratuitement",
  },

  freeResources: {
    metaTitle: "Où apprendre l'ingénierie gratuitement",
    metaDescription:
      "Cours, logiciels et manuels gratuits pour SolidWorks, LS-DYNA et la simulation, la mécanique, le dessin et la CAO, gratuits uniquement.",
    eyebrow: "Academy · Ressources gratuites",
    title: "Où apprendre l'ingénierie gratuitement.",
    intro:
      "Les meilleurs cours, logiciels et manuels gratuits que nous connaissons pour SolidWorks, la simulation et la mécanique. Chaque lien mène à la page de son propriétaire ; nous n'hébergeons le cours de personne.",
    rule: "Les offres gratuites changent. Si un lien a bougé ou si une offre a pris fin, dites-le-nous et nous corrigerons.",
    open: "Ouvrir",
    langLabel: "Enseigné en",
    costs: {
      free: "Gratuit",
      account: "Compte gratuit",
      audit: "Gratuit en auditeur libre",
    } as Record<string, string>,
    langs: { en: "English", fr: "Français", both: "English · Français" } as Record<string, string>,
    groups: {
      solidworks: {
        title: "SolidWorks et l'examen CSWA",
        body: "Commencez ici. SOLIDWORKS a rendu toute sa bibliothèque de formation gratuite en juillet 2026, ainsi que son logiciel pour étudiants.",
      },
      francais: {
        title: "En français",
        body: "Des cours et guides gratuits en français. Plusieurs cours universitaires français n'existent plus qu'en sessions archivées : vérifiez chacun avant de vous organiser autour.",
      },
      simulation: {
        title: "LS-DYNA et simulation",
        body: "Les tutoriels du solveur lui-même, des logiciels étudiants gratuits, et les cours universitaires derrière la méthode.",
      },
      mechanics: {
        title: "Mécanique, matériaux et physique",
        body: "La théorie que le logiciel ne fait pas à votre place. Les options en français sont indiquées.",
      },
      drawing: {
        title: "Dessin et GD&T",
        body: "Lire et écrire le langage d'un plan. Plus léger qu'un cours complet, mais gratuit.",
      },
      cad: {
        title: "Autres outils de CAO",
        body: "Pas de PC puissant, ou pas de licence : des outils gratuits, dans le navigateur ou hors ligne.",
      },
      code: {
        title: "Code, calcul et IA",
        body: "Python et MATLAB pour ingénieurs, et des cours gratuits pour travailler avec l'IA.",
      },
    } as Record<string, { title: string; body: string }>,
    ctaTitle: "Envie d'apprendre avec nous ?",
    ctaSubtitle:
      "Tout cela se suit seul, gratuitement. Pour le contenu de l'Academy, commencez par l'Academy.",
    ctaPrimary: "Voir l'Academy",
    ctaSecondary: "Vidéos YouTube",
  },

  /** Cartes de séance : une séance que nous avons organisée, avec son image, son intervenant et un lecteur en fenêtre. */
  session: {
    with: "Avec",
    watch: "Regarder",
    eventPage: "Page de l'événement",
    onYoutube: "Ouvrir sur YouTube",
    close: "Fermer",
    learnTitle: "Ce que la séance couvre",
    length: "Durée",
    roles: { hosted: "Organisée", cohosted: "Co-organisée", spoke: "Intervenant" } as Record<string, string>,
  },

  library: {
    metaTitle: "Vidéos YouTube : tutoriels et fichiers",
    metaDescription:
      "Tous les tutoriels LS-DYNA et LS-PrePost de la chaîne @4TUNHUB, dans l'ordre, avec les fichiers keyword et les modèles utilisés à l'écran. Gratuit.",
    eyebrow: "Académie · Vidéos YouTube",
    title: "Chaque tutoriel, avec les fichiers utilisés à l'écran.",
    intro:
      "Tous les tutoriels de la chaîne YouTube @4TUNHUB, dans l'ordre où les suivre, avec les fichiers utilisés à l'écran pour construire le modèle en même temps. La physique d'abord, le logiciel ensuite. Gratuit.",
    languageNote: "Les vidéos sont en anglais.",
    subscribe: "S'abonner sur YouTube",
    startHere: "Commencer par le premier épisode",
    series: {
      setup: {
        title: "Premiers pas",
        body: "Installer LS-PrePost, passer les premiers plantages et prendre ses repères avant de construire quoi que ce soit.",
      },
      "ball-plate": {
        title: "Impact bille-plaque",
        body: "Une bille d'acier frappe une plaque. Un seul modèle, du maillage au résultat, puis lu, modifié à la main et vérifié.",
      },
      "bracket-static": {
        title: "Analyse statique d'une équerre",
        body: "Une équerre en aluminium boulonnée en quatre trous, sous 10 MPa. Une réponse statique avec un solveur explicite, faite proprement.",
      },
    } as Record<string, { title: string; body: string }>,
    episode: "Épisode",
    withFiles: "Fichiers",
    back: "Tous les épisodes",
    play: "Lire la vidéo",
    playerNote: "La vidéo ne se charge depuis YouTube que lorsque vous appuyez sur lecture.",
    watchOnYoutube: "Voir sur YouTube",
    learnTitle: "Ce que vous apprendrez",
    chaptersTitle: "Chapitres",
    chaptersHint: "Appuyez sur un chapitre pour démarrer la vidéo à cet endroit.",
    prev: "Précédent",
    next: "Suivant",
    files: {
      title: "Fichiers de l'épisode",
      none: "Pas de fichier pour celui-ci : tout se fait sur votre propre installation.",
      kinds: {
        keyword: "Fichier keyword LS-DYNA",
        geometry: "Géométrie, IGES",
      } as Record<string, string>,
      gateTitle: "Laissez un e-mail pour télécharger.",
      gateBody:
        "Les fichiers sont gratuits. Votre adresse sert à vous prévenir quand le prochain épisode et ses fichiers sont en ligne : un e-mail par épisode. Répondez « stop » à l'un d'eux et c'est terminé.",
      submit: "Obtenir les fichiers",
      submitting: "Ouverture…",
      download: "Télécharger",
      unlocked: "Les fichiers sont à vous. Téléchargez-les ci-dessous.",
      unlockedLost: "Nous n'avons pas pu vous ajouter à la liste pour l'instant, mais les fichiers sont ouverts.",
      privacy: "Confidentialité",
    },
  },

  path: {
    metaTitle: "Raisonner en ingénieur : un parcours guidé",
    metaDescription:
      "Des leçons guidées et gratuites du 4TUNHUB Lab : transformer une charge suspendue en force et en moment, puis dimensionner une plaque d'acier en résistance et en rigidité. Chaque formule avec son dessin, son piège et un exercice.",
    eyebrow: "Académie · Parcours guidé",
    title: "Raisonner en ingénieur",
    tagline: "D'une charge à une pièce.",
    intro:
      "Des leçons courtes, une étape à la fois. Chaque formule arrive avec un dessin, son origine, le piège, un exemple résolu et un exercice que vous faites vous-même. Pas de compte : votre progression reste sur cet appareil.",
    free: "Gratuit",
    need: "Il vous faut",
    able: "Vous saurez",
    bossBody: "Dimensionnez la console murale sur vos propres valeurs : huit réponses. La vérification d'un fichier de pièce envoyé n'est pas encore disponible ici.",
    start: "Commencer le parcours",
    resume: "Reprendre où vous en étiez",
    trail: {
      unit: "Unité {n}",
      lessons: "{n} leçons",
      oneLesson: "1 leçon",
      final: "Défi final",
      boss: "Défi final",
      progress: "Fait : {n} sur {t}",
      kinds: { lesson: "Leçon", warmup: "Échauffement", boss: "Défi final" },
      states: { done: "Terminé", current: "À suivre", open: "Commencé", locked: "Verrouillé" },
      node: "{k} : {t}. {s}",
      part: "Étape {n} sur {t}",
      minutes: "~{m} min",
      start: "Commencer",
      continue: "Continuer",
      review: "Revoir",
      open: "Ouvrir",
      lockedBody: "Terminez les étapes au-dessus pour l'ouvrir.",
      bossLocked: "S'ouvre quand toutes les unités au-dessus sont terminées.",
      doneBody: "Terminé. Rouvrez-le quand vous voulez : les XP ne comptent que la première fois.",
      warmupBody: "La console d'entraînement, résolue pas à pas, puis quelques exercices.",
      xp: "+{n} XP",
      more: "Plus de pratique",
      moreBody: "Des défis au-delà de la console, ouverts à tout moment. Chacun vaut 30 XP la première fois que vous le réussissez.",
      challenges: "{n} défis · 30 XP chacun",
      window: "Le parcours, unité par unité",
      steps: "{n} étapes",
      cleared: "Réussi",
      device: "Votre progression reste uniquement sur cet appareil.",
    },
    courses: {
      label: "Cours",
      et: "Raisonner en ingénieur",
      gdt: "GD&T",
      sw: "SOLIDWORKS",
      soon: "Bientôt",
      soonNote: "{c} est en cours d'écriture. Il s'ouvrira ici, sur le même parcours.",
      streak: "Série : {n} j",
      streakBody: "Un jour compte quand vous terminez une étape de leçon ou un exercice pratique. Un jour manqué sur 7 est pardonné.",
      streakToday: "Aujourd'hui compte déjà.",
      streakOpen: "Terminez une étape aujourd'hui pour la garder.",
      streakBest: "Votre record : {n} jours.",
      xp: "{n} XP",
      xpBody: "Une étape terminée rapporte 10, une leçon terminée 20 de plus, un échauffement ou un défi pratique 30, la console 100. Seulement la première fois.",
      xpToday: "Aujourd'hui : {n} XP.",
    },
    share: {
      title: "Vous avez terminé cette unité. Faites-en une carte.",
      body: "Une image pour WhatsApp ou LinkedIn. Elle est créée sur cet appareil : votre nom n'est ni enregistré ni envoyé.",
      name: "Votre nom (facultatif)",
      save: "Enregistrer l'image",
      share: "Partager",
      failed: "L'image n'a pas pu être créée. Réessayez, ou faites une capture d'écran.",
      alt: "Aperçu de votre carte",
      headline: "Unité {n} terminée",
      honest: "Terminé en ligne, pas un certificat.",
    },
    player: {
      close: "Fermer la leçon : votre place est gardée",
      progress: "Progression de la leçon",
      xpNow: "XP gagnés dans cette leçon aujourd'hui",
      checkLabel: "Vérifier",
      continue: "Continuer",
      tryAgain: "Réessayer",
      praise: ["Juste.", "Exactement.", "Parfait."],
      notYet: "Pas encore",
      notYetBody: "Regardez de nouveau, puis réessayez.",
      workTitle: "Faisons-le ensemble",
      workNote: "Tapez la réponse pour continuer. Cet exercice ne compte plus pour le tampon « Pratiqué ».",
      pickNote: "La bonne réponse est marquée. Choisissez-la pour continuer. Cet exercice ne compte plus pour le tampon « Pratiqué ».",
      review: "Révision : les XP ont été gagnés la première fois",
      complete: "Leçon terminée",
      xp: "XP",
      firstTry: "1er essai",
      time: "Temps",
      tally: "{n} étapes × 10",
      bonus: "Bonus de leçon",
      total: "Cette leçon",
      streak: "jour d'affilée !",
      streakMany: "jours d'affilée !",
      streakBody: "Aujourd'hui compte. Revenez demain pour passer à {n}.",
      toWarmup: "Suite : l'échauffement",
      teaserLabel: "Une question pour la prochaine leçon",
      teasers: {
        units: "Pourquoi peut-on diviser des newtons par des millimètres carrés sans jamais convertir le résultat ?",
        "turning-force": "Pourquoi une porte s'ouvre-t-elle d'un doigt à la poignée, et bouge-t-elle à peine quand on pousse près de la charnière ?",
        cantilever: "Un plongeoir n'est tenu que d'un côté. Que doit faire le mur pour le garder en place ?",
        allowable: "Pliez un peu un trombone, il revient. Pliez-le beaucoup, il reste plié. Qu'est-ce qui a changé ?",
        bending: "Quand une plaque fléchit, un bord s'étire et l'autre se comprime. Que se passe-t-il au milieu ?",
        section: "Une règle posée à plat plie facilement. Sur la tranche, elle bouge à peine. Pourquoi ?",
        thickness: "Votre calcul donne une épaisseur qu'aucun magasin ne vend. Quelle plaque achetez-vous ?",
        limit: "Votre console est résistante, mais elle fléchit. Jusqu'où est-ce acceptable ?",
        export: "Votre modèle est juste. Qu'est-ce qui peut encore mal tourner dans le fichier envoyé ?",
      },
    },
    lesson: {
      back: "Le parcours",
      head: "Carte {c} · Leçon {i} sur {t} · ~{m} min",
      part: "Étape {n} sur {t}",
      minLeft: "~{m} min restantes",
      underMinute: "moins d'une minute",
      answerFirst: "Répondez à l'exercice pour continuer",
      continue: "Continuer",
      done: "Leçon terminée",
      cardDone: "Carte terminée",
      endSum: "Exercices dans la tolérance : {n} sur {t}",
      next: "Leçon suivante",
      toPath: "Retour au parcours",
      readAll: "Tout ouvrir",
    },
    check: {
      notYet: "Pas encore.",
      right: "Dans la tolérance. C'est ça.",
      show: "Montrez-moi le calcul",
      numberOnly: "Tapez seulement le nombre : l'unité est déjà écrite.",
      unreadable: "Ce n'est pas un nombre lisible.",
      ambiguous: "Cette virgule est-elle décimale ou un séparateur de milliers ? Écrivez les décimales avec un point.",
      empty: "Tapez d'abord une réponse.",
      choose: "Choisissez d'abord une réponse.",
      stamp: "Conforme",
    },
  },

  practice: {
    metaTitle: "Pratique : Raisonner en ingénieur",
    metaDescription:
      "Des exercices gratuits sur vos propres valeurs : ajustements, position au maximum de matière, vérification manuelle avant calcul, propriétés de masse en CAO et la console murale. Chaque réponse est vérifiée.",
    finalEyebrow: "Défi final",
    groups: {
      calculator: { title: "Une calculatrice suffit", body: "Calculs de bureau d'études et de simulation. Fonctionne sur téléphone." },
      cad: { title: "De préférence avec SOLIDWORKS", body: "Modélisez la pièce, puis lisez ses valeurs dans les propriétés de masse. Le calcul à la main est possible aussi." },
    },
    warmup: {
      title: "Échauffement pour la console",
      done: "Unité terminée",
      allDone: "Échauffement terminé",
      next: "Unité suivante",
    },
    load: {
      eyebrow: "Essai de charge",
      holds: "Votre console de {t} mm tient",
      fails: "Votre plaque de {t} mm ne passe pas",
      summary:
        "Votre console sous {m} kg, épaisseur {t} mm : contrainte {s} MPa sur {sa} admissibles, flèche en bout {d} mm sur {dl} admissibles.",
      stress: "Contrainte de flexion à l'encastrement",
      sag: "Flèche au trou de charge",
      of: "{a} sur {b} {u}",
      within: "dans la limite",
      over: "au-dessus",
      scaleTop: "{s} MPa, admissible",
      stamp: "Essai réussi",
      failBody:
        "Une étape peut découler correctement d'une erreur précédente. Corrigez la réponse antérieure, ou tirez de nouvelles valeurs, puis recommencez l'essai.",
      replay: "Recharger",
      scaleNote: "La flèche est dessinée {k} fois plus grande. Le trait pointillé marque la descente maximale du trou de charge.",
      theory: "Théorie des poutres, flexion seule : trous et boulons ignorés, poids propre de la plaque négligé comme dans l'énoncé.",
    },
    run: {
      preparing: "Préparation de vos valeurs…",
      needsScript: "Cette page a besoin de JavaScript pour tirer vos valeurs et vérifier vos réponses.",
      toAnswers: "Aller aux cases de réponse",
      newNumbers: "Nouvelles valeurs",
      confirmNew: "Tirer de nouvelles valeurs ? Vos réponses sur celles-ci seront effacées.",
      answers: "Vos réponses",
      cleared: "{n} sur {t} validées",
      rules: "{n} essais par étape sur ces valeurs. La même réponse envoyée deux fois, ou une réponse illisible, ne coûte rien.",
      checkButton: "Vérifier",
      hint: "Indice :",
      left: "Essais restants sur cette étape : {n}",
      spent: "Plus d'essai sur cette étape. De nouvelles valeurs vous font repartir de zéro.",
      allClear: "Défi réussi",
      allClearBody: "Toutes les étapes sont justes sur ces valeurs. De nouvelles valeurs permettent de le prouver encore.",
    },
  },

  /** Le tableau de bord de « Raisonner en ingénieur » : première visite, retour, tampons, sauvegarde. */
  board: {
    tryNow: "Essayez tout de suite",
    question: "Un moteur de 18 kg pend à un crochet. Avec quelle force tire-t-il ?",
    given: "Prenez g = 9,81 m/s². Une calculatrice suffit.",
    answer: "Votre réponse",
    check: "Vérifier",
    miss: "Pas encore. Une masse n'est pas une force : qu'est-ce qui transforme l'une en l'autre ?",
    right: "Dans la tolérance.",
    rightBody: "C'était votre premier exercice. Les leçons partent de là et vont jusqu'à une vraie pièce.",
    cardBar: "Exercices de la carte {c} faits : {n} sur {t}",
    start: "Commencer la première leçon",
    skip: "Ou aller directement à la première leçon",
    welcome: "Reprendre où vous en étiez",
    newStamp: "Nouveau tampon : {s}",
    stampName: "Carte {c}, {level}",
    part: "Partie {n} sur {t}",
    challenge: "Défi pratique en cours",
    allRead: "Toutes les leçons sont lues",
    allReadBody: "Exercez-vous sur vos propres valeurs.",
    continue: "Continuer",
    nextStamp: "Prochain tampon",
    oneLesson: "1 leçon avant « Vu » sur la carte {c}",
    lessons: "{n} leçons avant « Vu » sur la carte {c}",
    oneCheck: "1 exercice avant « Pratiqué » sur la carte {c}",
    checks: "{n} exercices avant « Pratiqué » sur la carte {c}",
    allStamps: "Toutes les cartes sont pratiquées",
    stampsEarned: "Tampons obtenus",
    of: "{n} sur {t}",
    days: "Jours de travail ici",
    levels: { seen: "Vu", practised: "Pratiqué", proven: "Prouvé" },
    assembly: "Votre console : {n} pièces sur {t} en place",
    stamps: {
      label: "Tampons",
      seen: "Vu",
      practised: "Pratiqué",
      proven: "Prouvé",
      notYet: "pas encore",
    },
    keep: {
      title: "Gardez votre progression",
      body: "Votre travail est gardé dans ce navigateur seulement. Effacer ses données, ou changer d'appareil, repart de zéro : enregistrez un fichier pour l'emporter.",
      save: "Enregistrer ma progression",
      load: "Charger un fichier enregistré",
      startOver: "Tout recommencer",
      saved: "Un fichier avec votre progression a été enregistré dans vos téléchargements.",
      loaded: "Votre progression enregistrée est de retour.",
      notOurs: "Ce n'est pas un fichier de progression de cette page.",
      confirmLoad: "Remplacer la progression de cet appareil par celle du fichier ?",
      confirmReset: "Effacer vos leçons, réponses et tampons sur cet appareil ? Un fichier enregistré n'est pas touché.",
      reset: "Progression effacée. Vous repartez de zéro.",
    },
  },

  research: {
    eyebrow: "Recherche & R&D",
    title: "Une recherche à finalité industrielle.",
    subtitle:
      "Une recherche appliquée en énergies renouvelables, durabilité et systèmes industriels — ancrée dans les réalités d'infrastructure d'Afrique de l'Ouest et centrale, pas dans des abstractions.",
    primaryCta: "Collaborer sur un projet de recherche",
    secondaryCta: "Voir les projets",
    jumpLabel: "Aller à un axe de recherche",

    approach: {
      eyebrow: "Notre méthode",
      steps: [
        {
          title: "Partir du terrain",
          desc: "Un vrai manque : une pièce introuvable, des déchets brûlés, un courant qui n'est pas là.",
        },
        {
          title: "Construire et tester",
          desc: "Une conception, un essai en laboratoire ou une analyse que d'autres peuvent vérifier.",
        },
        {
          title: "Publier et réutiliser",
          desc: "Les résultats vont à The REM, puis reviennent dans les services, les machines et les cours.",
        },
      ],
      ledBy: "Dirigée par le fondateur de 4TUNHub, ingénieur mécanicien et enseignant.",
      ledByLink: "Rencontrer le fondateur",
    },

    focusEyebrow: "Axes de recherche",
    focusTitle: "Là où nous concentrons le travail.",
    focusIntro:
      "Trois fronts où la recherche en ingénierie change ce qui est réellement construit et utilisé.",
    whyLabel: "Pourquoi c'est important",
    doingLabel: "Ce que nous faisons",
    proofLabel: "Voir les travaux liés",
    areas: {
      "renewable-energy": {
        title: "Énergie renouvelable & hors réseau",
        why: "En Afrique de l'Ouest et centrale, une électricité peu fiable et hors réseau conditionne chaque décision d'ingénierie. Bien concevoir les systèmes énergétiques fait la différence entre une conception qui marche sur le papier et une qui marche sur le terrain.",
        doing: "Analyse technique des systèmes solaires, de stockage et hors réseau — traduite en éclairages utiles aux politiques via la newsletter The REM.",
      },
      "sustainable-machinery": {
        title: "Machines agricoles durables",
        why: "Les déchets post-récolte et le coût des équipements importés freinent les petits producteurs. Des machines constructibles localement transforment les déchets en valeur et l'effort en production.",
        doing: "Concevoir et valider en laboratoire des machines — comme le broyeur de pseudo-troncs de bananier — construites avec des matériaux et outils disponibles localement.",
      },
      "industrial-rd": {
        title: "R&D industrielle & rétro-ingénierie",
        why: "Les équipements industriels vieillissants tombent en panne quand les pièces disparaissent du marché. Reproduire les pièces localement maintient les infrastructures critiques en service.",
        doing: "Rétro-concevoir et re-fabriquer des composants — comme les triangles de frein de locomotives à CAMRAIL — aux tolérances d'origine.",
      },
    } as Record<string, { title: string; why: string; doing: string }>,

    pubEyebrow: "Publications",
    pubTitle: "The REM — Renewable Energy Mall & Engineering Review.",
    pubBody:
      "Une newsletter suivie par plus de 3 200 ingénieurs et décideurs, qui traduit la recherche technique sur l'énergie en éclairages pour l'Afrique de l'Ouest et centrale. Des analyses détaillées, fondées sur les premiers principes, publiées régulièrement.",
    pubReadRem: "Lire The REM sur Medium",
    pubFollow: "Suivre la newsletter sur LinkedIn",

    initiativesEyebrow: "Initiatives",
    initiativesTitle: "Une recherche qui quitte le papier.",
    initiativesBody:
      "Les résultats reviennent directement dans les services, les machines et les cours de 4TUNHub — la recherche se justifie par des livrables réels, pas seulement par des publications.",

    cta: {
      title: "Un problème de recherche qui mérite d'être résolu ?",
      subtitle:
        "Nous collaborons avec des chercheurs, des partenaires et l'industrie sur des travaux d'énergie et de durabilité. Dites-nous sur quoi vous travaillez.",
      primary: "Collaborer sur un projet de recherche",
      secondary: "Voir les projets",
    },
  },

  products: {
    eyebrow: "Produits",
    title: "Les logiciels que 4TUNHub construit.",
    subtitle:
      "Des outils d'ingénierie et d'éducation pour les réalités africaines — en développement actif. Rien ici n'est vendu avant d'être prêt ; voici la feuille de route, présentée honnêtement.",
    primaryCta: "Rejoindre la liste d'attente",
    secondaryCta: "Nous parler",

    cardsEyebrow: "En préparation",
    cardsTitle: "Trois produits, présentés honnêtement.",
    cardsIntro:
      "Chacun résout un problème que nous avons rencontré de première main. Le stade de développement est indiqué clairement — concept, planifié ou en développement.",
    statusLabel: "Statut",
    problemLabel: "Le problème",
    whoLabel: "Pour qui",
    statuses: {
      "in-development": "En développement",
      planned: "Planifié",
      concept: "Concept",
    } as Record<string, string>,
    items: {
      "edu-assistant": {
        title: "Assistant éducatif du Cameroun",
        desc: "Un tuteur IA conçu autour du programme camerounais — qui explique, interroge et guide les élèves dans leur propre contexte d'examen.",
        problem:
          "Les élèves préparant le GCE O- et A-Level ont rarement accès à un tutorat abordable et adapté au programme en sciences et en ingénierie.",
        who: "Pour les élèves camerounais du secondaire et du pré-universitaire.",
      },
      "digital-twin": {
        title: "Plateforme de jumeau numérique",
        desc: "Des outils de jumeau numérique 3D pour les installations et les équipements — apportant une vision de niveau simulation aux opérations quotidiennes.",
        problem:
          "Les exploitants industriels manquent d'outils abordables pour modéliser, surveiller et planifier la maintenance de leurs équipements et installations.",
        who: "Pour les exploitants industriels et d'infrastructures.",
      },
      "mech-ai": {
        title: "Assistant IA en mécanique",
        desc: "Un copilote IA pour la conception mécanique, la FEA et les calculs d'ingénierie.",
        problem:
          "Les ingénieurs mécaniciens passent des heures sur des dimensionnements, calculs et configurations FEA répétitifs qu'un assistant spécialisé pourrait accélérer.",
        who: "Pour les concepteurs mécaniques et les ingénieurs en simulation.",
      },
    } as Record<string, { title: string; desc: string; problem: string; who: string }>,

    roadmapEyebrow: "Comment nous livrons",
    roadmapTitle: "Construit à découvert, publié une fois prêt.",
    roadmapBody:
      "De nouveaux outils s'intègrent à ce pilier sans refonte — 4TUNHub est conçu comme un écosystème extensible. Nous préférons livrer un produit qui fonctionne que trois qui ne fonctionnent pas.",

    detail: {
      status: "Statut",
      backToProducts: "Tous les produits",
      waitlist: "Rejoindre la liste d'attente",
      body: "Ce produit figure sur la feuille de route de 4TUNHub. Rejoignez la liste d'attente et nous vous contacterons dès qu'il y aura quelque chose de concret à essayer.",
    },

    cta: {
      title: "Vous voulez un accès anticipé ?",
      subtitle:
        "Rejoignez la liste d'attente et aidez à décider ce que nous construisons en premier. Nous ne vous écrirons que lorsqu'il y aura quelque chose de concret à essayer.",
      primary: "Rejoindre la liste d'attente",
      secondary: "Nous parler",
    },
  },

  resources: {
    eyebrow: "Ressources",
    title: "Des ressources d'ingénierie, gratuites et concrètes.",
    subtitle:
      "Références, modèles CAO, études de cas et publications issus du travail réel de 4TUNHub — certaines disponibles dès aujourd'hui, d'autres à venir. Pensées pour être utiles, pas verrouillées.",
    primaryCta: "Lire The REM",
    secondaryCta: "Rejoindre la communauté",

    studentOffer: {
      eyebrow: "Gratuit pour les étudiants",
      title: "Obtenez SOLIDWORKS gratuitement.",
      body: "SOLIDWORKS offre désormais son édition Design Standard aux étudiants éligibles, sans frais. L'inscription se fait sur le site même de SOLIDWORKS : vous ne payez rien et ne téléchargez rien chez nous.",
      cta: "Inscription étudiant, sur solidworks.com",
      steps: [
        { n: "1", title: "Remplissez le formulaire", body: "Le nom de votre école et quelques informations. Moins d'une minute." },
        { n: "2", title: "Recevez votre numéro de série", body: "Avec le lien de téléchargement et un guide d'installation." },
        { n: "3", title: "Installez-le", body: "Sur un PC Windows. L'accès dure 1 an, puis vous vous réinscrivez." },
      ],
      factsTitle: "À lire avant d'en dépendre",
      facts: [
        "Pour les étudiants à titre individuel. Une preuve de statut étudiant peut être demandée.",
        "Pièces, assemblages, mises en plan, tôlerie et mécano-soudure. Pas de Simulation.",
        "Pas de bon d'examen CSWA ou CSWP : 99 $ par tentative, sauf achat de l'offre étudiante Premium, payante.",
        "Windows uniquement.",
      ],
      legal: "*Une marque de Dassault Systèmes. SOLIDWORKS est une marque déposée de Dassault Systèmes. 4TUNHub n'est pas affilié à Dassault Systèmes et n'héberge pas le logiciel.",
    },

    availableEyebrow: "Disponible maintenant",
    availableTitle: "Commencez par ce qui est déjà ouvert.",
    availableIntro: "Du matériel réel et publié, utilisable dès aujourd'hui — sans inscription.",
    plannedEyebrow: "À venir",
    plannedTitle: "En préparation.",
    plannedIntro:
      "Des ressources en production. Rejoignez la communauté et nous les partagerons dès qu'elles seront prêtes.",
    availableBadge: "Disponible",
    plannedBadge: "En cours",
    open: "Ouvrir",
    kinds: {
      publication: "Publication",
      cad: "Modèles CAO",
      "case-studies": "Études de cas",
      ebook: "E-book",
      template: "Modèles",
      reference: "Référence",
    } as Record<string, string>,
    items: {
      rem: {
        title: "L'infolettre The REM",
        desc: "Renewable Energy Mall & Engineering Review — analyses d'énergie et d'ingénierie fondées sur les premiers principes, lues par plus de 3 200 ingénieurs et décideurs.",
      },
      grabcad: {
        title: "Modèles CAO sur GrabCAD",
        desc: "Modèles 3D et assemblages publics issus de projets réels — libres de téléchargement, d'étude et de réutilisation.",
      },
      "grabcad-library": {
        title: "La bibliothèque GrabCAD",
        desc: "Des millions de modèles CAO gratuits d'ingénieurs du monde entier : ouvrez-les, démontez-les, apprenez comment ils ont été construits. Vérifiez la licence de chaque modèle avant de le réutiliser.",
      },
      "case-studies": {
        title: "Études de cas des projets",
        desc: "Sept projets d'ingénierie racontés — problème, démarche et résultats. Une véritable bibliothèque de référence.",
      },
      ebooks: {
        title: "E-books et guides d'ingénierie",
        desc: "Des guides pratiques sur la CAO, la simulation par éléments finis et la conception pour la fabrication — tirés de travaux livrés.",
      },
      templates: {
        title: "Modèles CAO et de calcul",
        desc: "Modèles de plans réutilisables, feuilles de dimensionnement et check-lists pour accélérer le travail de conception réel.",
      },
      references: {
        title: "Fiches de référence d'ingénierie",
        desc: "Du matériel de référence rapide pour les calculs mécaniques et de systèmes énergétiques courants.",
      },
    } as Record<string, { title: string; desc: string }>,

    commerceNote: {
      eyebrow: "Gratuit et payant",
      title: "La plupart des ressources sont gratuites. Certaines seront payantes.",
      body: "À mesure qu'arrivent des cours, e-books et boîtes à outils plus poussés, quelques-uns seront payants — toujours vendus en contexte, là où vous les trouvez. Aucun paywall séparé à franchir.",
      cta: "Voir comment fonctionne la boutique",
    },

    cta: {
      title: "Vous voulez la prochaine ressource en avant-première ?",
      subtitle:
        "Rejoignez la communauté et nous partagerons les nouvelles ressources — gratuites et payantes — dès leur publication.",
      primary: "Rejoindre la communauté",
      secondary: "Lire The REM",
    },
  },

  store: {
    eyebrow: "Boutique",
    title: "Le commerce, vendu là où c'est logique.",
    subtitle:
      "4TUNHub n'a pas de boutique séparée. Quand quelque chose est en vente — un cours, un e-book, un outil — vous l'achetez là où vous le trouvez. Cette page réunit simplement tout ce qui est achetable en une seule vue.",
    primaryCta: "Explorer l'écosystème",
    secondaryCta: "Être prévenu",

    // Étiquette de jauge du panneau vide. Nomme la quantité mesurée, pour que
    // les zéros de la boutique, du blog et des carrières se lisent comme trois
    // relevés distincts et non comme un gabarit répété trois fois.
    emptyReadout: "0 article en vente",
    emptyEyebrow: "État actuel",
    emptyTitle: "Rien n'est encore en vente — et c'est volontaire.",
    emptyBody:
      "Nous n'afficherons rien ici tant que ce ne sera pas réellement prêt et digne d'être payé. Dès que le premier cours, e-book ou outil sera lancé, il apparaîtra dans son pilier et dans cette vue, automatiquement.",

    contextEyebrow: "Où vit le commerce",
    contextTitle: "Acheter en contexte.",
    contextIntro:
      "Chaque article achetable est vendu au sein du pilier auquel il appartient — pas de silo de paiement séparé.",
    context: {
      academy: { title: "Academy", desc: "Cours et ateliers payants — achetés aux côtés des parcours gratuits." },
      resources: { title: "Ressources", desc: "E-books, modèles et boîtes à outils — certains gratuits, d'autres payants." },
      products: { title: "Produits", desc: "Licences logicielles et abonnements dès que les outils seront lancés." },
    } as Record<string, { title: string; desc: string }>,
    explore: "Explorer",

    // Quand le catalogue se remplira, ces libellés décriront la grille en vente.
    catalogEyebrow: "En vente maintenant",
    catalogTitle: "Disponible à l'achat.",
    priceFrom: "À partir de",

    cta: {
      title: "Vous voulez savoir dès qu'un article sort ?",
      subtitle:
        "Rejoignez la communauté ou écrivez-nous — nous vous préviendrons dès qu'il y aura quelque chose qui vaut la peine d'être acheté.",
      primary: "Rejoindre la communauté",
      secondary: "Nous contacter",
    },
  },

  blog: {
    eyebrow: "Publications",
    title: "La réflexion derrière l'ingénierie.",
    subtitle:
      "Analyses sur l'énergie, la simulation et les systèmes industriels en Afrique de l'Ouest et centrale — écrites à partir de projets livrés, pas de communiqués.",
    primaryCta: "Lire The REM",
    secondaryCta: "Travailler avec nous",

    emptyReadout: "0 article publié",
    emptyEyebrow: "État actuel",
    emptyTitle: "Rien n'est republié ici pour l'instant — et c'est délibéré.",
    emptyBody:
      "Ces textes ont déjà un lectorat ailleurs, et une copie appauvrie ici concurrencerait l'original dans les moteurs de recherche au lieu de le servir. Les articles paraîtront sur cette page lorsqu'ils seront écrits pour elle, l'original restant toujours crédité comme source canonique.",

    hubEyebrow: "Où paraissent les textes",
    hubTitle: "Deux publications, toutes deux actives.",
    hubIntro:
      "Tant que cette page ne porte pas ses propres articles, voici les publications réelles — et non l'annonce de publications à venir.",
    publications: {
      rem: {
        title: "The REM",
        desc: "Renewable Energy Mall & Engineering Review. Analyses de fond sur le solaire, le stockage et les systèmes hors réseau, traduites pour les ingénieurs et les décideurs.",
        cta: "Suivre sur LinkedIn",
      },
      medium: {
        title: "Medium",
        desc: "Essais techniques plus longs sur la simulation, la conception mécanique et l'enseignement de l'ingénierie.",
        cta: "Lire sur Medium",
      },
    } as Record<string, { title: string; desc: string; cta: string }>,
    readers: "lecteurs",

    // Utilisé lorsque l'index portera de vrais articles.
    indexEyebrow: "Derniers",
    indexTitle: "Publications récentes.",
    readMore: "Lire",
    minRead: "min de lecture",
    originallyOn: "Publié à l'origine sur",
    sources: {
      native: "4TUNHub",
      medium: "Medium",
      rem: "The REM",
    } as Record<string, string>,

    cta: {
      title: "Envie d'appliquer cette analyse à votre problème ?",
      subtitle:
        "Ces textes naissent de projets réels. Si l'un d'eux ressemble au vôtre, engageons la conversation.",
      primary: "Travailler avec nous",
      secondary: "Voir les réalisations",
    },
  },

  /**
   * Prose de chaque article, indexée par slug. Vide tant qu'aucun article
   * réel n'existe — les faits structurels vivent dans lib/blog.ts, les
   * mots ici, et TypeScript maintient EN et FR alignés.
   */
  blogPosts: {} as Record<string, { title: string; excerpt: string }>,

  careers: {
    eyebrow: "Carrières",
    title: "Personne n'y travaille encore.",
    subtitle:
      "4TUNHub repose aujourd'hui sur son seul fondateur et ne génère pas encore de revenus. Aucun salaire à proposer, donc aucune candidature à déposer — et inventer des postes pour paraître plus grand ferait perdre leur temps à ceux qui en ont le moins à perdre. Voici donc la situation réelle, et les trois portes qui sont véritablement ouvertes.",
    primaryCta: "Rejoindre la communauté",
    secondaryCta: "Proposer une collaboration",

    emptyReadout: "0 poste ouvert",
    emptyEyebrow: "Postes ouverts",
    emptyTitle: "Zéro — et c'est le chiffre honnête.",
    emptyBody:
      "Le jour où le conseil et l'académie pourront rémunérer correctement une deuxième personne, le premier poste paraîtra ici avec son périmètre, son lieu et sa fourchette de rémunération inscrits dans l'annonce elle-même. D'ici là, cette page reste vide plutôt que de collecter des candidatures pour un emploi qui n'existe pas.",

    // Utilisé dès qu'un poste réel est publié.
    rolesEyebrow: "Ouvert maintenant",
    rolesTitle: "Les postes à pourvoir.",
    apply: "Lire le poste",
    posted: "Publié le",
    kinds: {
      engineering: "Ingénierie",
      education: "Formation",
      research: "Recherche",
      operations: "Opérations",
    } as Record<string, string>,
    commitments: {
      "full-time": "Temps plein",
      "part-time": "Temps partiel",
      contract: "Prestation",
      internship: "Stage",
    } as Record<string, string>,

    /**
     * Texte propre à chaque poste, indexé par le slug de lib/careers.ts.
     * Vide parce que `roles` est vide — mais l'objet existe pour qu'un poste
     * NE PUISSE PAS être publié sans un intitulé et un résumé rédigés dans
     * les deux langues. L'index affichait le slug brut, ce qui aurait publié
     * la première annonce réelle sous la forme « simulation-engineer ».
     */
    roles: {} as Record<string, { title: string; summary: string }>,

    principlesEyebrow: "Les règles, posées à l'avance",
    principlesTitle: "Comment le recrutement se fera, le moment venu.",
    principlesIntro:
      "Écrites maintenant, alors qu'il n'y a rien à y gagner — le seul moment où de tels engagements ont une valeur.",
    principles: {
      paid: {
        title: "Rémunéré, toujours",
        desc: "Pas de stage non payé, pas de travail échangé contre de la visibilité, pas de parts offertes à la place d'un salaire. Si une tâche mérite d'être faite, elle porte un tarif, convenu par écrit avant de commencer.",
      },
      proof: {
        title: "La preuve avant le diplôme",
        desc: "Un modèle que vous pouvez ouvrir, une simulation que vous savez défendre, un cours que vous avez réellement enseigné : cela pèse ici plus lourd qu'une attestation. Le dossier du fondateur lui-même est fait de travaux livrés ; le vôtre sera lu de la même manière.",
      },
      local: {
        title: "Le Cameroun d'abord, le distanciel par défaut",
        desc: "Le recrutement commencera là où l'écosystème se trouve déjà. Le travail se fait à distance aujourd'hui et continuera ainsi : la localisation ne ferme la porte à personne dans le pays.",
      },
      open: {
        title: "Le périmètre est public",
        desc: "Chaque annonce précisera d'emblée les responsabilités, le rattachement hiérarchique et la fourchette de rémunération. Un poste qu'on ne sait pas décrire simplement n'est pas prêt à être pourvu.",
      },
    } as Record<string, { title: string; desc: string }>,

    entryEyebrow: "Ouvert aujourd'hui",
    entryTitle: "Trois portes, toutes réelles.",
    entryIntro:
      "Aucune n'est une liste d'attente. Chacune est un espace vivant où vous pouvez entrer cette semaine, et c'est ainsi que la première équipe se constituera réellement.",
    entry: {
      community: {
        title: "La communauté",
        desc: "Un groupe WhatsApp ouvert d'ingénieurs et d'étudiants — sans candidature ni filtrage. L'essentiel de ce que deviendra 4TUNHub viendra de ceux qui s'y trouvent déjà.",
        cta: "Rejoindre sur WhatsApp",
      },
      academy: {
        title: "L'Académie",
        desc: "Formez-vous avec nous. Les ateliers sont la porte d'entrée de la plupart des membres de cet écosystème, et ceux qui vont le plus loin sont les premiers appelés lorsqu'un poste s'ouvre.",
        cta: "Voir les formations",
      },
      collaborate: {
        title: "Votre propre projet",
        desc: "Un projet, un article ou un enseignement que vous voulez construire ensemble : apportez-le. Une première équipe se trouve par la collaboration, pas par une boîte à CV.",
        cta: "Engager la conversation",
      },
    } as Record<string, { title: string; desc: string; cta: string }>,
    live: "Ouvert maintenant",

    cta: {
      title: "Vous voulez savoir quand le premier poste s'ouvrira ?",
      subtitle:
        "Dites-nous ce que vous faites et ce que vous voulez bâtir. Quand il y aura enfin un emploi à publier, ceux qui auront écrit les premiers seront ceux à qui nous écrirons.",
      primary: "Nous écrire",
      secondary: "Voir les travaux",
    },
  },

  /** Le bandeau d'annonce au-dessus de l'en-tête, tant que les candidatures sont ouvertes. */
  ribbon: {
    text: "Bootcamp CSWA · Cohorte 0 : gratuit, 20 places. Candidatures jusqu'au 11 octobre.",
    short: "Bootcamp CSWA gratuit · Cohorte 0",
    cta: "Postuler",
  },

  cohort: {
    metaTitle: "Bootcamp CSWA · Cohorte 0",
    metaDescription:
      "Un bootcamp gratuit de huit séances pour préparer le CSWA, en direct et en anglais, animé par Donfack Fortune et Joseph Celestine Donald, en partenariat avec MKV Academy. 20 places sur candidature et un bon d'examen offert à l'arrivée. Octobre–novembre 2026.",
    back: "Académie",
    eyebrow: "Académie 4TUNHub",
    title: "Bootcamp CSWA. Cohorte 0.",
    inPartnership: "En partenariat avec",
    subtitle:
      "Huit soirées en direct pour vous préparer à l'examen Certified SolidWorks Associate. Gratuit pour les 20 personnes que nous sélectionnerons — et qui va au bout repart avec un bon d'examen offert.",
    apply: "Postuler",
    closesOn: "Candidatures jusqu'au dimanche 11 octobre. Les places sont attribuées au fil des candidatures.",
    closed:
      "Les candidatures ont fermé le 11 octobre et la Cohorte 0 est en cours. Laissez votre adresse pour être prévenu en premier de la suite.",
    closedCta: "Me tenir au courant",
    running: {
      eyebrow: "En cours",
      title: "Les dates.",
      heading: "Qui enseigne la Cohorte 0.",
      intro:
        "Vingt ingénieurs, huit soirées, deux formateurs. Les résultats sont publiés la semaine du 16 novembre.",
    },
    facts: [
      { label: "Prix", value: "Gratuit" },
      { label: "Places", value: "20, sur candidature" },
      { label: "Dates", value: "Du 21 oct. au 13 nov. 2026" },
      { label: "Horaires", value: "Mer. et ven., 19 h 30 – 20 h 30" },
      { label: "Où", value: "En ligne, lien envoyé" },
      { label: "Langue", value: "Anglais" },
    ],
    outcome: {
      eyebrow: "Ce que vous en retirez",
      title: "Prêt à passer le CSWA.",
      body: "Au dernier vendredi, vous aurez modélisé des pièces au format de l'examen, construit un assemblage, répondu aux questions de propriétés de masse dans le format que l'examen vérifie, et réussi deux examens blancs chronométrés. Entre les séances, un exercice par semaine dans un petit groupe WhatsApp. Qui termine la cohorte repart aussi avec un bon d'examen CSWA offert.",
    },
    syllabus: {
      eyebrow: "Le programme",
      title: "Quatre semaines, calées sur ce que l'examen évalue.",
      wednesday: "Mercredi",
      friday: "Vendredi",
      exercise: "Exercice",
      weeks: [
        {
          label: "Semaine 1",
          dates: "21–23 oct.",
          wed: "Esquisses, relations et esquisses entièrement contraintes",
          fri: "Extrusion, révolution et enlèvement : une première pièce type examen",
          ex: "Deux pièces à partir de mises en plan",
        },
        {
          label: "Semaine 2",
          dates: "28–30 oct.",
          wed: "Congés, répétitions, coques et nervures",
          fri: "Matériaux et propriétés de masse, au format de réponse que vérifie le CSWA",
          ex: "Trois pièces de propriétés de masse",
        },
        {
          label: "Semaine 3",
          dates: "4–6 nov.",
          wed: "Assemblages et contraintes",
          fri: "Systèmes de coordonnées et centre de masse d'un assemblage",
          ex: "Un assemblage, trois questions",
        },
        {
          label: "Semaine 4",
          dates: "11–13 nov.",
          wed: "Mises en plan, puis stratégie et gestion du temps d'examen",
          fri: "Un examen blanc chronométré, corrigé en direct",
          ex: "Examen blanc n° 2, à la maison",
        },
      ],
    },
    deal: {
      eyebrow: "Le contrat",
      title: "Gratuit, mais pas en dilettante.",
      intro:
        "La place est gratuite parce que nous voulons que les premiers résultats soient réels. En retour, nous demandons trois choses.",
      items: [
        { title: "Être présent", desc: "Assister à au moins 6 des 8 séances." },
        { title: "Faire le travail", desc: "Rendre l'exercice de chaque semaine." },
        {
          title: "Partager le résultat",
          desc: "Passez l'examen blanc final, partagez votre score et enregistrez une courte vidéo — une demi-minute, vos propres mots, sur ce que vous savez faire aujourd'hui et que vous ne saviez pas faire en octobre.",
        },
      ],
      note: "Si l'engagement n'est pas tenu, la place revient à la personne suivante sur la liste d'attente.",
    },
    /**
     * Les conditions d'une place : suivre les deux organisations qui
     * enseignent la cohorte, et le prouver par des captures. Les mots sont
     * ici, les URL dans src/lib/cohort.ts.
     */
    requirements: {
      eyebrow: "Comment obtenir une place",
      title: "Trois étapes, et aucune ne coûte d'argent.",
      intro:
        "La Cohorte 0 est enseignée par 4TUNHub et MKV Academy, et suivre les deux est une condition pour obtenir une place. Nous vérifions chaque abonnement : une place revient à quelqu'un qui l'a fait et peut le montrer.",
      steps: {
        hub: {
          title: "Suivre 4TUNHub",
          desc: "Sur LinkedIn et sur YouTube. Les résultats de la Cohorte 0 y sont annoncés en premier.",
        },
        mkv: {
          title: "Suivre MKV Academy",
          desc: "Sur LinkedIn et sur YouTube. MKV Academy enseigne la Cohorte 0 avec nous.",
        },
        proof: {
          title: "Postuler, avec quatre captures d'écran",
          desc: "Une par abonnement : 4TUNHub sur LinkedIn, 4TUNHub sur YouTube, MKV Academy sur LinkedIn, MKV Academy sur YouTube. Vous les joignez à la candidature elle-même.",
        },
      },
      links: {
        hubLinkedin: "4TUNHub sur LinkedIn",
        youtube: "4TUNHub sur YouTube",
        mkvLinkedin: "MKV Academy sur LinkedIn",
        mkvYoutube: "MKV Academy sur YouTube",
        proof: "Ce qui compte comme capture",
      },
      warning: {
        title: "Pas de captures, pas de place.",
        body: "La candidature ne peut pas être envoyée sans les quatre captures. Suivre sans le montrer ne compte pas, et trois captures sur quatre non plus.",
      },
    },

    before: {
      eyebrow: "Avant de postuler",
      title: "Ce qu'il vous faut.",
      items: [
        {
          title: "SolidWorks sur votre ordinateur",
          desc: "Toute version récente. L'édition étudiante convient.",
        },
        {
          title: "Une heure, deux fois par semaine",
          desc: "Le mercredi et le vendredi soir, avec une connexion suffisante pour un appel vidéo. Les rediffusions couvrent une séance manquée.",
        },
      ],
    },

    voucher: {
      eyebrow: "Le meilleur",
      title: "L'examen, payé.",
      body: "Passer le CSWA coûte 99 $, et ce seul chiffre explique pourquoi la plupart des ingénieurs capables de le réussir ne le passent jamais. Toute personne qui termine la Cohorte 0 reçoit un bon d'examen offert, à la fin des quatre semaines.",
      note: "Passer l'examen, et quand, reste votre choix — le bon vous appartient dans tous les cas.",
      figure: { from: "99 $", to: "0 $" },
    },
    timeline: {
      eyebrow: "Dates clés",
      items: [
        { date: "Dim. 11 oct.", label: "Clôture des candidatures" },
        { date: "Ven. 16 oct.", label: "Réponse à chaque candidat" },
        { date: "Mer. 21 oct.", label: "Première séance" },
        { date: "Ven. 13 nov.", label: "Examen blanc chronométré" },
      ],
    },
    form: {
      heading: "Postuler à la Cohorte 0.",
      intro: "Cinq minutes. Suivez d'abord les deux organisations, puis joignez les quatre captures à ce formulaire : nous vérifions chacune. Nous lisons chaque candidature dès son arrivée et répondons à tous avant le vendredi 16 octobre.",
      name: { label: "Nom complet", placeholder: "Jeanne Dupont" },
      email: { label: "E-mail", placeholder: "vous@exemple.com" },
      whatsapp: {
        label: "Numéro WhatsApp",
        placeholder: "+237 6XX XX XX XX",
        hint: "Avec l'indicatif du pays. Les exercices de la cohorte se font dans un groupe WhatsApp.",
      },
      sw: {
        label: "Votre version de SolidWorks",
        placeholder: "Choisissez",
        options: {
          "2025": "SolidWorks 2025",
          "2024": "SolidWorks 2024",
          "2023": "SolidWorks 2023",
          older: "2022 ou antérieure",
          student: "Édition étudiante",
          none: "Pas encore installé",
        } as Record<string, string>,
      },
      why: {
        label: "Pourquoi voulez-vous une place ?",
        placeholder: "Où vous en êtes avec SolidWorks aujourd'hui, et ce que le CSWA changerait pour vous.",
        hint: "Deux ou trois phrases suffisent.",
      },
      proof: {
        legend: "Vos quatre captures d'écran",
        hint: "Une par abonnement, montrant « Abonné » ou « Suivi » avec votre propre compte visible. Une capture faite sur votre téléphone convient parfaitement ; nous la réduisons avant l'envoi.",
        add: "Ajouter la capture",
        replace: "Remplacer",
        preparing: "Préparation…",
        added: "Ajoutée",
        guide: "Ce qui compte comme capture",
      },
      draft: {
        kept: "Vos réponses sont gardées sur cet appareil jusqu'à l'envoi. Les captures ne le sont pas.",
        restored: "Vos réponses de la dernière fois sont revenues. Ajoutez de nouveau les captures.",
        erase: "Effacer mes réponses",
      },
      consent: "J'accepte que 4TUNHub et MKV Academy, qui organisent ensemble la Cohorte 0, conservent ces informations pour étudier ma candidature et puissent m'informer de leurs prochaines sessions.",
      privacy: "Lire la note de confidentialité",
      submit: "Envoyer ma candidature",
      submitting: "Envoi…",
      emailInstead: "L'envoyer par e-mail",
      errors: {
        required: "Ce champ est obligatoire.",
        emailInvalid: "Saisissez une adresse e-mail valide.",
        whatsappInvalid: "Saisissez un numéro WhatsApp avec l'indicatif, par ex. +237 6XX XX XX XX.",
        choose: "Veuillez choisir une option.",
        tooShort: "Ajoutez un peu plus de détails : deux ou trois phrases.",
        tooLong: "C'est un peu long. Merci de raccourcir.",
        consent: "Cochez la case pour continuer.",
        proofMissing: "Ajoutez cette capture.",
        proofType: "Utilisez une image JPG, PNG ou WebP.",
        proofTooLarge: "Cette image est trop lourde. Une capture d'écran convient mieux qu'une photo de l'écran.",
        proofUnreadable: "Cette image n'a pas pu être lue. Essayez une capture en JPG ou PNG.",
        closed: "Les candidatures pour la Cohorte 0 sont closes.",
        rateLimited: "Trop d'envois depuis cette connexion. Patientez un instant puis réessayez.",
        offline: "La connexion a été coupée : votre candidature n'est peut-être pas partie. Vos réponses sont toujours là ; vérifiez votre connexion et renvoyez-la.",
        failed: "L'envoi de votre candidature a échoué. Réessayez, ou envoyez-la par e-mail.",
        unavailable:
          "Notre service de candidatures n'est pas encore activé : l'envoi n'a pas eu lieu. Vos réponses sont conservées ; envoyez-les plutôt par e-mail.",
      } as Record<string, string>,
    },
    screenshots: {
      back: "Cohorte 0",
      eyebrow: "Une étape reste",
      title: "Envoyez vos quatre captures d'écran.",
      intro:
        "Votre candidature est enregistrée. Elle ne peut pas être retenue tant que nous ne voyons pas que vous suivez 4TUNHub et MKV Academy, sur LinkedIn et sur YouTube. Quatre captures, environ deux minutes.",
      shots: {
        hubLinkedin: {
          title: "4TUNHub sur LinkedIn",
          desc: "La page entreprise de 4TUNHub affichant Abonné et non S'abonner. Votre photo ou votre nom dans le coin est ce qui en fait la vôtre.",
          cta: "Ouvrir 4TUNHub sur LinkedIn",
        },
        hubYoutube: {
          title: "4TUNHub sur YouTube",
          desc: "La chaîne 4TUNHUB affichant Abonné, connecté, avec votre compte visible.",
          cta: "Ouvrir 4TUNHub sur YouTube",
        },
        mkvLinkedin: {
          title: "MKV Academy sur LinkedIn",
          desc: "La page de MKV Academy affichant Abonné et non S'abonner, avec votre profil visible.",
          cta: "Ouvrir MKV Academy sur LinkedIn",
        },
        mkvYoutube: {
          title: "MKV Academy sur YouTube",
          desc: "La chaîne de MKV Academy affichant Abonné, connecté, avec votre compte visible.",
          cta: "Ouvrir MKV Academy sur YouTube",
        },
      },
      send: {
        title: "Les quatre à une seule adresse.",
        body:
          "Joignez les quatre images et envoyez. L'objet et le texte sont déjà écrits — indiquez le nom avec lequel vous avez postulé, rien de plus n'est nécessaire.",
        cta: "Rédiger l'e-mail",
      },
      mailSubject: "Captures d'écran",
      mailBody:
        "Nom avec lequel j'ai postulé :\n\nEn pièces jointes :\n1. Mon abonnement LinkedIn à 4TUNHub\n2. Mon abonnement YouTube à 4TUNHUB\n3. Mon abonnement LinkedIn à MKV Academy\n4. Mon abonnement YouTube à MKV Academy\n",
      notes: [
        {
          title: "Les quatre, ou rien ne compte",
          body: "La sélection ne regarde que les candidatures dont les quatre captures sont arrivées. En manquer une revient à les manquer toutes.",
        },
        {
          title: "Avant le 11 octobre",
          body: "La même date que la candidature. Des captures arrivées après ne peuvent pas être prises en compte : la sélection sera déjà en cours.",
        },
        {
          title: "Sous votre nom",
          body: "Envoyez-les sous le nom avec lequel vous avez postulé. Nous rapprochons chaque capture d'une candidature à la main, et une adresse inconnue est une capture que nous ne pouvons pas rattacher.",
        },
        {
          title: "Si vous ne pouvez pas",
          body: "Écrivez-nous quand même en expliquant pourquoi. Nous préférons trouver une solution que perdre quelqu'un pour une capture d'écran.",
        },
      ],
      notApplied: "Pas encore candidaté ? Commencez par là",
    },

    success: {
      title: "Candidature reçue.",
      body: "Merci : vos informations et vos quatre captures nous sont parvenues. Les places sont attribuées au fil des candidatures, et nous répondons à chaque candidat avant le vendredi 16 octobre, par e-mail et sur WhatsApp.",
      reference: "Votre référence",
      receipt: "Une copie arrive dans votre boîte mail. Si vous nous écrivez, gardez cette référence dans l'objet.",
      noReceipt: "Gardez cette référence. Si vous nous écrivez, indiquez-la dans l'objet.",
    },
    receipt: {
      subject: "Votre candidature à la Cohorte 0 de 4TUNHub · {ref}",
      body: "Bonjour {name},\n\nMerci pour votre candidature à la Cohorte 0 de 4TUNHub. Nous avons bien reçu vos informations et vos quatre captures d'écran.\n\nVotre référence est {ref}. Si vous devez nous écrire, répondez simplement à cet e-mail pour qu'il reste rattaché à votre candidature.\n\nNous répondons à chaque candidat avant le vendredi 16 octobre.\n\nBien cordialement,\nDonfack Fortune\n4TUNHub",
    },
    instructor: {
      eyebrow: "Qui enseigne",
      coEyebrow: "Co-formateur · MKV Academy",
      coBody: "Certified SOLIDWORKS Expert et cofondateur de MKV Academy, qui publie des e-books techniques et des cours pour ingénieurs. Il partage l'enseignement de la Cohorte 0 et l'encadrement de ses travaux pratiques.",
      coCta: "Découvrir MKV Academy",
      title: "Donfack Fortune",
      body: "Ingénieur mécanicien et enseignant agréé par l'État : certifié CSWP et candidat CSWE. Il a formé plus de 300 étudiants.",
      cta: "Lire son parcours",
    },
  },

  waitlist: {
    eyebrow: "Liste d'attente",
    title: "Être prévenu à l'ouverture.",
    subtitle:
      "L'essentiel de l'écosystème 4TUNHub est encore en construction. Choisissez ce qui vous intéresse et nous écrirons quand ce sera prêt — pas avant.",

    openNow: {
      badge: "Ouvert maintenant",
      title: "Bootcamp CSWA · Cohorte 0 reçoit les candidatures.",
      body: "Gratuit, 20 places, huit soirées en direct à partir du 21 octobre. N'attendez pas une liste — candidatez.",
      cta: "Candidater pour une place",
    },

    insteadCta: "Vous préférez parler à quelqu'un ? Écrivez-nous",

    success: {
      title: "Vous êtes sur la liste.",
      body: "Vous aurez de nos nouvelles quand quelque chose ouvrira vraiment — et rien entre-temps.",
    },

    form: {
      tracksLabel: "Sur quoi voulez-vous être prévenu ?",
      tracksHint:
        "Choisissez-en autant que vous voulez. Nous n'écrivons que sur ce que vous cochez ici.",
      tracks: {
        lab: {
          title: "Raisonner en ingénieur : nouvelles leçons",
          desc: "Les prochaines leçons gratuites du parcours guidé, GD&T et SOLIDWORKS. Sans compte : elles se suivent dans votre navigateur.",
          when: "Pas encore de date",
        },
        academy: {
          title: "Cours de l'Académie",
          desc: "Le bootcamp CSWA, et le cours de GD&T et dessin technique. Les dates sont annoncées une fois fixées.",
          when: "Dates à venir",
        },
        lsdyna: {
          title: "Vidéos YouTube",
          desc: "Chaque nouveau tutoriel LS-DYNA de la chaîne @4TUNHUB, avec les fichiers keyword et les modèles pour suivre pas à pas.",
          when: "En cours",
        },
        rem: {
          title: "REM — la revue d'ingénierie",
          desc: "Renewable Energy Mall : un épisode d'ingénierie écrit à la fois, sur les systèmes énergétiques qui doivent fonctionner là où le réseau n'arrive pas.",
          when: "En cours",
        },
        products: {
          title: "Les outils en construction",
          desc: "Le tuteur IA pour le programme camerounais d'ingénierie, l'assistant de conception mécanique, et le travail de jumeau numérique derrière eux.",
          when: "Pas encore de date",
        },
      },
      email: { label: "E-mail", placeholder: "vous@exemple.com" },
      name: {
        label: "Nom",
        placeholder: "Jeanne Dupont",
        hint: "Facultatif — cela nous permet simplement de vous écrire par votre nom.",
      },
      submit: "Rejoindre la liste d'attente",
      submitting: "Inscription…",
      emailInstead: "Envoyer plutôt par e-mail",
      promise:
        "Une adresse, rien d'autre. Aucune newsletter que vous n'avez pas choisie, aucun partage avec qui que ce soit. Pour quitter la liste, répondez « stop » à n'importe lequel de nos e-mails.",
      privacy: "Lire la note de confidentialité",
      errors: {
        required: "Ce champ est obligatoire.",
        emailInvalid: "Saisissez une adresse e-mail valide.",
        tracksRequired: "Choisissez au moins un sujet.",
        rateLimited: "Trop de tentatives. Réessayez dans quelques minutes.",
        offline: "La connexion a été coupée : vous n'êtes peut-être pas encore inscrit. Vérifiez votre connexion et réessayez.",
        failed:
          "Une erreur est survenue lors de votre inscription. Réessayez, ou écrivez-nous directement.",
        unavailable:
          "La liste est injoignable pour le moment. Écrivez-nous et nous vous ajouterons à la main.",
      },
    },

    inline: {
      label: "Adresse e-mail",
      placeholder: "vous@exemple.com",
      submit: "Tenez-moi au courant",
      submitting: "Inscription…",
      done: "Vous êtes sur la liste. Nous écrirons à l'ouverture.",
      promise: "Une adresse. Répondez « stop » à un e-mail pour quitter la liste.",
      privacy: "Confidentialité",
      more: "Être prévenu du reste",
      bands: {
        academy: {
          title: "Soyez prévenu à l'ouverture d'un cours.",
          body: "Laissez une adresse et vous saurez le jour où un cours ouvre — le bootcamp CSWA, ou le cours de GD&T. Un e-mail, rien entre-temps.",
        },
        lsdyna: {
          title: "Le prochain épisode, avec ses fichiers.",
          body: "Un e-mail quand un nouveau tutoriel LS-DYNA est en ligne, avec le lien vers ses fichiers. Rien d'autre.",
        },
        cohort: {
          title: "Vingt places. Si vous n'en obtenez pas une, ne disparaissez pas.",
          body: "Laissez votre adresse : cette liste est prévenue la première de la suite. Un e-mail, rien entre-temps.",
        },
        rem: {
          title: "La REM, le jour où un épisode paraît.",
          body: "Un épisode d'ingénierie écrit à la fois, sur les systèmes énergétiques qui doivent fonctionner là où le réseau n'arrive pas. Pas de digest, pas de remplissage.",
        },
      },
      footer: {
        title: "Être prévenu à l'ouverture.",
        body: "Dates des cours et ouvertures de cohortes — un e-mail quand une place se libère.",
      },
    },
  },

  privacy: {
    title: "Confidentialité",
    updated: "Dernière mise à jour : 12 décembre 2026",
    intro:
      "Ce site ne recueille de données personnelles que lorsque vous les transmettez par un formulaire, et n'enregistre presque rien dans votre navigateur. Cette note indique ce que nous conservons, pourquoi, combien de temps, et comment le faire effacer.",
    sections: [
      {
        title: "Ce que nous recueillons",
        body: "Le formulaire de contact demande votre nom, votre adresse e-mail et votre message. Une candidature à une cohorte demande en outre votre numéro WhatsApp, votre version de SolidWorks, les raisons de votre candidature et quatre captures de vos abonnements. Les candidats de la Cohorte 0 nous ont aussi donné leur profil LinkedIn et leur école ou leur employeur. La liste d'attente demande une adresse e-mail, un nom si vous souhaitez le donner, et les sujets qui vous intéressent. La bibliothèque YouTube demande une adresse e-mail avant le téléchargement de ses fichiers : elle rejoint la même liste, pour les nouveaux épisodes seulement. Si vous payez une place, Fapshi traite le paiement : nous voyons votre nom, le numéro Mobile Money qui a payé, le montant, la date et la référence du paiement, jamais votre code secret.",
      },
      {
        title: "Pourquoi",
        body: "Pour vous répondre. Pour les candidatures, également pour sélectionner la cohorte et la conduire : les exercices hebdomadaires se déroulent dans un groupe WhatsApp réservé aux personnes retenues. Pour la liste d'attente, pour vous écrire lorsque ce que vous attendez ouvre — et pour rien d'autre. Pour quitter la liste, répondez « stop » à n'importe lequel de nos e-mails, ou écrivez à l'adresse ci-dessous : nous vous retirons le jour où nous vous lisons.",
      },
      {
        title: "Où elles vont",
        body: "Cinq prestataires y ont accès, et uniquement pour la tâche que nous leur avons confiée : Resend achemine les formulaires vers notre boîte de réception, un compte Gmail géré par Google, Netlify héberge le site et conserve des journaux de serveur ordinaires, Fapshi traite les paiements des places payantes selon ses propres conditions de confidentialité, et — seulement si vous l'autorisez — Umami compte les visites anonymes. Les vidéos de la bibliothèque YouTube, et les séances enregistrées de la page Académie, sont lues depuis YouTube, qui n'est contacté que lorsque vous appuyez sur lecture ou ouvrez une séance. Une candidature à la Cohorte 0 est aussi vue par MKV Academy, qui organise la cohorte avec nous ; l'un comme l'autre peut vous écrire au sujet de sessions et d'ateliers ultérieurs, et cesse sur simple demande. Au-delà, nous ne vendons ni ne partageons vos coordonnées, et nous ne vous inscrivons à aucune liste de diffusion sans vous le demander.",
      },
      {
        title: "Hors du Cameroun",
        body: "Fapshi est camerounais. Resend, Google, Netlify et Umami ne le sont pas : ce qu'ils traitent est conservé hors du Cameroun, aux États-Unis pour Resend. Quand vous nous envoyez un formulaire, vos données quittent donc le pays. Au Cameroun, les données personnelles sont protégées par la loi n° 2024/017 du 23 décembre 2024.",
      },
      {
        title: "Durée de conservation",
        body: "Les candidatures non retenues sont supprimées sous trois mois. Les coordonnées des participants sont conservées pendant la cohorte et douze mois après, sauf demande de suppression anticipée de votre part. Les traces de paiement font exception : nous les conservons dix ans, comme l'exigent les règles comptables OHADA, et ne nous en servons pour rien d'autre.",
      },
      {
        title: "Cookies",
        body: "Aucun. Ni cookie publicitaire, ni cookie de mesure d'audience, ni cookie de notre fait. La liste complète de ce qui est enregistré dans votre navigateur, et qui ne quitte jamais votre appareil, figure au bas de cette page, avec le réglage qui commande la seule chose facultative que nous fassions.",
      },
      {
        title: "Vos droits",
        body: "Demandez-nous à tout moment de consulter, corriger, supprimer ou exporter ce que nous détenons sur vous, ou de vous y opposer. Écrivez à l'adresse ci-dessous : nous répondons sous trente jours, sans frais.",
      },
      {
        title: "Qui en répond",
        body: "4TUNHub, Dschang, Cameroun. Donfack Fortune décide de ce qui est recueilli et en répond personnellement. Si vous résidez dans l'Union européenne ou au Royaume-Uni et estimez que nous avons mal traité vos données, vous pouvez également saisir votre autorité nationale de protection des données.",
      },
      {
        title: "Si vous avez moins de 18 ans",
        body: "Une partie de ce que nous enseignons s'adresse à des élèves du secondaire. Si vous avez moins de 18 ans, demandez l'accord d'un parent ou d'un tuteur avant de nous transmettre votre nom, votre e-mail ou votre numéro WhatsApp — et si quelque chose a été envoyé sans cet accord, dites-le-nous : nous l'effacerons.",
      },
    ],
    storage: {
      title: "Cookies et stockage",
      intro:
        "Ce site ne dépose aucun cookie — pas un seul, pas même le nôtre. Les éléments ci-dessous sont enregistrés dans votre navigateur et ne quittent jamais votre appareil ; un seul élément est compté, et seulement si vous l'autorisez. C'est toute la liste.",
      columns: {
        what: "Quoi",
        why: "Pourquoi",
        kept: "Où c'est conservé",
        refuse: "Peut-on le refuser ?",
      },
      rows: [
        {
          what: "Votre réponse à cette question",
          key: "4tun.consent",
          why: "Retient si vous avez accepté ou refusé, pour ne pas vous reposer la question à chaque page.",
          kept: "Votre navigateur, sur cet appareil. Rien n'est transmis.",
          refuse: "Sans lui, il faudrait reposer la même question à chaque page. Effacer les données de votre navigateur le supprime.",
        },
        {
          what: "Vidéos YouTube",
          key: "4tun.library",
          why: "Retient que vous avez déjà donné une adresse pour les fichiers des vidéos, pour que les fichiers de chaque épisode restent ouverts sans vous la redemander.",
          kept: "Votre navigateur, sur cet appareil. Rien n'est transmis.",
          refuse: "Il n'existe qu'à partir du moment où vous demandez les fichiers. Effacer les données de votre navigateur le supprime.",
        },
        {
          what: "Votre place dans le parcours guidé",
          key: "4tun.path",
          why: "Retient les leçons de « Raisonner en ingénieur » terminées, les exercices réussis, la page où vous étiez, vos jours de travail, les tampons déjà montrés et les points d'expérience (XP) gagnés, avec le jour où vous les avez gagnés, pour reprendre où vous en étiez et compter votre série de jours.",
          kept: "Votre navigateur, sur cet appareil. Rien n'est transmis.",
          refuse: "N'existe qu'une fois une leçon ou un défi ouvert, ou une question répondue. « Tout recommencer » sur cette page, ou l'effacement des données du navigateur, en vide le contenu.",
        },
        {
          what: "Vos exercices pratiques",
          key: "4tun.practice",
          why: "Mémorise les valeurs que chaque défi vous a données, vos réponses et les défis réussis, pour les retrouver à votre retour.",
          kept: "Votre navigateur, sur cet appareil. Rien n'est envoyé nulle part.",
          refuse: "N'existe qu'une fois un défi ouvert. Effacer les données du navigateur le supprime.",
        },
        {
          what: "La proposition de visite, une fois traitée",
          key: "4tun.tour",
          why: "Compte le nombre de fois où vous avez refusé la visite vidéo proposée sur la page d'accueil, pour ne plus poser la question après le cinquième refus.",
          kept: "Votre navigateur, sur cet appareil. Rien n'est transmis.",
          refuse: "Il n'existe qu'à partir de votre premier refus. Effacer les données de votre navigateur le supprime.",
        },
        {
          what: "Votre inscription à la liste",
          key: "4tun.joined",
          why: "Retient que vous avez laissé votre adresse, pour que les encadrés d'inscription ne vous la redemandent plus. Il contient un oui, pas l'adresse.",
          kept: "Votre navigateur, sur cet appareil. Rien n'est transmis.",
          refuse: "Il n'existe qu'une fois inscrit. Effacer les données de votre navigateur le supprime.",
        },
        {
          what: "Une candidature commencée",
          key: "4tun.apply",
          why: "Garde votre nom, votre e-mail, votre numéro WhatsApp, votre version de SolidWorks et vos raisons de postuler, pour qu'une connexion coupée ne vous fasse pas perdre vos réponses. Les captures ne sont pas gardées.",
          kept: "Votre navigateur, sur cet appareil, jusqu'à l'envoi de la candidature. Après 14 jours, elle est supprimée à la prochaine ouverture du formulaire.",
          refuse: "Appuyez sur « Effacer mes réponses » dans le formulaire. Faites-le sur un ordinateur partagé.",
        },
        {
          what: "Les sons de l'interface",
          key: "4tun.sound",
          why: "Retient si vous avez activé ou coupé les sons.",
          kept: "Votre navigateur, sur cet appareil. Rien n'est transmis.",
          refuse: "Il n'existe qu'après un appui sur le bouton du son. Effacer les données de votre navigateur le supprime.",
        },
        {
          what: "Comptage anonyme des visites",
          key: "Umami — aucun cookie, rien sur votre appareil",
          why: "Quelles pages sont lues, depuis quel pays, sur quel type d'appareil et depuis quel site — ainsi que quatre événements : une inscription à la liste, une candidature, un message envoyé, un fichier de la bibliothèque téléchargé.",
          kept: "Sur les serveurs du prestataire de mesure, sous forme de comptages. Ni nom, ni adresse, rien qui identifie une personne.",
          refuse: "Oui. Rien ne se déclenche tant que vous n'avez pas accepté, et vous pouvez le désactiver ici à tout moment.",
        },
      ],
      control: {
        label: "Choix de confidentialité",
        categories: {
          analytics: {
            name: "Comptage anonyme des visites",
            desc: "Nous permet de voir quelles pages sont lues et quels canaux amènent des ingénieurs ici. Aucun cookie, aucun profil, rien qui vous identifie.",
          },
          embeds: {
            name: "Contenus intégrés",
            desc: "Lecteurs vidéo et modules de réservation chargés depuis d'autres sociétés. Le seul ici est le lecteur YouTube (tutoriels, sessions et visite du site) : il ne se charge que lorsque vous appuyez sur lecture, il n'y a donc rien à activer ni à désactiver.",
          },
        },
        allow: "Autoriser",
        refuse: "Refuser",
        chosenOn: "Vous avez fait ce choix le",
        notChosen: "Vous n'avez pas encore répondu : rien de facultatif ne fonctionne.",
        gpc: "Votre navigateur émet un signal Global Privacy Control. Nous le traitons comme un refus : tout ce qui est facultatif est désactivé, et la question ne vous sera plus posée.",
      },
    },
    contact: "Écrire à",
  },

  terms: {
    title: "Conditions d'utilisation",
    updated: "Dernière mise à jour : 12 décembre 2026",
    intro:
      "Les r\u00e8gles de ce site et des formations que nous conduisons. \u00c9crites simplement, car des conditions que personne ne lit ne prot\u00e8gent personne.",
    sections: [
      {
        title: "Qui nous sommes",
        body: "4TUNHub est une organisation d'ing\u00e9nierie \u00e9tablie \u00e0 Dschang, au Cameroun, fond\u00e9e et dirig\u00e9e par Donfack Fortune. \u00c9crire \u00e0 l'adresse indiqu\u00e9e en bas de page, c'est atteindre une personne, pas un guichet.",
      },
      {
        title: "Ce qu'est ce site",
        body: "Des informations sur nos services d'ing\u00e9nierie, nos formations et nos projets, ainsi que des formulaires pour nous \u00e9crire, candidater \u00e0 une cohorte et rejoindre une liste d'attente. Rien ici ne constitue un conseil d'ing\u00e9nierie sur lequel construire sans mission : les projets d\u00e9crivent des travaux men\u00e9s dans des conditions qui \u00e9taient les n\u00f4tres, pas les v\u00f4tres.",
      },
      {
        title: "Une place en Cohorte 0",
        body: "Les places sont gratuites et attribu\u00e9es sur s\u00e9lection, non par ordre d'arriv\u00e9e. Une place demande trois choses en retour : assister \u00e0 au moins 6 des 8 s\u00e9ances, rendre l'exercice hebdomadaire, puis passer l'examen blanc final, partager son r\u00e9sultat et enregistrer une courte vid\u00e9o. \u00c0 d\u00e9faut, la place revient \u00e0 la liste d'attente \u2014 c'est tout, et il n'y a rien \u00e0 payer \u00e0 aucun moment.",
      },
      {
        title: "Payer une place",
        body: "Aucune formation payante n'est encore en vente. Quand ce sera le cas, elle sera vendue au prix affiché sur sa page au moment du paiement, en francs CFA. Le paiement se fera par MTN Mobile Money ou Orange Money via Fapshi, un prestataire de paiement camerounais ; nous n'acceptons pas encore les cartes. Le vendeur est Donfack Fortune, qui exerce sous le nom 4TUNHub à titre personnel : 4TUNHub n'est pas encore une société immatriculée. Votre place est confirmée lorsque nous avons rapproché votre paiement de votre candidature et vous avons écrit, en général sous deux jours ouvrés.",
      },
      {
        title: "Remboursements",
        body: "Vous avez 15 jours à compter de votre paiement pour changer d'avis, sans donner de raison : nous remboursons la totalité. Une seule limite : dès que vous avez assisté à deux séances en direct, le remboursement intégral ne s'applique plus, même pendant ces 15 jours. Passé les 15 jours, nous remboursons la moitié jusqu'à la deuxième séance en direct, puis plus rien à partir de celle-ci. Pour le demander, écrivez à l'adresse indiquée en bas de page. Si nous annulons ou reportons une cohorte, vous choisissez : le remboursement intégral, ou une place dans la suivante. Les remboursements sont versés par Mobile Money au numéro qui a payé, sous 7 jours après votre demande.",
      },
      {
        title: "Ne payez que par ce site",
        body: "Quand des places payantes ouvriront, nous n'encaisserons que par le lien de paiement de ce site, qui ouvre une page Fapshi. Nous ne vous demandons jamais d'envoyer de l'argent à un numéro Mobile Money personnel, par message WhatsApp, ni à quelqu'un qui vous contacte en se présentant comme nous. Si cela arrive, ne payez pas, et prévenez-nous.",
      },
      {
        title: "Les s\u00e9ances sont enregistr\u00e9es",
        body: "Chaque s\u00e9ance en direct est enregistr\u00e9e afin que les absents puissent rattraper. Votre nom, votre voix et ce que vous partagez \u00e0 l'\u00e9cran peuvent y figurer, et ces enregistrements peuvent \u00eatre publi\u00e9s ou r\u00e9utilis\u00e9s dans nos enseignements. Si vous pr\u00e9f\u00e9rez ne pas appara\u00eetre, gardez la cam\u00e9ra \u00e9teinte et dites-le dans le groupe : nous n'insisterons pas, et cela ne vous co\u00fbte rien dans la cohorte.",
      },
      {
        title: "Le bon d'examen",
        body: "Toute personne qui termine la cohorte dans les conditions ci-dessus re\u00e7oit un bon d'examen CSWA sans frais. Si notre approvisionnement en bons change ou fait d\u00e9faut pour des raisons ind\u00e9pendantes de notre volont\u00e9, nous le dirons publiquement et imm\u00e9diatement \u2014 et nous n'aurons pris votre argent pour rien. Passer l'examen, et le r\u00e9ussir, reste votre affaire : nous vous y pr\u00e9parons et ne promettons rien quant au r\u00e9sultat.",
      },
      {
        title: "Ce que vous nous envoyez",
        body: "N'envoyez que ce qui vous appartient : ni le travail d'un employeur, ni celui d'un client ou d'un camarade, sans son accord. En nous adressant un t\u00e9moignage, vous nous autorisez \u00e0 le publier avec votre nom, votre fonction et, si vous en donnez une, votre photographie ou votre vid\u00e9o. Demandez-nous de le retirer \u00e0 tout moment : nous le ferons, y compris des pages d\u00e9j\u00e0 publi\u00e9es.",
      },
      {
        title: "Ce qui est \u00e0 nous",
        body: "Les textes, images, comptes rendus de projets, supports de cours et exercices de ce site appartiennent \u00e0 4TUNHub ou aux personnes cr\u00e9dit\u00e9es. Lisez-les, citez-les avec un lien, partagez-les avec un coll\u00e8gue. Ne les revendez pas, ne les republiez pas comme les v\u00f4tres et n'enseignez pas un cours payant \u00e0 partir d'eux sans nous le demander \u2014 la r\u00e9ponse est souvent oui.",
      },
      {
        title: "Aucune affiliation, et un mot sur les noms",
        body: "SOLIDWORKS et CSWA sont des marques de Dassault Syst\u00e8mes. 4TUNHub ne fait pas partie de Dassault Syst\u00e8mes, n'est pas approuv\u00e9 par eux et ne d\u00e9livre pas leurs certifications : nous pr\u00e9parons \u00e0 l'examen, que le candidat passe aupr\u00e8s de l'organisme certificateur. La Cohorte 0 est enseignée en partenariat avec MKV Academy.",
      },
      {
        title: "Les sites des autres",
        body: "Des liens m\u00e8nent notamment vers LinkedIn, YouTube, WhatsApp, Bevy, GrabCAD et Medium. Ce qui s'y passe rel\u00e8ve de leurs conditions, pas des n\u00f4tres.",
      },
      {
        title: "Ce que nous ne promettons pas",
        body: "Le site est fourni tel quel. Nous l'entretenons et corrigeons ce que nous trouvons, mais nous ne promettons ni une disponibilit\u00e9 de tous les instants ni l'absence de toute erreur. La formation gratuite est donnée de bonne foi et sans garantie. Les formations payantes suivent les sections sur le paiement et les remboursements ci-dessus ; les autres prestations payantes relèvent du contrat signé pour elles, non de cette page.",
      },
      {
        title: "Modifications, et le droit applicable",
        body: "Ces conditions peuvent \u00e9voluer avec l'\u00e9cosyst\u00e8me. La date ci-dessus indique la derni\u00e8re fois, et un changement ne s'applique jamais r\u00e9troactivement \u00e0 une cohorte en cours. Le droit camerounais s'applique, et nous pr\u00e9f\u00e9rons de loin r\u00e9gler toute difficult\u00e9 en nous \u00e9crivant d'abord.",
      },
    ],
    contact: "Une question sur tout ceci \u2014 \u00e9crivez \u00e0",
  },

  /** La visite commentée proposée sur la page d'accueil. */
  tour: {
    label: "Visite du site",
    question: "Voulez-vous une visite guidée gratuite ?",
    body: "En 75 secondes : ce que nous faisons et comment utiliser la plateforme.",
    note: "Avec le son · lecture depuis YouTube",
    yes: "Oui, montrez-moi",
    no: "Non, merci",
    close: "Fermer",
  },

  stub: {
    badge: "En cours",
    beingBuilt: "Cette partie de l'écosystème est en construction.",
    intro:
      "Elle fait partie de la feuille de route de 4TUNHub et ouvrira dès qu'elle sera prête. En attendant, parlons de votre projet.",
    whatsComing: "Ce qui arrive ici",
    workWithUs: "Travailler avec nous",
    backHome: "Retour à l'accueil",
  },

  footer: {
    trustEyebrow: "L'ingénierie derrière 4TUNHub",
    founderLine:
      "Fondé par Donfack Fortune — ingénieur mécanicien passé par les secteurs ferroviaire, énergétique et de la formation en ingénierie au Cameroun.",
    meetFounder: "Découvrir le fondateur",
    affiliations: "Affiliations",
    affiliationsNote: "Affiliations du fondateur — et non des partenariats d'entreprise.",
    partners: "Partenaires",
    partnersNote: "Partenaires de 4TUNHub.",
    newTab: "s'ouvre dans un nouvel onglet",
    blurb:
      "Conception mécanique, simulation et formation en ingénierie, pour les ingénieurs, les étudiants et les entreprises.",
    groups: {
      ecosystem: "Écosystème",
      company: "Entreprise",
      resources: "Ressources",
    },
    rights: "Tous droits réservés.",
    motto: "Ingénierie · Formation · Innovation",
    reach: "Nous joindre",
    whatsapp: "Communauté WhatsApp",
    backToTop: "Haut de page",
  },
};

export default fr;
