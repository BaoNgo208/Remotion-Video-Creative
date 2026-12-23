import React from "react";
import { type Projector, ramp } from "../../src/characters/human";
import { LightPool, mix, shade } from "../../src/style/museum";
import { palmAt, range, tiltAt } from "./kit";
import type { Performance } from "../../src/characters/human";
import { Bowl, Whisk } from "./props";

/** Position of a world point inside an <At> group. */
const toLocal = (
  p: Projector,
  spot: { x: number; h: number; z: number; s: number },
  world: { x: number; y: number; z: number },
) => {
  const [ox, oy] = p.point(spot.x, spot.h, spot.z);
  const [wx, wy] = p.point(world.x, world.y, world.z);
  const k =
    ((p.point(1, 0, spot.z)[0] - p.point(0, 0, spot.z)[0]) / 100) * spot.s;
  return [(wx - ox) / k, (wy - oy) / k];
};

/**
 * A whisk held in a fist: the fingers stay visible between the handle below
 * the hand and its end above it.
 */
export const HeldWhisk: React.FC<{
  p: Projector;
  perf: Performance;
  frame: number;
  spot: { x: number; h: number; z: number; s: number };
  /** Tip in the bowl's centimetres, and how much of it is under the cream. */
  tip: readonly [number, number];
  sunk?: number;
}> = ({ p, perf, frame, spot, tip, sunk = 0 }) => {
  const [hx, hy] = toLocal(p, spot, palmAt(perf, "R", frame));
  const dx = hx - tip[0];
  const dy = hy - tip[1];
  const length = Math.hypot(dx, dy);
  const angle = (Math.atan2(dx, -dy) * 180) / Math.PI;
  const id = `whisk-cut-${Math.round(spot.x * 100)}`;
  const surface = tip[1] - sunk;
  return (
    <g>
      <clipPath id={id}>
        <rect x="-60" y="-90" width="120" height={90 + surface} />
      </clipPath>
      <g clipPath={sunk ? `url(#${id})` : undefined}>
        <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${angle})`}>
          <Whisk long={Math.max(0.5, length - 14.6)} />
          <path
            d={`M0 ${-length - 4.4}v-3.600`}
            stroke="#5d3526"
            strokeWidth="2.100"
            strokeLinecap="round"
          />
          <path
            d={`M-.55 ${-length - 4.6}v-3`}
            stroke="#b4794c"
            strokeWidth=".6"
            strokeLinecap="round"
          />
        </g>
      </g>
    </g>
  );
};

/** Water and fat on the broth, joined by one small go-between. */
export const GoBetween: React.FC<{ t: number; frame: number }> = ({
  t,
  frame,
}) => {
  const appear = ramp(frame, 4, 34);
  // "một tay nắm nước", "một tay nắm chất béo", "kéo hai bên lại gần nhau"
  const left = ramp(frame, 36, 52);
  const right = ramp(frame, 60, 77);
  const pull = ramp(frame, 112, 146);
  const bob = (s: number) => Math.sin(frame * 0.045 + s) * 0.14;
  const gap = 6.6 + 0.8 * ramp(frame, 0, 40) - 2.7 * pull;
  const wx = -gap - 0.3 * (1 - pull);
  const fx = gap + 0.3 * (1 - pull);
  const y = -1.6;
  const drop = (
    x: number,
    dy: number,
    r: number,
    c: string,
    hi: string,
    squash: number,
  ) => (
    <g transform={`translate(${x} ${y + dy})`}>
      <ellipse cx=".5" cy={r * 0.72} rx={r * 1.12} ry={r * 0.34} fill="#4a2f1f" opacity=".42" />
      <ellipse rx={r * (1 + squash)} ry={r * 0.9 * (1 - squash * 0.6)} fill={c} />
      <path
        d={`M${r * 0.35} ${-r * 0.84}A${r * (1 + squash)} ${r * 0.9} 0 0 1 ${-r * 0.35} ${r * 0.84}Q${r * 0.86} ${r * 0.34} ${r * 0.35} ${-r * 0.84}z`}
        fill={shade(c, 0.45)}
        opacity=".55"
      />
      <path
        d={`M${-r * 0.7} ${-r * 0.12}Q${-r * 0.62} ${-r * 0.62} ${-r * 0.1} ${-r * 0.7}`}
        stroke={hi}
        strokeWidth={r * 0.13}
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx={r * 0.2} cy={-r * 0.6} rx={r * 0.1} ry={r * 0.07} fill={hi} />
    </g>
  );
  const top = y - 0.6 + bob(4) * 0.6 + (1 - appear) * 2;
  const ink = "#3a1c26";
  const skin = "#e7b083";
  /** Sleeved arm of fixed length; the hand closes on the drop as u reaches 1. */
  const armTo = (side: number, target: number, u: number) => {
    const sx = side * 1.150;
    const sy = top - 1.150;
    const ready = side * (3.050 + 0.15 * Math.sin(frame * 0.09 + side));
    const hx = ready + (target - side * 2.250 - ready) * u;
    const hy = sy - 1.500 * (1 - u) + 1.150 * u + bob(1 - side) * u;
    const span = Math.hypot(hx - sx, hy - sy);
    const slack = Math.sqrt(Math.max(0.02, 3.900 ** 2 - span ** 2)) * 0.62;
    const ex = (sx + hx) / 2;
    const ey = (sy + hy) / 2 + slack;
    const d = `M${sx} ${sy}Q${ex} ${ey} ${hx} ${hy}`;
    const turn = (Math.atan2(hy - ey, (hx - ex) * side) * 180) / Math.PI;
    // Open fingers fan out; closed ones lie across the front of the drop.
    const fingers = [-34, -11, 12, 34].map((a, i) => {
      const spread = a * (1 - 0.35 * u);
      const long = [1.450, 1.700, 1.650, 1.350][i];
      const r = (spread * Math.PI) / 180;
      const x = Math.cos(r) * long;
      const v = Math.sin(r) * long;
      return `M${Math.cos(r) * 0.4} ${Math.sin(r) * 0.55}Q${x * 0.7} ${v * 0.8 - 0.25 * u} ${x} ${v + 0.25 * u}`;
    });
    const hand = `${fingers.join("")}M.1 -.45Q.35 -1.100 ${0.75 + 0.35 * u} -1.350`;
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d={d} fill="none" stroke={ink} strokeWidth="1.560" />
        <path d={d} fill="none" stroke="#c2503a" strokeWidth="1.200" />
        <path d={d} fill="none" stroke="#e98a5c" strokeWidth=".26" transform="translate(0 -.3)" />
        <g transform={`translate(${hx} ${hy}) scale(${side} 1) rotate(${turn * (1 - u)})`}>
          <g fill="none">
            <path d={hand} stroke={ink} strokeWidth=".78" />
            <circle r=".86" fill={ink} />
            <path d={hand} stroke={skin} strokeWidth=".48" />
            <circle r=".71" fill={skin} />
          </g>
          <path d="M-.95 -.72Q-.5 0 -.95 .72" fill="none" stroke={ink} strokeWidth=".9" />
          <path d="M-.95 -.72Q-.5 0 -.95 .72" fill="none" stroke="#f0c25c" strokeWidth=".56" />
        </g>
      </g>
    );
  };
  return (
    <Bowl t={t} r={13} h={7.4} color="#7f9a86" inside="#5e7a6c" band="#3f5f5c" level={0.07}
      over={
        <g>
          {pull > 0 && (
            <LightPool cx={0} cy={y + 0.9} rx={11 * pull} ry={11 * t * pull} color="#fbe3a0" strength={0.95 * pull} />
          )}
          {drop(wx, bob(0), 2.7, "#78aeb4", "#f2fbf0", 0.06 * pull)}
          {drop(fx, bob(2), 2.7, "#f0b843", "#fff6d2", 0.06 * pull)}
          <g opacity={appear}>
            {/* The matchmaker: a small figure in a red tunic and turban */}
            <ellipse cx=".5" cy={y + 3.1} rx="2.500" ry=".9" fill="#4a2f1f" opacity=".4" />
            <g transform={`translate(0 ${top})`} stroke={ink} strokeWidth=".2" strokeLinejoin="round">
              <path d="M-1.150 -1.700Q0 -2.300 1.150 -1.700Q1.500 .6 2.050 3.200Q0 4.100 -2.050 3.200Q-1.500 .6 -1.150 -1.700z" fill="#c2503a" />
              <path d="M.75 -1.850L1.150 -1.700Q1.500 .6 2.050 3.200Q1.500 3.500 .9 3.600Q1.200 .8 .75 -1.850z" fill="#8a3034" stroke="none" />
              <path d="M-1.420 .35Q0 .85 1.420 .35L1.500 1.050Q0 1.550 -1.500 1.050z" fill="#f0c25c" />
              <path d="M-1.950 2.750Q0 3.600 1.950 2.750" fill="none" stroke="#f0c25c" strokeWidth=".26" />
              <path d="M-.4 -2.600h.8v.75q-.4 .35 -.8 0z" fill={skin} />
              <circle cy="-3.700" r="1.420" fill={skin} />
              <path d="M.65 -4.950A1.420 1.420 0 0 1 .2 -2.300Q1.250 -3.300 .65 -4.950z" fill="#b9714f" stroke="none" opacity=".7" />
              <path d="M-1.550 -4.050Q-1.900 -5.900 0 -5.950T1.550 -4.050Q0 -4.950 -1.550 -4.050z" fill="#35566a" />
              <path d="M-1.500 -4.600Q0 -5.500 1.500 -4.600" fill="none" stroke="#7fa3a8" strokeWidth=".2" />
              <path d="M-.75 -3.650q.25 -.25 .5 0M.25 -3.650q.25 -.25 .5 0M-.45 -3q.45 .4 .9 0" fill="none" strokeLinecap="round" />
            </g>
            {armTo(-1, wx, left)}
            {armTo(1, fx, right)}
          </g>
        </g>
      }
    >
      <ellipse rx="12.200" ry={12.2 * t} fill="#a98a45" />
      <ellipse cx="-1" cy={-1.500 * t} rx="10" ry={10 * t} fill={mix("#c4a552", "#efcf85", pull * 0.6)} opacity=".75" />
      {range(0, 3, 1).map((i) => {
        const q = 5 + ((frame * 0.03 + i * 2.4) % 7.2);
        return (
          <ellipse key={i} cy="1" rx={q} ry={q * t} fill="none" stroke="#f0d998" strokeWidth=".16" opacity={0.5 * (1 - (q - 5) / 7.2)} />
        );
      })}
    </Bowl>
  );
};

export { tiltAt, toLocal };

/** Spoon tipping cream into the glass, in the glass's centimetres. */
export const PouringSpoon: React.FC<{ frame: number; rim: number }> = ({
  frame,
  rim,
}) => {
  const away = ramp(frame, 62, 88);
  const flow = ramp(frame, 0, 10) * (1 - ramp(frame, 52, 64));
  const x = 2.6 + away * 16;
  const y = rim - 6.8 - away * 9;
  const end = rim + 2.4 - 1.800 * ramp(frame, 4, 58);
  const wob = 0.16 * Math.sin(frame * 0.24);
  return (
    <g>
      {flow > 0.02 && (
        <g>
          <path
            d={`M${-1.500 - flow * 0.2} ${y + 0.9}Q${-0.9 * flow + wob} ${y + 3} ${-0.8 * flow + wob} ${end}H${0.8 * flow + wob}Q${0.8 * flow + wob} ${y + 3} 1 ${y + 0.7}z`}
            fill="#f5d88c"
          />
          <path
            d={`M${0.3 * flow + wob} ${y + 1.400}V${end}`}
            stroke="#c98f45"
            strokeWidth={0.4 * flow}
            opacity=".7"
          />
        </g>
      )}
      <g transform={`translate(${x} ${y}) rotate(${-24 + away * 12})`}>
        <path d="M2.600 -.200Q10 -2.500 26 -4.200" stroke="#6b5a58" strokeWidth="1.500" fill="none" strokeLinecap="round" />
        <path d="M2.600 -.500Q10 -2.900 26 -4.600" stroke="#dccdb2" strokeWidth=".7" fill="none" strokeLinecap="round" />
        <path d="M-4.200 -.600Q-3.800 2.200 -.5 2.100T3 -.600z" fill="#a39488" />
        <path d="M-.200 2.100Q2.500 1.800 3 -.600H1.400Q1 1.300 -.200 2.100z" fill="#5d5058" opacity=".7" />
        <ellipse cx="-.600" cy="-.600" rx="3.650" ry="1" fill="#cdbfa8" />
        <path d="M-3.900 -.6Q-2.400 -2.500 -.500 -2.300T2.700 -.600Q-.600 .5 -3.900 -.6z" fill="#f7dc93" opacity={1 - ramp(frame, 40, 62)} />
      </g>
    </g>
  );
};
