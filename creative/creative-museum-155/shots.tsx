import React from "react";
import {
  type Performance,
  type Projector,
  ramp,
} from "../../src/characters/human";
import { dress, lens } from "../../src/style/museum";
import { cafeBack, Counter, COUNTER, CUP } from "./Cafe";
import { Bar, BAR, BarProps, hotelBack } from "./Hotel";
import { GoBetween, HeldWhisk, PouringSpoon } from "./Inserts";
import {
  kitchenBack,
  STAND,
  SugarTin,
  Table,
  TABLE,
  WashStand,
} from "./Kitchen";
import { At, Fedora, Hold, palmAt, poseAt, Steam } from "./kit";
import * as act from "./performance";
import {
  CoffeeGlass,
  CreamBowl,
  Egg,
  MilkBottle,
  Phin,
  SoapBar,
  SoapFoam,
  SoupBowl,
  WarmCup,
  Whisk,
  YolkBowl,
} from "./props";
import { type Actor, MuseumShot } from "./stage/MuseumShot";

const GIANG = dress({
  build: "male",
  garment: "jacket",
  main: "#46506b",
  accent: "#f0e4cb",
  trousers: "#4a3f4d",
  tie: "#a23f38",
  skin: "#d8a07a",
  hair: "#33232c",
  age: 0.4,
});
const FRIEND = dress({
  build: "male",
  garment: "shirt",
  main: "#ece1c8",
  accent: "#b99b74",
  trousers: "#6d5647",
  skin: "#c98f68",
  hair: "#3a2a2c",
});
const OWNER = dress({
  build: "female",
  garment: "apron",
  main: "#e3cfa4",
  accent: "#7a4b36",
  trousers: "#4b4a5e",
  skin: "#e2ab85",
  hair: "#3a2430",
});
const GUEST = dress({
  build: "male",
  garment: "sweater",
  main: "#b5523c",
  accent: "#e9cf9f",
  trousers: "#3f4c68",
  skin: "#d9a27b",
  hair: "#2f2229",
  glasses: true,
});

export type Shot = { from: number; to: number; view: React.FC };
type View = readonly [x: number, field: number, floor: number];
/** One slow move from a to b over the shot. */
const move =
  (a: View, b: View, frames: number, y?: number) => (f: number) => {
    const u = ramp(f, -frames * 0.25, frames * 1.15);
    return lens(
      a[0] + (b[0] - a[0]) * u,
      a[1] + (b[1] - a[1]) * u,
      a[2] + (b[2] - a[2]) * u,
      y,
    );
  };
const giang = (performance: Performance): Actor => ({
  performance,
  look: GIANG,
  collar: { color: "#f0e4cb", tie: "#a23f38" },
});
const friend = (performance: Performance): Actor => ({
  performance,
  look: FRIEND,
  collar: { color: "#f3ead6" },
});
const host = (performance: Performance): Actor => ({
  performance,
  look: OWNER,
  collar: { color: "#eddcb8" },
});

// --- Hotel ---------------------------------------------------------------
const hotel = (
  cast: readonly Actor[],
  camera: ReturnType<typeof move>,
  extra?: (p: Projector, f: number) => React.ReactNode,
  set: { deep?: boolean; phin?: boolean } = {},
): React.FC => {
  const View: React.FC = () => (
    <MuseumShot
      camera={camera}
      cast={cast}
      backdrop={hotelBack}
      foreground={(p, f) => (
        <>
          <Bar p={p} deep={set.deep}>
            <BarProps p={p} frame={f} phin={set.phin} />
          </Bar>
          {extra?.(p, f)}
        </>
      )}
      air={{ beams: 0.35 }}
    />
  );
  return View;
};

const H1 = hotel([giang(act.h1)], move([0.12, 1.66, 0.07], [0.14, 1.56, 0.12], 131));
const H2 = hotel([giang(act.h2)], move([0.2, 1.24, 0.36], [0.24, 1.16, 0.4], 137));
const H3 = hotel([giang(act.h3)], move([-0.25, 2.95, -0.62], [-0.05, 2.75, -0.55], 120));
const H4 = hotel([giang(act.h4)], move([-0.06, 1.5, 0.16], [0, 1.42, 0.2], 124));
const H5 = hotel([giang(act.h5)], move([-0.1, 1.9, 0.02], [0.24, 1.9, 0.02], 85));
const H6 = hotel([giang(act.h6)], move([-0.16, 1.14, 0.42], [-0.18, 1.02, 0.47], 122));
const H7 = hotel(
  [],
  move([0.44, 0.6, 0.45], [0.43, 0.5, 0.52], 112),
  (p, f) => (
    <At p={p} x={0.42} h={BAR.h + 0.24} z={0.42}>
      {() => <Steam frame={f} w={5} h={14} opacity={0.3} />}
    </At>
  ),
  { deep: true },
);
const H8 = hotel([giang(act.h8)], move([0.24, 1.44, 0.2], [0.27, 1.36, 0.24], 99));
const H9 = hotel(
  [giang(act.h9)],
  move([0.1, 1.5, 0.18], [0.16, 1.34, 0.3], 160),
  (p, f) => {
    const at = palmAt(act.h9, "L", f);
    return (
      <Hold p={p} at={at} rotate={12} s={1.15}>
        <Egg y={-1.6} tone={0.7} />
      </Hold>
    );
  },
  { phin: false },
);

// --- Kitchen -------------------------------------------------------------
const BOWL = { x: 0.03, h: TABLE.h, z: 0.34, s: 1.2 };
type Set = {
  deep?: boolean;
  yolk?: boolean;
  sugar?: boolean;
  soup?: boolean;
  phin?: boolean;
  bowl?: (t: number, f: number, p: Projector) => React.ReactNode;
};
const KitchenTable: React.FC<Set & { p: Projector; frame: number }> = ({
  p,
  frame,
  deep,
  yolk = true,
  sugar = true,
  soup = true,
  phin = true,
  bowl,
}) => (
  <Table p={p} deep={deep}>
    {sugar && (
      <At p={p} x={-0.2} h={TABLE.h} z={0.26} s={1.05}>
        {(t) => <SugarTin t={t} />}
      </At>
    )}
    {phin && (
      <At p={p} x={0.62} h={TABLE.h} z={0.32} s={1.2}>
        {(t) => <Phin t={t} frame={frame} />}
      </At>
    )}
    {yolk && (
      <At p={p} x={0.35} h={TABLE.h} z={0.36} s={0.95}>
        {(t) => <YolkBowl t={t} />}
      </At>
    )}
    {soup && (
      <At p={p} x={-0.44} h={TABLE.h} z={0.42} s={0.95}>
        {(t) => <SoupBowl t={t} frame={frame} />}
      </At>
    )}
    {bowl && (
      <At p={p} {...BOWL}>
        {(t) => bowl(t, frame, p)}
      </At>
    )}
  </Table>
);
const kitchen = (
  cast: readonly Actor[],
  camera: ReturnType<typeof move>,
  set: Set,
  extra?: (p: Projector, f: number) => React.ReactNode,
  beams = 0.75,
): React.FC => {
  const View: React.FC = () => (
    <MuseumShot
      camera={camera}
      cast={cast}
      backdrop={kitchenBack}
      foreground={(p, f) => (
        <>
          <KitchenTable p={p} frame={f} {...set} />
          {extra?.(p, f)}
        </>
      )}
      air={{ beams }}
      reflectionOpacity={0.06}
    />
  );
  return View;
};

const K1 = kitchen([giang(act.k1)], move([-0.1, 2.35, -0.79], [0.02, 2.15, -0.73], 96), {
  bowl: (t) => (
    <>
      <YolkBowl t={t} />
      <g transform="translate(13.500 1) rotate(82)">
        <Whisk />
      </g>
    </>
  ),
  yolk: false,
});
const RIM = -6.4;
const K2 = kitchen([giang(act.k2)], move([0.05, 1.22, 0.16], [0.05, 1.12, 0.22], 113), {
  bowl: (t, f, p) => {
    const a = act.whiskPhase(f);
    return (
      <>
        <CreamBowl
          t={t}
          mixed={0.1 + 0.45 * ramp(f, 0, 113)}
          foam={0.1 + 0.35 * ramp(f, 20, 120)}
          swirl={a * 0.6}
        />
        <HeldWhisk
          p={p}
          perf={act.k2}
          frame={f}
          spot={BOWL}
          tip={[2.8 * Math.cos(a) - 0.5, RIM + 2.4 + 1 * Math.sin(a) * t * 2]}
          sunk={3.4}
        />
      </>
    );
  },
});
const K3 = kitchen([giang(act.k3)], move([0.16, 1.72, -0.58], [0.12, 1.62, -0.54], 115), {
  bowl: (t) => <CreamBowl t={t} mixed={0.5} foam={0.4} swirl={1} bubbles={0.2} />,
});
/** The whisk leaves by the top edge; whoever holds it is out of frame. */
const K4 = kitchen(
  [],
  move([0.03, 0.47, 0.3], [0.03, 0.37, 0.38], 183),
  {
    deep: true,
    soup: false,
    bowl: (t, f) => {
      const a = act.whiskPhase(f);
      const work = 1 - ramp(f, 104, 128);
      const up = 26 * ramp(f, 104, 132);
      const surface = RIM - 2.4;
      return (
        <>
          <CreamBowl
            t={t}
            mixed={0.2 + 0.8 * ramp(f, 10, 150)}
            foam={0.12 + 0.88 * ramp(f, 30, 170)}
            swirl={a * 0.55 * work + 3 * (1 - work)}
            bubbles={0.05 + 0.95 * ramp(f, 40, 178)}
          />
          {up < 25.5 && (
            <>
              <clipPath id="k4-cut">
                <rect x="-60" y="-120" width="120" height={120 + surface + 1.5 + up * 0.4} />
              </clipPath>
              <g clipPath="url(#k4-cut)">
                <g
                  transform={`translate(${3.2 * Math.cos(a) * work} ${surface + 3.6 + 1.6 * Math.sin(a) * t * work - up}) rotate(${10 + 5 * Math.cos(a) * work})`}
                >
                  <Whisk long={50} />
                </g>
              </g>
            </>
          )}
        </>
      );
    },
  },
  undefined,
  0.5,
);
const K6 = kitchen(
  [giang(act.k6)],
  move([-1.06, 1.74, -0.62], [-1.08, 1.64, -0.58], 109),
  { bowl: (t) => <CreamBowl t={t} mixed={0.85} foam={0.7} swirl={3} bubbles={0.6} /> },
  (p, f) => (
    <>
      <WashStand p={p} />
      <At p={p} x={STAND.x - 0.2} h={STAND.h} z={0.3} s={1.15}>
        {(t) => <SoapBar t={t} />}
      </At>
      <At p={p} x={STAND.x + 0.1} h={STAND.h} z={0.26} s={1.05}>
        {(t) => (
          <SoapFoam t={t} frame={f} grow={0.12 + 0.2 * ramp(f, 2, 26) + 0.68 * ramp(f, ...act.FOAM_RISE)} />
        )}
      </At>
    </>
  ),
);
const K7 = kitchen([giang(act.k7)], move([0.05, 1.36, 0.08], [0.05, 1.24, 0.15], 92), {
  bowl: (t, f) => (
    <CreamBowl t={t} mixed={1} foam={0.75 + 0.35 * ramp(f, 0, 40)} swirl={3} bubbles={0.9} />
  ),
});
const K8 = kitchen([giang(act.k8)], move([0.12, 1.3, 0.1], [0.06, 1.24, 0.14], 100), {
  bowl: (t) => <CreamBowl t={t} mixed={1} foam={1} swirl={3} bubbles={0.8} />,
});
const K9 = kitchen(
  [],
  move([-0.42, 0.56, 0.26], [-0.43, 0.42, 0.36], 126),
  { deep: true, yolk: false },
  (p, f) => (
    <At p={p} x={-0.44} h={TABLE.h + 0.09} z={0.42}>
      {() => <Steam frame={f} w={9} h={20} opacity={0.24} />}
    </At>
  ),
  0.5,
);
const K10 = kitchen(
  [],
  move([-0.44, 0.35, 0.49], [-0.44, 0.31, 0.53], 150),
  { deep: true, soup: false, sugar: false, yolk: false, phin: false },
  (p, f) => (
    <At p={p} x={-0.44} h={TABLE.h} z={0.1} s={0.95}>
      {(t) => <GoBetween t={t} frame={f} />}
    </At>
  ),
  0.4,
);
const K11 = kitchen([giang(act.k11)], move([0.04, 1.16, 0.22], [0.03, 1.08, 0.27], 73), {
  bowl: (t, f, p) => {
    const lift = ramp(f, 0, 26);
    const tip: [number, number] = [-1.5, RIM + 1.5 - 9 * lift];
    const end = RIM - 3;
    const thin = 1 - 0.5 * ramp(f, 30, 73);
    const wob = 0.25 * Math.sin(f * 0.2);
    return (
      <>
        <CreamBowl t={t} mixed={1} foam={1} swirl={3 + f * 0.01} bubbles={0.5} />
        {tip[1] < end && (
          <path
            d={`M${tip[0] - 1.6} ${tip[1] - 2}Q${-1.5 - 0.7 * thin + wob} ${(tip[1] + end) / 2} ${-1.5 - 0.9 * thin + wob} ${end + 0.4}h${1.8 * thin}Q${-1.5 + 0.7 * thin + wob} ${(tip[1] + end) / 2} ${tip[0] + 1.6} ${tip[1] - 2}z`}
            fill="#f5d88c"
            stroke="#c98f45"
            strokeWidth=".22"
          />
        )}
        <HeldWhisk
          p={p}
          perf={act.k11}
          frame={f}
          spot={BOWL}
          tip={tip}
          sunk={tip[1] > end ? tip[1] - end : 0}
        />
      </>
    );
  },
});
const GLASS_RIM = -8.6;
const K12 = kitchen(
  [],
  move([0.04, 0.42, 0.33], [0.04, 0.36, 0.37], 116),
  {
    deep: true,
    soup: false,
    yolk: false,
    bowl: (t, f) => (
      <>
        <CoffeeGlass
          t={t}
          frame={f}
          fill={0.72 + 0.2 * ramp(f, 4, 60)}
          cream={0.02 + 0.98 * ramp(f, 2, 60)}
          pour={ramp(f, 4, 26)}
          steam
        />
        <PouringSpoon frame={f} rim={GLASS_RIM} />
      </>
    ),
  },
  undefined,
  0.5,
);

const TASTE = { x: 0.0, h: TABLE.h, z: 0.34, s: 1.25 };
const friendSet: Set = { soup: false, sugar: false, yolk: true };
const K13 = kitchen(
  [giang(act.k13host), friend(act.k13friend)],
  move([-0.16, 2.14, -0.74], [-0.16, 2.04, -0.71], 80),
  friendSet,
  (p, f) => (
    <>
      <At p={p} {...TASTE}>
        {(t) => <CoffeeGlass t={t} cream={1} fill={0.9} frame={f} steam />}
      </At>
      <Fedora p={p} perf={act.k13friend} frame={f} />
    </>
  ),
);

/** Glass carried in the far hand, rim tipped to the lips while sipping. */
const CarriedGlass: React.FC<{
  p: Projector;
  perf: Performance;
  frame: number;
  sip: number;
}> = ({ p, perf, frame, sip }) => (
  <Hold
    p={p}
    at={palmAt(perf, "L", frame)}
    rotate={-34 * sip}
    s={1.15}
  >
    <g transform={`translate(${-2.2 * sip} ${4.6 - 1.6 * sip})`}>
      <CoffeeGlass t={0.17} cream={1} fill={0.9 - 0.08 * sip} />
    </g>
  </Hold>
);
/** Close on the friend alone, so the surprise can be read on the face. */
const K14 = kitchen(
  [friend(act.k14friend)],
  move([-0.6, 1.06, 0.62], [-0.62, 0.92, 0.71], 90),
  friendSet,
  (p, f) => (
    <>
      <CarriedGlass
        p={p}
        perf={act.k14friend}
        frame={f}
        sip={ramp(f, 18, 33) * (1 - ramp(f, 44, 58))}
      />
      <Fedora p={p} perf={act.k14friend} frame={f} />
    </>
  ),
);

// --- Café ----------------------------------------------------------------
const cafe = (
  cast: readonly Actor[],
  camera: ReturnType<typeof move>,
  options: { cup?: boolean; deep?: number; beams?: number } = {},
  extra?: (p: Projector, f: number) => React.ReactNode,
): React.FC => {
  const View: React.FC = () => (
    <MuseumShot
      camera={camera}
      cast={cast}
      backdrop={cafeBack}
      foreground={(p, f) => (
        <>
          <Counter p={p} frame={f} cup={options.cup} deep={options.deep} />
          {extra?.(p, f)}
        </>
      )}
      air={{ beams: options.beams ?? 0.7 }}
      reflectionOpacity={0.1}
    />
  );
  return View;
};
const pair = (guest: Performance, owner: Performance): readonly Actor[] => [
  { performance: guest, look: GUEST },
  host(owner),
];

const C1 = cafe([host(act.c1)], move([0.4, 1.78, 0], [0.43, 1.7, 0.04], 123));
const C2 = cafe(pair(act.c2guest, act.c2owner), move([-0.08, 2.5, -0.86], [0.04, 2.2, -0.76], 126));
/** Low and close: the cup standing in its bowl of hot water. */
const C2B = cafe(
  [],
  move([CUP.x + 0.02, 0.6, 0.63], [CUP.x + 0.01, 0.52, 0.69], 60, 1.3),
  { deep: 0.98, beams: 0.9 },
);
const C3 = cafe(pair(act.c3guest, act.c3owner), move([0.04, 1.74, 0.21], [0.06, 1.46, 0.33], 149));
const C5 = cafe(pair(act.c5guest, act.c5owner), move([0.26, 2.16, -0.75], [0.27, 2.08, -0.72], 80));
const C6 = cafe(
  pair(act.c6guest, act.c6owner),
  move([0.24, 2.0, 0.06], [0.16, 1.84, 0.14], 123),
  { cup: false },
  (p, f) => (
    <CarriedGlass
      p={p}
      perf={act.c6guest}
      frame={f}
      sip={ramp(f, 58, 75) * (1 - ramp(f, 86, 102))}
    />
  ),
);
const C7 = cafe(pair(act.c7guest, act.c7owner), move([0.04, 1.74, 0.21], [0.06, 1.64, 0.27], 72));
const C8 = cafe(
  [],
  (f) => {
    const u = ramp(f, -10, 48);
    return lens(CUP.x, 0.5 - 0.1 * u, 0.56 + 0.05 * u, 1.42);
  },
  { deep: 0.8, beams: 1 },
);

export const SHOTS: readonly Shot[] = [
  { from: 0, to: 131, view: H1 },
  { from: 131, to: 268, view: H2 },
  { from: 268, to: 388, view: H3 },
  { from: 388, to: 512, view: H4 },
  { from: 512, to: 597, view: H5 },
  { from: 597, to: 719, view: H6 },
  { from: 719, to: 831, view: H7 },
  { from: 831, to: 930, view: H8 },
  { from: 930, to: 1026, view: K1 },
  { from: 1026, to: 1139, view: K2 },
  { from: 1139, to: 1254, view: K3 },
  { from: 1254, to: 1437, view: K4 },
  { from: 1437, to: 1546, view: K6 },
  { from: 1546, to: 1622, view: K7 },
  { from: 1622, to: 1722, view: K8 },
  { from: 1722, to: 1848, view: K9 },
  { from: 1848, to: 1998, view: K10 },
  { from: 1998, to: 2071, view: K11 },
  { from: 2071, to: 2187, view: K12 },
  { from: 2187, to: 2267, view: K13 },
  { from: 2267, to: 2357, view: K14 },
  { from: 2357, to: 2480, view: C1 },
  { from: 2480, to: 2606, view: C2 },
  { from: 2606, to: 2666, view: C2B },
  { from: 2666, to: 2815, view: C3 },
  { from: 2815, to: 2895, view: C5 },
  { from: 2895, to: 3018, view: C6 },
  { from: 3018, to: 3178, view: H9 },
  { from: 3178, to: 3250, view: C7 },
  { from: 3250, to: 3308, view: C8 },
];

export { COUNTER, MilkBottle, poseAt, WarmCup };
