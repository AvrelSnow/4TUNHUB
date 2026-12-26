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
    catalog: "Catalogue",
    careers: "Carrières",
    contact: "Contact",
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
      aboutOrgDesc: "Ce que nous faisons, comment, et qui est à l'origine.",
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

    primaryCta: "Travailler avec nous",
    secondaryCta: "Découvrir les services",
    learnMore: "En savoir plus",
    communityMore: "À propos de la communauté",

    academyBody: "Des leçons et des exercices gratuits, une étape à la fois. Commencez par les forces et les moments.",
    academyCta: "Commencer le parcours",

    catalog: {
      eyebrow: "Catalogue",
      title: "Nos machines, en fichiers prêts à construire.",
      body: "Voyez nos machines en 3D et ce qu'un pack contiendra.",
      cta: "Voir le catalogue",
    },

    doEyebrow: "Ce que nous faisons",
    doTitle: "Quatre façons dont l'écosystème crée de la valeur.",
    doIntro:
      "Chacune est un pan actif de 4TUNHub aujourd'hui — pas une promesse. Explorez celle qu'il vous faut.",

    pillars: {
      community:
        "Ingénieurs et étudiants qui apprennent ensemble, dans un groupe WhatsApp ouvert.",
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

    outlook: {
      eyebrow: "À venir",
      title: "L'écosystème ne cesse de grandir.",
      intro:
        "De nouveaux pans de 4TUNHub s'ouvrent dès qu'ils sont prêts — sans refonte, juste plus de valeur.",
      items: [
        { key: "resources", title: "Ressources", desc: "E-books, modèles et références d'ingénierie." },
        { key: "community", title: "Communauté", desc: "Un espace où ingénieurs et étudiants construisent ensemble. Le groupe est déjà ouvert." },
      ],
    },

    heroCaption: "CFD · répartition de pression",

    partner: "Partenaire de 4TUNHub",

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
      engineer: "Ingénieur",
    },
    machine: {
      nav: "Sections de cette page",
      sections: { problem: "Problème", parts: "Pièces", approach: "Démarche", film: "Film", result: "Résultat", documents: "Documents" },
      getFiles: "Voir les fichiers",
      ask: "Poser une question",
      modelSoon: "Modèle 3D : bientôt",
      filmSoon: "Le film arrive bientôt.",
      watchFilm: "Voir le film",
      partsTitle: "Pièce par pièce",
      stepsTitle: "Où en est le projet",
      steps: ["Modèle 3D", "Calculs", "Plans", "Construit", "Testé"],
      stepStates: { yes: "fait", part: "fait en partie", no: "pas fait" },
      seePack: "Voir le pack",
      next: "Projet suivant",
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
        state: ["Construit en 2025.", "Testé en laboratoire."],
        facts: [
          { label: "Coupe", value: "1 disque" },
          { label: "Transmission", value: "Courroie" },
          { label: "Testé sur", value: "Pseudo-tronc réel" },
          { label: "Lieu", value: "Université de Douala" },
        ],
        machine: {
          factsTitle: "Le prototype",
          parts: [
            { name: "Chambre de broyage", value: "Elle contient le disque à lames" },
            { name: "Poulie réceptrice", value: "Elle entraîne l'arbre du disque" },
            { name: "Courroie", value: "Transmission souple, peu d'entretien" },
            { name: "Moteur électrique", value: "Au pied du châssis" },
            { name: "Bac de récupération", value: "Le tronc broyé tombe ici" },
          ],
          steps: ["Réalisé sous SolidWorks", "Arbre, lames, roulements, châssis", "Feuilles A2 et nomenclature", "Un prototype", "En laboratoire, sur du vrai tronc"],
          files: [
            { name: "Plans", value: "Feuilles A2" },
            { name: "Nomenclature", value: "Complète" },
            { name: "Schéma cinématique", value: "Sur cette page" },
          ],
        },
        problem:
          "Le Cameroun est un grand producteur de bananes, mais le pseudo-tronc fibreux laissé après récolte est le plus souvent brûlé ou jeté — une biomasse perdue et un gaspillage inutile. Les équipements de broyage disponibles sont soit importés à coût élevé, soit conçus pour des conditions étrangères aux réalités locales. Il fallait une machine pensée dès l'origine pour être construite avec des matériaux et un outillage disponibles sur place.",
        approach:
          "J'ai encadré le projet aux côtés du Dr Betene Achille à l'Université de Douala, guidant les étudiants de l'analyse des contraintes jusqu'au prototype. Nous avons retenu une architecture mono-disque à courroie pour sa construction simplifiée, sa transmission souple, son encombrement réduit et sa faible maintenance, puis l'avons dimensionnée rigoureusement — arbre, géométrie des lames, choix des roulements et rigidité du châssis — pour traiter du pseudo-tronc réel.",
        results:
          "La machine a été validée par des essais en laboratoire confirmant son efficacité de broyage sur du pseudo-tronc réel, et entièrement documentée — nomenclature, plans A2 et schéma cinématique — en vue d'une fabrication et d'une reproduction locales. Elle a prouvé qu'une machine agricole à fort impact n'exige ni outillage industriel ni pièces importées, seulement une ingénierie rigoureuse appliquée à des moyens accessibles.",
        ctaTitle: "Vous voulez les plans ?",
        ctaBody:
          "Les plans 2D ne sont pas publiés ici. Si vous les voulez, écrivez-moi directement et nous conviendrons du paiement.",
        cta: "M'écrire",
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
          "Une brouette motorisée construite à la main en trois semaines — moteur de scooter à essence reconditionné, confortable pour des utilisateurs de 1,5 m à 1,9 m.",
        lead: "Construite à la main, avec un moteur de scooter à essence reconditionné.",
        headlines: [
          "Une brouette manuelle fatigue vite.",
          "Souder, couper, essayer, corriger.",
          "Trois semaines de travail, et moins d'effort pour l'opérateur.",
        ],
        state: ["Construite en 2024.", "Essayée par ses utilisateurs."],
        facts: [
          { label: "Construite en", value: "3 semaines" },
          { label: "Utilisateurs de", value: "1,5 à 1,9 m" },
          { label: "Moteur", value: "Scooter à essence reconditionné" },
          { label: "Fabrication", value: "Entièrement à la main" },
        ],
        machine: {
          factsTitle: "La brouette construite",
          parts: [
            { name: "Poignées", value: "Pour des utilisateurs de 1,5 à 1,9 m" },
            { name: "Benne", value: "Soudée à la main" },
            { name: "Moteur de scooter", value: "À essence, reconditionné" },
            { name: "Roue du moteur", value: "35 à 40 cm, livrée avec le moteur" },
            { name: "Support roulant", value: "Deux roues derrière le châssis" },
          ],
          steps: ["Réalisé après la construction", "Aucun : ajustée par essais", "Réalisés après la construction", "À la main, en trois semaines", "Par des utilisateurs de 1,50 à 1,90 m"],
          files: [
            { name: "Plans", value: "Assemblage, châssis, roues" },
            { name: "Modèle 3D", value: "Réalisé après la construction" },
          ],
        },
        problem:
          "Sur les chantiers et dans les exploitations agricoles au Cameroun, une brouette manuelle exige un effort lourd et soutenu — elle fatigue vite et exclut quiconque dispose de moins de force dans le haut du corps. Le cahier des charges : une brouette motorisée facile et confortable pour des tailles de 1,5 m à 1,9 m, à budget serré et sans aucun outil de modélisation 3D ni de simulation.",
        approach:
          "De l'ingénierie purement manuelle — soudure, découpe et assemblage du châssis à la mesure et par itérations, sans CAO ni FEA en secours ; chaque décision prise physiquement et corrigée à l'atelier. Trois semaines de recherche ont permis de trouver un moteur de scooter à essence reconditionné avec roue pré-montée de 35–40 cm, idéal pour la plage de tailles. Lorsqu'un collaborateur, Badou, a signalé que les utilisateurs plus petits étaient mal servis et qu'un mécanisme réglable dépassait le budget, la solution a été d'augmenter le diamètre de la roue — rehaussant tout le châssis juste ce qu'il fallait. Une contrainte est devenue un principe de conception.",
        results:
          "Achevée en trois semaines et validée comme confortable pour des hommes de 1,75–1,90 m et des femmes de 1,50–1,90 m, avec un moteur qui réduit l'effort de l'opérateur et prolonge nettement la durée de travail par rapport à une brouette manuelle. La vraie leçon a porté sur l'échelle des outils : une approche CAO-et-simulation aurait ajouté quatre à six semaines ici, sans gain proportionné. Les modèles 3D et les plans de cette page ont été réalisés après la construction, pour la documenter. Le bon outil est celui dont le travail a réellement besoin.",
        mainCaption: "Photo : la brouette construite",
        ctaTitle: "Vous voulez les plans ?",
        ctaBody:
          "Les plans 2D ne sont pas publiés ici. Si vous les voulez, écrivez-moi directement et nous conviendrons du paiement.",
        cta: "M'écrire",
      },
      "pedal-power-charger": {
        title: "Chargeur de téléphone à pédales",
        outcome:
          "Un vélo qui recharge les téléphones là où le courant est peu fiable : un prototype construit en 2023, puis une nouvelle conception 3D pour un vélo d'adulte normal.",
        lead: "Un vélo qui recharge les téléphones quand le courant est coupé.",
        state: ["Construit en 2023.", "Nouvelle version en 3D, pas encore construite."],
        facts: [
          { label: "Recharge", value: "2 téléphones" },
          { label: "Sortie électrique", value: "10 W" },
          { label: "Roues du vélo", value: "26 pouces" },
          { label: "Longueur de la base", value: "2,29", unit: "m" },
        ],
        machine: {
          factsTitle: "Nouvelle version 3D, valeurs de conception",
          parts: [
            { name: "Génératrice", value: "24 V, 100 W. Le pneu arrière l'entraîne." },
            { name: "Vélo d'adulte", value: "Roues de 26 pouces" },
            { name: "Coffret", value: "Deux téléphones s'y rechargent" },
            { name: "Chaîne", value: "96 maillons, sur 38 et 14 dents" },
            { name: "Base en acier", value: "2 290 mm de long" },
          ],
          steps: ["Version adulte, 330 composants", "Faits pour la taille adulte", "34 feuilles pour la version adulte", "La version de 2023 seulement", "Version adulte : pas encore"],
          files: [
            { name: "Plans", value: "34 feuilles, PDF et DWG" },
            { name: "Modèle 3D", value: "SOLIDWORKS 2023" },
            { name: "Manuel de fabrication et d'utilisation", value: "64 pages, PDF" },
            { name: "Calculs", value: "Word, Python, texte" },
          ],
        },
        mainCaption: "Photo : le prototype de 2023 dans l'atelier",
        headlines: [
          "Sans courant, impossible de recharger son téléphone.",
          "Construit une fois en 2023, puis redessiné pour un vélo d'adulte.",
          "Un prototype fonctionnel en 2023. Une nouvelle conception en 3D aujourd'hui.",
        ],
        problem:
          "Les coupures fréquentes à l'Université de Douala empêchaient régulièrement les étudiants de recharger leur téléphone. En 2023, j'ai dirigé une équipe de trois personnes à l'HTTTC avec un objectif exigeant : concevoir et construire un chargeur à énergie humaine en trois semaines pour le Festival Sciences & Ingénierie, avec un budget serré.",
        approach:
          "La machine de 2023. Le support a été dimensionné pour un cycliste de 100 kg sur un vélo de 10 kg : 1 079,1 N au total. La FEA a montré des concentrations de contraintes aux jonctions critiques au-delà de 800 N ; j'y ai donc ajouté des goussets.\n\nLa version adulte. J'ai ensuite repensé toute la machine autour d'un vélo d'adulte normal. D'après le modèle 3D, sa masse est de 95,3 kg.",
        results:
          "La photo montre le prototype de 2023, présenté au Festival de l'HTTTC. La version adulte n'a pas été construite : ses chiffres sont des valeurs de conception, pas des mesures.",
        videoNote: "Modèle 3D de la version adulte, avec des valeurs calculées. Musique : « Inspired », Kevin MacLeod (incompetech.com), CC BY 4.0, raccourcie.",
        ctaTitle: "Les fichiers complets sont dans le catalogue.",
        ctaBody:
          "Les fichiers de la version adulte : pour l'étudier, la modifier, la construire. Le paiement n'est pas encore ouvert.",
        cta: "M'écrire",
      },
      "beans-unwrapping-machine": {
        title: "Machine à décortiquer les haricots",
        outcome:
          "Une machine automatisée à poulie double gorge pour petits agriculteurs — portable, entretenable localement et conçue pour un rendement de plus de 70 % avec un effort minimal.",
        lead: "Une machine portable pour petits agriculteurs, entretenable sur place.",
        headlines: [
          "À Maroua, les haricots se décortiquaient à la main.",
          "Des lames réglées pour décortiquer sans casser les grains.",
          "Construite et entretenue là où elle est nécessaire.",
        ],
        state: ["Construite en 2023.", "Son rendement est un objectif de conception."],
        facts: [
          { label: "Rendement visé", value: "70 %+" },
          { label: "Espacement des lames", value: "5 cm" },
          { label: "Une lame tous les", value: "120°" },
          { label: "Conçue pour", value: "Petits agriculteurs" },
        ],
        machine: {
          factsTitle: "Valeurs de conception",
          parts: [
            { name: "Arbre et lames", value: "Une lame tous les 120°, à 5 cm d'écart" },
            { name: "Couvercle", value: "Il porte la trémie" },
            { name: "Poulies et courroies", value: "Une poulie double gorge entraîne l'arbre et le ventilateur" },
            { name: "Moteur", value: "Un autre modèle que le 1,1 kW prévu" },
            { name: "Châssis et cuve", value: "En acier, légers pour le transport" },
          ],
          steps: ["Machine complète", "Vitesse des lames et couple moteur", "Dans le pack", "Une machine", "Force pour ouvrir une gousse"],
          files: [
            { name: "Plans", value: "PDF et DWG" },
            { name: "Modèle 3D", value: "SOLIDWORKS et STEP" },
            { name: "Nomenclature", value: "PDF et Excel" },
            { name: "Notre démarche de conception", value: "Vidéo" },
          ],
        },
        problem:
          "Lors d'une visite à Maroua, dans le nord du Cameroun, j'ai vu des agriculteurs décortiquer les haricots entièrement à la main — un travail lent et éprouvant qui bridait leur production. Les machines pour le faire étaient soit indisponibles localement, soit inabordables pour les petites et moyennes exploitations. Toute vraie solution devait convenir à l'Afrique centrale rurale : matériaux limités, pas de maintenance spécialisée, portabilité entre communautés dispersées — tout en atteignant plus de 70 % de rendement, en réduisant l'effort et en respectant l'hygiène et la sécurité, à budget serré.",
        approach:
          "J'ai construit des configurations de prototype concurrentes avant de trancher, en choisissant la conception finale selon la disponibilité des matériaux et la fabricabilité. Des lames à dimensions variables à intervalles de 120° et 5 cm d'espacement ont été réglées — vitesse de rotation contre couple moteur — pour décortiquer sans casser les grains, avec une poulie double gorge répartissant l'entraînement entre moteur, arbre et ventilateur. Le moteur de 1,1 kW prévu étant indisponible, j'ai adapté la conception à un modèle alternatif sans céder sur les objectifs, et équilibré l'épaisseur d'acier face au poids pour la portabilité.",
        results:
          "Une machine qui atteint ses objectifs de performance et peut réellement être construite et entretenue là où elle est nécessaire. Travailler avec Nepitimbaye, Grace et Tatsinda m'a montré que l'ingénierie en milieu contraint doit absorber l'imprévu — et que préparer ses coéquipiers par un accompagnement patient vaut mieux que tout porter seul.",
        videoNote: "L'animation d'origine du projet. Les textes à l'écran sont en anglais.",
        ctaTitle: "Les fichiers complets sont dans le catalogue.",
        ctaBody:
          "Les fichiers de la machine : pour l'étudier, la modifier, la construire. Le paiement n'est pas encore ouvert.",
        cta: "M'écrire",
      },
      "helical-gear-reducer": {
        title: "Rétro-conception d'un réducteur à engrenages hélicoïdaux",
        outcome:
          "Un projet étudiant que j'ai encadré : un réducteur à deux étages arrivé en pièces, sans plans, reconstruit en 3D, vérifié et reconçu.",
        lead: "Un projet étudiant que j'ai encadré : un réducteur à deux étages, reconstruit en 3D, vérifié et reconçu.",
        headlines: [
          "Il est arrivé en pièces, sans aucun plan.",
          "Reconstruit en 3D, puis audité pièce par pièce.",
          "Chaque arbre est enfin guidé, arrêté, étanche et lubrifié.",
        ],
        state: ["Conception terminée.", "Pas encore construit."],
        facts: [
          { label: "Étages", value: "2" },
          { label: "Plans reçus", value: "Aucun" },
          { label: "Rapport global", value: "5,84" },
          { label: "Mon rôle", value: "Encadrant" },
        ],
        machine: {
          factsTitle: "Le réducteur reconçu",
          parts: [
            { name: "Roue de sortie", value: "57 dents" },
            { name: "Roulements à billes", value: "À contact oblique" },
            { name: "Arbre intermédiaire", value: "Pignon de 17 dents" },
            { name: "Arbre d'entrée", value: "Pignon de 27 dents" },
            { name: "Roue intermédiaire", value: "47 dents" },
          ],
          steps: ["Chaque pièce modélisée", "Engrenages, arbres, roulements, chaleur", "Jeu complet", "Pas encore", "Pas encore"],
          files: [
            { name: "Modèle 3D", value: "Sur ce site" },
            { name: "Film", value: "Sur cette page" },
            { name: "Plans 2D", value: "Non publiés" },
            { name: "Dimensionnement", value: "Non publié" },
          ],
        },
        problem:
          "Pendant un stage, on a confié à une étudiante l'étude d'un réducteur de vitesse industriel. Il était déjà démonté, et personne n'avait montré comment il se démontait ni comment le remonter : aucun plan, aucune trace de l'ordre de montage et, au début, même pas la puissance du moteur. Il restait des pièces, des photos d'atelier et des croquis à la main. Le stage s'est terminé sans solution. Mon rôle : encadrer cette étudiante pour arriver à une meilleure version.",
        approach:
          "J'ai encadré le travail, et la conception est la nôtre. Nous avons avancé par étapes. D'abord, nous avons relevé les cotes des pièces et modélisé chacune en 3D. Ensuite, nous avons reconstitué l'assemblage et compris comment les pièces se montent. Puis nous l'avons audité élément par élément : comment chaque arbre est guidé, comment chaque pièce est maintenue, comment l'ensemble est étanche et lubrifié, en notant les défauts avant toute modification. Est venu alors le dimensionnement : engrenages, arbres, roulements, rendement et échauffement de l'huile. Enfin, nous avons reconçu ce que les vérifications montraient trop faible et établi le jeu de plans complet.",
        results:
          "Un réducteur à deux étages reconçu, où chaque arbre est correctement guidé, arrêté, étanche et lubrifié, documenté par un jeu de plans complet, une note de dimensionnement et une animation. C'est un résultat d'étude : la version améliorée n'a pas encore été fabriquée ni essayée. La vraie leçon : des engrenages solides ne suffisent pas. C'est la façon dont les arbres sont maintenus, protégés et lubrifiés qui décide de la survie d'une machine.",
        videoNote: "Modèle 3D du réducteur reconçu. Musique : « Impact Moderato », Kevin MacLeod (incompetech.com), CC BY 4.0, raccourcie.",
        ctaTitle: "Une question sur les plans ?",
        ctaBody:
          "C'est un projet étudiant que j'ai encadré : les plans 2D et le dimensionnement ne sont pas divulgués ici. Si vous avez une question à leur sujet, écrivez-moi directement.",
        cta: "M'écrire",
      },
    },

    videoTitle: "L'assemblage en mouvement",
    galleryTitle: "Documentation technique",
    /** Captions of the pictures used in the stories, by file name. */
    captions: {
      "charger-white-opening": "Modèle 3D, version adulte : la machine complète",
      "charger-white-exploded": "Modèle 3D, version adulte : les pièces écartées",
      "charger-white-station": "Modèle 3D, version adulte : le coffret où deux téléphones se rechargent",
      "charger-white-plate": "Modèle 3D, version adulte : la roue arrière, la génératrice et la base",
      "charger-white-drive": "Modèle 3D, version adulte : les pédales, la chaîne et le galet sur le pneu",
      "pedal-workshop-2023": "Photo : le prototype de 2023 dans l'atelier",
      "charger-white-whole": "Modèle 3D, version adulte : la machine entière, vue de trois quarts",
      "charger-white-phones": "Modèle 3D, version adulte : deux téléphones sur la tablette en bois",
      "charger-white-electronics": "Modèle 3D, version adulte : l'électronique, vue de dessus sans la tablette",
      "banana-2": "Essais de coupe à quatre angles du pendule",
      "banana-4": "Comment le disque coupe le tronc",
      "banana-5": "Le pendule utilisé pour les essais de coupe",
      "shredder-photo": "Photo : le prototype dans l'atelier",
      "shredder-chamber": "Photo : le disque à lames, vu par l'ouverture de la chambre",
      "shredder-drive": "Photo : le côté de l'entraînement, avec ses poulies, sa courroie, son palier et son moteur",
      "shredder-workshop": "Photo : le prototype, vu de face",
      "shredder-white-opening": "Modèle 3D : le broyeur complet",
      "shredder-white-exploded": "Modèle 3D : les pièces écartées",
      "shredder-white-problem": "Modèle 3D : l'ouverture où entre le tronc, et le disque à lames",
      "shredder-white-whole": "Modèle 3D : le broyeur complet, vue de trois quarts",
      "shredder-white-approach": "Modèle 3D : le côté de l'entraînement, avec ses poulies, sa courroie, son palier et son moteur",
      "wheelbarrow-5": "Modèle 3D : la brouette complète",
      "wheelbarrow-6": "Modèle 3D : le moteur sous la benne",
      "wheelbarrow-tray": "Photo : la benne et le châssis pendant la construction",
      "wheelbarrow-white-opening": "Modèle 3D : la brouette complète",
      "wheelbarrow-white-exploded": "Modèle 3D : les pièces écartées",
      "wheelbarrow-white-problem": "Modèle 3D : le moteur et sa roue, sous la benne",
      "wheelbarrow-white-whole": "Modèle 3D : la brouette complète, vue de trois quarts",
      "wheelbarrow-white-approach": "Modèle 3D : le châssis, la benne et les poignées",
      "banana-3": "Comment la puissance arrive au disque à lames",
      "braking-1": "Le triangle de frein CC3300-AC, après le trajet Douala–Yaoundé",
      "beans-8": "Modèle 3D : la machine, ouverte",
      "beans-9": "Modèle 3D : l'arbre et ses lames",
      "beans-1": "Les quatre sortes de haricots rencontrées dans le nord du Cameroun",
      "beans-2": "Comment on ouvre les gousses aujourd'hui : à la main, ou en les battant",
      "beans-3": "Comment le moteur entraîne l'arbre et le ventilateur",
      "beans-10": "Essai : la force nécessaire pour ouvrir une gousse",
      "beans-11": "Modèle 3D : la machine complète, couvercle ouvert",
      "beans-white-opening": "Modèle 3D : la machine complète, couvercle ouvert",
      "beans-white-exploded": "Modèle 3D : les pièces écartées",
      "beans-white-problem": "Modèle 3D : dans la cuve, l'arbre et ses lames",
      "beans-white-whole": "Modèle 3D : la machine vue de face, couvercle ouvert",
      "beans-white-approach": "Modèle 3D : le côté de l'entraînement, poulies, courroies et moteur",
      "beans-13": "Modèle 3D : la machine vue de face, couvercle ouvert",
      "beans-14": "Modèle 3D : dans le tambour, l'arbre et ses lames",
      "beans-15": "Modèle 3D : le côté de l'entraînement, poulies, courroies et moteur",
      "beans-hero": "Photo : la machine construite",
      "reducer-1": "Modèle 3D : le réducteur reconçu, fermé",
      "reducer-2": "Modèle 3D en coupe : l'entrée et la sortie sur un même axe",
      "reducer-4": "Modèle 3D en coupe : le pignon intermédiaire et la roue de sortie",
      "reducer-11": "Modèle 3D : le réducteur reconçu, fermé",
      "reducer-photo": "Photo : les pièces telles qu'elles sont arrivées à l'atelier",
      "reducer-12": "Modèle 3D : le réducteur ouvert, avec ses deux lignes d'arbres",
      "reducer-13": "Modèle 3D : chaque pièce, rangée le long de son arbre",
      "reducer-14": "Modèle 3D en coupe : les deux étages hélicoïdaux en prise",
      "reducer-15": "Modèle 3D en coupe : le réducteur reconçu, avec ses arbres et ses roulements en place",
    },
    galleries: {
      "fsae-race-car": ["Champ de pression CFD — illustratif"],
      "banana-pseudostem-shredder": [
        "Résultats des essais en laboratoire — pseudo-tronc broyé",
        "Schéma cinématique de la transmission de puissance",
        "Diagramme du principe de broyage",
        "Essai au pendule pesant — mesure de l'énergie d'impact",
        "Diagramme d'analyse fonctionnelle FAST",
      ],
      "locomotive-braking-analysis": [
        "Le triangle de frein assemblé",
        "Sabots de frein fabriqués (CC2200)",
      ],
      "motorised-wheelbarrow": [
        "Moteur de scooter — vue éclatée",
        "Modèle 3D — assemblage complet",
        "Modèle 3D — le moteur sous la benne",
        "Moteur de scooter — pièces du carburateur",
        "Moteur de scooter — pièces de la transmission",
      ],
      "pedal-power-charger": [
        "Machine de 2023 : calculs de transmission et optimisation du rapport de démultiplication",
        "Machine de 2023 : schéma du circuit électrique et implantation des composants",
        "Machine de 2023 : modèle CAO simplifié préparé pour la FEA",
        "Machine de 2023 : efforts sur le vélo avec un cycliste de 100 kg (981 N)",
        "Machine de 2023 : structure de support, avec ses pièces, les charges appliquées et les points fixes",
        "Machine de 2023 : structure de support, autre vue",
        "Machine de 2023 : modèle 3D, le chargeur complet",
        "Machine de 2023 : modèle 3D, la roue arrière sur son support",
        "Machine de 2023 : modèle 3D, le coffre où les téléphones se rechargent",
        "Machine de 2023 : ensemble de montage arrière",
        "Machine de 2023 : poids total sur le support, cycliste de 100 kg et vélo de 10 kg",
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
        botCheck: "Nous n'avons pas pu confirmer que vous n'êtes pas un robot : le message n'est pas parti. Votre texte est conservé ; patientez quelques secondes et renvoyez-le, ou envoyez-le par e-mail.",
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
      whatsapp: "Groupe WhatsApp",
      whatsappNote: "Groupe ouvert — ingénieurs, étudiants et créateurs.",
      linkedin: "LinkedIn",
      location: "Basé à",
    },
  },

  about: {
    title: "Une ingénierie qui se construit.",
    lead: "4TUNHub est un pôle d'ingénierie à Dschang, au Cameroun. Nous concevons des machines, nous les vérifions par le calcul, et nous enseignons la méthode.",
    primary: "Travailler avec nous",
    projectsCta: "Voir les projets",
    machinesLabel: "Des machines construites",
    machines: {
      "pedal-power-charger": "Chargeur de téléphone à pédales",
      "beans-unwrapping-machine": "Machine à haricots",
      "motorised-wheelbarrow": "Brouette motorisée",
      "banana-pseudostem-shredder": "Broyeur de troncs de bananier",
    },
    photos: "De vraies photos. Chaque machine a sa page.",
    doTitle: "Ce que nous faisons.",
    does: [
      { title: "Concevoir", body: "Des machines, des pièces et des plans qu'un atelier peut fabriquer.", cta: "Services", href: "/services" },
      { title: "Vérifier", body: "La résistance et les écoulements, calculés avant de couper le métal.", cta: "Services", href: "/services" },
      { title: "Enseigner", body: "La CAO et la simulation, étape par étape.", cta: "Académie", href: "/academy" },
      { title: "Chercher", body: "Des questions d'énergie et d'ingénierie venues du terrain.", cta: "Recherche", href: "/research" },
    ],
    missionLabel: "Notre raison d'être",
    mission: "Transformer le savoir en ingénierie en machines que l'on peut construire, réparer et enseigner là où on en a le plus besoin.",
    howTitle: "Notre façon de travailler.",
    how: [
      { title: "Pensé pour le réel", body: "Nous concevons pour les matériaux locaux, de vrais budgets, et les personnes qui répareront la machine." },
      { title: "La preuve d'abord", body: "Chaque page de projet dit ce qui a été construit, ce qui a été testé, et ce qui ne l'a pas été." },
      { title: "Transmettre", body: "Des tutoriels, des séances enregistrées et un groupe ouvert. Ce que nous apprenons, nous l'enseignons." },
    ],
    founderTitle: "À l'origine du projet.",
    founderBody: "Donfack Fortune, ingénieur mécanicien et enseignant. Il a travaillé sur les freins et les compresseurs de locomotives à CAMRAIL, et il est titulaire de deux diplômes d'État d'enseignement technique.",
    founderCta: "Découvrir le fondateur",
    endTitle: "Une machine à concevoir ?",
    endBody: "Décrivez-nous le problème. Nous répondons par e-mail.",
  },

  founderPage: {
    back: "À propos",
    role: "Ingénieur mécanicien et enseignant, à Dschang, au Cameroun.",
    intro: "Il conçoit des machines, les vérifie par le calcul, et apprend aux autres à faire de même.",
    contactCta: "Travailler avec Donfack",
    resumeCta: "Télécharger un CV",
    whatTitle: "Ce qu'il fait",
    what: [
      { title: "Ingénieur", body: "Sept projets, d'un frein de locomotive à un réducteur. Quatre des machines ont été construites." },
      { title: "Enseignant", body: "Deux diplômes d'État d'enseignement technique, et des cours donnés dans les écoles d'ingénierie de Douala." },
      { title: "Organisateur", body: "Des séances publiques avec le groupe d'utilisateurs SOLIDWORKS de Douala : {hosted} organisées, {cohosted} autres coorganisées." },
    ],
    railTitle: "Au chemin de fer national.",
    railBody: "À CAMRAIL, il a travaillé sur les freins des locomotives et sur le banc qui teste leurs compresseurs.",
    railCta: "Lire l'histoire CAMRAIL",
    pathTitle: "Le parcours.",
    recordTitle: "Le dossier complet.",
    record: {
      education: "Diplômes",
      certifications: "Certificats",
      talks: "Conférences et séances",
      awards: "Distinctions",
      places: "Là où il a travaillé et enseigné",
      skills: "Logiciels et atelier",
    },
    talks: {
      roles: { hosted: "Organisée", cohosted: "Coorganisée", spoke: "Intervenant" },
      archive: "Le programme complet sur SWUGN",
      videos: "Voir les séances",
    },
    skillGroups: { software: "Logiciels", technical: "Technique", workshop: "Atelier" },
    connect: "Le retrouver en ligne.",
  },

  community: {
    // Aussi utilisé par la page d'accueil, le menu et le gabarit de route.
    join: "Rejoindre le groupe WhatsApp",
    note: "Groupe ouvert · ingénieurs, étudiants et créateurs",
    live: "En ligne",
    invite: "Venez construire avec nous.",

    title: "Venez avec vos questions d'ingénierie.",
    intro: "Notre groupe WhatsApp est ouvert aux ingénieurs, aux étudiants et aux créateurs. L'entrée est gratuite.",
    cta: "Rejoindre sur WhatsApp",
    other: "Nous suivre ailleurs",
    phone: "Les autres membres peuvent voir votre numéro.",
    group: "Groupe WhatsApp",
    scan: "Sur un ordinateur ? Scannez-le avec votre téléphone.",
    qrAlt: "Code QR qui ouvre le groupe WhatsApp",

    useTitle: "À quoi sert le groupe.",
    use: [
      { title: "Demander", body: "Bloqué sur un plan, un calcul ou une simulation ? Écrivez votre question et joignez une image." },
      { title: "Montrer", body: "Partagez ce que vous construisez, terminé ou non, et demandez des remarques précises." },
      { title: "Transmettre", body: "Si vous connaissez la réponse, donnez-la. Expliquer est aussi une façon d'apprendre." },
    ],
    rule: "Une seule règle : le respect. Étudiants, professionnels et amateurs partagent le même groupe.",

    membersTitle: "Deux membres en parlent.",
    // Dans l'ordre de `members` dans src/lib/community.ts. Leurs phrases restent telles quelles.
    roles: ["Études de génie mécanique", "Personnel enseignant agréé par l'État"],

    placesTitle: "Suivez notre travail ailleurs.",
    places: {
      youtube: { name: "YouTube", body: "Tutoriels LS-DYNA et LS-PrePost, étape par étape. En anglais.", action: "Regarder" },
      linkedin: { name: "LinkedIn", body: "La page de 4TUNHub : projets et nouvelles.", action: "Suivre" },
      rem: { name: "The REM", body: "Analyses d'énergie et d'ingénierie, en articles longs.", action: "Lire" },
      sessions: { name: "Séances enregistrées", body: "Des séances SOLIDWORKS, sur notre page Académie.", action: "Regarder" },
      swug: { name: "Groupe d'utilisateurs SOLIDWORKS de Douala", body: "Un groupe indépendant, avec plus de 490 membres. Entrée gratuite.", action: "Voir le groupe" },
    },

    endTitle: "Une question avant d'entrer ?",
    endBody: "Écrivez-nous. Nous répondons par e-mail.",
    endCta: "Nous écrire",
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
      body: "À mesure qu'arrivent des cours, e-books et boîtes à outils plus poussés, quelques-uns seront payants. Ce que nous vendons est dans le catalogue.",
      cta: "Voir le catalogue",
    },

    cta: {
      title: "Vous voulez la prochaine ressource en avant-première ?",
      subtitle:
        "Rejoignez la communauté et nous partagerons les nouvelles ressources — gratuites et payantes — dès leur publication.",
      primary: "Rejoindre la communauté",
      secondary: "Lire The REM",
    },
  },

  catalog: {
    title: "Catalogue",
    intro: "Les fichiers pour étudier nos machines, les modifier et les construire.",
    payment: "Le paiement n'est pas encore ouvert.",
    machines: "Machines",
    soon: "Bientôt disponible",
    holds: "Le pack contiendra",
    more: "et {n} autres",
    seePack: "Voir le pack",
    machineKind: "Pack machine",
    see3d: "Tourner en 3D",
    seeProject: "Voir le projet",
    ebook: {
      soon: "Bientôt disponible",
      title: "Nos ebooks.",
      body: "Des guides pratiques de CAO, de simulation par éléments finis et de conception pour la fabrication, tirés de notre propre travail.",
      cta: "Me prévenir à leur sortie",
      subjects: ["CAO", "Simulation", "Conception pour la fabrication"],
    },
    product: {
      back: "Catalogue",
      onePayment: "Un seul paiement pour tout le pack.",
      project: "Voir le projet",
      filesTitle: "Ce que le pack contiendra",
      locked: "Dans le pack",
      sample: "Gratuit, bientôt",
      programsTitle: "Les logiciels qui ouvrent les fichiers",
      figuresTitle: "La machine en chiffres",
      ctaTitle: "Vous la voulez construite, ou adaptée à vos besoins ?",
      ctaBody: "Nous pouvons adapter la conception et suivre la fabrication avec vous.",
      cta: "Nous écrire",
      others: "Voir le catalogue",
    },
    gallery: {
      turn3d: "Tourner en 3D",
      help: "Glissez pour tourner. Cliquez sur la machine pour l'ouvrir.",
      loading: "Chargement du modèle 3D…",
      failed: "Le modèle 3D n'a pas pu démarrer sur cet appareil.",
      open: "Ouvrir", close: "Fermer", stop: "Arrêter", turn: "Tourner", zoomIn: "Agrandir", zoomOut: "Réduire",
      playFilm: "Lancer l'animation", stopFilm: "Arrêter l'animation",
      model: "Modèle 3D", film: "Animation : la machine tourne et s'ouvre en ses pièces", views: "Vues de la machine",
    },
    items: {
      "beans-unwrapping-machine": {
        name: "Machine à décortiquer les haricots",
        lead: "Le pack complet d'une machine pour petits agriculteurs : les fichiers pour l'étudier, la modifier et la construire.",
        pictures: ["Modèle 3D : vue de derrière", "Modèle 3D : l'arbre et ses lames", "Modèle 3D : la machine ouverte en ses pièces"],
        files: [
          { name: "Tous les plans 2D", format: "PDF, DWG", free: false },
          { name: "Un plan pour juger notre travail", format: "PDF", free: true },
          { name: "Le modèle 3D complet", format: "SOLIDWORKS, STEP", free: false },
          { name: "La liste des pièces", format: "PDF, Excel", free: false },
          { name: "Comment nous l'avons conçue", format: "Vidéo", free: false },
        ],
        programs: [
          "Le modèle STEP s'ouvre dans la plupart des logiciels de CAO, même gratuits.",
          "Les fichiers SOLIDWORKS demandent SOLIDWORKS 2021 ou plus récent.",
          "Les plans PDF s'ouvrent sur tout téléphone ou ordinateur.",
        ],
        figures: [{ label: "Dimensions, couvercle ouvert", value: "1,7 × 1,7 × 2,1 m" }],
      },
      "pedal-power-charger": {
        name: "Chargeur de téléphone à pédales",
        lead: "Le pack complet d'un vélo fixe qui recharge deux téléphones : les fichiers pour l'étudier, le modifier et le construire.",
        note: "Conçu et calculé pour un vélo d'adulte. Cette version n'est pas encore construite. Le galet et la chaîne n'ont pas de protection. Pas dans le pack : plans de protections, prix des pièces, plans en français, fichiers AR.",
        pictures: [
          "Modèle 3D : les pièces écartées",
          "Modèle 3D : le coffret où deux téléphones se rechargent",
          "Modèle 3D : les pédales, la chaîne et le galet sur le pneu",
          "Modèle 3D : l'électronique, vue de dessus sans la tablette",
        ],
        files: [
          { name: "34 feuilles de plans, et un PDF qui les réunit (en anglais)", format: "PDF, DWG", free: false },
          { name: "Le modèle 3D complet : 330 composants, 112 fichiers", format: "SOLIDWORKS 2023", free: false },
          { name: "Le manuel de fabrication et d'utilisation, 64 pages (en anglais)", format: "PDF", free: false },
          { name: "Les calculs : le document et les fichiers de calcul (en anglais)", format: "Word, Python, texte", free: false },
          { name: "La liste des pièces", format: "CSV", free: false },
          { name: "Les notes de conception et les crédits des modèles 3D faits par d'autres (en anglais)", format: "Markdown, texte", free: false },
          { name: "10 images du modèle 3D", format: "PNG", free: false },
          { name: "Le modèle 3D interactif, dans un navigateur", format: "HTML", free: false },
          { name: "Les scripts utilisés pour le modèle et les plans", format: "Python", free: false },
        ],
        programs: [
          "Les fichiers SOLIDWORKS demandent SOLIDWORKS 2023 ou plus récent.",
          "Les plans DWG s'ouvrent dans AutoCAD et la plupart des logiciels de CAO.",
          "Les plans et le manuel PDF s'ouvrent sur tout téléphone ou ordinateur.",
        ],
        figures: [
          { label: "Recharge", value: "2 téléphones" },
          { label: "Sortie électrique, valeur de conception", value: "5 V, 10 W" },
          { label: "Longueur de la base", value: "2,29 m" },
          { label: "Masse, d'après le modèle 3D", value: "95,3 kg" },
        ],
      },
      "helical-gear-reducer": {
        name: "Réducteur coaxial à engrenages hélicoïdaux",
        lead: "Le pack complet d'un réducteur à deux étages, entrée et sortie sur le même axe : les fichiers pour l'étudier, le modifier et le construire.",
        note: "C'est au départ un projet étudiant que j'ai encadré ; le modèle a ensuite été corrigé et tous les plans refaits. Conçu et calculé. Il n'est pas encore construit ni essayé. Les images et le film montrent la révision précédente : les anneaux de levage, les goupilles et certaines gorges de circlips n'y sont pas. Pas dans le pack : protections, moteur, accouplements, simulation du carter, prix des pièces, plans en français.",
        pictures: [
          "Modèle 3D : le réducteur ouvert, avec ses deux lignes d'arbres",
          "Modèle 3D : chaque pièce, rangée le long de son arbre",
          "Modèle 3D en coupe : les deux étages hélicoïdaux en prise",
          "Modèle 3D en coupe : les arbres et les roulements en place",
        ],
        files: [
          { name: "17 feuilles de plans, et un PDF qui les réunit (en anglais)", format: "PDF, DWG", free: false },
          { name: "Le modèle 3D complet : 66 composants, 33 fichiers", format: "SOLIDWORKS 2023", free: false },
          { name: "Le même modèle 3D pour les autres logiciels de CAO", format: "STEP", free: false },
          { name: "La note de calcul, 4 pages (en anglais)", format: "PDF", free: false },
          { name: "La liste des pièces (en anglais)", format: "CSV", free: false },
          { name: "Fiche de sécurité, contrôle du modèle (en anglais) et licence", format: "Markdown", free: false },
          { name: "5 images du modèle 3D", format: "PNG", free: false },
          { name: "Le film en français et en anglais, et une vue tournante", format: "MP4", free: false },
          { name: "Le modèle 3D interactif, dans un navigateur", format: "HTML", free: false },
        ],
        programs: [
          "Les fichiers SOLIDWORKS demandent SOLIDWORKS 2023 ou plus récent.",
          "Le modèle STEP s'ouvre dans la plupart des logiciels de CAO, même gratuits.",
          "Les plans DWG s'ouvrent dans AutoCAD et la plupart des logiciels de CAO.",
          "Les plans PDF s'ouvrent sur tout téléphone ou ordinateur.",
          "Le pack est un seul fichier ZIP de 239 Mo.",
        ],
        figures: [
          { label: "Rapport de réduction", value: "5,837" },
          { label: "Entrée, valeur de conception", value: "2,2 kW, 1500 tr/min" },
          { label: "Sortie, valeur calculée", value: "257 tr/min, 77,3 N·m" },
          { label: "Bouts d'arbre, entrée et sortie", value: "Ø50 et Ø60 mm" },
          { label: "Longueur × largeur × hauteur", value: "622 × 480 × 540 mm" },
          { label: "Masse sans huile, d'après le modèle 3D", value: "259 kg" },
        ],
      },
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



  waitlist: {
    eyebrow: "Liste d'attente",
    title: "Être prévenu à l'ouverture.",
    subtitle:
      "L'essentiel de l'écosystème 4TUNHub est encore en construction. Choisissez ce qui vous intéresse et nous écrirons quand ce sera prêt — pas avant.",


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
          desc: "Le cours de GD&T et dessin technique, et la suite. Les dates sont annoncées une fois fixées.",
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
        botCheck: "Nous n'avons pas pu confirmer que vous n'êtes pas un robot : vous n'êtes pas encore inscrit. Patientez quelques secondes et réessayez, ou écrivez-nous.",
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
          body: "Laissez une adresse et vous saurez le jour où un cours ouvre, comme le cours de GD&T. Un e-mail, rien entre-temps.",
        },
        lsdyna: {
          title: "Le prochain épisode, avec ses fichiers.",
          body: "Un e-mail quand un nouveau tutoriel LS-DYNA est en ligne, avec le lien vers ses fichiers. Rien d'autre.",
        },
        rem: {
          title: "La REM, le jour où un épisode paraît.",
          body: "Un épisode d'ingénierie écrit à la fois, sur les systèmes énergétiques qui doivent fonctionner là où le réseau n'arrive pas. Pas de digest, pas de remplissage.",
        },
      },
      footer: {
        title: "Être prévenu à l'ouverture.",
        body: "Dates des cours et nouveautés. Un e-mail à chaque ouverture.",
      },
    },
  },

  privacy: {
    title: "Confidentialité",
    updated: "Dernière mise à jour : 22 décembre 2026",
    intro:
      "Ce site ne recueille de données personnelles que lorsque vous les transmettez par un formulaire, et n'enregistre presque rien dans votre navigateur. Cette note indique ce que nous conservons, pourquoi, combien de temps, et comment le faire effacer.",
    sections: [
      {
        title: "Ce que nous recueillons",
        body: "Le formulaire de contact demande votre nom, votre adresse e-mail et votre message. Les personnes qui ont candidaté à notre bootcamp gratuit de 2026 nous ont aussi donné leur numéro WhatsApp, leur version de SolidWorks, les raisons de leur candidature, des captures de leurs abonnements, leur profil LinkedIn et leur école ou leur employeur. Ce formulaire est fermé. La liste d'attente demande une adresse e-mail, un nom si vous souhaitez le donner, et les sujets qui vous intéressent. La bibliothèque YouTube demande une adresse e-mail avant le téléchargement de ses fichiers : elle rejoint la même liste, pour les nouveaux épisodes seulement.",
      },
      {
        title: "Pourquoi",
        body: "Pour vous répondre. Les informations du bootcamp ont servi à choisir les participants et à conduire la formation avec eux. Pour la liste d'attente, pour vous écrire lorsque ce que vous attendez ouvre — et pour rien d'autre. Pour quitter la liste, répondez « stop » à n'importe lequel de nos e-mails, ou écrivez à l'adresse ci-dessous : nous vous retirons le jour où nous vous lisons.",
      },
      {
        title: "Où elles vont",
        body: "Quatre prestataires y ont accès, et uniquement pour la tâche que nous leur avons confiée : Resend achemine les formulaires vers notre boîte de réception, un compte Gmail géré par Google, Netlify héberge le site et conserve des journaux de serveur ordinaires, et — seulement si vous l'autorisez — Umami compte les visites anonymes. Les vidéos de la bibliothèque YouTube, et les séances enregistrées de la page Académie, sont lues depuis YouTube, qui n'est contacté que lorsque vous appuyez sur lecture ou ouvrez une séance. Les candidatures au bootcamp de 2026 ont aussi été vues par MKV Academy, qui l'a organisé avec nous ; l'un comme l'autre peut vous écrire au sujet de sessions et d'ateliers ultérieurs, et cesse sur simple demande. Au-delà, nous ne vendons ni ne partageons vos coordonnées, et nous ne vous inscrivons à aucune liste de diffusion sans vous le demander.",
      },
      {
        title: "Hors du Cameroun",
        body: "Resend, Google, Netlify et Umami ne sont pas des entreprises camerounaises : ce qu'ils traitent est conservé hors du Cameroun, aux États-Unis pour Resend. Quand vous nous envoyez un formulaire, vos données quittent donc le pays. Au Cameroun, les données personnelles sont protégées par la loi n° 2024/017 du 23 décembre 2024.",
      },
      {
        title: "Durée de conservation",
        body: "Les messages envoyés par le formulaire de contact sont supprimés douze mois après notre dernier échange avec vous. Vos informations de liste d'attente sont conservées jusqu'à ce que vous quittiez la liste, puis supprimées. Les candidatures au bootcamp non retenues sont supprimées sous trois mois. Les coordonnées des participants sont conservées douze mois après le bootcamp, sauf demande de suppression anticipée de votre part.",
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
    botCheck: {
      title: "Contrôle anti-robot",
      body: "Quand vous commencez à remplir un formulaire, un outil de Cloudflare, une entreprise américaine, vérifie que vous êtes une personne et non un robot. Il lit votre adresse internet et des informations techniques sur votre navigateur, et s'en sert aussi pour mieux détecter les robots. Il ne reçoit pas ce que vous écrivez dans le formulaire. Si vous préférez l'éviter, écrivez-nous plutôt par e-mail.",
    },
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
          what: "Votre panier",
          key: "4tun.cart",
          why: "Retient les packs de machines mis dans le panier, pour les retrouver à la page suivante.",
          kept: "Votre navigateur, sur cet appareil. Rien n'est transmis.",
          refuse: "Il n'existe qu'une fois un pack ajouté. Effacer les données de votre navigateur le supprime.",
        },
        {
          what: "Votre inscription à la liste",
          key: "4tun.joined",
          why: "Retient que vous avez laissé votre adresse, pour que les encadrés d'inscription ne vous la redemandent plus. Il contient un oui, pas l'adresse.",
          kept: "Votre navigateur, sur cet appareil. Rien n'est transmis.",
          refuse: "Il n'existe qu'une fois inscrit. Effacer les données de votre navigateur le supprime.",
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
          why: "Quelles pages sont lues, depuis quel pays, sur quel type d'appareil et depuis quel site — ainsi que trois événements : une inscription à la liste, un message envoyé, un fichier de la bibliothèque téléchargé.",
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
    updated: "Dernière mise à jour : 16 décembre 2026",
    intro:
      "Les r\u00e8gles de ce site et des formations que nous conduisons. \u00c9crites simplement, car des conditions que personne ne lit ne prot\u00e8gent personne.",
    sections: [
      {
        title: "Qui nous sommes",
        body: "4TUNHub est une organisation d'ingénierie établie à Dschang, au Cameroun, fondée et dirigée par Donfack Fortune. Écrire à l'adresse indiquée en bas de page, c'est atteindre une personne, pas un guichet.",
      },
      {
        title: "Ce qu'est ce site",
        body: "Des informations sur nos services d'ingénierie, nos formations et nos projets, ainsi que des formulaires pour nous écrire et rejoindre une liste d'attente. Rien ici ne constitue un conseil d'ingénierie sur lequel construire sans mission : les projets décrivent des travaux menés dans des conditions qui étaient les nôtres, pas les vôtres.",
      },
      {
        title: "Ce que vous nous envoyez",
        body: "N'envoyez que ce qui vous appartient : ni le travail d'un employeur, ni celui d'un client ou d'un camarade, sans son accord. En nous adressant un témoignage, vous nous autorisez à le publier avec votre nom, votre fonction et, si vous en donnez une, votre photographie ou votre vidéo. Demandez-nous de le retirer à tout moment : nous le ferons, y compris des pages déjà publiées.",
      },
      {
        title: "Ce qui est \u00e0 nous",
        body: "Les textes, images, comptes rendus de projets, supports de cours et exercices de ce site appartiennent à 4TUNHub ou aux personnes créditées. Lisez-les, citez-les avec un lien, partagez-les avec un collègue. Ne les revendez pas, ne les republiez pas comme les vôtres et n'enseignez pas un cours payant à partir d'eux sans nous le demander — la réponse est souvent oui.",
      },
      {
        title: "Aucune affiliation, et un mot sur les noms",
        body: "SOLIDWORKS et CSWA sont des marques de Dassault Systèmes. 4TUNHub ne fait pas partie de Dassault Systèmes, n'est pas approuvé par eux et ne délivre pas leurs certifications.",
      },
      {
        title: "Les sites des autres",
        body: "Des liens mènent notamment vers LinkedIn, YouTube, WhatsApp, Bevy, GrabCAD et Medium. Ce qui s'y passe relève de leurs conditions, pas des nôtres.",
      },
      {
        title: "Ce que nous ne promettons pas",
        body: "Le site est fourni tel quel. Nous l'entretenons et corrigeons ce que nous trouvons, mais nous ne promettons ni une disponibilité de tous les instants ni l'absence de toute erreur. La formation gratuite est donnée de bonne foi et sans garantie. Les prestations payantes relèvent du contrat signé pour elles, non de cette page.",
      },
      {
        title: "Modifications, et le droit applicable",
        body: "Ces conditions peuvent évoluer avec l'écosystème. La date ci-dessus indique la dernière fois, et un changement ne s'applique jamais rétroactivement à une formation déjà donnée ou en cours. Le droit camerounais s'applique, et nous préférons de loin régler toute difficulté en nous écrivant d'abord.",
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
    whatsapp: "Groupe WhatsApp",
    backToTop: "Haut de page",
  },
};

export default fr;
