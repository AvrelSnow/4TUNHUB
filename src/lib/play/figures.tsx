import { DimH, DimV, Display, Figure, Lines, Pointer, Tag } from "@/components/play/draw";
import type { Locale } from "@/lib/i18n/config";
import type { PlayId } from "./lessons";
import { SHOTS } from "./shots";

/**
 * The part each question of a lesson is about, with its dimensions, by the
 * place of the question in the lesson. Drawn on the server. The first step of
 * a lesson is a working model and draws itself.
 */

const { br5, sign, free, tank, pair, tie } = SHOTS;

// Where the bolts and the face of the post are on the bracket.
const boltY = br5.bolt[1] + 1.5;
const postX = br5.bolt[0] + (br5.arm[0] - br5.bolt[0]) * 0.1;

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
  };
  return figures[id]();
}
