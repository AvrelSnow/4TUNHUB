import { DimH, DimV, Lines, Pointer, Tag } from "@/components/play/draw";
import { Display, Figure } from "@/components/play/Figure";
import type { Locale } from "@/lib/i18n/config";
import type { PlayId } from "./lessons";
import { SHOTS, type Point } from "./shots";

/**
 * The part each question of a lesson is about, with its dimensions, by the
 * place of the question in the lesson. Drawn on the server. The first step of
 * a lesson is a working model and draws itself.
 */

const { br5, sign, free, tank, pair, tie, two, six, st0, t11, duo, hoist, sg450, views, lay } = SHOTS;

// Where the bolts and the face of the post are on the bracket.
const boltY = br5.bolt[1] + 1.5;
const postX = br5.bolt[0] + (br5.arm[0] - br5.bolt[0]) * 0.1;

/** The face of the post, where an arm of `mm` starts: 50 mm after the middle of its bolts. */
const face = (bolts: Point, load: Point, mm: number): Point => [
  bolts[0] + ((load[0] - bolts[0]) * 50) / (mm + 50),
  bolts[1] + ((load[1] - bolts[1]) * 50) / (mm + 50),
];

export function playFigures(id: PlayId, locale: Locale): React.ReactNode[] {
  const L = (en: string, fr: string) => (locale === "fr" ? fr : en);

  const figures: Record<PlayId, () => React.ReactNode[]> = {
    kilogram: () => [
      null,
      <Figure key="1" name="motor" size="scale" alt={L("A motor on a crane scale", "Un moteur sur un peson de grue")}>
        <Display on="motor">177 N</Display>
      </Figure>,
      <Figure key="2" name="motor50" size="scale" alt={L("A motor on a crane scale", "Un moteur sur un peson de grue")}>
        <Display on="motor50">? N</Display>
      </Figure>,
    ],
    units: () => [
      null,
      <Figure key="1" name="cell" size="scale" alt={L("A steel block on a crane scale", "Un bloc d'acier sur un peson de grue")}>
        <Display on="cell">{L("1.75 kN", "1,75 kN")}</Display>
      </Figure>,
      <Figure key="2" name="tie" alt={L("The cut end of a steel bar", "Le bout coupé d'une barre d'acier")} />,
    ],
    "turning-force": () => [
      null,
      <Figure key="1" name="br5" alt={L("The wall bracket, with three places marked A, B and C", "La console murale, avec trois endroits marqués A, B et C")}>
        <Pointer from={[br5.bolt[0] - 3, boltY - 14]} to={[br5.bolt[0], boltY]}>
          A
        </Pointer>
        <Pointer from={[postX + 7, boltY + 15]} to={[postX, boltY + 3]}>
          B
        </Pointer>
        <Pointer from={[br5.tip[0] + 2, br5.tip[1] - 14]} to={[br5.tip[0], br5.tip[1] - 2]}>
          C
        </Pointer>
      </Figure>,
      <Figure key="2" name="sign" alt={L("A garage sign hanging from a steel arm", "Une enseigne de garage suspendue à un bras d'acier")}>
        <DimH a={sign.a} b={sign.b} off={-3} tone="amber" nudge={-1}>
          320 mm
        </DimH>
        <Tag at={[sign.g[0], sign.g[1] + 7]}>90 N</Tag>
      </Figure>,
    ],
    cantilever: () => [
      null,
      <Figure key="1" name="free" alt={L("The plate alone, with its load and no post", "La plaque seule, avec sa charge et sans poteau")}>
        <Lines tone="amber" d={[[[free.root[0], free.root[1] - 12], [free.root[0], free.root[1] - 3]]]} />
        <Tag at={[free.root[0], free.root[1] - 14]} tone="amber">
          ?
        </Tag>
        <Tag at={[free.w[0] - 17, free.w[1] + 4]}>245 N</Tag>
      </Figure>,
      <Figure key="2" name="tank" alt={L("A water tank hanging from a steel arm", "Un réservoir d'eau suspendu à un bras d'acier")}>
        <DimH a={tank.a} b={tank.b} off={-3} tone="amber">
          520 mm
        </DimH>
      </Figure>,
    ],
    stress: () => [
      null,
      <Figure
        key="1"
        name="pair"
        alt={L("Two steel bars in a test machine, one half as thick as the other", "Deux barres d'acier dans une machine d'essai, l'une moitié moins épaisse que l'autre")}
      >
        <Tag at={[pair.m[0] - 13, pair.m[1]]}>6 mm</Tag>
        <Tag at={[pair.br[0] + 11, pair.br[1]]} tone="amber">
          3 mm
        </Tag>
      </Figure>,
      <Figure key="2" name="tie" alt={L("The cut end of a steel bar", "Le bout coupé d'une barre d'acier")}>
        <DimV a={tie.tl} b={tie.bl} off={-4}>
          6 mm
        </DimV>
        <DimH a={tie.bl} b={tie.br} off={5}>
          10 mm
        </DimH>
      </Figure>,
    ],
    allowable: () => [
      null,
      <Figure key="1" name="br5" alt={L("The finished wall bracket", "La console murale terminée")}>
        <Pointer from={[br5.root[0] + 15, br5.root[1] - 9]} to={[br5.bolt[0] + 7, br5.mid[1] + 0.5]}>
          110 MPa
        </Pointer>
      </Figure>,
      <Figure key="2" name="lug" alt={L("A steel lifting lug with its shackle", "Une oreille de levage en acier avec sa manille")} />,
    ],
    bending: () => [
      null,
      <Figure key="1" name="br5" alt={L("The wall bracket, with its top edge marked A and its bottom edge marked B", "La console murale, avec le bord du haut marqué A et le bord du bas marqué B")}>
        <Pointer from={[br5.mid[0] - 8, br5.mid[1] - 14]} to={[br5.mid[0] - 8, br5.mid[1] - 1]}>
          A
        </Pointer>
        <Pointer from={[br5.midb[0] - 8, br5.midb[1] + 14]} to={[br5.midb[0] - 8, br5.midb[1]]}>
          B
        </Pointer>
      </Figure>,
      <Figure key="2" name="shelf" alt={L("A workshop shelf on two steel arms, with a toolbox on it", "Une étagère d'atelier sur deux bras d'acier, avec une boîte à outils")} />,
    ],
    section: () => [
      null,
      <Figure key="1" name="two" alt={L("Two steel plates of the same thickness, one twice as deep as the other", "Deux plaques d'acier de même épaisseur, l'une deux fois plus haute que l'autre")}>
        <DimV a={two.tl} b={two.bl} off={-5}>
          30 mm
        </DimV>
        <DimV a={two.btl} b={two.bbl} off={-5} tone="amber">
          60 mm
        </DimV>
      </Figure>,
      <Figure key="2" name="six" alt={L("The cut end of a steel plate", "Le bout coupé d'une plaque d'acier")}>
        <DimV a={six.tl} b={six.bl} off={-6}>
          40 mm
        </DimV>
        <DimH a={six.bl} b={six.br} off={5}>
          6 mm
        </DimH>
      </Figure>,
    ],
    thickness: () => [
      null,
      <Figure key="1" name="st0" alt={L("Steel plates of 6, 8, 10, 12 and 15 mm on a rack", "Des plaques d'acier de 6, 8, 10, 12 et 15 mm sur un râtelier")}>
        {([6, 8, 10, 12, 15] as const).map((mm) => (
          <Tag key={mm} at={[st0[`p${mm}`][0], st0[`p${mm}`][1] - 6]}>
            {mm}
          </Tag>
        ))}
      </Figure>,
      <Figure key="2" name="t11" alt={L("The cut end of a steel plate", "Le bout coupé d'une plaque d'acier")}>
        <DimV a={t11.tl} b={t11.bl} off={-6}>
          40 mm
        </DimV>
        <DimH a={t11.bl} b={t11.br} off={5} tone="amber">
          ?
        </DimH>
      </Figure>,
    ],
    sag: () => [
      null,
      <Figure key="1" name="duo" alt={L("Two steel arms on one post with the same load, the top one twice as long", "Deux bras d'acier sur un poteau avec la même charge, celui du haut deux fois plus long")}>
        <DimH a={duo.ar} b={duo.al} off={-4} tone="amber">
          440 mm
        </DimH>
        <DimH a={duo.br} b={duo.bl} off={-4}>
          220 mm
        </DimH>
      </Figure>,
      <Figure key="2" name="hoist" alt={L("A small chain hoist hanging from a steel arm", "Un petit palan à chaîne suspendu à un bras d'acier")}>
        <DimH a={face(hoist.a, hoist.b, 400)} b={hoist.b} off={-5} tone="amber">
          400 mm
        </DimH>
      </Figure>,
    ],
    limit: () => [
      null,
      <Figure key="1" name="br5" alt={L("The finished wall bracket", "La console murale terminée")} />,
      <Figure key="2" name="sg450" alt={L("A steel arm with its load, and a gauge that measures how far it sags", "Un bras d'acier avec sa charge, et un comparateur qui mesure sa flèche")}>
        <Display on="sg450">?</Display>
        <DimH a={face(sg450.root, sg450.load, 450)} b={sg450.load} off={9} tone="amber">
          450 mm
        </DimH>
      </Figure>,
    ],
    datums: () => [
      null,
      <Figure key="1" name="views" alt={L("The same plate seen from the front, marked A, and from its edge, marked B", "La même plaque vue de face, marquée A, et par la tranche, marquée B")}>
        <Tag at={[views.a[0] - 7, views.a[1]]}>A</Tag>
        <Tag at={[views.b[0] - 7, views.b[1]]}>B</Tag>
      </Figure>,
      <Figure key="2" name="lay" alt={L("A steel plate with four bolt holes on the left and one load hole on the right", "Une plaque d'acier avec quatre trous de boulons à gauche et un trou de charge à droite")}>
        <DimH a={lay.farb} b={lay.nearb} off={9} tone="amber">
          80 mm
        </DimH>
        <DimH a={lay.neare} b={lay.loade} off={-9} tone="amber">
          ?
        </DimH>
      </Figure>,
    ],
    export: () => [
      null,
      <Figure key="1" name="br5" alt={L("The whole bracket: the plate, its post, its bolts and its load", "Toute la console : la plaque, son poteau, ses boulons et sa charge")} />,
      <Figure key="2" name="cal" alt={L("A digital caliper closed on a steel plate", "Un pied à coulisse numérique fermé sur une plaque d'acier")}>
        <Display on="cal">{L("0.500 in", "0,500 in")}</Display>
      </Figure>,
    ],
  };
  return figures[id]();
}
