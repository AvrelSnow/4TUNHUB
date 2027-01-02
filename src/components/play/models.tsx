"use client";

import { useEffect, useState, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n/config";
import { fmt } from "@/lib/fmt";
import { SHOTS, type Point, type ShotName } from "@/lib/play/shots";
import { dec } from "@/lib/play/text";
import { DimH, DimV, Lines, Pointer, Tag } from "./draw";
import { Display } from "./Figure";
import { Picture as Renders } from "./Picture";

/**
 * The working models of the lessons: change one thing, and the part and its
 * numbers answer. Each calls `onWin` when the learner has found what the
 * question asks; the lesson counts only the first time.
 *
 * The parts are renders at true size. The practice bracket is the one of the
 * course: 25 kg at 440 mm, a 30 x 8 mm plate, S275 steel.
 */

export const G = 9.81;

export type ModelName = "scale" | "torque" | "turn" | "cantilever" | "area" | "yield" | "edge" | "flat" | "stock" | "arm" | "both" | "start" | "file";

/** The renders of a part, at the size the table gives for the first. */
const Picture = (p: Omit<ComponentProps<typeof Renders>, "wh">) => <Renders wh={SHOTS[p.names[0]].wh} {...p} />;

type Row = [label: string, value?: string, tone?: "ok" | "no" | ""];

export type ModelProps = {
  lang: Locale;
  /** The model's words, in the reader's language (lib/play/lessons.tsx). */
  t: Record<string, string>;
  onWin: () => void;
  /** Places the part and its controls, and what the numbers say. */
  children: (panel: ReactNode, working: ReactNode) => ReactNode;
};

const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

/** Calls `then` once `held` has been true for `ms`: passing over the answer is not finding it. */
function useHeld(held: boolean, ms: number, then: () => void) {
  useEffect(() => {
    if (!held) return;
    const id = setTimeout(then, ms);
    return () => clearTimeout(id);
    // `then` is a new function on every render; only `held` starts the wait.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [held, ms]);
}

/** `target`, reached in a short count, as the display of a scale settles. */
function useCount(target: number) {
  const [now, setNow] = useState(target);
  useEffect(() => {
    let id = 0;
    let from: number | null = null;
    const t0 = performance.now();
    const ms = reduced() ? 1 : 420;
    const step = (t: number) => {
      const q = Math.min(1, Math.max(0, (t - t0) / ms));
      setNow((v) => {
        from ??= v;
        return from + (target - from) * (1 - (1 - q) ** 4);
      });
      if (q < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [target]);
  return now;
}

const Working = ({ rows }: { rows: Row[] }) => (
  <div className="working">
    {rows.map(([label, value, tone], i) =>
      value === undefined ? (
        <p key={i}>{label}</p>
      ) : (
        <div key={i} className={tone ? `is-${tone}` : undefined}>
          <span>{label}</span>
          <b>{value}</b>
        </div>
      ),
    )}
  </div>
);

function Slider({ label, says, value, min, max, step, set }: { label: string; says: string; value: number; min: number; max: number; step: number; set: (v: number) => void }) {
  return (
    <label className="slider">
      <span>{says}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        aria-valuetext={says}
        style={{ "--p": (value - min) / (max - min) } as CSSProperties}
        onChange={(e) => set(Number(e.target.value))}
      />
    </label>
  );
}

function Meter({ label, value, part, limit, bad, note }: { label: string; value: string; part: number; limit?: number; bad?: boolean; note?: string }) {
  return (
    <p className="gauge">
      <span>{label}</span>
      <b>{value}</b>
      <i aria-hidden="true">
        <em style={{ width: `${part * 100}%` }} className={bad ? "is-bad" : undefined} />
        {limit !== undefined && <u style={{ left: `${limit * 100}%` }} />}
      </i>
      {note && <small>{note}</small>}
    </p>
  );
}

/** One size out of a few, in millimetres. */
const Choices = ({ label, options, now, pick }: { label: string; options: number[]; now: number; pick: (v: number) => void }) => (
  <div className="choose" role="group" aria-label={label}>
    {options.map((v) => (
      <button key={v} type="button" aria-pressed={v === now} onClick={() => pick(v)}>
        {v} mm
      </button>
    ))}
  </div>
);

const nameOf = (s: string) => s as ShotName;

/** Cast iron discs on a crane scale: a mass goes in, a pull comes out. */
const DISCS = ["w1", "w2", "w3", "w4", "w5", "w6"] as const;
function Scale({ lang, t, onWin, children }: ModelProps) {
  const [kg, setKg] = useState(5);
  const pull = useCount(kg * G);
  useHeld(kg === 25, 450, onWin);
  return children(
    <>
      <Picture names={DISCS} on={nameOf(`w${kg / 5}`)} alt={t.alt} size="scale">
        <Display on="w1">{dec(pull, lang)} N</Display>
      </Picture>
      <Slider label={t.mass} says={fmt(t.kg, { n: kg })} value={kg} min={5} max={30} step={5} set={setKg} />
    </>,
    <Working
      rows={[
        [`${kg} × ${dec(G, lang, 2)}`, `${dec(kg * G, lang)} N`, kg === 25 ? "ok" : ""],
        [t.goal, "245 N"],
      ]}
    />,
  );
}

/** One moment, two units: the wrench reads N·m, the drawing says N·mm. */
const SETTINGS = [4.86, 48.6, 486];
function Torque({ lang, t, onWin, children }: ModelProps) {
  const [k, setK] = useState(0);
  const nm = (v: number) => dec(v, lang, v < 10 ? 2 : v < 100 ? 1 : 0);
  return children(
    <>
      <Picture names={["torq"]} on="torq" alt={t.alt}>
        <Display on="torq">{nm(SETTINGS[k])} N·m</Display>
      </Picture>
      <div className="choose" role="group" aria-label={t.set}>
        {SETTINGS.map((v, i) => (
          <button
            key={v}
            type="button"
            aria-pressed={i === k}
            onClick={() => {
              setK(i);
              if (i === 1) onWin();
            }}
          >
            {nm(v)} N·m
          </button>
        ))}
      </div>
    </>,
    <Working
      rows={[
        [`${nm(SETTINGS[k])} N·m × ${dec(1000, lang)}`, `${dec(Math.round(SETTINGS[k] * 1000), lang)} N·mm`, k === 1 ? "ok" : ""],
        [t.drawing, `${dec(48600, lang)} N·mm`],
        [[t.loose, t.same, t.tight][k]],
      ]}
    />,
  );
}

/** A stuck nut: the weight stays, only the distance changes. */
const SPANNER = ["tq1", "tq2", "tq3", "tq4", "tq5", "tq6"] as const;
const NUT = 35000;
function Turn({ lang, t, onWin, children }: ModelProps) {
  const [mm, setMm] = useState(50);
  const [turned, setTurned] = useState(false);
  const force = 15 * G;
  const moment = force * mm;
  const free = moment >= NUT;
  useHeld(free, 450, () => {
    setTurned(true);
    onWin();
  });
  const now = nameOf(`tq${mm / 50}`) as "tq1";
  return children(
    <>
      <Picture names={SPANNER} on={turned ? "tq6" : now} alt={t.alt} size="wide">
        {!turned && (
          <DimH a={SHOTS[now].c} b={SHOTS[now].p} off={-12} tone="amber">
            {mm} mm
          </DimH>
        )}
      </Picture>
      <Slider
        label={t.distance}
        says={fmt(t.mm, { n: mm })}
        value={mm}
        min={50}
        max={250}
        step={50}
        set={(v) => {
          setTurned(false);
          setMm(v);
        }}
      />
    </>,
    <Working
      rows={[
        [`${dec(force, lang, 2)} × ${mm}`, `${dec(Math.round(moment), lang)} N·mm`, free ? "ok" : ""],
        [t.needs, `${dec(NUT, lang)} N·mm`],
        [free ? t.turns : t.stuck],
      ]}
    />,
  );
}

/** The moment along the plate: only what hangs beyond the cut pulls on it. */
const ARM = 440;
function Cantilever({ lang, t, onWin, children }: ModelProps) {
  const [x, setX] = useState(ARM);
  const [red, setRed] = useState(false);
  const force = 25 * G;
  const moment = force * (ARM - x);
  useHeld(x === 0, 400, () => {
    setRed(true);
    onWin();
  });
  const { root, rootb, load, loadb } = SHOTS.cant;
  const u = x / ARM;
  const between = (a: Point, b: Point): Point => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  const top = between(root, load);
  const bottom = between(rootb, loadb);
  return children(
    <>
      <Picture names={["br4", "cant"]} on={red && x === 0 ? "cant" : "br4"} alt={t.alt}>
        <Lines tone="amber" d={[[[top[0], top[1] - 6], [bottom[0], bottom[1] + 4]]]} />
        <Tag at={[top[0] + (x ? 0 : 5), top[1] - 10]} tone="amber">
          {dec(moment / 1000, lang)} N·m
        </Tag>
      </Picture>
      <Meter label={t.here} value={`${dec(moment, lang)} N·mm`} part={(ARM - x) / ARM} />
      <Slider label={t.distance} says={x ? fmt(t.mm, { n: x }) : t.bolts} value={x} min={0} max={ARM} step={40} set={setX} />
    </>,
    <Working
      rows={[
        [`${dec(force, lang, 2)} × (${ARM} − ${x})`, `${dec(moment, lang)} N·mm`, x ? "" : "ok"],
        [x === ARM ? t.atLoad : x ? t.closer : t.red],
      ]}
    />,
  );
}

/** The same pull on more or less steel. */
const BARS = ["pt2", "pt3", "pt4", "pt5", "pt6"] as const;
function Area({ lang, t, onWin, children }: ModelProps) {
  const [mm, setMm] = useState(2);
  const area = 12 * mm;
  const stress = 2400 / area;
  const mpa = `${dec(stress, lang, stress % 1 ? 1 : 0)} MPa`;
  const ok = stress <= 40;
  useHeld(mm === 5, 450, onWin);
  const now = nameOf(`pt${mm}`) as "pt2";
  const { l, r, wl } = SHOTS[now];
  return children(
    <>
      <Picture names={BARS} on={now} alt={t.alt} size="tall">
        <Pointer from={[r[0] + 17, r[1] - 4]} to={[(l[0] + r[0]) / 2, r[1]]} tone="amber">
          {mm} mm
        </Pointer>
        <Lines d={[[[wl[0] - 6, wl[1]], [wl[0] + 1, wl[1]]]]} />
        <Tag at={[wl[0] - 15, wl[1]]}>12 mm</Tag>
      </Picture>
      <Meter label={t.stress} value={mpa} part={stress / 105} limit={40 / 105} bad={!ok} note={t.limit} />
      <Slider label={t.thickness} says={fmt(t.mm, { n: mm })} value={mm} min={2} max={6} step={1} set={setMm} />
    </>,
    <Working
      rows={[
        [t.area, `12 × ${mm} = ${area} mm²`],
        [`${dec(2400, lang)} ÷ ${area}`, mpa, ok ? "ok" : "no"],
        [ok ? (mm === 5 ? t.enough : t.extra) : t.little],
      ]}
    />,
  );
}

/**
 * A strip of S275, 200 x 30 x 2 mm: push it, let go. Elastic then perfectly
 * plastic; the stress and what stays were calculated for each push.
 */
const PUSH = [
  { mm: 0, stress: 0, stays: 0 },
  { mm: 5, stress: 79, stays: 0 },
  { mm: 10, stress: 158, stays: 0 },
  { mm: 15, stress: 236, stays: 0 },
  { mm: 30, stress: 275, stays: 5 },
  { mm: 50, stress: 275, stays: 24 },
];
const STRIP = ["yd0", "yd5", "yd10", "yd15", "yd30", "yd50", "yr30", "yr50"] as const;
function Yield({ t, onWin, children }: ModelProps) {
  const [k, setK] = useState(0);
  // The push the learner has just let go of; null while pushing.
  const [after, setAfter] = useState<(typeof PUSH)[number] | null>(null);
  useHeld(!!after?.stays, 500, onWin);

  const push = PUSH[k];
  const drop = after ? after.stays : push.mm;
  const now = nameOf(after ? (after.stays ? `yr${after.mm}` : "yd0") : `yd${push.mm}`) as "yd0";
  const { r, s0, s1 } = SHOTS[now];
  const tone = after ? "hot" : "amber";
  return children(
    <>
      <Picture names={STRIP} on={now} alt={t.alt}>
        {drop > 0 && (
          <>
            <Lines dashed d={[[r, s0]]} />
            <DimV a={s0} b={s1} off={2.5} tone={tone} />
            <Tag at={[Math.min(92, s0[0] + 1), after ? s0[1] - 7 : s1[1] + 8]} tone={tone}>
              {drop} mm
            </Tag>
          </>
        )}
      </Picture>
      <Slider
        label={t.push}
        says={after ? t.fresh : fmt(t.mm, { n: push.mm })}
        value={k}
        min={0}
        max={5}
        step={1}
        set={(v) => {
          setAfter(null);
          setK(v);
        }}
      />
      <button
        type="button"
        className="let-go"
        disabled={!k}
        onClick={(e) => {
          setAfter(push);
          setK(0);
          // The button switches off; the slider is what comes next.
          e.currentTarget.parentElement?.querySelector<HTMLInputElement>("input[type=range]")?.focus({ preventScroll: true });
        }}
      >
        {t.go}
      </button>
    </>,
    <Working
      rows={
        after
          ? [
              [t.reached, `${after.stress} MPa`, after.stays ? "no" : "ok"],
              [t.left, `${after.stays} mm`, after.stays ? "no" : "ok"],
              [after.stays ? t.bent : t.straight],
            ]
          : [
              [t.clamp, `${push.stress} MPa`, push.stress > 274 ? "no" : ""],
              [t.yields, "275 MPa"],
              [k ? t.now : t.down],
            ]
      }
    />,
  );
}

/** The practice plate cut at the bolts: where across its depth the steel works. */
const BENDING = 107910;
function Edge({ lang, t, onWin, children }: ModelProps) {
  const [y, setY] = useState(15);
  const [found, setFound] = useState(false);
  const stress = ((BENDING / 1200) * Math.abs(y)) / 15;
  useHeld(y === 0, 450, () => {
    setFound(true);
    onWin();
  });
  const { tl, bl, tr, br } = SHOTS.ed0;
  const down = (15 - y) / 30;
  const l: Point = [tl[0] + (bl[0] - tl[0]) * down, tl[1] + (bl[1] - tl[1]) * down];
  const r: Point = [tr[0] + (br[0] - tr[0]) * down, tr[1] + (br[1] - tr[1]) * down];
  const mpa = (v: number) => `${dec(v, lang, 1)} MPa`;
  return children(
    <>
      <Picture names={["ed0", "ed1"]} on={found ? "ed1" : "ed0"} alt={t.alt}>
        <Lines tone="amber" d={[[[l[0] - 5, l[1]], [r[0] + 12, r[1]]]]} />
        <Tag at={[r[0] + 22, r[1]]} tone="amber">
          {mpa(stress)}
        </Tag>
      </Picture>
      <Meter label={t.here} value={mpa(stress)} part={stress / 125} limit={110 / 125} note={t.limit} />
      <Slider label={t.height} says={y ? fmt(y > 0 ? t.up : t.down, { n: Math.abs(y) }) : t.middle} value={y} min={-15} max={15} step={3} set={setY} />
    </>,
    <Working
      rows={[
        [t.here, mpa(stress), y ? "" : "ok"],
        [t.edge, mpa(BENDING / 1200)],
        [y ? (Math.abs(y) === 15 ? t.atEdge : t.less) : t.none],
      ]}
    />,
  );
}

/** One plate, two ways to stand. Lying flat it yields, so it drops more than the elastic 25.9 mm. */
function Flat({ lang, t, onWin, children }: ModelProps) {
  const [edge, setEdge] = useState(false);
  const { tip0, tip } = SHOTS.bend05;
  const stress = Math.round(BENDING / (edge ? 1200 : 320));
  return children(
    <>
      <Picture names={["bend05", "bend15"]} on={edge ? "bend15" : "bend05"} alt={t.alt}>
        {!edge && <DimV a={tip0} b={tip} off={9} tone="hot" />}
      </Picture>
      <div className="choose" role="group" aria-label={t.set}>
        {[false, true].map((v) => (
          <button
            key={String(v)}
            type="button"
            aria-pressed={v === edge}
            onClick={() => {
              setEdge(v);
              if (v) onWin();
            }}
          >
            {v ? t.edge : t.flat}
          </button>
        ))}
      </div>
    </>,
    <Working
      rows={[
        [edge ? t.sizeEdge : t.sizeFlat],
        [t.drops, edge ? `${dec(1.84, lang, 2)} mm` : "> 25 mm", edge ? "ok" : "no"],
        [t.stress, `${stress} MPa`, edge ? "ok" : "no"],
        [edge ? t.stiff : t.bent],
      ]}
    />,
  );
}

/** The plates a shop sells: the sum gives a size, the rack gives another. */
const RACK = ["st0", "st6", "st8", "st10", "st12", "st15"] as const;
const PLATES = [6, 8, 10, 12, 15];
function Stock({ lang, t, onWin, children }: ModelProps) {
  const [mm, setMm] = useState(0);
  const modulus = 150 * mm;
  const ok = modulus >= 981;
  const now = nameOf(`st${mm}`) as "st0";
  const top = SHOTS[now][`p${mm}` as "p6"];
  return children(
    <>
      <Picture names={RACK} on={now} alt={t.alt}>
        {mm > 0 && (
          <Tag at={[top[0], top[1] - 6]} tone="amber">
            {mm} mm
          </Tag>
        )}
      </Picture>
      <Meter label={t.modulus} value={mm ? `${dec(modulus, lang, 0)} mm³` : "–"} part={modulus / 2400} limit={981 / 2400} bad={!ok} note={t.limit} />
      <Choices
        label={t.set}
        options={PLATES}
        now={mm}
        pick={(v) => {
          setMm(v);
          if (v === 8) onWin();
        }}
      />
    </>,
    <Working
      rows={
        mm
          ? [
              [`${mm} × 30² ÷ 6`, `${dec(modulus, lang, 0)} mm³`, ok ? "ok" : "no"],
              [t.needed, `${dec(981, lang, 0)} mm³`],
              [ok ? (mm === 8 ? t.best : t.heavy) : t.weak],
            ]
          : [[t.needed, `${dec(981, lang, 0)} mm³`]]
      }
    />,
  );
}

/** Millimetres the end of the practice bracket drops: 25 kg, a plate 30 mm deep. */
const sagOf = (length: number, thick: number) => (25 * G * length ** 3) / (3 * 210000 * ((thick * 30 ** 3) / 12));

const ARMS = ["sg200", "sg250", "sg300", "sg350", "sg400", "sg450"] as const;
function Arm({ lang, t, onWin, children }: ModelProps) {
  const [mm, setMm] = useState(200);
  const sag = sagOf(mm, 8);
  const shown = useCount(sag);
  const ok = sag < 1;
  useHeld(mm === 350, 500, onWin);
  const says = `${dec(sag, lang, 2)} mm`;
  return children(
    <>
      <Picture names={ARMS} on={nameOf(`sg${mm}`)} alt={t.alt}>
        <Display on="sg200">{dec(shown, lang, 2)}</Display>
      </Picture>
      <Meter label={t.sag} value={says} part={sag / 2} limit={0.5} bad={!ok} />
      <Slider label={t.length} says={fmt(t.mm, { n: mm })} value={mm} min={200} max={450} step={50} set={setMm} />
    </>,
    <Working
      rows={[
        [t.sag, says, ok ? "ok" : "no"],
        [t.limit, "1 mm"],
        [ok ? (mm === 350 ? t.best : t.stiff) : fmt(t.counts, { n: mm })],
      ]}
    />,
  );
}

/** Strong and stiff are two questions; the plate must answer both. */
const THICK = ["lt6", "lt8", "lt10", "lt12", "lt15"] as const;
function Both({ lang, t, onWin, children }: ModelProps) {
  const [mm, setMm] = useState(6);
  const stress = BENDING / (150 * mm);
  const sag = sagOf(440, mm);
  const shown = useCount(sag);
  const most = 440 / 300;
  const strong = stress <= 110;
  const stiff = sag <= most;
  const mpa = `${dec(stress, lang, 1)} MPa`;
  const drop = `${dec(sag, lang, 3)} mm`;
  return children(
    <>
      <Picture names={THICK} on={nameOf(`lt${mm}`)} alt={t.alt}>
        <Display on="lt6">{dec(shown, lang, 3)}</Display>
      </Picture>
      <Meter label={t.strong} value={mpa} part={stress / 130} limit={110 / 130} bad={!strong} />
      <Meter label={t.stiff} value={drop} part={sag / 2.6} limit={most / 2.6} bad={!stiff} />
      <Choices
        label={t.set}
        options={PLATES}
        now={mm}
        pick={(v) => {
          setMm(v);
          if (v === 12) onWin();
        }}
      />
    </>,
    <Working
      rows={[
        [t.strong, mpa, strong ? "ok" : "no"],
        [t.stiff, drop, stiff ? "ok" : "no"],
        [{ 6: t.weak, 8: t.soft, 10: t.hair, 12: t.best }[mm] ?? t.heavy],
      ]}
    />,
  );
}

/** One hole, three distances: a dimension means nothing until it says where it starts. */
const STARTS = [
  { at: "ende", mm: 515 },
  { at: "neare", mm: 400 },
  { at: "oe", mm: 440 },
] as const;
function Start({ t, onWin, children }: ModelProps) {
  const [k, setK] = useState(0);
  const { at, mm } = STARTS[k];
  const names = [t.end, t.near, t.middle];
  return children(
    <>
      <Picture names={["lay"]} on="lay" alt={t.alt}>
        <DimH a={SHOTS.lay[at]} b={SHOTS.lay.loade} off={-9} tone="amber">
          {mm} mm
        </DimH>
      </Picture>
      <div className="choose" role="group" aria-label={t.set}>
        {names.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === k}
            onClick={() => {
              setK(i);
              if (i === 2) onWin();
            }}
          >
            {name}
          </button>
        ))}
      </div>
    </>,
    <Working
      rows={[
        [t.measured, `${mm} mm`, k === 2 ? "ok" : "no"],
        [t.drawing, "440 mm"],
        [[t.long, t.short, t.same][k]],
      ]}
    />,
  );
}

/** 440 mm, written in three units and read as millimetres. */
const UNITS = [
  { u: "in", per: 25.4 },
  { u: "cm", per: 10 },
  { u: "mm", per: 1 },
] as const;
function FileUnit({ lang, t, onWin, children }: ModelProps) {
  const [k, setK] = useState(0);
  const { u, per } = UNITS[k];
  const size = 440 / per;
  const n = dec(size, lang, size % 1 ? 1 : 0);
  const { o, l } = SHOTS.mkmm;
  const small = SHOTS[`mk${u}`].m;
  return children(
    <>
      <Picture names={["mkin", "mkcm", "mkmm"]} on={`mk${u}`} alt={t.alt}>
        {per === 1 ? (
          <DimH a={o} b={l} off={-7} tone="amber">
            {n} mm
          </DimH>
        ) : (
          <Pointer from={[small[0], small[1] - 21]} to={[small[0], small[1] - 3]} tone="amber">
            {n} mm
          </Pointer>
        )}
      </Picture>
      <div className="choose" role="group" aria-label={t.set}>
        {UNITS.map((v, i) => (
          <button
            key={v.u}
            type="button"
            aria-pressed={i === k}
            onClick={() => {
              setK(i);
              if (v.per === 1) onWin();
            }}
          >
            {t[v.u]}
          </button>
        ))}
      </div>
    </>,
    <Working
      rows={[
        [t.file, `${n} ${u}`],
        [t.made, `${n} mm`, per === 1 ? "ok" : "no"],
        [per === 1 ? t.same : fmt(t.small, { n: dec(per, lang, per % 1 ? 1 : 0) })],
      ]}
    />,
  );
}

export const MODELS: Record<ModelName, (p: ModelProps) => ReactNode> = {
  scale: Scale,
  torque: Torque,
  turn: Turn,
  cantilever: Cantilever,
  area: Area,
  yield: Yield,
  edge: Edge,
  flat: Flat,
  stock: Stock,
  arm: Arm,
  both: Both,
  start: Start,
  file: FileUnit,
};
