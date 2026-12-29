/**
 * FOUNDER — Donfack Fortune's verifiable record, migrated from
 * donfackfortune.com (blueprint §06, About/Founder P0).
 *
 * Translatable prose uses `Loc { en, fr }`; proper nouns, dates, GPAs and
 * software names stay neutral. No number here without a page that proves it.
 */
import type { Locale } from "./i18n/config";
import { CONTACT_EMAIL } from "./site";
import { asset } from "@/lib/assets";

export type Loc = { en: string; fr: string };
export const pick = (l: Loc, locale: Locale): string => l[locale];

export const founder = {
  name: "Donfack Fortune",
  title: {
    en: "Mechanical Engineer · FEA Specialist · Technical Educator",
    fr: "Ingénieur mécanicien · Spécialiste FEA · Formateur technique",
  } as Loc,
  location: { en: "Dschang, Cameroon", fr: "Dschang, Cameroun" } as Loc,
  portrait: asset("/images/founder-portrait.webp"),
  /** Search engines and link previews. */
  bio: {
    en: "Mechanical engineer and teacher in Dschang, Cameroon. He designs machines, checks them by calculation, worked on locomotives at CAMRAIL, and founded 4TUNHub.",
    fr: "Ingénieur mécanicien et enseignant à Dschang, au Cameroun. Il conçoit des machines, les vérifie par le calcul, a travaillé sur les locomotives à CAMRAIL, et a fondé 4TUNHub.",
  } as Loc,

  /** One line a year. Each one is dated by a diploma, a certificate, a project or a public event. */
  path: [
    { year: "2022", what: { en: "Bachelor's in mechanical engineering, and first teaching diploma (DIPET I)", fr: "Licence en génie mécanique, et premier diplôme d'enseignement (DIPET I)" } as Loc },
    { year: "2023", what: { en: "Two machines built: the phone charger and the beans machine", fr: "Deux machines construites : le chargeur de téléphone et la machine à haricots" } as Loc },
    { year: "2024", what: { en: "Master's degree, DIPET II, and the SOLIDWORKS professional certificate (CSWP)", fr: "Master, DIPET II, et certificat professionnel SOLIDWORKS (CSWP)" } as Loc },
    { year: "2025", what: { en: "The banana stem shredder, and SOLIDWORKS sessions online", fr: "Le broyeur de troncs de bananier, et des séances SOLIDWORKS en ligne" } as Loc },
    { year: "2026", what: { en: "Speaker on a panel about the nuclear fuel cycle in Africa", fr: "Intervenant dans un panel sur le cycle du combustible nucléaire en Afrique" } as Loc },
  ],

  education: [
    {
      degree: { en: "Master's in Mechanical Engineering", fr: "Master en génie mécanique" } as Loc,
      school: "ENSET, Douala",
      period: "2022 – 2024",
      note: "GPA 3.52 / 5.0 · Honours",
    },
    {
      degree: {
        en: "Bachelor's in Mechanical Engineering, Mechanical Construction",
        fr: "Licence en génie mécanique, construction mécanique",
      } as Loc,
      school: "ENSET, Douala",
      period: "2019 – 2022",
      note: "GPA 3.63 / 5.0 · Honours",
    },
    {
      degree: {
        en: "DIPET II, Technical Teaching Diploma, Grade II",
        fr: "DIPET II, Diplôme de Professeur de l'Enseignement Technique, Grade II",
      } as Loc,
      school: "ENSET, Douala",
      period: "2024",
      note: "GPA 3.84 / 5.0 · Honours",
    },
    {
      degree: {
        en: "DIPET I, Technical Teaching Diploma, Grade I",
        fr: "DIPET I, Diplôme de Professeur de l'Enseignement Technique, Grade I",
      } as Loc,
      school: "ENSET, Douala",
      period: "2022",
      note: "GPA 3.61 / 5.0 · Honours",
    },
  ],

  skills: {
    software: ["SolidWorks", "ANSYS", "AutoCAD", "Onshape", "MATLAB", "KeyShot", "Python", "Excel"],
    technical: ["FEA", "CFD", "CAD modelling", "GD&T", "FMEA", "DFM", "Vibration analysis", "Additive mfg"],
    workshop: ["MIG welding", "Lathe", "Mill", "Laser cutter", "3D printing"],
  },

  certifications: [
    // Candidate until the exam is passed (docs/launch-plan.md, launch gates).
    { name: "CSWE candidate, Certified SolidWorks Expert", issuer: "SOLIDWORKS", year: "2026" },
    { name: "CSWP, Certified SolidWorks Professional", issuer: "SOLIDWORKS", year: "2024" },
    { name: "Additive Manufacturing Certified", issuer: "SOLIDWORKS", year: "2024" },
    { name: "User Certified", issuer: "ANSYS", year: "2024" },
    { name: "Failure Mode & Effects Professional", issuer: "AIGPE", year: "2024" },
    { name: "MATLAB Professional", issuer: "MathWorks", year: "2024" },
    { name: "GD&T Specialist", issuer: "Udemy", year: "2022" },
    { name: "Professional 2D Drafter", issuer: "AutoCAD", year: "2021" },
  ],

  awards: [
    { title: { en: "Honours College Graduate, Master's", fr: "Diplômé avec mention, Master" } as Loc, place: "ENSET Douala", year: "2025" },
    { title: { en: "Best Project Award, third Place", fr: "Prix du meilleur projet, 3ᵉ place" } as Loc, place: "ENSET Douala", year: "2022" },
  ],

  /** Downloadable CVs, one per career track. `icon` selects the connect glyph. */
  resumes: [
    { key: "mechanical", label: { en: "Mechanical Engineering", fr: "Génie mécanique" } as Loc, href: "/resume/donfack-fortune-mechanical.pdf", external: false },
    { key: "educator", label: { en: "Educator", fr: "Enseignant" } as Loc, href: "/resume/donfack-fortune-educator.pdf", external: false },
    { key: "energy", label: { en: "Energy Scientist", fr: "Spécialiste énergie" } as Loc, href: "/resume/donfack-fortune-energy.pdf", external: false },
  ],

  /** Connect links — each rendered as a logo tile. `icon` maps to a glyph. */
  links: [
    { label: "Portfolio", href: "https://www.donfackfortune.com", icon: "portfolio" as const },
    { label: "GrabCAD", href: "https://grabcad.com/donfack.fortune-1", icon: "grabcad" as const },
    { label: "Medium", href: "https://donfackfortune.medium.com", icon: "medium" as const },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/donfack-fortune-476904231", icon: "linkedin" as const },
    { label: "Email", href: `mailto:${CONTACT_EMAIL}`, icon: "email" as const },
  ],
};
