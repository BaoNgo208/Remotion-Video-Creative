import React from "react";
import {
  type Performance,
  type Projector,
  ramp,
  type StageCamera,
} from "../../src/characters/human";
import { Hold, lens, MuseumShot, palmAt, poseAt } from "../../src/style/museum";
import { alley } from "./alley";
import * as C from "./cast";
import { florence } from "./florence";
import { gallery } from "./gallery";
import * as A from "./performance";
import { Hats, Newspaper } from "./props";
import { street } from "./street";

type Person = typeof C.lady;
type Air = React.ComponentProps<typeof MuseumShot>["air"];
type Layer = (p: Projector, f: number) => React.ReactNode;
const act = (performance: Performance, who: Person) => ({ performance, ...who });

/** One shot: people, their hats, and whatever they hold. */
const shot = (o: {
  camera: (f: number) => StageCamera;
  cast: ReturnType<typeof act>[];
  place: Layer;
  props?: Layer;
  air?: Air;
  reflect?: number;
}) => {
  const View: React.FC = () => (
    <MuseumShot
      camera={o.camera}
      cast={o.cast}
      backdrop={o.place}
      foreground={(p, f) => (
        <>
          {o.props?.(p, f)}
          <Hats p={p} f={f} cast={o.cast} />
        </>
      )}
      air={o.air}
      reflectionOpacity={o.reflect}
    />
  );
  return View;
};

/** A paper held by one hand (its lower corner) or between two. */
const paper =
  (perf: Performance, hands: "L" | "R" | "LR", news: "her" | "him" = "her", w = 30, tilt = -4): Layer =>
  (p, f) => {
    const a = palmAt(perf, hands === "R" ? "R" : "L", f);
    const b = hands === "LR" ? palmAt(perf, "R", f) : a;
    const at = {
      x: (a.x + b.x) / 2,
      y: (a.y + b.y) / 2 + (hands === "LR" ? 0.06 : 0.13),
      z: Math.max(a.z, b.z) + 0.02,
    };
    return (
      <Hold p={p} at={at} rotate={tilt}>
        <Newspaper w={w} news={news} />
      </Hold>
    );
  };

const DAY: Air = { beams: 0.6 };
const MORNING: Air = { beams: 1, beamColor: "#fff0c8" };
const LAMP: Air = { beams: 0.25, beamColor: "#ffcf8a", vignette: 0.72 };
const DUSK: Air = { beams: 0.95, beamColor: "#ffc07a", vignette: 0.7 };

const emptyDay = gallery({ art: "empty", mood: "day", ropes: true });
const emptyMorning = gallery({ art: "empty", mood: "morning" });
const monaDay = gallery({ art: "mona", mood: "day", ropes: true });

/** The panel wrapped in his spare smock, on his far side. */
const wrapped: Layer = (p, f) => {
  const { pelvis } = poseAt(A.s5Peruggia, f);
  return (
    <Hold p={p} at={{ x: pelvis.x + 0.1, y: 0.98, z: -0.42 }} rotate={-4}>
      <rect x="-37" y="-27" width="74" height="54" fill="#f0e2c4" />
      <path d="M14-27h23v54H22q6-28-8-54z" fill="#bfa594" />
      <path d="M-37-27h74v2h-72v52h-2z" fill="#fff6dc" />
      <path d="M-20-27q6 26-2 54M4-27q-5 24 3 54M-37 6q34-9 74 0" stroke="#b39a83" strokeWidth="1.400" fill="none" />
      <path d="M-37-6h74M-6-27v54" stroke="#8a5a38" strokeWidth="1.600" />
    </Hold>
  );
};

const Shot1 = shot({
  camera: (f) => lens(0.1, 2.85 - 0.25 * ramp(f, 0, 130), -1.02),
  cast: [act(A.s1Guard, C.guard), act(A.s1Lady, C.lady), act(A.s1Painter, C.painter), act(A.s1Guest, C.guest)],
  place: emptyDay,
  props: paper(A.s1Guest, "LR", "her", 32, -3),
  air: DAY,
});
const Shot2 = shot({
  camera: (f) => lens(-0.35 + 0.25 * ramp(f, 0, 128), 3.15, -1.15),
  cast: [act(A.s2Guard, C.guard)],
  place: gallery({ art: "mona", mood: "lamp", ropes: true }),
  air: LAMP,
});
const Shot3 = shot({
  camera: (f) => lens(-0.2 + 0.1 * ramp(f, 0, 122), 2.35, -0.88),
  cast: [act(A.s3Peruggia, C.peruggia)],
  place: gallery({ art: "mona", mood: "morning" }),
  air: MORNING,
});
const Shot4 = shot({
  camera: (f) => lens(0.04, 1.7 - 0.12 * ramp(f, 0, 94), 0.42),
  cast: [act(A.s4Peruggia, C.peruggia)],
  place: gallery({
    art: "mona",
    mood: "morning",
    lift: (f) => [0, -5 * ramp(f, 44, 58) + 27 * ramp(f, 58, 92), -1.6 * ramp(f, 44, 58) + 1 * ramp(f, 62, 90)],
  }),
  air: MORNING,
});
const Shot5 = shot({
  camera: (f) => lens(0.2 + 0.1 * ramp(f, 0, 52), 2.6, -0.97),
  cast: [act(A.s5Peruggia, C.peruggia)],
  place: (p, f) => (
    <>
      {emptyMorning(p, f)}
      {wrapped(p, f)}
    </>
  ),
  air: MORNING,
});
const Shot6 = shot({
  camera: (f) => lens(0.02, 2.55 - 0.2 * ramp(f, 40, 126), -0.94),
  cast: [act(A.s6Guard, C.guard), act(A.s6Painter, C.painter)],
  place: emptyDay,
  air: DAY,
});
const Shot7 = shot({
  camera: (f) => lens(0.02 + 0.05 * ramp(f, 0, 134), 1.55, 0.5),
  cast: [act(A.s7Painter, C.painter), act(A.s7Guard, C.guard)],
  place: emptyDay,
  air: DAY,
});
const Shot8 = shot({
  camera: (f) => lens(0.02, 2.8 - 0.15 * ramp(f, 0, 114), -1),
  cast: [act(A.s8Guard, C.guard), act(A.s8Lady, C.lady), act(A.s8Official, C.official), act(A.s8Painter, C.painter)],
  place: gallery({ art: "empty", mood: "lamp", ropes: true }),
  air: LAMP,
});
const Shot9 = shot({
  camera: (f) => lens(0.02, 1.7 - 0.12 * ramp(f, 0, 128), 0.42),
  cast: [act(A.s9Official, C.official), act(A.s9Painter, C.painter)],
  place: monaDay,
  air: DAY,
});
const Shot10 = shot({
  camera: (f) => lens(0.22 - 0.15 * ramp(f, 0, 109), 2.7, -1),
  cast: [act(A.s10Worker, { look: C.worker.look }), act(A.s10Lady, C.lady)],
  place: monaDay,
  air: DAY,
});
const Shot11 = shot({
  camera: (f) => lens(0.22 + 0.08 * ramp(f, 0, 135), 2.75, -1),
  cast: [act(A.s11Guest, C.guest), act(A.s11Seller, C.seller), act(A.s11Lady, C.lady), act(A.s11Worker, C.worker)],
  place: street("day"),
  props: paper(A.s11Seller, "L"),
  air: DAY,
  reflect: 0.05,
});
const Shot12 = shot({
  camera: (f) => lens(0, 1.4 - 0.06 * ramp(f, 0, 82), 0.62),
  cast: [act(A.s12Seller, C.seller), act(A.s12Worker, C.worker)],
  place: street("day"),
  props: paper(A.s12Seller, "L"),
  air: DAY,
});
const Shot13 = shot({
  camera: (f) => lens(0.16, 2.95 - 0.15 * ramp(f, 50, 128), -1.06),
  cast: [act(A.s13Guard, C.guard), act(A.s13Painter, C.painter), act(A.s13Lady, C.lady), act(A.s13Guest, C.guest)],
  place: emptyDay,
  air: DAY,
});
const Shot14 = shot({
  camera: (f) => lens(-0.05 + 0.15 * ramp(f, 0, 146), 2.85, -1.05),
  cast: [act(A.s14Owner, C.owner), act(A.s14Neighbour, C.neighbour)],
  place: alley("open", "day"),
  air: DAY,
  reflect: 0.05,
});
const Shot15 = shot({
  camera: (f) => lens(0.08, 2.6 - 0.12 * ramp(f, 0, 132), -0.96),
  cast: [act(A.s15Uncle, C.uncle), act(A.s15Sister, C.sister), act(A.s15Neighbour, C.neighbour), act(A.s15Young, C.youngMan)],
  place: alley("closed", "day"),
  air: DAY,
  reflect: 0.05,
});
const Shot16 = shot({
  camera: (f) => lens(0.2 + 0.1 * ramp(f, 40, 110), 1.95, -0.55),
  cast: [act(A.s16Uncle, C.uncle), act(A.s16Neighbour, C.neighbour)],
  place: alley("closed", "night"),
  air: LAMP,
  reflect: 0.05,
});
const Shot17 = shot({
  camera: (f) => lens(0.1, 1.64 - 0.08 * ramp(f, 0, 92), 0.5),
  cast: [act(A.s17Uncle, C.uncle), act(A.s17Young, C.youngMan), act(A.s17Neighbour, C.neighbour)],
  place: alley("closed", "night"),
  air: LAMP,
});
const Shot18 = shot({
  camera: (f) => lens(0.03, 1.85 - 0.12 * ramp(f, 0, 100), 0.25),
  cast: [act(A.s18Dealer, C.dealer), act(A.s18Peruggia, C.peruggia)],
  place: florence,
  air: DUSK,
});
const Shot19 = shot({
  camera: (f) => lens(-0.04 + 0.06 * ramp(f, 0, 96), 1.5, 0.52),
  cast: [act(A.s19Seller, C.seller), act(A.s19Lady, C.lady)],
  place: street("night", "him"),
  props: paper(A.s19Seller, "L", "him", 32),
  air: LAMP,
});
const Shot20 = shot({
  camera: (f) => lens(0, 2.9 - 0.25 * ramp(f, 0, 142), -1.02),
  cast: [act(A.s20Guard, C.guard), act(A.s20Lady, C.lady), act(A.s20Painter, C.painter), act(A.s20Guest, C.guest)],
  place: monaDay,
  air: DAY,
});
const Shot21 = shot({
  camera: (f) => lens(0.02, 1.4 - 0.1 * ramp(f, 0, 79), 0.75),
  cast: [act(A.s21Lady, C.lady), act(A.s21Guest, C.guest)],
  place: monaDay,
  air: DAY,
});
const Shot22 = shot({
  camera: (f) => lens(0.03, 1.8 - 0.12 * ramp(f, 40, 150), 0.32),
  cast: [act(A.s22Painter, C.painter), act(A.s22Lady, C.lady)],
  place: monaDay,
  props: paper(A.s22Lady, "L", "her", 26, 6),
  air: { beams: 1 },
});
/** The page rides above her hands, with fingers closed over its lower corners. */
const pageInHands: Layer = (p, f) => {
  const l = palmAt(A.s23Lady, "L", f);
  const r = palmAt(A.s23Lady, "R", f);
  const at = { x: (l.x + r.x) / 2, y: (l.y + r.y) / 2 + 0.13, z: Math.max(l.z, r.z) + 0.02 };
  return (
    <Hold p={p} at={at} rotate={4}>
      <Newspaper w={25} news="her" />
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`} fill="#ecbd95" stroke="#a8694f" strokeWidth=".3">
          {[4.4, 5, 4.7, 3.8].map((w, i) => (
            <rect key={i} x={13.3 - w} y={9.4 + i * 1.6} width={w} height="1.8" rx=".9" />
          ))}
        </g>
      ))}
    </Hold>
  );
};
const Shot23 = shot({
  camera: (f) => lens(0.22 - 0.04 * ramp(f, 60, 139), 1.2, 0.66),
  cast: [act(A.s23Lady, C.lady)],
  place: monaDay,
  props: pageInHands,
  air: { beams: 1 },
});
const Shot24 = shot({
  camera: (f) => lens(0.16 + 0.08 * ramp(f, 40, 123), 2.55, -0.95),
  cast: [act(A.s24Lady, C.lady)],
  place: gallery({ art: "mona", mood: "dusk", ropes: true, sunFrame: (f) => ramp(f, 8, 70) }),
  air: DUSK,
});
const Shot25 = shot({
  camera: (f) => lens(0.38, 1.94 - 0.07 * ramp(f, 0, 110), 0.42),
  cast: [act(A.s25Lady, C.lady)],
  place: gallery({ art: "mona", mood: "dusk", ropes: true, sunFrame: () => 1 }),
  air: DUSK,
});

export const SHOTS = [
  { from: 0, to: 130, view: Shot1 },
  { from: 130, to: 258, view: Shot2 },
  { from: 258, to: 380, view: Shot3 },
  { from: 380, to: 474, view: Shot4 },
  { from: 474, to: 526, view: Shot5 },
  { from: 526, to: 652, view: Shot6 },
  { from: 652, to: 786, view: Shot7 },
  { from: 786, to: 900, view: Shot8 },
  { from: 900, to: 1028, view: Shot9 },
  { from: 1028, to: 1137, view: Shot10 },
  { from: 1137, to: 1272, view: Shot11 },
  { from: 1272, to: 1354, view: Shot12 },
  { from: 1354, to: 1482, view: Shot13 },
  { from: 1482, to: 1628, view: Shot14 },
  { from: 1628, to: 1760, view: Shot15 },
  { from: 1760, to: 1908, view: Shot16 },
  { from: 1908, to: 2000, view: Shot17 },
  { from: 2000, to: 2100, view: Shot18 },
  { from: 2100, to: 2196, view: Shot19 },
  { from: 2196, to: 2338, view: Shot20 },
  { from: 2338, to: 2417, view: Shot21 },
  { from: 2417, to: 2598, view: Shot22 },
  { from: 2598, to: 2737, view: Shot23 },
  { from: 2737, to: 2860, view: Shot24 },
  { from: 2860, to: 2996, view: Shot25 },
] as const;
