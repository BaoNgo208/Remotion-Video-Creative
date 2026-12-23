import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  createPerformance,
  type Key,
  type Projector,
  ramp,
  relaxedArm,
  standSteps,
  walkSteps,
} from "../../characters/human";
import {
  BODY,
  ContactShadow,
  dress,
  lens,
  LightPool,
  type CaptionLine,
  MuseumCaptions,
  MuseumShot,
  PerspectiveFloor,
  ShadowFall,
} from ".";

/** The museum-visit style carried to a different world: a lane at dusk. */
const courier = dress({
  build: "male",
  garment: "shirt",
  main: "#3f7a70",
  accent: "#e8c67c",
  trousers: "#3d3a55",
  skin: "#c98f68",
});
const vendor = dress({
  build: "female",
  garment: "apron",
  main: "#b9574a",
  accent: "#ead9b5",
  trousers: "#4a3a4d",
  skin: "#d9a17a",
  hair: "#4a3338",
  age: 0.5,
});

const walk = walkSteps({ from: [-1.75, 0.1], to: [-0.45, 0.1], start: -6 });
const swing: readonly Key[] = [
  [0, 1],
  [walk.end - 14, 1],
  [walk.end + 12, 0],
];
const looksUp = walk.end + 10;
export const courierWalk = createPerformance(walk.yaw, {
  duration: 150,
  proportions: BODY.male,
  steps: walk.steps,
  weight: walk.weight,
  arms: { L: relaxedArm(swing), R: relaxedArm(swing, 0.9) },
  chestLean: [
    [0, 2, 0],
    [looksUp, 1, 0],
    [looksUp + 18, -5, 0],
  ],
  head: [
    [0, walk.yaw, 0, 0],
    [looksUp, walk.yaw, 2, 0],
    [looksUp + 16, 62, -24, 3],
  ],
  face: [
    [0, 0, 0.1, 0],
    [looksUp + 16, 0.7, 0.1, 0.25],
  ],
  seed: 5,
});
export const vendorNotices = createPerformance(-24, {
  duration: 150,
  proportions: BODY.female,
  steps: standSteps([0.55, -0.12], -24),
  head: [
    [0, -20, 10, 0],
    [looksUp + 14, -34, 4, 0],
    [looksUp + 28, -58, 0, -2],
    [looksUp + 44, -30, -20, 0],
  ],
  seed: 9,
});

const WALL = -1.4;
const House = () => (
  <g>
    <rect x="-900" y="-900" width="1800" height="900" fill="#b9794f" />
    <LightPool cx={70} cy={-215} rx={270} ry={210} />
    {/* Shutter door */}
    <rect x="-250" y="-262" width="190" height="262" fill="#3b2433" />
    <rect x="-240" y="-252" width="170" height="252" fill="#53736d" />
    {Array.from({ length: 12 }, (_, i) => (
      <g key={i}>
        <rect
          x="-240"
          y={-252 + i * 21}
          width="170"
          height="3"
          fill="#2f4a4c"
        />
        <rect
          x="-240"
          y={-249 + i * 21}
          width="170"
          height="2"
          fill="#86a596"
        />
      </g>
    ))}
    {/* Window with lit room */}
    <rect x="16" y="-270" width="132" height="116" fill="#5a3330" />
    <rect x="24" y="-262" width="116" height="100" fill="#f3b765" />
    <path d="M24-262h116v26q-58 20-116 0z" fill="#ffd98f" />
    <path d="M82-262v100M24-212h116" stroke="#7a4636" strokeWidth="6" />
    <rect x="8" y="-154" width="148" height="9" fill="#d8b283" />
    {/* Plaster base and worn patches */}
    <rect x="-900" y="-58" width="1800" height="58" fill="#7e5147" />
    <rect x="-900" y="-60" width="1800" height="3" fill="#dba878" />
    {[-330, -30, 190, 300].map((x, i) => (
      <path
        key={x}
        d={`M${x} ${-120 - i * 22}q18-14 40-2 6 16-12 22-26 4-28-20z`}
        fill="#99583f"
        opacity=".55"
      />
    ))}
    <ShadowFall x={-900} y={-900} width={1800} height={860} strength={0.78} />
    {/* Awning, drawn after the shadow so it catches light */}
    {Array.from({ length: 9 }, (_, i) => (
      <path
        key={i}
        d={`M${-10 + i * 24}-332h24l3 48q-13 12-26 0z`}
        fill={i % 2 ? "#ecd3a4" : "#a8423a"}
      />
    ))}
    <path d="M-10-334h216v5H-10z" fill="#ffe2a6" />
  </g>
);

const Cart = () => (
  <g>
    <ContactShadow rx={66} />
    {[-34, 36].map((x) => (
      <g key={x} transform={`translate(${x} -17)`}>
        <circle r="17" fill="#33222b" />
        <circle r="12" fill="#a97f58" />
        <circle r="3.500" fill="#33222b" />
        <path d="M0-12V12M-12 0H12" stroke="#33222b" strokeWidth="2" />
      </g>
    ))}
    <rect x="-56" y="-88" width="112" height="62" fill="#8f3b35" />
    <rect x="26" y="-88" width="30" height="62" fill="#6b2a30" />
    <rect x="-56" y="-88" width="112" height="4" fill="#d5705a" />
    <rect x="-60" y="-98" width="120" height="11" fill="#dcb47c" />
    <rect x="-60" y="-98" width="120" height="3" fill="#fff0c9" />
    {[-38, -10, 18].map((x) => (
      <g key={x} transform={`translate(${x} -104)`}>
        <path d="M-17 5q3-15 19-14 16 1 17 14z" fill="#d9964a" />
        <path
          d="M-12 1q4-9 14-8"
          stroke="#ffd98f"
          strokeWidth="2.500"
          fill="none"
        />
        <path d="M2-7l5 8M9-5l4 7" stroke="#8f5528" strokeWidth="2" />
      </g>
    ))}
  </g>
);

const backdrop = (p: Projector) => (
  <>
    <g transform={p.plane(WALL)}>
      <House />
    </g>
    <PerspectiveFloor
      p={p}
      back={WALL}
      base="#a47862"
      dark="#855a55"
      line="#5b3338"
      size={0.44}
      lightX={0.2}
    />
  </>
);
const cartInFront = (p: Projector) => (
  <g transform={`${p.plane(0.35)} translate(92 0)`}>
    <Cart />
  </g>
);

const LINES: readonly CaptionLine[] = [
  { text: "Một anh giao hàng đi ngang, bỗng dừng lại,", from: 8, to: 84 },
  { text: "ngửa mặt lên trời.", from: 84, to: 140 },
];
export const STREET_EXAMPLE_FRAMES = 240;

export const StreetExample: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={150}>
      <MuseumShot
        camera={(f) => lens(-0.1 + 0.12 * ramp(f, 0, 150), 2.5, -0.75)}
        cast={[
          { performance: courierWalk, look: courier },
          { performance: vendorNotices, look: vendor },
        ]}
        backdrop={backdrop}
        foreground={cartInFront}
        reflectionOpacity={0.07}
      />
    </Sequence>
    <Sequence from={150} durationInFrames={90}>
      <MuseumShot
        camera={(f) => lens(-0.42, 1.2 - 0.06 * ramp(f, 0, 90), 0.62)}
        cast={[{ performance: courierLooks, look: courier }]}
        backdrop={backdrop}
      />
    </Sequence>
    <MuseumCaptions lines={LINES} />
  </AbsoluteFill>
);

export const courierLooks = createPerformance(52, {
  duration: 90,
  proportions: BODY.male,
  steps: standSteps([-0.45, 0.1], 52),
  head: [
    [0, 40, -14, 3],
    [40, 34, -20, 2],
    [70, 8, 2, -3],
  ],
  face: [
    [0, 0.6, 0.1, 0.2],
    [70, 0.1, 0.6, 0.1],
  ],
  seed: 12,
});
