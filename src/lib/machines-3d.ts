import type { Locale } from "@/lib/i18n/config";

/** Machines with an interactive 3D model, by project slug. */
type Machine3D = {
  glb: string;
  wood: string;
  ar: { glb: string; usdz: string; qr: string };
  /** What the model shows, when it is not the machine that was built. */
  note?: Record<Locale, string>;
  names: Record<Locale, Record<string, string>>;
};

const CHARGER = "/3d/pedal-power-charger";

export const machines3d: Record<string, Machine3D> = {
  "pedal-power-charger": {
    glb: `${CHARGER}/model.glb`,
    wood: `${CHARGER}/wood.jpg`,
    ar: { glb: `${CHARGER}/ar.glb`, usdz: `${CHARGER}/ar.usdz`, qr: `${CHARGER}/qr.svg` },
    note: {
      en: "3D model of version 2, not built yet. Version 1 was built in 2023.",
      fr: "Modèle 3D de la version 2, pas encore construite. La version 1 a été construite en 2023.",
    },
    names: {
      en: {
        saddle: "Saddle", bar: "Handlebar and fork", frame: "Bicycle frame", crank: "Pedals and chainring", chain: "Chain, 78 links",
        wheel_r: "Rear wheel: turns the generator", wheel_f: "Front wheel", stand: "Wheel stands", gen: "Generator, 24 V 100 W",
        c_top: "Cabinet top", c_side: "Cabinet side", c_far: "Cabinet side", c_back: "Cabinet back", shelf: "Wooden shelf with two phones",
        elec: "Electronics and wiring", lip: "Switches and USB sockets", base: "Steel base and cabinet frame",
      },
      fr: {
        saddle: "Selle", bar: "Guidon et fourche", frame: "Cadre du vélo", crank: "Pédales et plateau", chain: "Chaîne, 78 maillons",
        wheel_r: "Roue arrière : entraîne la génératrice", wheel_f: "Roue avant", stand: "Supports de roue", gen: "Génératrice, 24 V 100 W",
        c_top: "Dessus du coffret", c_side: "Côté du coffret", c_far: "Côté du coffret", c_back: "Arrière du coffret", shelf: "Tablette en bois avec deux téléphones",
        elec: "Électronique et câblage", lip: "Interrupteurs et prises USB", base: "Base en acier et cadre du coffret",
      },
    },
  },
};

export const words3d = {
  en: {
    open3d: "Turn it in 3D", play: "Play the turning machine", pause: "Stop the turning machine", ar: "See it in your room", learnMore: "Learn more", back: "Back to the project",
    help: "Drag to turn it. Click the machine to open it.", loading: "Loading the 3D model (4.5 MB)…",
    failed: "The 3D model could not start on this device.",
    open: "Open it", close: "Close it", stop: "Stop turning", turn: "Turn", zoomIn: "Zoom in", zoomOut: "Zoom out", reset: "Reset",
    roomTitle: "See it in your room, at its real size.",
    roomBody: "This works on a phone. Scan the code with your phone's camera, then press “See it in your room”.",
    qrAlt: "QR code that opens this page on a phone",
  },
  fr: {
    open3d: "Tourner en 3D", play: "Faire tourner la machine", pause: "Arrêter la machine", ar: "Voir chez vous", learnMore: "En savoir plus", back: "Retour au projet",
    help: "Glissez pour tourner. Cliquez sur la machine pour l'ouvrir.", loading: "Chargement du modèle 3D (4,5 Mo)…",
    failed: "Le modèle 3D n'a pas pu démarrer sur cet appareil.",
    open: "Ouvrir", close: "Fermer", stop: "Arrêter", turn: "Tourner", zoomIn: "Agrandir", zoomOut: "Réduire", reset: "Recentrer",
    roomTitle: "Voyez-la chez vous, à sa taille réelle.",
    roomBody: "Cela marche sur un téléphone. Scannez le code avec l'appareil photo, puis touchez « Voir chez vous ».",
    qrAlt: "Code QR qui ouvre cette page sur un téléphone",
  },
} satisfies Record<Locale, Record<string, string>>;

export const path3d = (slug: string) => `/projects/${slug}/3d`;
