import type { Locale } from "@/lib/i18n/config";
import { nb } from "./text";
import type { PlayLesson, PlayStep } from "./types";

/**
 * The lessons of units 1 and 2: a working part to try, then two questions.
 * Written on the server in the reader's language, so the page carries one
 * lesson and one language.
 *
 * The bracket is the one the whole course works on: 25 kg hanging 440 mm from
 * the bolts, a 30 x 8 mm plate in S275 steel, a safety factor of 2.5. The
 * other parts have numbers of their own. tests/play-lessons.test.mjs works
 * every answer out again.
 *
 * The complete lesson from the Lab, with its formulas and its worked example,
 * stays one tap away at /full. The pictures are in figures.tsx.
 */

/** Lessons that open on a working part. The others still use the Lab's screens. */
export const PLAY_IDS = ["kilogram", "units", "turning-force", "cantilever", "stress", "allowable"] as const;
export type PlayId = (typeof PLAY_IDS)[number];
/** Three steps take about this long. */
export const PLAY_MINUTES = 3;
export const isPlay = (id: string): id is PlayId => (PLAY_IDS as readonly string[]).includes(id);

/** Every string of a value, made safe to break over two lines. */
const typeset = (steps: PlayStep[]): PlayStep[] =>
  steps.map((s) => {
    const base = { ...s, q: nb(s.q), p: s.p && nb(s.p), right: nb(s.right) };
    if (base.kind === "model") return { ...base, t: Object.fromEntries(Object.entries(base.t).map(([k, v]) => [k, nb(v)])) };
    if (base.kind === "choice") return { ...base, options: base.options.map(nb), wrong: base.wrong.map(nb) };
    return { ...base, hint: nb(base.hint), slips: base.slips.map(([a, w]): [number, string] => [a, nb(w)]) };
  });

export function playLesson(id: PlayId, locale: Locale): PlayLesson {
  const L = (en: string, fr: string) => (locale === "fr" ? fr : en);

  const lessons: Record<PlayId, () => PlayLesson> = {
    kilogram: () => ({
      can: L("You can turn a mass into a force.", "Vous savez passer d'une masse à une force."),
      keep: {
        sum: L("25 × 9.81", "25 × 9,81"),
        gives: "245 N",
        says: L("Mass in kilograms × 9.81 gives the pull in newtons.", "La masse en kilogrammes × 9,81 donne la force en newtons."),
      },
      steps: [
        {
          kind: "model",
          model: "scale",
          q: L("Make the hook pull with 245 N.", "Faites tirer le crochet avec 245 N."),
          p: L("Change the mass and watch the force follow.", "Changez la masse et regardez la force suivre."),
          t: {
            alt: L("Cast iron discs hanging from a crane scale", "Des disques de fonte pendus à un peson de grue"),
            mass: L("Mass", "Masse"),
            kg: L("Mass: {n} kg", "Masse : {n} kg"),
            goal: L("Goal", "Objectif"),
          },
          right: L(
            "25 kg pulls with 245 N. This is the load of the practice bracket.",
            "25 kg tirent avec 245 N. C'est la charge de la console d'exercice.",
          ),
        },
        {
          kind: "choice",
          q: L("Which one is a force?", "Lequel est une force ?"),
          options: [L("18 kg of steel", "18 kg d'acier"), L("177 N on the hook", "177 N sur le crochet")],
          answer: 1,
          wrong: [
            L("Kilograms say how much matter there is, not how hard it pulls.", "Les kilogrammes disent combien il y a de matière, pas la force."),
            "",
          ],
          right: L("Newtons say how hard something pulls or pushes.", "Les newtons disent avec quelle force on tire ou on pousse."),
        },
        {
          kind: "number",
          q: L("A bigger motor has a mass of 50 kg. How hard does it pull?", "Un plus gros moteur a une masse de 50 kg. Avec quelle force tire-t-il ?"),
          p: L("Take g = 9.81 m/s².", "Prenez g = 9,81 m/s²."),
          unit: "N",
          value: 490.5,
          slips: [
            [50, L("50 is the mass. Multiply it by 9.81 to get the force.", "50 est la masse. Multipliez-la par 9,81 pour avoir la force.")],
            [5.1, L("You divided. The force is larger than the mass number.", "Vous avez divisé. La force est un nombre plus grand que la masse.")],
          ],
          hint: L("Multiply the mass by 9.81.", "Multipliez la masse par 9,81."),
          right: L("50 × 9.81 = 490.5 N.", "50 × 9,81 = 490,5 N."),
        },
      ],
    }),

    units: () => ({
      can: L("You can change units and keep the same moment.", "Vous savez changer d'unité sans changer le moment."),
      keep: {
        sum: L("48.6 N·m × 1,000", "48,6 N·m × 1 000"),
        gives: L("48,600 N·mm", "48 600 N·mm"),
        says: L(
          "A smaller unit gives a bigger number. And 1 N/mm² is exactly 1 MPa.",
          "Une unité plus petite donne un nombre plus grand. Et 1 N/mm² vaut exactement 1 MPa.",
        ),
      },
      steps: [
        {
          kind: "model",
          model: "torque",
          q: L("The drawing asks for 48,600 N·mm. Set the wrench.", "Le dessin demande 48 600 N·mm. Réglez la clé."),
          p: L("The wrench reads in N·m. One metre is 1,000 millimetres.", "La clé affiche des N·m. Un mètre vaut 1 000 millimètres."),
          t: {
            alt: L("A digital torque wrench on the bolt of a steel flange", "Une clé dynamométrique numérique sur le boulon d'une bride en acier"),
            set: L("Setting of the wrench", "Réglage de la clé"),
            drawing: L("On the drawing", "Sur le dessin"),
            loose: L("Ten times too loose.", "Dix fois trop peu serré."),
            tight: L("Ten times too tight: the bolt would break.", "Dix fois trop serré : le boulon casserait."),
            same: L("The same moment, written in two units.", "Le même moment, écrit dans deux unités."),
          },
          right: L("48.6 N·m and 48,600 N·mm are the same moment.", "48,6 N·m et 48 600 N·mm sont le même moment."),
        },
        {
          kind: "number",
          q: L("This scale reads 1.75 kN. How many newtons is that?", "Ce peson affiche 1,75 kN. Combien de newtons cela fait-il ?"),
          p: L("A kilonewton is 1,000 newtons.", "Un kilonewton vaut 1 000 newtons."),
          unit: "N",
          value: 1750,
          slips: [
            [0.00175, L("You divided. A newton is smaller, so the number must grow.", "Vous avez divisé. Un newton est plus petit, donc le nombre doit grandir.")],
            [175, L("That is × 100. A kilonewton is 1,000 newtons.", "C'est × 100. Un kilonewton vaut 1 000 newtons.")],
            [17.17, L("The scale already shows a force. Do not use 9.81 here.", "Le peson affiche déjà une force. N'utilisez pas 9,81 ici.")],
          ],
          hint: L("Multiply by 1,000.", "Multipliez par 1 000."),
          right: L("1.75 × 1,000 = 1,750 N.", "1,75 × 1 000 = 1 750 N."),
        },
        {
          kind: "choice",
          q: L("Which one is exactly 1 MPa?", "Lequel vaut exactement 1 MPa ?"),
          p: L("MPa is the unit steel strengths are given in.", "Le MPa est l'unité dans laquelle on donne la résistance des aciers."),
          options: ["1 N/m²", "1 N/mm²", "1 kN/mm²"],
          answer: 1,
          wrong: [
            L("That is 1 pascal, a million times less.", "C'est 1 pascal, un million de fois moins."),
            "",
            L("That is a thousand times more.", "C'est mille fois plus."),
          ],
          right: L("Work in N and mm, and the answer is already in MPa.", "Travaillez en N et en mm : la réponse est déjà en MPa."),
        },
      ],
    }),

    "turning-force": () => ({
      can: L("You can find the moment of a force.", "Vous savez trouver le moment d'une force."),
      keep: {
        sum: "90 N × 320 mm",
        gives: L("28,800 N·mm", "28 800 N·mm"),
        says: L(
          "Force × distance from the pivot. Measure from the middle of the bolts.",
          "Force × distance au pivot. Mesurez depuis le centre des boulons.",
        ),
      },
      steps: [
        {
          kind: "model",
          model: "turn",
          q: L("The nut is stuck. Move the weight until it turns.", "L'écrou est bloqué. Déplacez le poids jusqu'à ce qu'il tourne."),
          p: L("15 kg pulls with 147 N, wherever you hang it.", "15 kg tirent avec 147 N, où que vous les accrochiez."),
          t: {
            alt: L("A spanner on a stuck nut, with a 15 kg weight hanging from it", "Une clé sur un écrou bloqué, avec un poids de 15 kg suspendu"),
            distance: L("Distance", "Distance"),
            mm: L("Distance: {n} mm", "Distance : {n} mm"),
            needs: L("The nut needs", "Il faut à l'écrou"),
            turns: L("The nut turns. The weight never changed.", "L'écrou tourne. Le poids n'a jamais changé."),
            stuck: L("The nut does not move.", "L'écrou ne bouge pas."),
          },
          right: L("Same weight, five times the distance, five times the moment.", "Même poids, cinq fois la distance, cinq fois le moment."),
        },
        {
          kind: "choice",
          q: L("Where do you start measuring the distance to the load?", "D'où mesurez-vous la distance jusqu'à la charge ?"),
          options: [
            L("A, the middle of the bolts", "A, le centre des boulons"),
            L("B, the face of the post", "B, la face du poteau"),
            L("C, the end of the plate", "C, le bout de la plaque"),
          ],
          answer: 0,
          wrong: [
            "",
            L("The post does not hold it. Look for what does.", "Ce n'est pas lui qui la tient. Cherchez ce qui la tient."),
            L("The load is at that end. You need the other one.", "La charge est de ce côté. Il faut l'autre bout."),
          ],
          right: L("The bolts hold the bracket, so it turns about them.", "Les boulons tiennent la console, donc elle tourne autour d'eux."),
        },
        {
          kind: "number",
          q: L("What moment does this sign put on its bolts?", "Quel moment cette enseigne exerce-t-elle sur ses boulons ?"),
          p: L("The sign weighs 90 N. Its middle is 320 mm from the bolts.", "L'enseigne pèse 90 N. Son milieu est à 320 mm des boulons."),
          unit: "N·mm",
          value: 28800,
          slips: [
            [28.8, L("That is in N·m. The answer here is in N·mm.", "C'est en N·m. Ici, la réponse est en N·mm.")],
            [282528, L("90 N is already a force. Do not use 9.81.", "90 N est déjà une force. N'utilisez pas 9,81.")],
            [410, L("You added them. Multiply the force by the distance.", "Vous avez additionné. Multipliez la force par la distance.")],
          ],
          hint: L("Multiply the force by the distance.", "Multipliez la force par la distance."),
          right: L("90 × 320 = 28,800 N·mm.", "90 × 320 = 28 800 N·mm."),
        },
      ],
    }),

    cantilever: () => ({
      can: L("You can find what the bolts must hold back.", "Vous savez trouver ce que les boulons doivent retenir."),
      keep: {
        sum: L("245.25 N × 440 mm", "245,25 N × 440 mm"),
        gives: L("107,910 N·mm", "107 910 N·mm"),
        says: L(
          "Load × distance. The moment is largest at the bolts, and nothing at the load.",
          "Charge × distance. Le moment est le plus grand aux boulons, et nul sous la charge.",
        ),
      },
      steps: [
        {
          kind: "model",
          model: "cantilever",
          q: L("Where does the plate work hardest?", "Où la plaque travaille-t-elle le plus ?"),
          p: L("Move along the plate and find the largest moment.", "Déplacez-vous le long de la plaque et trouvez le plus grand moment."),
          t: {
            alt: L("A steel plate bolted to a post, with 25 kg at its end", "Une plaque d'acier boulonnée à un poteau, avec 25 kg au bout"),
            distance: L("Distance from the bolts", "Distance aux boulons"),
            mm: L("{n} mm from the bolts", "À {n} mm des boulons"),
            bolts: L("At the bolts", "Aux boulons"),
            here: L("Moment in the plate here", "Moment dans la plaque ici"),
            atLoad: L("At the load, nothing bends the plate.", "Sous la charge, rien ne plie la plaque."),
            closer: L("Closer to the bolts, it works harder.", "Plus près des boulons, elle travaille plus."),
            red: L("Red is where the plate works hardest.", "Le rouge montre où la plaque travaille le plus."),
          },
          right: L(
            "At the bolts: 107,910 N·mm. That is the first place to check on a bracket.",
            "Aux boulons : 107 910 N·mm. C'est le premier endroit à vérifier sur une console.",
          ),
        },
        {
          kind: "choice",
          q: L("We take the post away. What was it doing for the plate?", "On enlève le poteau. Que faisait-il pour la plaque ?"),
          options: [
            L("Only pushing it up", "Seulement la pousser vers le haut"),
            L("Pushing it up, and stopping it from turning", "La pousser vers le haut, et l'empêcher de tourner"),
            L("Nothing, the load holds it", "Rien, la charge la tient"),
          ],
          answer: 1,
          wrong: [
            L("Then it would still swing down around the bolts.", "Alors elle basculerait encore autour des boulons."),
            "",
            L("The load pulls it down. Something must answer.", "La charge la tire vers le bas. Quelque chose doit répondre."),
          ],
          right: L(
            "245 N upwards, and a moment that turns it back. Two things, and only two.",
            "245 N vers le haut, et un moment qui la retient. Deux choses, et seulement deux.",
          ),
        },
        {
          kind: "number",
          q: L("What moment must these bolts hold back?", "Quel moment ces boulons doivent-ils retenir ?"),
          p: L(
            "A water tank of 28 kg hangs 520 mm from the bolts. Take g = 9.81 m/s².",
            "Un réservoir d'eau de 28 kg est suspendu à 520 mm des boulons. Prenez g = 9,81 m/s².",
          ),
          unit: "N·mm",
          value: 142833.6,
          slips: [
            [14560, L("28 is the mass. Multiply by 9.81 first to get the force.", "28 est la masse. Multipliez d'abord par 9,81 pour avoir la force.")],
            [71417, L("No half here. The whole load hangs at 520 mm.", "Pas de moitié ici. Toute la charge est à 520 mm.")],
            [274.68, L("That is the force. Now multiply by 520 mm.", "C'est la force. Multipliez maintenant par 520 mm.")],
            [142.83, L("That is in N·m. The answer here is in N·mm.", "C'est en N·m. Ici, la réponse est en N·mm.")],
          ],
          hint: L("First the force: 28 × 9.81. Then multiply by the distance.", "D'abord la force : 28 × 9,81. Puis multipliez par la distance."),
          right: L("28 × 9.81 × 520 = 142,834 N·mm.", "28 × 9,81 × 520 = 142 834 N·mm."),
        },
      ],
    }),

    stress: () => ({
      can: L("You can work out a stress.", "Vous savez calculer une contrainte."),
      keep: {
        sum: L("2,400 N ÷ (12 × 5) mm²", "2 400 N ÷ (12 × 5) mm²"),
        gives: "40 MPa",
        says: L("Force ÷ area. Half the steel means twice the stress.", "Force ÷ surface. Deux fois moins d'acier, deux fois plus de contrainte."),
      },
      steps: [
        {
          kind: "model",
          model: "area",
          q: L("Find the thinnest bar that does not go over 40 MPa.", "Trouvez la barre la plus mince qui ne dépasse pas 40 MPa."),
          p: L("The machine pulls with 2,400 N. The bar is 12 mm wide.", "La machine tire avec 2 400 N. La barre a 12 mm de large."),
          t: {
            alt: L("A flat steel bar pulled in a test machine", "Une barre plate en acier tirée dans une machine d'essai"),
            stress: L("Stress in the steel", "Contrainte dans l'acier"),
            limit: L("limit 40 MPa", "limite 40 MPa"),
            thickness: L("Thickness", "Épaisseur"),
            mm: L("Thickness: {n} mm", "Épaisseur : {n} mm"),
            area: L("Area", "Surface"),
            little: L("Too little steel for this pull.", "Pas assez d'acier pour cette traction."),
            enough: L("Just enough steel.", "Juste assez d'acier."),
            extra: L("It holds, but 5 mm is enough.", "Elle tient, mais 5 mm suffisent."),
          },
          right: L("60 mm² share the pull: 40 N on each square millimetre.", "60 mm² se partagent la traction : 40 N sur chaque millimètre carré."),
        },
        {
          kind: "choice",
          q: L(
            "Same steel, same pull, half the thickness. What happens to the stress?",
            "Même acier, même traction, moitié moins épais. Que devient la contrainte ?",
          ),
          options: [L("It halves", "Elle est divisée par deux"), L("It doubles", "Elle double"), L("It stays the same", "Elle ne change pas")],
          answer: 1,
          wrong: [
            L("Less steel cannot make it easier.", "Moins d'acier ne peut pas la soulager."),
            "",
            L("The steel is the same, but there is less of it to share the pull.", "L'acier est le même, mais il y en a moins pour partager la traction."),
          ],
          right: L(
            "Half the steel carries the same pull, so each part carries twice as much.",
            "Deux fois moins d'acier porte la même traction, donc chaque partie porte le double.",
          ),
        },
        {
          kind: "number",
          q: L("What is the stress in this bar?", "Quelle est la contrainte dans cette barre ?"),
          p: L("It is 10 mm wide and 6 mm thick, and it carries 1,500 N.", "Elle a 10 mm de large et 6 mm d'épaisseur, et elle porte 1 500 N."),
          unit: "MPa",
          value: 25,
          slips: [
            [93.75, L("You added 10 and 6. An area is a multiplication: 10 × 6.", "Vous avez additionné 10 et 6. Une surface se multiplie : 10 × 6.")],
            [150, L("You used the width only. The area is 10 × 6.", "Vous avez pris la largeur seule. La surface est 10 × 6.")],
            [250, L("You used the thickness only. The area is 10 × 6.", "Vous avez pris l'épaisseur seule. La surface est 10 × 6.")],
            [60, L("That is the area. Now divide the force by it.", "C'est la surface. Divisez maintenant la force par elle.")],
          ],
          hint: L("Divide the force by the area, 10 × 6.", "Divisez la force par la surface, 10 × 6."),
          right: L("1,500 ÷ (10 × 6) = 25 MPa.", "1 500 ÷ (10 × 6) = 25 MPa."),
        },
      ],
    }),

    allowable: () => ({
      can: L("You can choose a stress that is safe.", "Vous savez choisir une contrainte sûre."),
      keep: {
        sum: L("275 ÷ 2.5", "275 ÷ 2,5"),
        gives: "110 MPa",
        says: L(
          "Yield strength ÷ safety factor. This is the limit of your bracket.",
          "Limite d'élasticité ÷ coefficient de sécurité. C'est la limite de votre console.",
        ),
      },
      steps: [
        {
          kind: "model",
          model: "yield",
          q: L("Push the strip until it stays bent.", "Poussez la lame jusqu'à ce qu'elle reste pliée."),
          p: L(
            "Push, let go, and look. The strip is S275 steel, 2 mm thick.",
            "Poussez, lâchez, regardez. La lame est en acier S275, de 2 mm d'épaisseur.",
          ),
          t: {
            alt: L("A thin steel strip held in a clamp", "Une fine lame d'acier tenue dans une bride"),
            push: L("Push", "Poussée"),
            mm: L("Pushed down {n} mm", "Poussée de {n} mm"),
            go: L("Let go", "Lâcher"),
            fresh: L("Let go. The next push takes a new strip.", "Lâchée. La poussée suivante prend une lame neuve."),
            clamp: L("Stress at the clamp", "Contrainte à la bride"),
            yields: L("S275 steel yields at", "L'acier S275 cède à"),
            now: L("Now let go.", "Lâchez maintenant."),
            down: L("Push the strip down.", "Poussez la lame vers le bas."),
            reached: L("Stress reached", "Contrainte atteinte"),
            left: L("Left after letting go", "Reste après avoir lâché"),
            bent: L("The strip stays bent.", "La lame reste pliée."),
            straight: L("It springs back straight. Push further.", "Elle redevient droite. Poussez plus loin."),
          },
          right: L(
            "At 275 MPa this steel stops springing back fully. That is its yield strength.",
            "À 275 MPa, cet acier ne reprend plus toute sa forme. C'est sa limite d'élasticité.",
          ),
        },
        {
          kind: "choice",
          q: L("The steel holds 275 MPa. Why do we stop at 110?", "L'acier tient 275 MPa. Pourquoi s'arrêter à 110 ?"),
          options: [
            L("Steel gets weaker every day", "L'acier s'affaiblit chaque jour"),
            L("The real load and the real steel are never exact", "La vraie charge et le vrai acier ne sont jamais exacts"),
            L("It gives a thinner plate", "Cela donne une plaque plus mince"),
          ],
          answer: 1,
          wrong: [
            L("Steel that stays under its limit does not wear out by standing still.", "Un acier sous sa limite ne s'use pas en restant immobile."),
            "",
            L("It is the opposite: a lower limit gives a thicker plate.", "C'est le contraire : une limite plus basse donne une plaque plus épaisse."),
          ],
          right: L("The safety factor is the room left for what we do not know.", "Le coefficient de sécurité est la marge pour ce que l'on ne sait pas."),
        },
        {
          kind: "number",
          q: L("What stress do you allow in this lifting lug?", "Quelle contrainte admettez-vous dans cette oreille de levage ?"),
          p: L(
            "S275 steel yields at 275 MPa. In this exercise, the safety factor is 3.",
            "L'acier S275 cède à 275 MPa. Dans cet exercice, le coefficient de sécurité est 3.",
          ),
          unit: "MPa",
          value: 275 / 3,
          slips: [
            [825, L("You multiplied. That is above yield: the lug would bend.", "Vous avez multiplié. C'est au-dessus de la limite : l'oreille plierait.")],
            [110, L("That is with 2.5. Here the factor is 3.", "C'est avec 2,5. Ici, le coefficient est 3.")],
            [275, L("At 275 MPa it stays bent. Divide by the safety factor.", "À 275 MPa, elle reste pliée. Divisez par le coefficient de sécurité.")],
          ],
          hint: L("Divide the yield strength by the safety factor.", "Divisez la limite d'élasticité par le coefficient de sécurité."),
          right: L("275 ÷ 3 = 91.7 MPa.", "275 ÷ 3 = 91,7 MPa."),
        },
      ],
    }),
  };

  const lesson = lessons[id]();
  return {
    can: nb(lesson.can),
    keep: { sum: nb(lesson.keep.sum), gives: nb(lesson.keep.gives), says: nb(lesson.keep.says) },
    steps: typeset(lesson.steps),
  };
}
