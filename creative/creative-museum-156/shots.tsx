import React from "react";
import { type Performance, type Projector, ramp } from "../../src/characters/human";
import { dress, Hold, lens, MuseumShot, palmAt, poseAt, range } from "../../src/style/museum";
import { Bakery, Counter, type CounterItems, OnPeel } from "./Bakery";
import { Kitchen, type KitchenItems, Table } from "./Kitchen";
import * as act from "./performance";
import { BreadBag, hash, pulse } from "./props";

const hanh = dress({ build: "female", garment: "sweater", main: "#d99a2f", accent: "#f0cf8a", trousers: "#2f4468", hair: "#3a2630", haircut: "bob", shoe: "#8f3b35", skin: "#e3ae86" });
const tu = dress({ build: "male", garment: "apron", main: "#8a583a", accent: "#eee0bd", trousers: "#4a3a45", hair: "#b9b0a4", haircut: "short", shoe: "#4a2c30", skin: "#cf9770", beard: true, age: 0.8 });
const khach = dress({ build: "male", garment: "jacket", main: "#4f7a4c", accent: "#ead6a8", trousers: "#5a4650", hair: "#33242d", haircut: "short", shoe: "#5b3336", skin: "#d6a078", glasses: true, age: 0.35 });

const DAY = { beams: 0.75, beamColor: "#ffe2a0", motes: true, vignette: 0.6 };
const SHOP = { beams: 0.4, beamColor: "#ffd08a", motes: true, vignette: 0.65 };

/** Soft baker's cap that follows the head. */
const Cap: React.FC<{ p: Projector; perf: Performance; f: number }> = ({ p, perf, f }) => {
  const pose = poseAt(perf, f);
  const up = pose.chest.clone().set(0, 1, 0).applyQuaternion(pose.headQ);
  const face = pose.chest.clone().set(0, 0, 1).applyQuaternion(pose.headQ);
  const at = pose.headCenter.clone().addScaledVector(up, 0.075).addScaledVector(face, -0.008);
  const tilt = (Math.atan2(up.x, up.y) * 180) / Math.PI;
  const s = face.x;
  return (
    <Hold p={p} at={at} rotate={tilt - s * 5}>
      <path d={`M-9.500 0Q-15-7 ${-9 - s * 2} -11Q${-s * 3} -15.500 ${9 - s * 2} -11Q15-7 9.500 0z`} fill="#efe1bf" />
      <path d={`M3 0Q9-7 ${5 - s * 2} -12.800Q${9 - s * 2} -11.500 ${9 - s * 2} -11Q15-7 9.500 0z`} fill="#b99d82" />
      <path d="M-6-1Q-9-6-6-10M0-1Q-1-7 1-11" stroke="#b99d82" strokeWidth=".7" fill="none" />
      <path d="M-10-2.500Q0-.5 10-2.500L9.800 2.500Q0 4.600-9.800 2.500z" fill="#dcc8a0" />
      <path d="M4-1.500Q8-2 10-2.500L9.800 2.500Q7 3.400 4 3.700z" fill="#a98c76" />
      <path d="M-10-2.500Q0-.5 10-2.500" stroke="#fff3d3" strokeWidth=".7" fill="none" />
    </Hold>
  );
};

const Tote: React.FC<{ p: Projector; perf: Performance; f: number }> = ({ p, perf, f }) => (
  <Hold p={p} at={palmAt(perf, "R", f)} rotate={Math.sin(f * 0.04) * 1.2}>
    <path d="M-5-15Q-8-23-1-24 5-23 4-15" stroke="#b08a5c" strokeWidth="1.500" fill="none" />
    <path d="M-10-15Q0-13 10-15L11.500 14H-11.500z" fill="#d8bd8a" />
    <path d="M4-14.200L10-15 11.500 14H4z" fill="#a5835f" />
    <path d="M-10-15Q0-13 10-15" stroke="#fff0c9" strokeWidth="1" fill="none" />
    <path d="M-4-5q4-5 8 0-1 8-4 11-4-4-4-11z" fill="#4f7a4c" />
  </Hold>
);

type Cam = Parameters<typeof MuseumShot>[0]["camera"];
type Cast = Parameters<typeof MuseumShot>[0]["cast"];

const kitchen = (camera: Cam, perf: Performance, items: (f: number) => KitchenItems, front = false) => {
  const View: React.FC = () => (
    <MuseumShot
      camera={camera}
      cast={[{ performance: perf, look: hanh }]}
      backdrop={(p, f) => <Kitchen p={p} items={items(f)} table={!front} />}
      foreground={front ? (p, f) => <Table p={p} items={items(f)} /> : undefined}
      air={DAY}
      reflectionOpacity={0.08}
    />
  );
  return View;
};

type Shop = {
  camera: Cam;
  baker?: Performance;
  guest?: Performance;
  regular?: Performance;
  items: (f: number) => CounterItems;
  extra?: (p: Projector, f: number) => React.ReactNode;
  inOven?: (f: number) => React.ReactNode;
  /** The cast stands on the camera side of the counter. */
  counterBehind?: boolean;
};
const shop = ({ camera, baker, guest, regular, items, extra, inOven, counterBehind }: Shop) => {
  const cast: Cast = [
    ...(regular ? [{ performance: regular, look: khach }] : []),
    ...(baker ? [{ performance: baker, look: tu }] : []),
    ...(guest ? [{ performance: guest, look: hanh }] : []),
  ];
  const View: React.FC = () => (
    <MuseumShot
      camera={camera}
      cast={cast}
      backdrop={(p, f) => (
        <>
          <Bakery p={p} frame={f} inOven={inOven?.(f)} />
          {counterBehind && <Counter p={p} frame={f} items={items(f)} />}
        </>
      )}
      foreground={(p, f) => (
        <>
          {regular && regular !== act.browses && <Tote p={p} perf={regular} f={f} />}
          {baker && <Cap p={p} perf={baker} f={f} />}
          {!inOven && !counterBehind && <Counter p={p} frame={f} items={items(f)} />}
          {extra?.(p, f)}
        </>
      )}
      air={SHOP}
      reflectionOpacity={0.08}
    />
  );
  return View;
};

const both = { paper: true, plate: {} };

const Compare = kitchen((f) => lens(-0.03 + 0.05 * ramp(f, 0, 150), 2.6 - 0.12 * ramp(f, 0, 150), -0.95), act.compares, () => ({ paperLoaf: {}, fridgeLoaf: {} }));
const Guess = kitchen((f) => lens(-0.36 - 0.04 * ramp(f, 50, 110), 1.7, 0.18), act.guesses, () => ({ paperLoaf: {}, fridgeLoaf: {} }));
const Lists = kitchen((f) => lens(0.56, 1.56 - 0.1 * ramp(f, 0, 122), 0.32), act.lists, () => ({ paperLoaf: {}, fridgeLoaf: {} }));
const Press = kitchen(
  (f) => lens(-0.76, 1.28 - 0.08 * ramp(f, 40, 118), 0.44),
  act.presses,
  (f) => ({
    paperLoaf: { dent: ramp(f, 11, 18) - ramp(f, 28, 42) },
    tablePlate: { dent: 0.08 * (pulse(f, 42, 6, 8, 8) + ramp(f, 94, 100)) },
  }),
  true,
);

const Enter = shop({
  camera: (f) => lens(-0.16 + 0.08 * ramp(f, 0, 124), 2.7 - 0.08 * ramp(f, 0, 124), -0.95),
  baker: act.greeted,
  guest: act.carries,
  regular: act.browses,
  items: () => ({ cloths: { k: 1 }, tray: true }),
  extra: (p, f) => (
    <Hold p={p} at={palmAt(act.carries, "R", f)} rotate={3}>
      <BreadBag />
    </Hold>
  ),
});
const Explain = shop({
  camera: (f) => lens(-0.06, 1.72 - 0.08 * ramp(f, 0, 144), 0.2),
  baker: act.explains,
  guest: act.asks,
  regular: act.overhears,
  items: () => ({ ...both, cloths: { k: 1 } }),
});
const Tray = shop({
  camera: (f) => lens(0.2 + 0.06 * ramp(f, 0, 134), 2.1, -0.12),
  baker: act.pointsTray,
  guest: act.follows,
  regular: act.listens,
  items: () => ({ ...both, cloths: { k: 1 }, tray: true }),
});
const Unfurl = shop({
  camera: (f) => lens(0.74, 0.8 - 0.05 * ramp(f, 0, 98), 0.56, 1.5),
  items: (f) => ({ cloths: { k: 1 - ramp(f, 34, 88), puff: ramp(f, 40, 96) }, tray: true }),
});
const Toss = shop({
  camera: lens(0.02, 1.8, 0.14),
  baker: act.tosses,
  guest: act.delights,
  items: (f) => ({ ...both, cloths: { k: 0, puff: 1 + 0.7 * pulse(f, 38, 12, 6, 24) }, tray: true }),
});
const Fold = shop({
  camera: (f) => lens(0.52, 1.26 - 0.12 * ramp(f, 0, 172), 0.5),
  baker: act.watchesFold,
  items: (f) => ({ plate: {}, cloths: { k: ramp(f, 14, 150), puff: 1 - ramp(f, 0, 50), wet: ramp(f, 118, 170) }, tray: true }),
});
const Connect = shop({
  camera: (f) => lens(-0.07 + 0.03 * ramp(f, 0, 114), 1.52, 0.33),
  baker: act.connects,
  guest: act.understands,
  items: () => ({ ...both, cloths: { k: 1, wet: 1 } }),
});
const Rows = shop({
  camera: (f) => lens(0.41 + 0.03 * ramp(f, 0, 76), 0.94, 0.46, 1.5),
  items: (f) => ({ cut: ramp(f, 4, 56), cloths: { k: 1, wet: 1 } }),
});

const Cold = kitchen((f) => lens(0.6, 1.28 - 0.08 * ramp(f, 0, 112), 0.52), act.feelsCold, (f) => ({ fridgeLoaf: {}, fridgeCloths: 0.5 * ramp(f, 46, 112) }));
const Race = kitchen((f) => lens(-0.02, 2.45 - 0.08 * ramp(f, 0, 112), -0.86), act.measures, (f) => ({ paperLoaf: {}, tableCloths: 0.3 * ramp(f, 0, 112), fridgeLoaf: {}, fridgeCloths: 0.5 + 0.5 * ramp(f, 0, 60) }));
const Realise = kitchen((f) => lens(0.33, 1.12 - 0.06 * ramp(f, 0, 108), 0.66), act.realises, (f) => ({ paperLoaf: {}, fridgeLoaf: { old: ramp(f, 46, 96) }, fridgeCloths: 1 }));

const Freeze = shop({
  camera: (f) => lens(1.45 + 0.08 * ramp(f, 50, 119), 1.95, 0.02),
  baker: act.showsFreezer,
  guest: act.wants,
  counterBehind: true,
  items: () => ({ plate: {}, cloths: { k: 1 }, wrapped: true }),
});
const Frozen = shop({
  camera: (f) => lens(2.1, 0.74 - 0.05 * ramp(f, 0, 103), 0.86),
  items: () => ({}),
});
const Advise = shop({
  camera: (f) => lens(0.08 + 0.08 * ramp(f, 60, 110), 1.86, 0.1),
  baker: act.advises,
  guest: act.learns,
  items: () => ({ wrapped: true, pack: true }),
});
const Sprinkle = shop({
  camera: (f) => lens(0.36, 1.24 - 0.06 * ramp(f, 0, 88), 0.5),
  baker: act.sprinkles,
  items: () => ({ water: true, plate: { old: 1 }, cloths: { k: 1 } }),
  extra: (p, f) => (
    <>
      {range(0, 16, 1).map((i) => {
        const t = f - (54 + i * 1.9);
        if (t < 0 || t > 14) return null;
        const a = palmAt(act.sprinkles, "R", 54 + i * 1.9);
        const s = t / 30;
        const y = a.y - 0.03 - 0.1 * s - 4.9 * s * s;
        if (y < 1.09) return null;
        const at = { x: a.x + (hash(i) - 0.5) * 0.1 + (hash(i + 8) - 0.35) * 0.3 * s, y, z: 0.34 };
        return (
          <Hold key={i} p={p} at={at}>
            <ellipse rx=".75" ry="1.150" fill="#8cc7c6" />
            <circle cx="-.2" cy="-.3" r=".3" fill="#fff6dc" />
          </Hold>
        );
      })}
    </>
  ),
});
const Bake = shop({
  camera: (f) => lens(1.02, 0.94 - 0.14 * ramp(f, 10, 110), 0.72),
  items: () => ({}),
  inOven: (f) => <OnPeel frame={f} slide={ramp(f, 0, 38)} k={1 - ramp(f, 44, 100)} />,
});
const Warm = shop({
  camera: (f) => lens(0, 1.92 - 0.06 * ramp(f, 0, 130), 0.05),
  baker: act.warns,
  guest: act.smells,
  regular: act.nods,
  items: (f) => ({ plate: {}, hot: 1 - 0.7 * ramp(f, 80, 130), cloths: { k: 0.3 * ramp(f, 80, 130), puff: 1 - ramp(f, 80, 130) } }),
});

const Return = kitchen((f) => lens(-0.12 + 0.12 * ramp(f, 0, 110), 2.6, -0.95), act.returns, () => ({ paperLoaf: {} }));
const Search = kitchen((f) => lens(0.5, 1.72 - 0.08 * ramp(f, 0, 70), 0.16), act.searches, () => ({ paperLoaf: {} }));

export const SHOTS = [
  { from: 0, to: 150, view: Compare },
  { from: 150, to: 272, view: Guess },
  { from: 272, to: 394, view: Lists },
  { from: 394, to: 512, view: Press },
  { from: 512, to: 636, view: Enter },
  { from: 636, to: 780, view: Explain },
  { from: 780, to: 914, view: Tray },
  { from: 914, to: 1012, view: Unfurl },
  { from: 1012, to: 1112, view: Toss },
  { from: 1112, to: 1284, view: Fold },
  { from: 1284, to: 1398, view: Connect },
  { from: 1398, to: 1474, view: Rows },
  { from: 1474, to: 1586, view: Cold },
  { from: 1586, to: 1698, view: Race },
  { from: 1698, to: 1806, view: Realise },
  { from: 1806, to: 1925, view: Freeze },
  { from: 1925, to: 2028, view: Frozen },
  { from: 2028, to: 2194, view: Advise },
  { from: 2194, to: 2282, view: Sprinkle },
  { from: 2282, to: 2392, view: Bake },
  { from: 2392, to: 2522, view: Warm },
  { from: 2522, to: 2648, view: Return },
  { from: 2648, to: 2726, view: Search },
] as const;
