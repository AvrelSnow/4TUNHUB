/**
 * CAMRAIL — the founder's flagship experience, migrated from
 * donfackfortune.com/Camrail.html. Lives under the About section at
 * /about/founder/camrail. Bilingual via Loc { en, fr }.
 */
import type { Loc } from "./founder";
import { asset } from "@/lib/assets";

const IMG = asset("/images/camrail");

/** The picture of a case, its three short lines, and the project page if one exists. */
export type CamrailCase = {
  title: Loc;
  img: string;
  caption: Loc;
  /** Problem, work and, where one is known, result. */
  short: Loc[];
  project?: string;
  /** The full technical text, folded under the case. */
  blocks: { label: Loc; body: Loc }[];
};

export const camrail = {
  title: { en: "Keeping old locomotives running.", fr: "Faire rouler de vieilles locomotives." } as Loc,
  /** Browser tab and link previews. */
  metaTitle: { en: "Donfack Fortune at CAMRAIL", fr: "Donfack Fortune à CAMRAIL" } as Loc,
  intro: {
    en: "At CAMRAIL, Cameroon's railway company, Donfack Fortune worked on two problems: a brake support that could no longer be replaced, and a bench that could not test every compressor.",
    fr: "À CAMRAIL, la compagnie des chemins de fer du Cameroun, Donfack Fortune a travaillé sur deux problèmes : un support de frein impossible à remplacer, et un banc qui ne pouvait pas tester tous les compresseurs.",
  } as Loc,
  portrait: `${IMG}/portrait.webp`,
  portraitCaption: { en: "CAMRAIL workshop, Douala", fr: "Atelier CAMRAIL, Douala" } as Loc,

  steps: [
    { en: "Problem", fr: "Problème" },
    { en: "Work", fr: "Travail" },
    { en: "Result", fr: "Résultat" },
  ] as Loc[],
  more: { en: "Read the full technical text", fr: "Lire le texte technique complet" } as Loc,
  projectCta: { en: "See the project page", fr: "Voir la page du projet" } as Loc,

  cases: [
    {
      title: { en: "The brake support", fr: "Le support de frein" } as Loc,
      img: `${IMG}/brake-support.webp`,
      caption: { en: "Photo: brake support, BB1100 and CC3300-AC", fr: "Photo : support de frein, BB1100 et CC3300-AC" } as Loc,
      short: [
        { en: "The original parts were no longer available. The pivots were worn: their play exceeded the specification by 300%.", fr: "Les pièces d'origine n'étaient plus disponibles. Les pivots étaient usés : leur jeu dépassait la spécification de 300 %." },
        { en: "A new support in S235JR steel, with reinforced joints, drawn in SOLIDWORKS and checked by finite-element analysis (ANSYS).", fr: "Un nouveau support en acier S235JR, aux assemblages renforcés, dessiné sous SOLIDWORKS et vérifié par éléments finis (ANSYS)." },
        { en: "Tested at 150% of the design braking force, then under simulated braking cycles.", fr: "Essayé à 150 % de l'effort de freinage prévu, puis sous des cycles de freinage simulés." },
      ],
      project: "locomotive-braking-analysis",
      blocks: [
        {
          label: { en: "The problem", fr: "Le problème" } as Loc,
          body: {
            en: "A technical contributor on the brake-support design and adaptation for BB1100 and CC3300 locomotives, where original components were no longer available. In these pneumatic systems, compressed air at 3.8 bar actuates cylinders that press brake shoes against the wheel. I found three fundamental failure modes in the existing support: excessive mechanical play from worn axles and pivots, fatigue of suspension springs, and corrosion weakening structural integrity — manifesting as longer stopping distances and the risk of catastrophic failure under load.",
            fr: "Contributeur technique sur la conception et l'adaptation du support de frein des locomotives BB1100 et CC3300, dont les composants d'origine n'étaient plus disponibles. Dans ces systèmes pneumatiques, l'air comprimé à 3,8 bar actionne des cylindres qui plaquent les sabots contre la roue. J'ai identifié trois modes de défaillance : jeu mécanique excessif dû à l'usure des axes et pivots, fatigue des ressorts de suspension et corrosion affaiblissant la structure — se traduisant par des distances d'arrêt allongées et un risque de rupture catastrophique sous charge.",
          } as Loc,
        },
        {
          label: { en: "The approach", fr: "La démarche" } as Loc,
          body: {
            en: "Rather than jump to conclusions, I started with one question — what are we actually observing? Dimensional measurements confirmed pivot play exceeding spec by 300%. I gathered insight from engineers who knew these systems intimately and built a fault tree around the most probable mechanisms. Then, using SOLIDWORKS for 3D modelling and ANSYS for FEA, I designed an optimised support: S235JR structural steel for yield strength, weldability and fatigue resistance; gusset reinforcements at critical load paths to eliminate weld-joint stress concentrations; and a manufacturing route of precision cutting, fixture-assisted alignment, qualified MIG welding, post-weld grinding and protective coating.",
            fr: "Plutôt que de conclure hâtivement, j'ai commencé par une question — qu'observons-nous réellement ? Les mesures ont confirmé un jeu aux pivots dépassant la spécification de 300 %. J'ai recueilli l'expertise des ingénieurs connaissant intimement ces systèmes et construit un arbre de défaillances autour des mécanismes les plus probables. Puis, avec SOLIDWORKS pour la modélisation 3D et ANSYS pour la FEA, j'ai conçu un support optimisé : acier de construction S235JR pour la limite d'élasticité, la soudabilité et la tenue en fatigue ; goussets de renfort aux chemins d'effort critiques pour supprimer les concentrations de contraintes aux soudures ; et une gamme de fabrication — découpe de précision, alignement sur gabarit, soudage MIG qualifié, meulage post-soudure et revêtement protecteur.",
          } as Loc,
        },
        {
          label: { en: "The result", fr: "Le résultat" } as Loc,
          body: {
            en: "Structural analysis validated the design with adequate safety margins and a predicted service life beyond typical overhaul intervals. Assembly followed a systematic protocol — pressure testing, static load testing to 150% of design braking force, and dynamic testing under simulated braking cycles. The outcome: fewer maintenance interventions, tighter mechanical tolerances and better braking response, longer component life, and higher structural safety factors. The real lesson was the method — observe carefully, analyse systematically, validate thoroughly, and always respect the expertise of those who work the equipment every day.",
            fr: "L'analyse structurelle a validé la conception avec des marges de sécurité suffisantes et une durée de vie prévue au-delà des intervalles de révision habituels. L'assemblage a suivi un protocole systématique — essais en pression, essai statique à 150 % de l'effort de freinage nominal et essais dynamiques sous cycles de freinage simulés. Résultat : moins d'interventions de maintenance, des tolérances plus serrées et une meilleure réponse au freinage, une durée de vie accrue et des coefficients de sécurité plus élevés. La vraie leçon fut la méthode — observer avec soin, analyser méthodiquement, valider rigoureusement, et toujours respecter l'expertise de ceux qui manient l'équipement chaque jour.",
          } as Loc,
        },
      ],
    },
    {
      title: { en: "The compressor test bench", fr: "Le banc d'essai des compresseurs" } as Loc,
      img: `${IMG}/test-bench.webp`,
      caption: { en: "Photo: the compressor test bench", fr: "Photo : le banc d'essai des compresseurs" } as Loc,
      /** Two lines only: this case has no result line. */
      short: [
        { en: "The bench could test the compressors of only two locomotive types. The others were tested in separate places.", fr: "Le banc ne testait que les compresseurs de deux types de locomotives. Les autres étaient testés à des endroits séparés." },
        { en: "A 3D model of the bench, a low-cost modular frame, and one method for air, water and oil tests. He also added ventilation against radiator overheating.", fr: "Un modèle 3D du banc, un bâti modulaire économique, et une seule méthode pour les essais à l'air, à l'eau et à l'huile. Il a aussi ajouté une ventilation contre la surchauffe des radiateurs." },
      ],
      blocks: [
        {
          label: { en: "The problem", fr: "Le problème" } as Loc,
          body: {
            en: "Optimising and reconfiguring the mechanical and pneumatic systems of ageing intercity locomotives — BB1100, CC2200, CC3300 and CC3300-AC — amid rolling-stock and spare-part shortages. While preparing locomotives for operational validation, we uncovered incompatibilities in the compressor test bench, a crucial tool for preventive and corrective maintenance. The compressor ensures air compression and oil circulation for braking, control and auxiliary systems, yet the existing bench could only test BB1100 and CC2200 units — other models needed fragmented testing across separate locations, costing time, traceability and reliability.",
            fr: "Optimiser et reconfigurer les systèmes mécaniques et pneumatiques de locomotives interurbaines vieillissantes — BB1100, CC2200, CC3300 et CC3300-AC — dans un contexte de pénurie de matériel roulant et de pièces. En préparant les locomotives à la validation opérationnelle, nous avons découvert des incompatibilités sur le banc d'essai des compresseurs, outil clé de la maintenance préventive et corrective. Le compresseur assure la compression d'air et la circulation d'huile pour le freinage, la commande et les systèmes auxiliaires ; or le banc existant ne testait que les BB1100 et CC2200 — les autres modèles imposaient des essais fragmentés en plusieurs lieux, au prix du temps, de la traçabilité et de la fiabilité.",
          } as Loc,
        },
        {
          label: { en: "The approach", fr: "La démarche" } as Loc,
          body: {
            en: "I defined and implemented a new testing methodology to turn the bench into a versatile, modular, universal system able to run pressurised-air, water and oil tests across compressor types. Three parallel workstreams: a full 3D model of the bench (frame, mounting interfaces, testing zones) accommodating units from compact BB1100 to larger CC3300; a low-cost modular frame built for multi-compressor compatibility, easy assembly and enough rigidity to limit test vibration; and a functional analysis of vibration, air/fluid-jet forces and compressor–structure interactions to prevent instability or failure during testing.",
            fr: "J'ai défini et mis en œuvre une nouvelle méthodologie d'essai pour transformer le banc en un système polyvalent, modulaire et universel, capable d'essais air comprimé, eau et huile pour plusieurs types de compresseurs. Trois chantiers parallèles : un modèle 3D complet du banc (bâti, interfaces de montage, zones d'essai) accueillant des unités du compact BB1100 au plus grand CC3300 ; un bâti modulaire économique compatible multi-compresseurs, facile à assembler et assez rigide pour limiter les vibrations d'essai ; et une analyse fonctionnelle des vibrations, des efforts des jets d'air/fluide et des interactions compresseur–structure pour éviter instabilité ou défaillance en essai.",
          } as Loc,
        },
        {
          label: { en: "Additional scope", fr: "Périmètre complémentaire" } as Loc,
          body: {
            en: "Beyond the bench, I tackled recurrent radiator overheating — driven by ageing components, unavailable original parts and locally-made alternatives disrupting airflow. I analysed ventilation impacts, proposed pneumatic-system modifications, integrated additional radiator ventilation, and ensured the changes didn't interfere with other mechanical or pneumatic systems.",
            fr: "Au-delà du banc, j'ai traité la surchauffe récurrente des radiateurs — liée au vieillissement, à l'indisponibilité des pièces d'origine et à des alternatives locales perturbant l'écoulement d'air. J'ai analysé les impacts de ventilation, proposé des modifications pneumatiques, intégré une ventilation de radiateur supplémentaire et veillé à ne pas perturber les autres systèmes.",
          } as Loc,
        },
      ],
    },
  ] as CamrailCase[],

  galleryTitle: { en: "In the workshop.", fr: "Dans l'atelier." } as Loc,
  gallery: [
    { img: `${IMG}/cc3300ac-compressors.webp`, caption: { en: "Compressors of the CC3300-AC", fr: "Compresseurs de la CC3300-AC" } as Loc },
    { img: `${IMG}/cc2500-compressors.webp`, caption: { en: "Compressor of the CC2500", fr: "Compresseur de la CC2500" } as Loc },
    { img: `${IMG}/train-wagons.webp`, caption: { en: "Wagons in the workshop", fr: "Wagons dans l'atelier" } as Loc },
  ],
};
