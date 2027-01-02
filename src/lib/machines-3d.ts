import type { Locale } from "@/lib/i18n/config";
import { asset } from "@/lib/assets";

/** Machines with an interactive 3D model, by project slug. */
type Machine3D = {
  glb: string;
  /** Size of the download, in megabytes. */
  megabytes: number;
  wood?: string;
  /** A picture of the model, for cards and links. */
  poster: string;
  /** Only when the AR files show this same model. */
  ar?: { glb: string; usdz: string; qr: string };
  /** What the model shows, when it is not the machine that was built. */
  note?: Record<Locale, string>;
  names: Record<Locale, Record<string, string>>;
};

const CHARGER = asset("/3d/pedal-power-charger");
const REDUCER = asset("/3d/helical-gear-reducer");
const BEANS = asset("/3d/beans-unwrapping-machine");
const BARROW = asset("/3d/motorised-wheelbarrow");

/** Gives the same name to every part of one kind: brg-1, brg-2... */
const each = (kind: string, count: number, name: string) => Object.fromEntries(Array.from({ length: count }, (_, i) => [`${kind}-${i + 1}`, name]));

export const machines3d: Record<string, Machine3D> = {
  "pedal-power-charger": {
    glb: `${CHARGER}/model.bin`,
    megabytes: 3.4,
    wood: `${CHARGER}/wood.jpg`,
    poster: `${CHARGER}/front.webp`,
    note: {
      en: "3D model of the adult version. It has not been built. The first machine was built in 2023.",
      fr: "Modèle 3D de la version adulte. Elle n'a pas été construite. La première machine a été construite en 2023.",
    },
    names: {
      en: {
        saddle: "Saddle", bar: "Handlebar and fork", frame: "Bicycle frame", crank: "Pedals and chainring", chain: "Chain, 96 links",
        wheel_r: "Rear wheel: turns the generator", wheel_f: "Front wheel", stand: "Wheel stands", gen: "Generator, 24 V 100 W",
        c_top: "Cabinet top", c_side: "Cabinet side", c_far: "Cabinet side", c_back: "Cabinet back", shelf: "Wooden shelf with two phones",
        elec: "Electronics and wiring", lip: "Switches and USB sockets", base: "Steel base and cabinet frame",
      },
      fr: {
        saddle: "Selle", bar: "Guidon et fourche", frame: "Cadre du vélo", crank: "Pédales et plateau", chain: "Chaîne, 96 maillons",
        wheel_r: "Roue arrière : entraîne la génératrice", wheel_f: "Roue avant", stand: "Supports de roue", gen: "Génératrice, 24 V 100 W",
        c_top: "Dessus du coffret", c_side: "Côté du coffret", c_far: "Côté du coffret", c_back: "Arrière du coffret", shelf: "Tablette en bois avec deux téléphones",
        elec: "Électronique et câblage", lip: "Interrupteurs et prises USB", base: "Base en acier et cadre du coffret",
      },
    },
  },
  "helical-gear-reducer": {
    glb: `${REDUCER}/model.bin`,
    megabytes: 2.9,
    poster: `${REDUCER}/front.webp`,
    note: {
      en: "3D model of the redesigned reducer. Not built yet. The gears are slowed down.",
      fr: "Modèle 3D du réducteur reconçu. Pas encore construit. Les engrenages tournent au ralenti.",
    },
    names: {
      en: {
        "housing-1": "Housing", "cover_input-1": "Input cover", "cover_output-1": "Output cover", "filler_cover-1": "Filler cover", "breather-1": "Breather", "drain-1": "Drain plug", "sight-1": "Oil sight glass", cut: "Casing, cut open",
        "gear_57-1": "Output wheel, 57 teeth", "gear_47-1": "Intermediate wheel, 47 teeth", "pinion_shaft_17-1": "Intermediate shaft, 17-tooth pinion", "input_pinion_shaft-1": "Input shaft, 27-tooth pinion", "output_shaft-1": "Output shaft",
        ...each("brg", 18, "Angular contact ball bearing"), ...each("clip", 12, "Retaining ring"), ...each("ring", 6, "Spacer ring"), ...each("key", 3, "Key"), ...each("seal", 2, "Shaft seal"), "bolt_M8-1": "M8 screw", "bolt_M16-1": "M16 screw",
      },
      fr: {
        "housing-1": "Carter", "cover_input-1": "Couvercle d'entrée", "cover_output-1": "Couvercle de sortie", "filler_cover-1": "Couvercle de remplissage", "breather-1": "Reniflard", "drain-1": "Bouchon de vidange", "sight-1": "Voyant d'huile", cut: "Carter en coupe",
        "gear_57-1": "Roue de sortie, 57 dents", "gear_47-1": "Roue intermédiaire, 47 dents", "pinion_shaft_17-1": "Arbre intermédiaire, pignon de 17 dents", "input_pinion_shaft-1": "Arbre d'entrée, pignon de 27 dents", "output_shaft-1": "Arbre de sortie",
        ...each("brg", 18, "Roulement à billes à contact oblique"), ...each("clip", 12, "Circlip"), ...each("ring", 6, "Bague entretoise"), ...each("key", 3, "Clavette"), ...each("seal", 2, "Joint d'arbre"), "bolt_M8-1": "Vis M8", "bolt_M16-1": "Vis M16",
      },
    },
  },
  "beans-unwrapping-machine": {
    glb: `${BEANS}/model.bin`,
    megabytes: 0.8,
    poster: `${BEANS}/front.webp`,
    note: {
      en: "3D model of the 2026 redesign. It has not been built. The first machine was built in 2023.",
      fr: "Modèle 3D de la nouvelle version de 2026. Elle n'a pas été construite. La première machine a été construite en 2023.",
    },
    names: {
      en: {
        frame: "Welded frame", trough: "Trough with its fixed rods", grid: "Seed grid and divider", outlets: "Outlets and air duct", cover: "Cover with the hopper", pin: "Hinge pin",
        rotor: "Rotor: 30 blades, 3 paddles", bearing_a: "Flange bearing", bearing_b: "Flange bearing", drive: "Pulleys and belts", guard: "Belt guard", motor: "Motor, 2.2 kW",
        fan: "Fan and its shaft", controls: "Cover switch and emergency stop",
      },
      fr: {
        frame: "Châssis soudé", trough: "Cuve et ses tiges fixes", grid: "Grille à graines et séparateur", outlets: "Sorties et conduit d'air", cover: "Couvercle avec la trémie", pin: "Axe de charnière",
        rotor: "Rotor : 30 lames, 3 palettes", bearing_a: "Palier à bride", bearing_b: "Palier à bride", drive: "Poulies et courroies", guard: "Carter de courroies", motor: "Moteur, 2,2 kW",
        fan: "Ventilateur et son arbre", controls: "Interrupteur du couvercle et arrêt d'urgence",
      },
    },
  },
  "motorised-wheelbarrow": {
    glb: `${BARROW}/model.bin`,
    megabytes: 2.3,
    poster: `${BARROW}/front.webp`,
    note: {
      en: "3D model of the new version. It has not been built. The first wheelbarrow was built in 2024.",
      fr: "Modèle 3D de la nouvelle version. Elle n'a pas été construite. La première brouette a été construite en 2024.",
    },
    names: {
      en: {
        tray: "Tray, 93 litres",
        frame_top: "Tray frame and handles",
        frame_low: "Welded frame, tank and electrics",
        guard: "Engine guard",
        engine: "Petrol scooter engine, not modified",
        platform: "Tow bar and trolley",
        wheel_left: "Trolley wheel",
        wheel_right: "Trolley wheel",
        nut_left: "Axle nut",
        nut_right: "Axle nut",
        pins: "Engine rod and its screws",
        pins2: "Lock nut",
      },
      fr: {
        tray: "Benne, 93 litres",
        frame_top: "Cadre de la benne et poignées",
        frame_low: "Châssis soudé, réservoir et électricité",
        guard: "Protection du moteur",
        engine: "Moteur de scooter à essence, non modifié",
        platform: "Barre d'attelage et chariot",
        wheel_left: "Roue du chariot",
        wheel_right: "Roue du chariot",
        nut_left: "Écrou d'axe",
        nut_right: "Écrou d'axe",
        pins: "Axe du moteur et ses vis",
        pins2: "Écrou frein",
      },
    },
  },
};

export const words3d = {
  en: {
    open3d: "Turn it in 3D", play: "Play the turning machine", pause: "Stop the turning machine", ar: "See it in your room", learnMore: "Learn more", back: "Back to the project",
    help: "Drag to turn it. Click the machine to open it. Ctrl + scroll or pinch to zoom.", loading: "Loading the 3D model ({mb} MB)…", light: "Light", dark: "Dark",
    failed: "The 3D model could not start on this device.",
    open: "Open it", close: "Close it", stop: "Stop turning", turn: "Turn", inside: "See inside", outside: "Show the casing", gearsStop: "Stop the gears", gearsRun: "Run the gears", zoomIn: "Zoom in", zoomOut: "Zoom out", reset: "Reset",
    roomTitle: "See it in your room, at its real size.",
    roomBody: "This works on a phone. Scan the code with your phone's camera, then press “See it in your room”.",
    qrAlt: "QR code that opens this page on a phone",
  },
  fr: {
    open3d: "Tourner en 3D", play: "Faire tourner la machine", pause: "Arrêter la machine", ar: "Voir chez vous", learnMore: "En savoir plus", back: "Retour au projet",
    help: "Glissez pour tourner. Cliquez sur la machine pour l'ouvrir. Ctrl + molette ou pincez pour zoomer.", loading: "Chargement du modèle 3D ({mb} Mo)…", light: "Clair", dark: "Sombre",
    failed: "Le modèle 3D n'a pas pu démarrer sur cet appareil.",
    open: "Ouvrir", close: "Fermer", stop: "Arrêter", turn: "Tourner", inside: "Voir dedans", outside: "Voir le carter", gearsStop: "Arrêter les engrenages", gearsRun: "Lancer les engrenages", zoomIn: "Agrandir", zoomOut: "Réduire", reset: "Recentrer",
    roomTitle: "Voyez-la chez vous, à sa taille réelle.",
    roomBody: "Cela marche sur un téléphone. Scannez le code avec l'appareil photo, puis touchez « Voir chez vous ».",
    qrAlt: "Code QR qui ouvre cette page sur un téléphone",
  },
} satisfies Record<Locale, Record<string, string>>;

export const path3d = (slug: string) => `/projects/${slug}/3d`;
