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
      academy: "Leçons gratuites, séances SOLIDWORKS, livres et vidéos.",
      youtube: "Tutoriels YouTube",
      youtubeDesc: "Cours gratuits de LS-DYNA et de simulation sur la chaîne 4TUNHUB.",
      rem: "La newsletter The REM",
      remDesc: "Analyses sur les énergies renouvelables, un épisode écrit à la fois.",
      aboutOrg: "À propos de 4TUNHub",
      aboutOrgDesc: "Ce que nous faisons, comment, et qui est à l'origine.",
      founder: "Le fondateur",
      founderDesc: "Donfack Fortune : conception de machines, simulation et enseignement.",
      camrail: "L'histoire CAMRAIL",
      camrailDesc: "Son travail sur les freins et les compresseurs de locomotives, au chemin de fer national.",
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


  consent: {
    title: "Avant de commencer",
    intro: "Voici ce que nous faisons de vos informations. Lisez, puis choisissez.",
    points: [
      "Vos leçons et votre progression restent sur votre appareil. Elles ne nous sont pas envoyées.",
      "Quand vous envoyez un formulaire, nous recevons ce que vous écrivez, comme votre nom, votre e-mail et votre message. Nous nous en servons seulement pour vous répondre, ou pour vous envoyer les nouvelles demandées.",
      "Des entreprises situées hors du Cameroun les transportent pour nous : Resend, Google et Netlify.",
      "Vous pouvez à tout moment nous demander de les voir, de les corriger ou de les supprimer. C'est gratuit.",
      "Si vous avez moins de 18 ans, un parent ou un tuteur doit aussi être d'accord.",
    ],
    packs: "Nos packs de machine sont des packs d'étude : des fichiers pour apprendre comment une machine est conçue, les mêmes pour tous.",
    terms: "Lire les conditions",
    count: "Compter aussi mes visites, sans mon nom (facultatif)",
    refuse: "Si vous n'acceptez pas, vous pouvez toujours lire et apprendre, mais nos formulaires restent fermés.",
    accept: "J'accepte",
    decline: "Je n'accepte pas",
    more: "Lire la page de confidentialité",
  },

  home: {
    title: "Nous concevons des machines. Apprenez à le faire.",
    subtitle:
      "Conception mécanique, simulation par éléments finis et formation pratique en CAO, depuis Dschang au Cameroun. Les leçons suivent une machine que nous avons conçue.",

    primaryCta: "Travailler avec nous",
    secondaryCta: "Découvrir les services",
    learnMore: "En savoir plus",
    communityMore: "À propos de la communauté",

    academyBody: "L'école de la machine : {n} leçons courtes et {m} preuves sur un chargeur de téléphones à pédales. Gratuit, sans compte.",

    catalog: {
      eyebrow: "Catalogue",
      title: "Nos machines, en fichiers à étudier.",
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
      title: "Des machines construites.",
      intro:
        "Quelques projets de 4TUNHub. Chaque page dit ce qui a été construit, ce qui a été testé et ce qui ne l'a pas été.",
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
    title: "Les machines que nous concevons.",
    intro: "Chaque page montre le problème, la conception, et jusqu'où elle est allée : calculs, plans, construction, essais.",
    see: "Voir le projet",
    names: {
      "pedal-power-charger": "Chargeur de téléphone à pédales",
      "helical-gear-reducer": "Réducteur à engrenages hélicoïdaux",
      "beans-unwrapping-machine": "Machine à décortiquer les haricots",
      "locomotive-braking-analysis": "Triangles de frein de locomotive",
      "banana-pseudostem-shredder": "Broyeur de troncs de bananier",
      "motorised-wheelbarrow": "Brouette motorisée",
      "fsae-race-car": "Voiture de course, conception en cours",
    },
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
      ctaBody: "Dites-nous ce que vous construisez. Nous vous dirons comment nous l'aborderions.",
      cta: "Discuter d'un projet",
      visualNote: "Photographies du projet à venir",
      zoom: "Voir en grand",
      close: "Fermer",
      explode: "Voir les pièces",
      renderedNote: "Rendu 3D",
      plansTitle: "Les plans",
      plansHint: "Un aperçu flouté. Pour voir les plans, écrivez-moi.",
      plansBadge: "Écrire pour voir",
      engineer: "Par",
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
        title: "Conception d'une voiture de course, en cours",
        outcome:
          "Une voiture de course virtuelle, conçue étape par étape sur le règlement Formula SAE. Le châssis en acier est dessiné ; le reste est en cours.",
        lead: "Une voiture de course sur ordinateur seulement, conçue étape par étape sur le règlement Formula SAE.",
        state: ["Conception en cours.", "Virtuelle seulement, pas construite."],
        headlines: [
          "Une voiture de course, sur ordinateur seulement.",
          "Une pièce à la fois, en commençant par le châssis.",
          "Le châssis est dessiné. Le reste est en cours.",
        ],
        facts: [
          { label: "Statut", value: "En cours" },
          { label: "Déjà dessiné", value: "Châssis en tubes d'acier" },
          { label: "Règlement suivi", value: "Formula SAE 2027" },
          { label: "Construite", value: "Non, virtuelle seulement" },
        ],
        problem:
          "Concevoir une voiture selon le règlement Formula SAE, en modèle 3D et en calculs. C'est un exercice de conception : il n'est pas prévu de la construire.",
        approach:
          "Le travail part d'un modèle de châssis existant, pris comme référence et modifié étape par étape. Les tubes sont comparés au règlement 2027. Toutes les pièces ne sont pas de nous : le pédalier est un modèle 3D de Phil Jordan, publié sur GrabCAD, utilisé pour sa taille et sa place.",
        results:
          "Le châssis est dessiné, et nous l'avons comparé nous-mêmes au règlement : aucun officiel ne l'a examiné. La direction, le réservoir et la cloison pare-feu, entre autres, restent à dessiner. Rien n'a été construit ni testé. Formula SAE est une marque de SAE International, qui n'a aucun lien avec ce projet.",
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
        ctaTitle: "Une question sur cette machine ?",
        ctaBody:
          "C'était un projet universitaire : les plans 2D ne sont donc pas publiés ici. Si vous avez une question, écrivez-moi directement.",
        cta: "M'écrire",
      },
      "locomotive-braking-analysis": {
        title: "Rétro-ingénierie de systèmes de freinage ferroviaire",
        outcome:
          "Triangles de frein reproduits localement pour les locomotives CC2200 et CC3300-AC chez CAMRAIL — rétro-conçus à partir d'originaux usés.",
        lead: "Des triangles de frein pour les locomotives CC2200 et CC3300-\u2060AC, refaits localement à partir d'originaux usés.",
        state: ["Construits en 2023.", "L'un a fait tout le trajet Douala\u2060–\u2060Yaoundé."],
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
          "J'ai fait ce travail à CAMRAIL, la compagnie des chemins de fer du Cameroun, en 2023, pendant mon stage de master. Pour les locomotives CC2200 et CC3300-AC, les triangles de frein d'origine n'étaient plus sur le marché. Une équipe de quatre devait reproduire deux unités fonctionnelles à partir de matériaux et d'outillages disponibles localement, suffisamment fidèles aux originaux pour s'intégrer directement en service, tout en passant du soudage SMAW au soudage MIG-MAG pour des exigences structurelles plus élevées.",
        approach:
          "Ma responsabilité : l'ensemble des plans 2D et modèles 3D détaillés — maintenir cotes et tolérances dans les limites du fabricable tout en garantissant la compatibilité avec les interfaces d'origine. Pour le CC3300, profilés UPN pliés et coupés avec embouts pour atteindre la masse et le diamètre voulus ; pour le CC3300-AC, barres de fer rectangulaires usinées en formes circulaires. Tout du long, rétro-ingénierie traditionnelle — pieds à coulisse, mètres, analyse géométrique, vérification des tolérances — en itérant étroitement avec les usineurs pour que ce qui était dessiné soit réellement réalisable avec les machines disponibles.",
        results:
          "Les deux triangles de frein ont été fabriqués, assemblés et validés — l'unité CC3300-AC a parcouru l'intégralité de l'itinéraire Douala–Yaoundé en conditions réelles d'exploitation. La leçon durable a porté sur les limites de la pensée du bureau d'études : des tolérances supposant des capacités d'atelier indisponibles ont coûté des reprises, et consulter le fabricant avant de figer les cotes a tout résolu rapidement. Le concepteur et le fabricant ne sont pas des adversaires dans une négociation de tolérances — ce sont des collaborateurs sur le même problème.",
      },
      "motorised-wheelbarrow": {
        title: "Brouette motorisée",
        outcome: "Une brouette motorisée construite à la main en trois semaines en 2024, avec un moteur de scooter à essence reconditionné. Puis vérifiée pièce par pièce et reconçue en 3D.",
        lead: "Construite à la main en 2024 avec un moteur de scooter à essence reconditionné. Puis reconçue en 3D.",
        headlines: [
          "Une brouette manuelle fatigue vite.",
          "D'abord construite à la main. Puis vérifiée pièce par pièce.",
          "Reconçue et dessinée. Prochaine étape : la construire.",
        ],
        state: [
          "Construite en 2024.",
          "La nouvelle version est en 3D, pas encore construite.",
        ],
        facts: [
          { label: "Benne", value: "93 litres, bascule à 76°" },
          { label: "Charge limite, calculée", value: "145 kg" },
          { label: "Masse sans le moteur", value: "111 kg" },
          { label: "Statut", value: "Nouvelle version, pas encore construite" },
        ],
        machine: {
          factsTitle: "Nouvelle version, valeurs de conception",
          parts: [
            { name: "Poignées", value: "À 0,93 m du sol" },
            { name: "Benne", value: "93 litres, tenue par deux verrous" },
            { name: "Moteur de scooter", value: "À essence, non modifié" },
            { name: "Roue du moteur", value: "Elle entraîne et freine la machine" },
            { name: "Chariot", value: "L'opérateur se tient dessus. Il tourne de 30° de chaque côté" },
          ],
          steps: [
            "257 pièces, machine complète",
            "Trois points à régler avant de construire",
            "28 feuilles",
            "La machine de 2024 seulement",
            "Nouvelle version : pas encore",
          ],
          files: [
            { name: "Plans", value: "28 feuilles, PDF et DWG" },
            { name: "Modèle 3D", value: "STEP" },
            { name: "Note de calcul", value: "7 pages, PDF" },
            { name: "Liste des pièces", value: "CSV" },
          ],
        },
        problem: "Sur les chantiers et dans les fermes du Cameroun, une brouette manuelle demande un effort lourd et constant. Elle fatigue vite et écarte ceux qui ont moins de force dans les bras et les épaules. Le but : une brouette motorisée, facile à utiliser pour des personnes de 1,5 m à 1,9 m, avec un petit budget et, à ce moment-là, sans outil 3D ni simulation.",
        approach: "La première machine a été faite entièrement à la main : souder, couper, essayer, corriger. Après trois semaines de recherche, j'ai trouvé un moteur de scooter à essence reconditionné, avec sa roue. Badou, qui travaillait avec moi, a vu que les personnes plus petites étaient mal servies : nous avons pris une roue plus grande. Plus tard, j'en ai fait un modèle 3D et j'ai vérifié ce modèle pièce par pièce. Dans le modèle, la benne contenait 213 litres : pleine de sable humide, presque le double de ce que le pneu doit porter. La barre qui tire le chariot était trop mince. Dans la nouvelle version, la benne contient 93 litres, la barre et son joint sont plus solides, et une butée avec deux galets porte l'effort de côté. Le moteur est tenu par ses propres points de fixation et il a une protection. Le moteur lui-même n'est pas modifié.",
        results: "La machine de 2024 a été finie en trois semaines et essayée par des personnes de 1,50 à 1,90 m. La photo la montre. La nouvelle version est complète en 3D, avec 28 feuilles de plans, et rien ne se touche quand la benne bascule ou quand le chariot tourne. Elle n'est pas encore construite ni essayée. Trois points passent d'abord : les moyeux des roues du chariot, la tenue du moteur sur son axe et la charge sur le pneu moteur.",
        mainCaption: "Photo : la brouette construite en 2024",
        videoNote: "La nouvelle version, un modèle 3D. Musique : « Sauropod Spotting », Kevin MacLeod (incompetech.com), CC BY 4.0, raccourcie. Le joint et les verrous utilisent les modèles 3D de Ganter. Des pièces du commerce utilisent des modèles publiés sur GrabCAD : les roues de J. Ismael, le levier de frein de Stephane Meunier, les interrupteurs de Glen Preuss.",
        ctaTitle: "Les fichiers complets sont dans le catalogue.",
        ctaBody: "Les fichiers de la nouvelle version, pour l'étudier et la modifier. Elle n'a été ni construite ni essayée. Le paiement n'est pas encore ouvert.",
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
        videoNote: "Modèle 3D de la version adulte, avec des valeurs calculées. Le moteur, les maillons de chaîne, le porte-fusible et les diodes utilisent des modèles 3D de Sachin Kumar, Nikhil Chavan, Dawson Dueck et Hieu Nguyen, sur GrabCAD. Musique : « Inspired », Kevin MacLeod (incompetech.com), CC BY 4.0, raccourcie.",
        ctaTitle: "Les fichiers complets sont dans le catalogue.",
        ctaBody:
          "Les fichiers de la version adulte, pour l'étudier et la modifier. Elle n'est ni construite ni testée. Le paiement n'est pas encore ouvert.",
        cta: "M'écrire",
      },
      "beans-unwrapping-machine": {
        title: "Machine à décortiquer les haricots",
        outcome:
          "Une machine qui ouvre les gousses de haricots secs et chasse les cosses par soufflage. Construite en 2023, puis vérifiée pièce par pièce et reconçue en 2026.",
        lead:
          "Elle ouvre les gousses de haricots secs et chasse les cosses par soufflage. Construite en 2023, reconçue en 2026.",
        headlines: [
          "À Maroua, les haricots se décortiquaient à la main.",
          "Trois ans plus tard, j'ai vérifié ma propre conception, pièce par pièce.",
          "Reconçue et dessinée. Prochaine étape : la construire.",
        ],
        state: ["Construite en 2023.", "La nouvelle version de 2026 est en 3D, pas encore construite."],
        facts: [
          { label: "Moteur", value: "2,2 kW" },
          { label: "Vitesse du rotor", value: "459 tr/min" },
          { label: "Longueur × largeur × hauteur", value: "1,67 × 1,16 × 1,45 m" },
          { label: "Statut", value: "Reconçue, pas encore construite" },
        ],
        machine: {
          factsTitle: "Nouvelle version de 2026, valeurs de conception",
          parts: [
            { name: "Rotor", value: "30 lames et 3 palettes, 459 tr/min" },
            { name: "Couvercle", value: "Il porte la trémie et s'ouvre sur une charnière" },
            { name: "Carter de courroies", value: "Il couvre les poulies et les courroies" },
            { name: "Sortie des haricots", value: "Les haricots sortent ici" },
            { name: "Arrêt d'urgence", value: "Avec un contact de sécurité sur le couvercle" },
          ],
          steps: ["57 pièces, machine complète", "Vitesses et dimensions principales. La soudure des lames doit être renforcée.", "31 feuilles", "La machine de 2023 seulement", "Version de 2026 : pas encore"],
          files: [
            { name: "Plans", value: "31 feuilles, PDF et DWG" },
            { name: "Modèle 3D", value: "STEP" },
            { name: "Note de calcul", value: "4 pages, PDF" },
            { name: "Nomenclature", value: "CSV" },
          ],
        },
        problem:
          "À Maroua, dans le nord du Cameroun, j'ai vu des agriculteurs ouvrir les haricots secs à la main, ou les battre au pilon dans un sac. C'est un travail lent et pénible. Les machines pour le faire n'existaient pas sur place, ou coûtaient trop cher pour un petit producteur. La nôtre devait utiliser des matériaux disponibles localement et rester simple à réparer. L'objectif : un rendement de plus de 70 %.",
        approach:
          "J'ai travaillé sur la première machine avec Nepitimbaye, Grace et Tatsinda. En 2026, j'ai repris son modèle 3D et vérifié chaque pièce. Deux nervures du couvercle gênaient les lames, de 23 mm. L'arbre du ventilateur n'avait pas de paliers. Les courroies n'avaient pas de carter dans le modèle. Le bord de la cuve était à 1,38 m, trop haut pour charger sans effort. Dans la nouvelle version, les nervures passent entre les lames, l'arbre du ventilateur tourne dans deux paliers, et il y a un carter, un contact de sécurité sur le couvercle et un arrêt d'urgence. La machine est plus basse de 30 cm. Le moteur est plus puissant et le rotor tourne à 459 tr/min : le bout des lames avance à 14,4 m/s.",
        results:
          "La nouvelle version est complète en 3D, avec 31 feuilles de plans. Dans le modèle, rien ne se touche quand le rotor tourne ou quand le couvercle s'ouvre. Les vitesses et les dimensions principales sont calculées. Cette version n'est pas encore construite ni essayée. Deux points passent d'abord : la force des gousses sur les lames, et la fixation du carter. La photo montre la machine de 2023.",
        videoNote:
          "La machine reconçue, au ralenti. Musique : « Inspired », Kevin MacLeod (incompetech.com), CC BY 4.0, raccourcie.",
        ctaTitle: "Les fichiers complets sont dans le catalogue.",
        ctaBody:
          "Les fichiers de la nouvelle version de 2026, pour l'étudier et la modifier. Elle n'est ni construite ni testée. Le paiement n'est pas encore ouvert.",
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
      "beans-13": "Modèle 3D : le couvercle ouvert, avec le rotor à l'intérieur",
      "beans-14": "Modèle 3D : le rotor, ses 30 lames et ses 3 palettes",
      "beans-15": "Modèle 3D : la transmission par courroies, carter retiré",
      "beans-hero": "Photo : la machine construite en 2023, avant la nouvelle conception",
      "beans-3": "Schéma cinématique de la machine de 2023",
      "beans-10": "Essai sur table de 2023 : la charge qui fend une gousse sèche",
      "beans-11": "Modèle 3D : la machine complète, couvercle fermé",
      "beans-1": "Les quatre sortes de haricots rencontrées dans le nord du Cameroun",
      "beans-2": "Comment on ouvre les gousses aujourd'hui : à la main, ou en les battant",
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
        "Moteur de scooter : vue éclatée",
        "Premier modèle 3D, fait après la construction de 2024 : la machine complète",
        "Premier modèle 3D : le moteur sous la benne",
        "Moteur de scooter : pièces du carburateur",
        "Moteur de scooter : pièces de la transmission",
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
        "Modèle 3D : le côté où sortent la paille et les haricots",
        "Modèle 3D : la sortie des haricots",
        "Modèle 3D : le ventilateur et son arbre",
        "Modèle 3D : la cuve, ses tiges fixes et sa grille",
        "Modèle 3D : le couvercle",
        "Les variétés de haricots trouvées autour de Maroua",
        "Comment on ouvrait les gousses avant : à la main, ou battues dans un sac",
        "Schéma cinématique de la première machine",
        "Légende du schéma cinématique",
        "Essai sur table de 2023 : la charge qui fend une gousse sèche",
      ],
    },
  },

  services: {
    tile: "De l'idée au plan d'atelier.",
    title: "Envoyez la pièce, le plan ou l'idée.",
    lead: "Nous vous disons comment nous ferions, et ce qu'il faut.",
    reply: "Nous répondons sous 48 heures.",
    sendTitle: "À mettre dans votre message",
    send: [
      "Un plan, un fichier CAO ou une photo de la pièce",
      "Les conditions : charge, environnement, budget",
      "Qui va la fabriquer, et où",
    ],
    cta: "Écrivez-nous",
    doTitle: "Ce que nous en faisons.",
    offerings: {
      "reverse-engineering": {
        kind: "Rétro-ingénierie",
        title: "Une pièce introuvable",
        body: "Nous mesurons l'ancienne, nous la redessinons, et nous préparons ce qu'il faut à un atelier local pour la refaire.",
      },
      "mechanical-design": {
        kind: "Conception mécanique",
        title: "Une machine qui n'existe pas encore",
        body: "De votre besoin aux plans complets : pièces dimensionnées, matériaux choisis, réparation possible sur place.",
      },
      simulation: {
        kind: "Simulation",
        title: "Une conception dont vous doutez",
        body: "Nous calculons la résistance, les contraintes ou l'écoulement d'air avant de couper le métal, et nous disons où elle semble faible. Un calcul ne remplace pas un essai.",
      },
      "energy-consulting": {
        kind: "Énergie",
        title: "Un lieu sans courant fiable",
        body: "Nous étudions l'énergie qu'il vous faut et ce qui peut la fournir sur place.",
      },
    },
    getTitle: "Ce que vous recevez.",
    get: [
      "Des plans et modèles préparés pour un atelier local",
      "Une vérification écrite, quand la simulation est comprise",
      "Un avis clair : construire, modifier ou arrêter",
    ],
    howTitle: "Comment ça se passe.",
    how: [
      { title: "Nous discutons.", body: "Ce que la machine doit faire, le budget, et qui la réparera." },
      { title: "Nous concevons et vérifions.", body: "Plans, dimensions, matériaux et calculs, avant toute découpe." },
      { title: "Nous livrons.", body: "Des fichiers pour l'atelier, corrigés avec ceux qui fabriquent." },
    ],
    ways: "Un projet, un appui sur la durée, ou la relecture de votre propre travail : les trois sont possibles. Chaque travail payant commence par un accord écrit : ce que nous faisons, ce que nous ne faisons pas, et ce qui reste à tester.",
  },

  contact: {
    title: "De quoi avez-vous besoin ?",
    subtitle: "Une machine, une pièce, un calcul ou un cours. Quelques phrases suffisent.",
    sla: "Nous répondons sous 48 heures.",
    write: "Puis écrivez quelques phrases.",

    form: {
      name: { label: "Votre nom", placeholder: "Jean Dupont" },
      email: { label: "E-mail", placeholder: "vous@entreprise.com" },
      topics: {
        services: { title: "Une machine ou une pièce", body: "Conception, plan, pièce de rechange" },
        simulation: { title: "Un calcul", body: "Résistance, contraintes, écoulement d'air" },
        training: { title: "Un cours ou une formation", body: "SOLIDWORKS, simulation, cotation GD&T" },
        other: { title: "Autre chose", body: "Recherche, partenariat, question" },
      },
      message: {
        label: "Message",
        placeholder: "Ce qu'il vous faut, pour où, et pour quand.",
        hint: "Ce formulaire ne prend pas de fichiers. Dites ce que vous avez, et nous vous le demanderons par e-mail.",
      },
      submit: "Envoyer le message",
      submitting: "Envoi…",
      errors: {
        required: "Ce champ est obligatoire.",
        emailInvalid: "Saisissez une adresse e-mail valide.",
        topicRequired: "Veuillez choisir un sujet.",
        messageTooShort: "Veuillez ajouter un peu plus de détails.",
        messageTooLong: "C'est un peu trop long ; veuillez raccourcir.",
        consent: "Acceptez d'abord le message sur vos informations, puis renvoyez. Votre texte est conservé.",
        botCheck: "Nous n'avons pas pu confirmer que vous n'êtes pas un robot : le message n'est pas parti. Votre texte est conservé ; patientez quelques secondes et renvoyez-le, ou envoyez-le par e-mail.",
        rateLimited: "Trop de messages depuis cette connexion. Patientez un instant et réessayez.",
        offline: "La connexion a été coupée : votre message n'est peut-être pas parti. Votre texte est toujours là ; vérifiez votre connexion et renvoyez-le.",
        failed: "L'envoi de votre message a échoué. Réessayez, ou écrivez-nous directement.",
        unavailable:
          "Notre service de messagerie n'est pas encore activé : le message n'est pas parti. Votre texte est conservé ; envoyez-le plutôt par e-mail.",
      } as Record<string, string>,
      closed: { body: "Vous n'avez pas accepté de partager vos informations : ce formulaire est donc fermé.", button: "Changer ma réponse" },
      emailInstead: "L'envoyer par e-mail",
    },

    success: {
      title: "Message envoyé.",
      body: "Merci de nous avoir écrit. Nous vous répondrons sous 48 heures.",
      again: "Envoyer un autre message",
    },

    channels: {
      title: "Ou directement",
      email: "E-mail",
      whatsapp: "Groupe WhatsApp",
      whatsappNote: "Ouvert à tous",
      linkedin: "LinkedIn",
      location: "Basé à",
    },
  },

  about: {
    title: "Des machines, de l'idée à l'atelier.",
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
      { title: "Concevoir", body: "Des machines et des pièces, jusqu'aux plans pour l'atelier.", cta: "Services", href: "/services" },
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
    founderBody: "Donfack Fortune conçoit des machines et enseigne. Il est titulaire d'un master en génie mécanique et de deux diplômes d'État d'enseignement technique, et il a travaillé sur les freins et les compresseurs de locomotives à CAMRAIL.",
    founderCta: "Découvrir le fondateur",
    endTitle: "Une machine à concevoir ?",
    endBody: "Décrivez-nous le problème. Nous répondons par e-mail.",
  },

  founderPage: {
    back: "À propos",
    role: "Conception de machines, simulation et enseignement, à Dschang, au Cameroun.",
    intro: "Il conçoit des machines, les vérifie par le calcul, et apprend aux autres à faire de même.",
    contactCta: "Travailler avec Donfack",
    resumeCta: "Télécharger un CV",
    whatTitle: "Ce qu'il fait",
    what: [
      { title: "Concepteur", body: "Sept projets, d'un frein de locomotive à un réducteur. Quatre des machines ont été construites." },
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
    subtitle:
      "Apprendre la mécanique sur la conception d'une vraie machine, avec des leçons courtes, des exercices, des séances SOLIDWORKS enregistrées et des vidéos LS-DYNA. Gratuit, sans compte.",

    kick: "4TUNHub Academy. Gratuit, sans compte.",
    lead: "Répondez ici. La première leçon l'explique.",
    skip: "Aller directement aux leçons",
    back: "Bon retour.",
    cont: "Continuer la leçon",
    all: "Voir toutes les leçons",

    jump: {
      label: "Sur cette page",
      school: { title: "Apprendre sur une machine", body: "{n} leçons, {m} preuves" },
      lessons: { title: "Calculer une pièce", body: "{n} leçons courtes" },
      sessions: { title: "Dessiner avec SOLIDWORKS", body: "{n} séances enregistrées" },
      "ls-dyna": { title: "Simuler avec LS-DYNA", body: "{n} vidéos" },
    },

    school: {
      title: "Apprendre sur une machine, partie par partie.",
      lead: "Un chargeur qui transforme le pédalage en énergie pour deux téléphones. Il est blanc au départ. Prouvez que vous comprenez une partie, et elle prend sa couleur.",
      steps: [
        { title: "Des leçons courtes", body: "Quelques questions chacune, sur les vrais chiffres de la conception." },
        { title: "Puis une preuve", body: "Cinq questions sans aide. Quatre bonnes réponses, et la partie est à vous." },
        { title: "Votre propre carnet", body: "Une page par leçon, avec ce qui n'est pas encore sûr." },
      ],
      cta: "Commencer par le chargeur",
      cont: "Continuer avec le chargeur",
      note: "La machine est calculée et dessinée. Elle n'est pas encore construite.",
      alt: "Le chargeur de téléphones à pédales, avec les pièces de trois étapes en couleur et le reste encore blanc",
      metaTitle: "L'école de la machine : le chargeur",
      metaDescription:
        "Apprendre la mécanique sur un chargeur de téléphones à pédales : 16 leçons courtes et 8 preuves, de la puissance d'un téléphone au dessin d'une pièce. Gratuit, sans compte.",
      parts: "Les huit parties du cours",
      noscript: "Les leçons ont besoin de JavaScript. Activez-le dans votre navigateur pour commencer.",
    },

    path: {
      title: "D'une charge suspendue à une pièce finie.",
      lead: "Treize leçons courtes, puis une vraie pièce à dimensionner vous-même : une console murale. Les maths du collège et une calculatrice suffisent.",
      bracket: "La console murale",
      cta: "Ouvrir les leçons",
      note: "Environ 40 minutes de leçons. Votre progression reste sur cet appareil.",
    },

    sessions: {
      title: "Apprendre SOLIDWORKS en cinq séances.",
      intro: "Enregistrées en direct pour le Douala City SOLIDWORKS User Group, organisées par Donfack Fortune. Chacune a son propre invité.",
      archive: "Le programme complet",
    },

    videos: {
      title: "Simuler avec LS-DYNA.",
      intro: "Treize vidéos de notre chaîne YouTube, en anglais, dans l'ordre où les suivre. Chacune se regarde ici, avec ses chapitres et, quand il y en a, les fichiers du modèle.",
      count: "{n} vidéos",
      all: "Voir les {n} vidéos",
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
    title: "Apprendre gratuitement, ailleurs.",
    intro: "Des cours, des logiciels et des guides que nous avons choisis, tous gratuits. Chaque lien ouvre la page de son propriétaire.",
    jump: "Sujets",
    gift: { title: "SOLIDWORKS, gratuit pour les étudiants", body: "Un an, sur un PC Windows. Pièces, assemblages et mises en plan.", cta: "Voir l'offre" },
    rule: "Dites-nous si un lien a changé ou si une offre a pris fin.",
    contact: "Nous écrire",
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
    title: "Du premier clic à un résultat fiable.",
    intro: "Treize vidéos LS-DYNA, en anglais, dans l'ordre où les suivre. Pour la plupart, les fichiers sont à télécharger à côté.",
    languageNote: "Les vidéos sont en anglais.",
    subscribe: "S'abonner sur YouTube",
    startHere: "Commencer par la première vidéo",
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
    withFiles: "Avec ses fichiers",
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
    title: "Raisonner en ingénieur",
    intro: "D'une charge à une pièce, en treize leçons courtes. Une unité à la fois, puis une console murale à dimensionner vous-même.",
    needs: "Il vous faut les maths du collège et une calculatrice. Gratuit, sans compte.",
    need: "Ce qu'il vous faut",
    able: "Ce que vous saurez faire",
    start: "Commencer le parcours",
    resume: "Reprendre où vous en étiez",
    trail: {
      unit: "Unité {n}",
      units: "Unités",
      lessons: "{n} leçons",
      oneLesson: "1 leçon",
      final: "Défi final",
      progress: "Fait : {n} sur {t}",
      states: { done: "Terminé", current: "À suivre", open: "Commencé", locked: "Verrouillé" },
      minutes: "~{m} min",
      start: "Commencer",
      continue: "Continuer",
      lockedBody: "Terminez les étapes d'avant pour l'ouvrir.",
      bossLocked: "S'ouvre quand les cinq unités sont terminées.",
      practise: "S'exercer : {t}",
      bracket: {
        titleFirst: "Votre console commence toute blanche.",
        title: "Votre console jusqu'ici.",
        body: "Les leçons travaillent sur cette seule pièce. Terminez une unité, et un morceau de plus devient réel.",
        alt: "La console d'exercice : une plaque d'acier boulonnée à un poteau, qui porte 25 kg",
        sag: "1,2 mm",
        facts: [
          ["Qu'est-ce qui tire dessus ?", "245 N, qui font tourner les boulons avec 107 910 N·mm"],
          ["Combien l'acier peut-il supporter ?", "110 MPa : acier S275, coefficient de sécurité 2,5"],
          ["Quelle épaisseur faut-il ?", "8 mm suffisent pour la résistance"],
          ["Fléchit-elle trop ?", "À 8 mm, oui. La plaque passe à 12 mm"],
          ["Un atelier peut-il la fabriquer ?", "Cotes et tolérances, prêtes à envoyer"],
        ],
      },
      own: "À vous de dimensionner la vôtre.",
      ownBody:
        "Vous recevez votre propre charge, de {m0} à {m1} kg, votre propre longueur, de {l0} à {l1} mm, et un coefficient de sécurité. Huit réponses vous mènent de la charge à la plaque à acheter.",
      ownTest: "Ensuite, vous voyez votre console chargée : sa contrainte, et de combien elle fléchit.",
      openBracket: "Ouvrir la console murale",
      steps: "{n} étapes",
      xp: "+{n} XP",
      more: "Six autres problèmes",
      moreBody: "Ouverts à tout moment. Trois ne demandent qu'une calculatrice, trois se font mieux avec SOLIDWORKS. Chacun vaut 30 XP la première fois que vous le réussissez.",
      moreAll: "Les voir tous",
      machine: "Apprendre sur une machine entière",
      machineBody: "Un chargeur qui change le pédalage en courant pour deux téléphones. Vous l'apprenez pièce par pièce, sur les vrais nombres du projet.",
      machineCta: "Ouvrir la machine",
      device: "Votre progression reste uniquement sur cet appareil.",
      cleared: "Réussi",
    },
    courses: {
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
      review: "Révision : les XP ont été gagnés la première fois",
      toWarmup: "Suite : l'échauffement",
    },
    play: {
      answer: "Votre réponse",
      checkLabel: "Vérifier",
      continue: "Continuer",
      right: "Juste.",
      notYet: "Pas encore.",
      finished: "Leçon terminée",
      oneDay: "1 jour de suite",
      days: "{n} jours de suite",
      week: "LMMJVSD",
      full: "Lire la leçon complète",
      fullBody: "La formule, d'où elle vient, le piège à éviter et un exemple résolu.",
      fullTitle: "Leçon complète",
      fullBack: "Retour à la leçon courte",
      noscript: "Cette leçon a besoin de JavaScript. La leçon complète se lit sans lui.",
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
    back: "Tous les problèmes",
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
    question: "Un moteur de 18 kg pend à un crochet. Avec quelle force tire-t-il ?",
    given: "Prenez g = 9,81 m/s². Une calculatrice suffit.",
    answer: "Votre réponse",
    check: "Vérifier",
    miss: "Pas encore.",
    missBody: "Une masse n'est pas une force : qu'est-ce qui transforme l'une en l'autre ?",
    right: "Juste : 18 × 9,81 = 176,6 N.",
    rightBody: "C'était votre premier exercice.",
    start: "Commencer la première leçon",
    skip: "Aller directement à la première leçon",
    lessonNext: "Leçon {i} sur {l}.",
    lessonPart: "Leçon {i} sur {l}. Vous vous êtes arrêté à l'étape {n} sur {t}.",
    part: "Étape {n} sur {t}",
    challenge: "Défi pratique en cours",
    allRead: "Toutes les leçons sont lues",
    allReadBody: "Exercez-vous sur vos propres valeurs.",
    continue: "Continuer",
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
      confirmReset: "Effacer vos leçons, réponses et XP sur cet appareil ? Un fichier enregistré n'est pas touché.",
      reset: "Progression effacée. Vous repartez de zéro.",
    },
  },

  research: {
    tile: "Une recherche à finalité industrielle.",
    fullName: "Renewable Energy Mall & Engineering Review",
    lead: "Notre newsletter sur l'énergie : solaire, stockage et courant là où le réseau n'arrive pas. Un épisode écrit à la fois.",
    read: "La lire sur Medium",
    follow: "Suivre sur LinkedIn",
    topicsTitle: "Nos sujets.",
    topics: {
      energy: { title: "L'énergie hors réseau", body: "Étudiée dans The REM" },
      farm: { title: "Des machines pour les agriculteurs", body: "Broyeur de troncs de bananier, machine à haricots" },
      parts: { title: "Les pièces que plus personne ne vend", body: "Triangles de frein de locomotive" },
    },
    endTitle: "Une question à étudier ?",
    endBody: "Chercheur, école ou entreprise : dites-nous sur quoi vous travaillez.",
    endCta: "Écrivez-nous",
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
        desc: "Renewable Energy Mall & Engineering Review — analyses d'énergie et d'ingénierie fondées sur les premiers principes.",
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
    intro: "Les fichiers pour étudier nos machines et les modifier. Certaines premières versions ont été construites et testées. Les packs contiennent de nouvelles versions, ni construites ni testées pour l'instant : faites vérifier et tester une conception avant de la construire ou de l'utiliser.",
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
      title: "Nos ressources.",
      body: "Des ebooks et d'autres ressources pratiques de CAO, de simulation par éléments finis et de conception pour la fabrication, tirés de notre propre travail.",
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
      model: "Modèle 3D", film: "Animation : la machine fait un tour", views: "Vues de la machine",
    },
    items: {
      "beans-unwrapping-machine": {
        name: "Machine à décortiquer les haricots",
        lead:
          "Le pack complet d'une machine pour petits agriculteurs : les fichiers pour l'étudier et la modifier.",
        note:
          "La première machine a été construite et testée en 2023 ; sa page de projet raconte l'histoire. Ce pack contient la nouvelle version de 2026 : conçue et calculée, pas encore construite ni essayée. La soudure au pied des lames de 8 mm doit être renforcée avant la construction ; la note de calcul explique comment. Faites vérifier et tester toute la conception avant de la construire ou de l'utiliser. Pas dans le pack : fichiers SOLIDWORKS, schéma électrique, prix des pièces, plans en français.",
        pictures: [
          "Modèle 3D : le couvercle ouvert, avec le rotor à l'intérieur",
          "Modèle 3D : la machine ouverte en ses pièces",
          "Modèle 3D : les courroies, carter enlevé",
          "Modèle 3D : la sortie des haricots",
        ],
        files: [
          { name: "31 feuilles de plans, et un PDF qui les réunit (en anglais)", format: "PDF, DWG", free: false },
          { name: "Le modèle 3D complet, et un fichier pour chacune des 57 pièces", format: "STEP", free: false },
          { name: "La note de calcul, 4 pages (en anglais)", format: "PDF", free: false },
          { name: "La liste des pièces (en anglais)", format: "CSV", free: false },
          { name: "Fiche de sécurité, contrôle du modèle (en anglais) et licence", format: "Markdown", free: false },
          { name: "15 images du modèle 3D", format: "PNG", free: false },
          { name: "Le film en français et en anglais, et une vue tournante", format: "MP4", free: false },
          { name: "Le modèle 3D interactif, dans un navigateur", format: "HTML", free: false },
        ],
        programs: [
          "Le modèle STEP s'ouvre dans la plupart des logiciels de CAO, SOLIDWORKS et logiciels gratuits compris.",
          "Les plans DWG s'ouvrent dans AutoCAD et la plupart des logiciels de CAO.",
          "Les plans PDF s'ouvrent sur tout téléphone ou ordinateur.",
          "Le pack est un seul fichier ZIP de 70 Mo.",
        ],
        figures: [
          { label: "Moteur", value: "2,2 kW" },
          { label: "Vitesse du rotor, calculée", value: "459 tr/min" },
          { label: "Longueur × largeur × hauteur, fermée", value: "1,67 × 1,16 × 1,45 m" },
          { label: "Masse, d'après le modèle 3D", value: "243 kg" },
          { label: "Débit en kg par heure", value: "pas encore mesuré" },
        ],
      },
      "pedal-power-charger": {
        name: "Chargeur de téléphone à pédales",
        lead: "Le pack complet d'un vélo fixe qui recharge deux téléphones : les fichiers pour l'étudier et le modifier.",
        note: "Le premier chargeur a été construit et testé en 2023 ; ses photos sont sur la page du projet. Ce pack contient la nouvelle version, conçue et calculée pour un vélo d'adulte. Cette nouvelle version n'est pas encore construite ni testée. Le galet et la chaîne n'ont pas de protection. Faites-la vérifier et tester avant de la construire ou de l'utiliser. Quatre pièces du commerce utilisent des modèles 3D d'autres concepteurs, publiés sur GrabCAD : le moteur de Sachin Kumar, les maillons de chaîne de Nikhil Chavan, le porte-fusible de Dawson Dueck, les diodes de Hieu Nguyen. Pas dans le pack : plans de protections, prix des pièces, plans en français, fichiers AR.",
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
        lead: "Le pack complet d'un réducteur à deux étages, entrée et sortie sur le même axe : les fichiers pour l'étudier et le modifier.",
        note: "C'est au départ un projet étudiant que j'ai encadré ; le modèle a ensuite été corrigé et tous les plans refaits. Conçu et calculé. Il n'est pas encore construit ni essayé : faites-le vérifier et tester avant de le construire ou de l'utiliser. Les images et le film montrent la révision précédente : les anneaux de levage, les goupilles et certaines gorges de circlips n'y sont pas. Pas dans le pack : protections, moteur, accouplements, simulation du carter, prix des pièces, plans en français.",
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
      "motorised-wheelbarrow": {
        name: "Brouette motorisée",
        lead: "Le pack complet d'une brouette entraînée par un moteur de scooter : les fichiers pour l'étudier et la modifier.",
        note: "La première brouette a été construite à la main en 2024 ; sa page de projet raconte l'histoire. Ce pack contient la nouvelle version : conçue et calculée, pas encore construite ni essayée. Trois points sont à régler avant de construire : les moyeux des roues du chariot, la tenue du moteur sur son axe et la charge sur le pneu moteur. La note de calcul explique chacun. Faites vérifier et tester toute la conception avant de la construire ou de l'utiliser. Pas dans le pack : les fichiers 3D du moteur, du joint, des roues, des verrous et des commandes, qui sont des pièces du commerce (une liste dit où les trouver), fichiers SOLIDWORKS, schéma électrique, prix des pièces, plans en français. Les images utilisent des modèles 3D d'autres concepteurs pour des pièces du commerce : Ganter pour le joint et les verrous ; sur GrabCAD, J. Ismael pour les roues, Stephane Meunier pour le levier de frein, Glen Preuss pour les interrupteurs.",
        pictures: [
          "Modèle 3D : les pièces écartées",
          "Modèle 3D : le moteur et sa roue, sous la benne",
          "Modèle 3D : le châssis, la benne et les poignées",
          "Modèle 3D : la brouette complète, vue de trois quarts",
        ],
        files: [
          { name: "28 feuilles de plans, et un PDF qui les réunit (en anglais)", format: "PDF, DWG", free: false },
          { name: "Le modèle 3D sans le moteur ni les pièces du commerce, et 127 fichiers de pièces", format: "STEP", free: false },
          { name: "La note de calcul, 7 pages (en anglais)", format: "PDF", free: false },
          { name: "La liste des pièces (en anglais)", format: "CSV", free: false },
          { name: "Pièces du commerce et où les trouver (en anglais), fiche de sécurité, contrôle du modèle (en anglais) et licence", format: "Markdown", free: false },
          { name: "6 images du modèle 3D", format: "PNG", free: false },
          { name: "Le film en français et en anglais", format: "MP4", free: false },
          { name: "Le modèle 3D interactif, dans un navigateur", format: "HTML", free: false },
        ],
        programs: [
          "Le modèle STEP s'ouvre dans la plupart des logiciels de CAO, SOLIDWORKS et logiciels gratuits compris.",
          "Les plans DWG s'ouvrent dans AutoCAD et la plupart des logiciels de CAO.",
          "Les plans PDF s'ouvrent sur tout téléphone ou ordinateur.",
          "Le pack est un seul fichier ZIP de 39 Mo.",
        ],
        figures: [
          { label: "Benne", value: "93 litres" },
          { label: "Charge limite, calculée", value: "145 kg" },
          { label: "Longueur × largeur × hauteur", value: "1,97 × 0,85 × 0,99 m" },
          { label: "Masse sans le moteur, d'après le modèle 3D", value: "111 kg" },
          { label: "Vitesse prévue par la conception", value: "6 à 8 km/h" },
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
    title: "Soyez prévenu à l'ouverture.",
    subtitle: "Cochez ce qui vous intéresse. Nous écrivons seulement quand c'est prêt.",

    insteadCta: "Vous préférez parler à quelqu'un ? Écrivez-nous",

    success: {
      title: "Vous êtes sur la liste.",
      body: "Vous aurez de nos nouvelles quand quelque chose ouvrira vraiment.",
    },

    form: {
      tracksLabel: "Qu'est-ce qui vous intéresse ?",
      tracks: {
        lab: { title: "Nouvelles leçons gratuites", desc: "Raisonner en ingénieur", when: "Pas encore de date" },
        academy: { title: "Cours de l'Académie", desc: "La cotation GD&T d'abord", when: "Dates à venir" },
        lsdyna: { title: "Vidéos YouTube", desc: "Tutoriels LS-DYNA, avec leurs fichiers", when: "En cours" },
        rem: { title: "The REM", desc: "Notre newsletter sur l'énergie", when: "En cours" },
        products: { title: "Les logiciels que nous préparons", desc: "Le tuteur IA et d'autres outils", when: "Pas encore de date" },
      },
      email: { label: "E-mail", placeholder: "vous@exemple.com" },
      submit: "Tenez-moi au courant",
      submitting: "Inscription…",
      closed: { body: "Vous n'avez pas accepté de partager vos informations : ce formulaire est donc fermé.", button: "Changer ma réponse" },
      emailInstead: "Envoyer plutôt par e-mail",
      promise: "Une adresse, rien d'autre. Répondez « stop » à un e-mail pour quitter la liste.",
      privacy: "Lire la note de confidentialité",
      errors: {
        required: "Ce champ est obligatoire.",
        emailInvalid: "Saisissez une adresse e-mail valide.",
        tracksRequired: "Choisissez au moins un sujet.",
        consent: "Acceptez d'abord le message sur vos informations, puis renvoyez. Votre texte est conservé.",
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
    updated: "Dernière mise à jour : 30 décembre 2026",
    intro:
      "Ce site ne recueille de données personnelles que lorsque vous les transmettez par un formulaire, et n'enregistre presque rien dans votre navigateur. Cette note indique ce que nous conservons, pourquoi, combien de temps, et comment le faire effacer.",
    shortTitle: "En bref",
    short: [
      "Nous recueillons vos données seulement quand vous nous envoyez un formulaire.",
      "Ni cookies, ni publicité.",
      "Nous ne vendons pas vos données.",
      "Écrivez-nous pour les voir, les corriger ou les supprimer.",
    ],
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
        title: "Votre accord",
        body: "À votre arrivée, un message indique ce que nous faisons de vos informations et vous demande si vous acceptez. Si vous n'acceptez pas, vous pouvez lire et apprendre comme d'habitude, mais nos formulaires restent fermés et notre serveur les refuse. Le comptage de vos visites est une question séparée. Vous pouvez changer ces deux réponses à tout moment, en bas de cette page.",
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
    pictures: {
      title: "Images et modèles 3D",
      body: "Les images et les modèles 3D de ce site sont conservés par Cloudflare, une entreprise américaine. Pour les envoyer, elle reçoit votre adresse internet et des informations techniques sur votre navigateur, sur chaque page qui en affiche. Elle ne reçoit rien de ce que vous écrivez dans un formulaire.",
    },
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
          why: "Retient si vous avez accepté, si nous pouvons compter vos visites, et la date, pour ne pas vous reposer la question à chaque page.",
          kept: "Votre navigateur, sur cet appareil. Quand vous envoyez un formulaire, nous recevons avec lui la version du message que vous avez acceptée.",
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
          why: "Retient les leçons de « Raisonner en ingénieur » terminées, les exercices réussis, la page où vous étiez, vos jours de travail, les tampons montrés par une version précédente et les points d'expérience (XP) gagnés, avec le jour où vous les avez gagnés, pour reprendre où vous en étiez et compter votre série de jours.",
          kept: "Votre navigateur, sur cet appareil. Rien n'est transmis.",
          refuse: "N'existe qu'une fois une leçon ou un défi ouvert, ou une question répondue. « Tout recommencer » sur cette page, ou l'effacement des données du navigateur, en vide le contenu.",
        },
        {
          what: "Votre place dans l'école de la machine",
          key: "4tun.school",
          why: "Retient les leçons terminées, la question où vous vous êtes arrêté, les questions à revoir, vos jours de travail, votre carnet avec vos propres phrases, le prénom et l'avatar choisis, si vous en avez choisi, et la date du dernier changement de chacun.",
          kept: "Votre navigateur, sur cet appareil. Rien n'est transmis.",
          refuse: "N'existe qu'une fois le cours commencé. « Effacer ma progression ici », sur la page Moi de l'école, ou l'effacement des données du navigateur, la supprime.",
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
          what: "La machine affichée sur la page d'accueil",
          key: "4tun.machine",
          why: "Permet à la page d'accueil de montrer une autre machine quand vous y revenez.",
          kept: "Votre navigateur, sur cet appareil, jusqu'à la fermeture de l'onglet. Rien n'est transmis.",
          refuse: "Il ne contient qu'un nombre. Fermer l'onglet le supprime.",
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
          info: {
            name: "Utiliser ce que vous nous envoyez",
            desc: "Vous permet d'utiliser nos formulaires. Nous recevons ce que vous y écrivez, pour vous répondre ou vous envoyer les nouvelles demandées. Si vous refusez, les formulaires restent fermés.",
          },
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
        notChosen: "Vous n'avez pas encore répondu : rien de facultatif ne fonctionne, et les formulaires demandent d'abord votre accord.",
        gpc: "Votre navigateur émet un signal Global Privacy Control. Nous le traitons comme un refus : vos visites ne sont pas comptées.",
      },
    },
    contact: "Écrire à",
  },

  terms: {
    title: "Conditions d'utilisation",
    updated: "Dernière mise à jour : 30 décembre 2026",
    intro:
      "Les r\u00e8gles de ce site et des formations que nous conduisons. \u00c9crites simplement, car des conditions que personne ne lit ne prot\u00e8gent personne.",
    shortTitle: "En bref",
    short: [
      "Lisez nos pages, citez-les avec un lien, partagez-les. Ne les revendez pas.",
      "Les projets montrent notre travail et nomment ceux qui y ont pris part. Ce ne sont pas des instructions de construction.",
      "Les packs de machine sont des packs d'étude. Faites vérifier et tester une conception avant de la construire.",
      "Les formations gratuites sont sans garantie. Le travail payant a son propre contrat.",
      "Le droit camerounais s'applique.",
    ],
    sections: [
      {
        title: "Qui nous sommes",
        body: "4TUNHub est tenu par Donfack Fortune, à titre personnel, depuis Dschang, au Cameroun. Ce n'est pas une société enregistrée. Écrire à l'adresse indiquée en bas de page, c'est atteindre une personne, pas un guichet.",
      },
      {
        title: "Ce qu'est ce site",
        body: "Des informations sur nos services d'ingénierie, nos formations et nos projets, ainsi que des formulaires pour nous écrire et rejoindre une liste d'attente. Rien ici ne constitue un conseil d'ingénierie sur lequel construire sans mission : les projets décrivent des travaux menés dans des conditions qui étaient les nôtres, pas les vôtres.",
      },
      {
        title: "Les packs de machine sont des packs d'étude",
        body: "Un pack de machine contient les plans, les modèles 3D et les calculs d'une machine. Il est vendu pour l'étude : comprendre comment la machine a été conçue, et continuer votre propre apprentissage. Chaque acheteur reçoit les mêmes fichiers. Un pack n'est pas une conception faite pour vous, ni une machine terminée, ni une autorisation de construire. Faites vérifier et tester la conception avant de la construire ou de l'utiliser. Le prix et les conditions seront affichés avant le paiement. Rien ici ne retire un droit que la loi vous donne.",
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
        body: "SOLIDWORKS, CSWA et CSWP sont des marques de Dassault Systèmes ; Ansys et LS-DYNA, d'Ansys ; AutoCAD, d'Autodesk ; MATLAB, de MathWorks ; Formula SAE, de SAE International. Tout autre nom appartient à son propriétaire. 4TUNHub ne fait partie d'aucune de ces organisations, n'est pas approuvé par elles et ne délivre pas leurs certifications. Les entreprises et les écoles nommées sur ce site indiquent seulement où quelqu'un a travaillé, enseigné ou étudié.",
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
