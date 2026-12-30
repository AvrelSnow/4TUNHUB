import type { Locale } from "@/lib/i18n/config";
import { nb } from "./text";
import type { PlayLesson, PlayStep } from "./types";

/**
 * The lessons of the course: a working part to try, then two questions.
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

/** The lessons, in the order of the course. */
export const PLAY_IDS = ["kilogram", "units", "turning-force", "cantilever", "stress", "allowable", "bending", "section", "thickness", "sag", "limit", "datums", "export"] as const;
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

    bending: () => ({
      can: L("You can find the section modulus a plate needs.", "Vous savez trouver le module de flexion qu'il faut à une plaque."),
      keep: {
        sum: L("107,910 ÷ 110", "107 910 ÷ 110"),
        gives: "981 mm³",
        says: L(
          "Moment ÷ allowed stress gives the section modulus the plate needs.",
          "Le moment ÷ la contrainte admise donne le module de flexion qu'il faut à la plaque.",
        ),
      },
      steps: [
        {
          kind: "model",
          model: "edge",
          q: L("Find the height where the bent plate feels nothing.", "Trouvez la hauteur où la plaque fléchie ne sent rien."),
          p: L("This is the practice plate, cut at the bolts, with 25 kg on it.", "Voici la plaque d'exercice, coupée aux boulons, avec 25 kg au bout."),
          t: {
            alt: L("The cut end of the steel plate, 30 mm deep", "Le bout coupé de la plaque d'acier, haute de 30 mm"),
            height: L("Height in the plate", "Hauteur dans la plaque"),
            up: L("{n} mm above the middle", "{n} mm au-dessus du milieu"),
            down: L("{n} mm below the middle", "{n} mm au-dessous du milieu"),
            middle: L("In the middle", "Au milieu"),
            here: L("Stress at this height", "Contrainte à cette hauteur"),
            limit: L("the steel may carry 110 MPa", "l'acier peut porter 110 MPa"),
            edge: L("At the edge: 107,910 ÷ 1,200", "Au bord : 107 910 ÷ 1 200"),
            atEdge: L("The edges work hardest. They break first.", "Les bords travaillent le plus. Ils cassent en premier."),
            less: L("Closer to the middle, less stress.", "Plus près du milieu, moins de contrainte."),
            none: L("Nothing in the middle, everything at the two edges.", "Rien au milieu, tout aux deux bords."),
          },
          right: L("The middle carries nothing. So we check the edges.", "Le milieu ne porte rien. On vérifie donc les bords."),
        },
        {
          kind: "choice",
          q: L("The load pulls the end down. Which edge gets longer?", "La charge tire le bout vers le bas. Quel bord s'allonge ?"),
          options: [L("A, the top edge", "A, le bord du haut"), L("B, the bottom edge", "B, le bord du bas")],
          answer: 0,
          wrong: [
            "",
            L("Bend a ruler down at one end: its underside gets shorter.", "Pliez une règle vers le bas : son dessous raccourcit."),
          ],
          right: L(
            "The top is stretched and the bottom is squeezed, just as hard.",
            "Le haut est tendu et le bas est comprimé, aussi fort l'un que l'autre.",
          ),
        },
        {
          kind: "number",
          q: L("What section modulus does this shelf arm need?", "Quel module de flexion faut-il à ce bras d'étagère ?"),
          p: L(
            "The moment is 64,000 N·mm. The steel may carry 125 MPa.",
            "Le moment est de 64 000 N·mm. L'acier peut porter 125 MPa.",
          ),
          unit: "mm³",
          value: 512,
          slips: [
            [8000000, L("You multiplied. Divide the moment by the stress.", "Vous avez multiplié. Divisez le moment par la contrainte.")],
            [0.001953, L("That is upside down. The moment goes on top.", "C'est à l'envers. Le moment va en haut.")],
            [0.512, L("Keep the moment in N·mm, not in N·m.", "Gardez le moment en N·mm, pas en N·m.")],
          ],
          hint: L("Divide the moment by the stress the steel may carry.", "Divisez le moment par la contrainte que l'acier peut porter."),
          right: L("64,000 ÷ 125 = 512 mm³.", "64 000 ÷ 125 = 512 mm³."),
        },
      ],
    }),

    section: () => ({
      can: L("You can say why depth counts twice.", "Vous savez dire pourquoi la hauteur compte deux fois."),
      keep: {
        sum: "8 × 30² ÷ 6",
        gives: L("1,200 mm³", "1 200 mm³"),
        says: L("Thickness × depth × depth ÷ 6. The depth is multiplied by itself.", "Épaisseur × hauteur × hauteur ÷ 6. La hauteur se multiplie par elle-même."),
      },
      steps: [
        {
          kind: "model",
          model: "flat",
          q: L("The same plate, the same 25 kg. How should it stand?", "La même plaque, les mêmes 25 kg. Dans quel sens la poser ?"),
          p: L("Nothing changes but the direction.", "Rien ne change, sauf le sens."),
          t: {
            alt: L("A steel plate bolted to a post, with 25 kg hanging from its end", "Une plaque d'acier boulonnée à un poteau, avec 25 kg au bout"),
            set: L("How the plate stands", "Le sens de la plaque"),
            flat: L("Lying flat", "Posée à plat"),
            edge: L("On its edge", "Sur la tranche"),
            sizeFlat: L("8 mm deep, 30 mm wide", "Haute de 8 mm, large de 30 mm"),
            sizeEdge: L("30 mm deep, 8 mm thick", "Haute de 30 mm, épaisse de 8 mm"),
            drops: L("The end drops", "Le bout descend de"),
            stress: L("Stress at the bolts", "Contrainte aux boulons"),
            bent: L("Steel S275 yields at 275 MPa: this plate stays bent.", "L'acier S275 cède à 275 MPa : cette plaque reste pliée."),
            stiff: L("14 times stiffer, with the same steel.", "14 fois plus rigide, avec le même acier."),
          },
          right: L("You changed nothing but the direction. The steel is the same.", "Vous n'avez changé que le sens. L'acier est le même."),
        },
        {
          kind: "choice",
          q: L("The second plate is twice as deep. How many times stronger is it?", "La seconde plaque est deux fois plus haute. Combien de fois plus résistante ?"),
          options: [L("2 times", "2 fois"), L("4 times", "4 fois"), L("8 times", "8 fois")],
          answer: 1,
          wrong: [
            L("That would be true for the thickness. The depth does more.", "Ce serait vrai pour l'épaisseur. La hauteur fait plus."),
            "",
            L("That is how much stiffer it gets. Its strength grows less.", "C'est ce qu'elle gagne en rigidité. Sa résistance augmente moins."),
          ],
          right: L("The depth counts twice: 2 × 2 = 4.", "La hauteur compte deux fois : 2 × 2 = 4."),
        },
        {
          kind: "number",
          q: L("What is the section modulus of this plate?", "Quel est le module de flexion de cette plaque ?"),
          p: L("It stands 40 mm deep and is 6 mm thick.", "Elle a 40 mm de haut et 6 mm d'épaisseur."),
          unit: "mm³",
          value: 1600,
          slips: [
            [40, L("You used the depth once. It counts twice: 40 × 40.", "Vous avez compté la hauteur une fois. Elle compte deux fois : 40 × 40.")],
            [9600, L("Almost: you still have to divide by 6.", "Presque : il reste à diviser par 6.")],
            [240, L("That is the plate lying flat. Here the 40 mm stands up.", "C'est la plaque posée à plat. Ici, les 40 mm sont debout.")],
          ],
          hint: L("Take thickness × depth × depth, then divide by 6.", "Prenez épaisseur × hauteur × hauteur, puis divisez par 6."),
          right: L("6 × 40 × 40 ÷ 6 = 1,600 mm³.", "6 × 40 × 40 ÷ 6 = 1 600 mm³."),
        },
      ],
    }),

    thickness: () => ({
      can: L("You can choose a plate that a shop really sells.", "Vous savez choisir une plaque que l'on trouve vraiment."),
      keep: {
        sum: "6 × 981 ÷ 30²",
        gives: L("6.54 mm", "6,54 mm"),
        says: L("Then buy the next plate up that exists: 8 mm.", "Achetez ensuite la plaque du dessus qui existe : 8 mm."),
      },
      steps: [
        {
          kind: "model",
          model: "stock",
          q: L("Pull out the thinnest plate that is strong enough.", "Sortez la plaque la plus mince qui est assez résistante."),
          p: L("The practice bracket needs 981 mm³. All the plates are 30 mm deep.", "La console d'exercice a besoin de 981 mm³. Toutes les plaques ont 30 mm de haut."),
          t: {
            alt: L("Five steel plates of different thickness on a rack", "Cinq plaques d'acier d'épaisseurs différentes sur un râtelier"),
            set: L("Thickness of the plate", "Épaisseur de la plaque"),
            modulus: L("Section modulus", "Module de flexion"),
            limit: L("needs 981 mm³", "il faut 981 mm³"),
            needed: L("Needed", "Requis"),
            weak: L("Not enough: this plate is overloaded.", "Pas assez : cette plaque est surchargée."),
            heavy: L("Strong enough, but you pay for steel you do not need.", "Assez résistante, mais vous payez de l'acier en trop."),
            best: L("Strong enough, and the thinnest of the five.", "Assez résistante, et la plus mince des cinq."),
          },
          right: L("8 mm. The sum asks for 6.54 mm, and no shop sells that.", "8 mm. Le calcul demande 6,54 mm, et personne n'en vend."),
        },
        {
          kind: "choice",
          q: L("Another bracket needs 8.1 mm. Which plate do you buy?", "Une autre console a besoin de 8,1 mm. Quelle plaque achetez-vous ?"),
          options: ["8 mm", "10 mm", "12 mm"],
          answer: 1,
          wrong: [
            L("8 mm is less than 8.1 mm. Close is not enough.", "8 mm, c'est moins que 8,1 mm. Presque ne suffit pas."),
            "",
            L("It holds, but it is heavier and costs more. The safety is already counted.", "Elle tient, mais elle est plus lourde et plus chère. La sécurité est déjà comptée."),
          ],
          right: L("Always the next size up, never the nearest one.", "Toujours la taille du dessus, jamais la plus proche."),
        },
        {
          kind: "number",
          q: L("How thick must this plate be, exactly?", "Quelle épaisseur exacte faut-il à cette plaque ?"),
          p: L("It is 40 mm deep and needs a section modulus of 3,000 mm³.", "Elle a 40 mm de haut et il lui faut un module de flexion de 3 000 mm³."),
          unit: "mm",
          value: 11.25,
          slips: [
            [450, L("You divided by 40 once. Divide by 40 × 40.", "Vous avez divisé par 40 une fois. Divisez par 40 × 40.")],
            [1.875, L("You forgot the 6: start with 6 × 3,000.", "Vous avez oublié le 6 : commencez par 6 × 3 000.")],
            [12, L("12 mm is the plate you buy. The question asks for the exact thickness.", "12 mm est la plaque à acheter. On demande l'épaisseur exacte.")],
          ],
          hint: L("Take 6 × the section modulus, then divide by depth × depth.", "Prenez 6 × le module de flexion, puis divisez par hauteur × hauteur."),
          right: L("6 × 3,000 ÷ 40² = 11.25 mm. You would buy 12 mm.", "6 × 3 000 ÷ 40² = 11,25 mm. Vous achèteriez du 12 mm."),
        },
      ],
    }),

    sag: () => ({
      can: L("You can work out how far a bracket sags.", "Vous savez calculer de combien une console fléchit."),
      keep: {
        sum: "245 × 440³ ÷ (3 × E × I)",
        gives: L("1.84 mm", "1,84 mm"),
        says: L("Twice as long, eight times the sag. A stronger steel does not help.", "Deux fois plus long, huit fois plus de flèche. Un acier plus résistant n'y change rien."),
      },
      steps: [
        {
          kind: "model",
          model: "arm",
          q: L("Find the longest arm that sags less than 1 mm.", "Trouvez le bras le plus long qui fléchit de moins de 1 mm."),
          p: L("The gauge shows how far 25 kg pulls the end down.", "Le comparateur montre de combien 25 kg font descendre le bout."),
          t: {
            alt: L("The bracket with 25 kg on it and a digital gauge that measures how far it sags", "La console avec 25 kg et un comparateur numérique qui mesure sa flèche"),
            length: L("Length of the arm", "Longueur du bras"),
            mm: L("Length: {n} mm", "Longueur : {n} mm"),
            sag: L("Sag", "Flèche"),
            limit: L("Limit", "Limite"),
            counts: L("The length counts three times: {n} × {n} × {n}.", "La longueur compte trois fois : {n} × {n} × {n}."),
            stiff: L("Stiff enough. Could it be longer?", "Assez rigide. Peut-il être plus long ?"),
            best: L("Under 1 mm, and the longest of the six.", "Moins de 1 mm, et le plus long des six."),
          },
          right: L("350 mm sags 0.93 mm. Only 50 mm more and it passes 1 mm.", "À 350 mm, il fléchit de 0,93 mm. Avec 50 mm de plus, il dépasse 1 mm."),
        },
        {
          kind: "choice",
          q: L("The top arm is twice as long. How much more does it sag?", "Le bras du haut est deux fois plus long. Combien de fois plus fléchit-il ?"),
          p: L("The plate and the load are the same.", "La plaque et la charge sont les mêmes."),
          options: [L("2 times", "2 fois"), L("4 times", "4 fois"), L("8 times", "8 fois")],
          answer: 2,
          wrong: [
            L("The moment doubles, but the plate also bends over twice the length.", "Le moment double, mais la plaque fléchit aussi sur deux fois la longueur."),
            L("Almost. The end is also twice as far, so it swings down further.", "Presque. Le bout est aussi deux fois plus loin, donc il descend encore plus."),
            "",
          ],
          right: L("The length counts three times: 2 × 2 × 2 = 8.", "La longueur compte trois fois : 2 × 2 × 2 = 8."),
        },
        {
          kind: "number",
          q: L("The hoist pulls with 300 N. How far does the end drop?", "Le palan tire avec 300 N. De combien le bout descend-il ?"),
          p: L(
            "Force × length³ ÷ (3 × E × I), with E = 210,000 MPa and I = 42,667 mm⁴.",
            "Force × longueur³ ÷ (3 × E × I), avec E = 210 000 MPa et I = 42 667 mm⁴.",
          ),
          unit: "mm",
          value: 0.7143,
          slips: [
            [714.3, L("E is 210,000 MPa here, not 210.", "Ici, E vaut 210 000 MPa, pas 210.")],
            [2.143, L("You forgot the 3 under the line.", "Vous avez oublié le 3 sous la barre.")],
            [0.001786, L("The length counts three times: 400 × 400 × 400.", "La longueur compte trois fois : 400 × 400 × 400.")],
          ],
          hint: L("Work out 300 × 400 × 400 × 400 first, then divide by 3 × 210,000 × 42,667.", "Calculez d'abord 300 × 400 × 400 × 400, puis divisez par 3 × 210 000 × 42 667."),
          right: L("The end drops 0.71 mm.", "Le bout descend de 0,71 mm."),
        },
      ],
    }),

    limit: () => ({
      can: L("You can choose a plate that is strong and stiff enough.", "Vous savez choisir une plaque assez résistante et assez rigide."),
      keep: {
        sum: "440 ÷ 300",
        gives: L("1.47 mm", "1,47 mm"),
        says: L("Length ÷ 300 is the most this bracket may sag. The plate must pass both checks.", "Longueur ÷ 300 est la plus grande flèche admise ici. La plaque doit passer les deux contrôles."),
      },
      steps: [
        {
          kind: "model",
          model: "both",
          q: L("Find the thinnest plate that passes both checks.", "Trouvez la plaque la plus mince qui passe les deux contrôles."),
          p: L("Strong: at most 110 MPa. Stiff: at most 1.467 mm of sag.", "Résistante : au plus 110 MPa. Rigide : au plus 1,467 mm de flèche."),
          t: {
            alt: L("The bracket with 25 kg on it and a digital gauge that measures how far it sags", "La console avec 25 kg et un comparateur numérique qui mesure sa flèche"),
            set: L("Thickness of the plate", "Épaisseur de la plaque"),
            strong: L("Strong: stress", "Résistance : contrainte"),
            stiff: L("Stiff: sag", "Rigidité : flèche"),
            weak: L("Too weak, and it sags too much.", "Trop faible, et elle fléchit trop."),
            soft: L("Strong enough, but it still sags too much.", "Assez résistante, mais elle fléchit encore trop."),
            hair: L("Over the limit by a hair is still over.", "Un cheveu de trop, c'est encore trop."),
            best: L("Both checks pass, with the thinnest plate that can.", "Les deux contrôles passent, avec la plaque la plus mince possible."),
            heavy: L("Both checks pass, but the plate is heavier than it must be.", "Les deux contrôles passent, mais la plaque est plus lourde qu'il ne faut."),
          },
          right: L("12 mm. Strength asked for 8 mm, but stiffness decides.", "12 mm. La résistance demandait 8 mm, mais c'est la rigidité qui décide."),
        },
        {
          kind: "choice",
          q: L("For another bracket, strength asks for 8 mm and stiffness for 12 mm. Which plate do you fit?", "Pour une autre console, la résistance demande 8 mm et la rigidité 12 mm. Quelle plaque montez-vous ?"),
          options: ["8 mm", L("10 mm, in between", "10 mm, entre les deux"), "12 mm"],
          answer: 2,
          wrong: [
            L("It holds the load, but it sags too much.", "Elle porte la charge, mais elle fléchit trop."),
            L("There is no halfway: it still sags too much.", "Il n'y a pas de milieu : elle fléchit encore trop."),
            "",
          ],
          right: L("The plate must pass both checks, so the thicker one wins.", "La plaque doit passer les deux contrôles : la plus épaisse gagne."),
        },
        {
          kind: "number",
          q: L("This arm is 450 mm long. How far may its end sag?", "Ce bras mesure 450 mm. De combien son bout peut-il descendre ?"),
          p: L("The rule for this bracket is length ÷ 300.", "La règle pour cette console est longueur ÷ 300."),
          unit: "mm",
          value: 1.5,
          slips: [
            [135000, L("You multiplied. Divide the length by 300.", "Vous avez multiplié. Divisez la longueur par 300.")],
            [0.6667, L("That is upside down. The length goes on top.", "C'est à l'envers. La longueur va en haut.")],
          ],
          hint: L("Divide the length by 300.", "Divisez la longueur par 300."),
          right: L("450 ÷ 300 = 1.5 mm.", "450 ÷ 300 = 1,5 mm."),
        },
      ],
    }),

    datums: () => ({
      can: L("You can say where a dimension starts.", "Vous savez dire d'où part une cote."),
      keep: {
        sum: "440 − 80 ÷ 2",
        gives: "400 mm",
        says: L("Every dimension starts somewhere. Here, 440 mm starts in the middle of the four bolts.", "Chaque cote part de quelque part. Ici, 440 mm partent du milieu des quatre boulons."),
      },
      steps: [
        {
          kind: "model",
          model: "start",
          q: L("The drawing says 440 mm to the load hole. From where?", "Le dessin indique 440 mm jusqu'au trou de charge. Depuis où ?"),
          p: L("Try the three places. The four holes on the left are for the bolts.", "Essayez les trois endroits. Les quatre trous à gauche sont pour les boulons."),
          t: {
            alt: L("A steel plate with four bolt holes on the left and one load hole on the right", "Une plaque d'acier avec quatre trous de boulons à gauche et un trou de charge à droite"),
            set: L("Where the measure starts", "D'où part la mesure"),
            end: L("The end", "Le bout"),
            near: L("The nearest holes", "Les trous les plus proches"),
            middle: L("The middle of the four", "Le milieu des quatre"),
            measured: L("You measure", "Vous mesurez"),
            drawing: L("On the drawing", "Sur le dessin"),
            long: L("Too long. Another workshop could cut this end differently.", "Trop long. Un autre atelier peut couper ce bout autrement."),
            short: L("Too short. The bracket does not turn about these two.", "Trop court. La console ne tourne pas autour de ces deux-là."),
            same: L("The bracket turns about this point, so the arm is measured from it.", "La console tourne autour de ce point : le bras se mesure d'ici."),
          },
          right: L("The middle of the four bolts. On a drawing, this start is called a datum.", "Le milieu des quatre boulons. Sur un dessin, ce départ s'appelle une référence."),
        },
        {
          kind: "choice",
          q: L("Which view shows how thick the plate is?", "Quelle vue montre l'épaisseur de la plaque ?"),
          options: [L("A, the front view", "A, la vue de face"), L("B, the edge view", "B, la vue de la tranche")],
          answer: 1,
          wrong: [
            L("From the front you see the length, the depth and the holes, never the thickness.", "De face, on voit la longueur, la hauteur et les trous, jamais l'épaisseur."),
            "",
          ],
          right: L("The edge view. A drawing needs both to be complete.", "La vue de la tranche. Il faut les deux pour un dessin complet."),
        },
        {
          kind: "number",
          q: L("How far is the load hole from the nearest bolt holes?", "À quelle distance des trous de boulons les plus proches est le trou de charge ?"),
          p: L("It is 440 mm from the middle of the four. The two columns are 80 mm apart.", "Il est à 440 mm du milieu des quatre. Les deux colonnes sont à 80 mm l'une de l'autre."),
          unit: "mm",
          value: 400,
          slips: [
            [360, L("You took off all 80. The middle is only 40 mm from the near holes.", "Vous avez retiré les 80. Le milieu n'est qu'à 40 mm des trous proches.")],
            [480, L("The near holes are closer to the load, not further.", "Les trous proches sont plus près de la charge, pas plus loin.")],
          ],
          hint: L("Take half of 80 off 440.", "Retirez la moitié de 80 à 440."),
          right: L("440 − 40 = 400 mm.", "440 − 40 = 400 mm."),
        },
      ],
    }),

    export: () => ({
      can: L("You can send a file that a workshop can use.", "Vous savez envoyer un fichier qu'un atelier peut utiliser."),
      keep: {
        sum: L("1 inch", "1 pouce"),
        gives: L("25.4 mm", "25,4 mm"),
        says: L("Model in millimetres. Send one part, as a STEP file.", "Modélisez en millimètres. Envoyez une seule pièce, en fichier STEP."),
      },
      steps: [
        {
          kind: "model",
          model: "file",
          q: L("Your plate came back far too small. Choose the right unit.", "Votre plaque revient beaucoup trop petite. Choisissez la bonne unité."),
          p: L("This workshop reads every number as millimetres.", "Cet atelier lit tous les nombres en millimètres."),
          t: {
            alt: L("The part the workshop made, beside a 500 mm steel rule", "La pièce faite par l'atelier, à côté d'une règle en acier de 500 mm"),
            set: L("Unit of your model", "Unité de votre modèle"),
            mm: L("Millimetres", "Millimètres"),
            cm: L("Centimetres", "Centimètres"),
            in: L("Inches", "Pouces"),
            file: L("In your file", "Dans votre fichier"),
            made: L("The workshop makes", "L'atelier fait"),
            small: L("{n} times too small.", "{n} fois trop petit."),
            same: L("The part has its true size.", "La pièce a sa vraie taille."),
          },
          right: L("Set the model to millimetres before you draw, and check again before you send it.", "Réglez le modèle en millimètres avant de dessiner, et vérifiez encore avant l'envoi."),
        },
        {
          kind: "choice",
          q: L("The workshop must cut the plate. What do you send?", "L'atelier doit découper la plaque. Qu'envoyez-vous ?"),
          options: [
            L("The whole bracket, with its post and bolts", "Toute la console, avec le poteau et les boulons"),
            L("The plate alone, as a STEP file", "La plaque seule, en fichier STEP"),
            L("A photo of the drawing", "Une photo du dessin"),
          ],
          answer: 1,
          wrong: [
            L("Then the workshop must guess which part to cut.", "L'atelier doit alors deviner quelle pièce découper."),
            "",
            L("A machine cannot measure a photo. It needs the solid part.", "Une machine ne peut pas mesurer une photo. Il lui faut la pièce en volume."),
          ],
          right: L("One part, one solid. Nearly every CAD program can read a STEP file.", "Une pièce, un volume. Presque tous les logiciels de CAO lisent un fichier STEP."),
        },
        {
          kind: "number",
          q: L("The caliper reads 0.500 inch. How many millimetres is that?", "Le pied à coulisse affiche 0,500 pouce. Combien de millimètres cela fait-il ?"),
          p: L("One inch is 25.4 mm.", "Un pouce vaut 25,4 mm."),
          unit: "mm",
          value: 12.7,
          slips: [
            [0.019685, L("You divided. A millimetre is smaller, so the number must grow.", "Vous avez divisé. Un millimètre est plus petit, donc le nombre doit grandir.")],
            [5, L("That is × 10, for centimetres. One inch is 25.4 mm.", "C'est × 10, pour des centimètres. Un pouce vaut 25,4 mm.")],
            [25.4, L("That is one whole inch. Here you have half of it.", "C'est un pouce entier. Ici, vous en avez la moitié.")],
          ],
          hint: L("Multiply by 25.4.", "Multipliez par 25,4."),
          right: L("0.500 × 25.4 = 12.7 mm.", "0,500 × 25,4 = 12,7 mm."),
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
