import React, { useContext } from "react";
import type { Bone } from "./hands";
import { Coloured, Flesh, Glaze, Ink, INK, PAPER, SHADE } from "./kit";
import { mix, type P } from "./motion";
import { SKIN, WARM } from "./palette";
import type { Rig, Side } from "./rig";

export type Outfit = {
  main: string;
  /** Shadow colour of the cloth. */
  shade?: string;
  apron?: string;
  collar?: "round" | "shirt";
  /** Small white sprigs on the cloth. */
  print?: boolean;
  /** Length of the sleeve; 1 ends at the elbow. */
  sleeve?: number;
};

const n = (v: number) => v.toFixed(1);
const at = (p: P) => `${n(p[0])} ${n(p[1])}`;
const LINE = 0.95;

/** Outline of a bone: a rounded, tapered bar. */
const bar = ([a, r0, b, r1]: Bone, grow = 0) => {
  const [ra, rb] = [r0 + grow, r1 + grow];
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const l = Math.hypot(dx, dy);
  const ring = (c: P, r: number) =>
    `M${n(c[0] - r)} ${n(c[1])}a${n(r)} ${n(r)} 0 1 1 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 1 ${n(-2 * r)} 0Z`;
  if (l <= Math.abs(ra - rb) + 0.01) return ra > rb ? ring(a, ra) : ring(b, rb);
  const turn = Math.atan2(dy, dx);
  const open = Math.acos((ra - rb) / l);
  const on = (c: P, r: number, side: number): P => [
    c[0] + r * Math.cos(turn + side * open),
    c[1] + r * Math.sin(turn + side * open),
  ];
  return `M${at(on(a, ra, -1))}L${at(on(b, rb, -1))}A${n(rb)} ${n(rb)} 0 ${rb > ra ? 1 : 0} 1 ${at(on(b, rb, 1))}L${at(on(a, ra, 1))}A${n(ra)} ${n(ra)} 0 ${ra >= rb ? 1 : 0} 1 ${at(on(a, ra, -1))}Z`;
};
const bars = (bones: readonly Bone[], grow: number) =>
  bones.map((b) => bar(b, grow)).join("");

const Outline: React.FC<{ bones: readonly Bone[] }> = ({ bones }) => (
  <path d={bars(bones, LINE)} fill={INK} />
);
/** Fingers are too small for grain; this is the same skin without it. */
const Finger: React.FC<{ bones: readonly Bone[] }> = ({ bones }) => (
  <path
    d={bars(bones, -LINE)}
    fill={useContext(Coloured) ? "#fbdfc8" : PAPER}
  />
);

const Sprigs: React.FC<{ at: readonly P[] }> = ({ at: spots }) => (
  <g>
    {spots.map(([x, y], i) => (
      <g key={i} transform={`translate(${n(x)} ${n(y)}) rotate(${i * 40})`}>
        {[0, 90, 180, 270].map((a) => (
          <circle
            key={a}
            cx={2.8}
            r={2.1}
            fill="#fffaf2"
            transform={`rotate(${a})`}
          />
        ))}
        <circle r={1.4} fill="#e58a4e" />
      </g>
    ))}
  </g>
);

const ROUND = 24;
/**
 * Where the slope of the shoulder runs into the round of the arm, and the
 * direction it has there. Torso and sleeve share it, so the line never breaks.
 */
const capOf = (rig: Rig, side: Side) => {
  const { shoulder: S, elbow: E } = rig.arms[side];
  const o = side === "right" ? 1 : -1;
  const lie = Math.atan2(E[1] - S[1], (E[0] - S[0]) * o);
  // An arm that swings far out lifts the round of the shoulder with it.
  const a = Math.max(0.08, Math.min(0.56, lie));
  const r = ROUND * rig.size;
  const along: P = [o * Math.cos(a), Math.sin(a)];
  const top: P = [S[0] + o * r * Math.sin(a), S[1] - r * Math.cos(a)];
  return { top, along };
};

/** Neck and chest. The shoulders are finished by the arms. */
export const Torso: React.FC<{ rig: Rig; outfit: Outfit }> = ({
  rig,
  outfit: { main, shade = SHADE, apron, collar = "round", print },
}) => {
  const { body, neck, size: s, tilt, person } = rig;
  const h = person.half;
  const b = (x: number, y: number) => at(body([x, y]));
  // The neck follows the jaw above and the collar below.
  const a = (tilt * Math.PI) / 360;
  const j = (x: number, y: number) =>
    at([
      neck[0] + (x * Math.cos(a) - y * Math.sin(a)) * person.head,
      neck[1] + (x * Math.sin(a) + y * Math.cos(a)) * person.head,
    ]);
  const w = 21 * s;
  const left = `M${j(-21, -14)}C${j(-20, 20)} ${b(-w - 2, -19)} ${b(-37 * s, -8)}`;
  const right = `${b(37 * s, -8)}C${b(w + 2, -19)} ${j(20, 20)} ${j(21, -14)}`;
  const [cl, cr] = [capOf(rig, "left"), capOf(rig, "right")];
  const before = ({ top, along }: typeof cl) =>
    at([top[0] - along[0] * 17 * s, top[1] - along[1] * 17 * s]);
  const slope = {
    left: `${b(-46 * s, -2)} ${before(cl)} ${at(cl.top)}`,
    right: `${before(cr)} ${b(46 * s, -2)} ${b(36 * s, -9)}`,
  };
  const side = (o: number) =>
    `${b(o * (h - 23 * s), 46 * s)}L${b(o * (h - 24 * s), 84 * s)}C${b(o * (h - 26 * s), 140)} ${b(o * (h - 20 * s), 200)} ${b(o * (h - 18 * s), 272)}`;
  const hole = `C${b(25 * s, 24 * s)} ${b(-25 * s, 24 * s)} ${b(-36 * s, -9)}`;
  return (
    <g>
      <Flesh d={`${left}L${b(0, 40)}L${right}Z`} c={SKIN} />
      <Glaze
        d={`M${j(-21, 2)}C${j(-8, 26)} ${j(12, 28)} ${j(21, 4)}L${j(20, 26)}C${j(8, 44)} ${j(-10, 42)} ${j(-20, 24)}Z`}
        c={WARM}
        o={0.5}
      />
      <Ink d={left} w={1.9} />
      <Ink d={`M${right}`} w={1.9} />
      <Flesh
        d={`M${b(-36 * s, -9)}C${slope.left}L${side(-1)}L${b(h - 18 * s, 272)}C${b(h - 20 * s, 200)} ${b(h - 26 * s, 140)} ${b(h - 24 * s, 84 * s)}L${b(h - 23 * s, 46 * s)}L${at(cr.top)}C${slope.right}${hole}Z`}
        c={main}
      />
      {print ? (
        <Sprigs
          at={Array.from({ length: 24 }, (_, i) => {
            const row = Math.floor(i / 4);
            return body([
              ((i % 4) - 1.5) * 34 * s + (row % 2 ? 9 : -8),
              62 + row * 31,
            ]);
          })}
        />
      ) : null}
      <Glaze
        d={`M${b(h - 46 * s, 70)}C${b(h - 36 * s, 140)} ${b(h - 42 * s, 210)} ${b(h - 46 * s, 272)}L${b(h - 18 * s, 272)}L${b(h - 26 * s, 84)}Z`}
        c={shade}
        o={0.35}
      />
      <Ink d={`M${b(-36 * s, -9)}C${slope.left}`} w={2} />
      <Ink d={`M${at(cr.top)}C${slope.right}`} w={2} />
      <Ink d={`M${side(-1)}M${side(1)}`} w={2} />
      <Ink d={`M${b(36 * s, -9)}${hole}`} w={2} />
      {collar === "round" ? (
        <Ink
          d={`M${b(41 * s, -5)}C${b(28 * s, 32 * s)} ${b(-28 * s, 32 * s)} ${b(-41 * s, -5)}`}
          w={1.4}
          o={0.8}
        />
      ) : (
        <g>
          <Flesh
            d={`M${b(-38 * s, -9)}L${b(-34 * s, 26)}L${b(-2, 46)}L${b(0, 18)}ZM${b(38 * s, -9)}L${b(34 * s, 26)}L${b(2, 46)}L${b(0, 18)}Z`}
            c={main}
          />
          <Ink
            d={`M${b(-38 * s, -9)}L${b(-34 * s, 26)}L${b(-1, 46)}L${b(0, 18)}M${b(38 * s, -9)}L${b(34 * s, 26)}L${b(1, 46)}M${b(0, 46)}C${b(2, 110)} ${b(1, 190)} ${b(2, 272)}`}
            w={1.6}
          />
          {[78, 128, 178].map((y) => (
            <circle
              key={y}
              cx={body([-7, y])[0]}
              cy={body([-7, y])[1]}
              r={2.8}
              fill="#fffaf0"
              stroke={INK}
              strokeWidth={1.1}
            />
          ))}
        </g>
      )}
      {apron ? (
        <g>
          <Flesh
            d={`M${b(-41 * s, 78)}L${b(-51 * s, 1)}L${b(-40 * s, -5)}L${b(-29 * s, 78)}ZM${b(41 * s, 78)}L${b(51 * s, 1)}L${b(40 * s, -5)}L${b(29 * s, 78)}Z`}
            c={apron}
          />
          <Ink
            d={`M${b(-41 * s, 78)}L${b(-51 * s, 1)}M${b(-40 * s, -5)}L${b(-29 * s, 78)}M${b(41 * s, 78)}L${b(51 * s, 1)}M${b(40 * s, -5)}L${b(29 * s, 78)}`}
            w={1.6}
          />
          <Flesh
            d={`M${b(-44 * s, 74)}C${b(-26 * s, 81)} ${b(26 * s, 81)} ${b(44 * s, 74)}C${b(46 * s, 112)} ${b(50 * s, 144)} ${b(h - 22 * s, 162)}L${b(h - 20 * s, 272)}L${b(-h + 20 * s, 272)}L${b(-h + 22 * s, 162)}C${b(-50 * s, 144)} ${b(-46 * s, 112)} ${b(-44 * s, 74)}Z`}
            c={apron}
          />
          <Ink
            d={`M${b(-h + 22 * s, 162)}C${b(-50 * s, 144)} ${b(-46 * s, 112)} ${b(-44 * s, 74)}C${b(-26 * s, 81)} ${b(26 * s, 81)} ${b(44 * s, 74)}C${b(46 * s, 112)} ${b(50 * s, 144)} ${b(h - 22 * s, 162)}`}
            w={1.9}
          />
          <Ink
            d={`M${b(-41 * s, 83)}C${b(-24 * s, 89)} ${b(24 * s, 89)} ${b(41 * s, 83)}M${b(-14, 172)}C${b(-10, 202)} ${b(-12, 232)} ${b(-18, 264)}`}
            w={1.1}
            o={0.6}
          />
          <Glaze
            d={`M${b(28 * s, 84)}L${b(44 * s, 76)}C${b(46 * s, 112)} ${b(50 * s, 144)} ${b(h - 22 * s, 162)}L${b(h - 20 * s, 272)}L${b(h - 46 * s, 272)}C${b(h - 40 * s, 200)} ${b(36 * s, 140)} ${b(28 * s, 84)}Z`}
            o={0.24}
          />
        </g>
      ) : null}
    </g>
  );
};

/** One arm, from the shoulder seam to the fingertips. Draw after the table. */
export const Arm: React.FC<{
  rig: Rig;
  side: Side;
  outfit: Outfit;
  /** The thing in this hand: in front of the sleeve, behind the fingers. */
  held?: React.ReactNode;
}> = ({
  rig,
  side,
  held,
  outfit: { main, shade = SHADE, print, sleeve: length = 0.84 },
}) => {
  const { size: s } = rig;
  const {
    shoulder: S,
    elbow: E,
    wrist: W,
    hand,
    fingers,
    thumb,
  } = rig.arms[side];
  const o = side === "right" ? 1 : -1;
  const flesh = mix(E, W, 0.34);
  const limb: Bone[] = [
    [mix(S, E, 0.5), 15.5 * s, E, 14.5 * s],
    [E, 14.5 * s, flesh, 15.4 * s],
    [flesh, 15.4 * s, W, 10.4 * s],
    [W, 10.4 * s, hand([17, 0]), 13.4 * s],
    [hand([17, -6]), 8 * s, hand([17, 6]), 8 * s],
  ];

  const long = Math.hypot(E[0] - S[0], E[1] - S[1]);
  const u: P =
    long > 12 ? [(E[0] - S[0]) / long, (E[1] - S[1]) / long] : [0, 1];
  const v: P = [u[1] * o, -u[0] * o];
  const p = (along: number, out: number): P => [
    S[0] + u[0] * along + v[0] * out,
    S[1] + u[1] * along + v[1] * out,
  ];
  const r = ROUND * s;
  const hem = long * length;
  const wide = 21.5 * s;
  const { top } = capOf(rig, side);
  // The armpit stays on the chest, however far the arm swings out.
  const pit: P = [S[0] - o * r * 0.9 * Math.max(0.15, u[1]), S[1] + r * 1.3];
  const edge = `M${at(top)}A${n(r)} ${n(r)} 0 0 ${o > 0 ? 1 : 0} ${at(p(0, r))}C${at(p(hem * 0.4, r * 1.06))} ${at(p(hem * 0.7, wide * 1.04))} ${at(p(hem, wide))}Q${at(p(hem + 8 * s, 0))} ${at(p(hem, -wide))}`;
  const inner = `Q${at(p(hem * 0.62, -wide * 0.94))} ${at(pit)}`;

  // A raised or sharply folded forearm passes in front of the sleeve.
  const front = rig.arms[side].fold > 98 || W[1] < E[1] - 12 * s;
  const stub = (
    <g>
      <Outline bones={limb.slice(0, 1)} />
      <Flesh d={bars(limb.slice(0, 1), -LINE)} c={SKIN} />
    </g>
  );
  const skin = (
    <g>
      <Outline bones={limb.slice(1)} />
      {front ? null : <Outline bones={limb.slice(0, 1)} />}
      <Flesh d={bars(limb.slice(front ? 1 : 0, 3), -LINE)} c={SKIN} />
      <Outline bones={thumb} />
      <Finger bones={thumb} />
      {[3, 2, 1, 0].map((i) => (
        <g key={i}>
          <Outline bones={fingers[i]} />
          <Finger bones={fingers[i]} />
        </g>
      ))}
      <Finger bones={limb.slice(3)} />
      <Glaze
        d={bar(
          [
            [E[0] + 2 * o * s, E[1] + 9 * s],
            6 * s,
            [W[0] + 1.5 * o * s, W[1] + 6 * s],
            4 * s,
          ],
          0,
        )}
        c={WARM}
        o={0.42}
        soft
      />
    </g>
  );
  const sleeve = (
    <g>
      <Flesh
        d={`${edge}${inner}L${at([S[0] - o * 12 * s, S[1] + 4 * s])}Z`}
        c={main}
      />
      {print ? (
        <Sprigs
          at={[
            p(hem * 0.18, 8 * s),
            p(hem * 0.42, -6 * s),
            p(hem * 0.62, 11 * s),
            p(hem * 0.82, -8 * s),
          ]}
        />
      ) : null}
      <Glaze
        d={`M${at(p(hem, -wide))}${inner}Q${at(p(hem * 0.6, -wide * 0.3))} ${at(p(hem + 3, -wide * 0.3))}Z`}
        c={shade}
        o={0.34}
      />
      <Ink d={`${edge}${inner}`} w={2} />
      <Ink
        d={`M${at(p(hem - 9 * s, wide))}Q${at(p(hem - s, 0))} ${at(p(hem - 9 * s, -wide * 0.97))}`}
        w={1.2}
        o={0.7}
      />
    </g>
  );
  return front ? (
    <g>
      {stub}
      {sleeve}
      {held}
      {skin}
    </g>
  ) : (
    <g>
      {held}
      {skin}
      {sleeve}
    </g>
  );
};
