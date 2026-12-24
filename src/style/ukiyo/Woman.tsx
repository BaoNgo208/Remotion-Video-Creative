/**
 * A standing beauty in the manner of old woodblock prints, drawn by hand in
 * pixels around her feet (0, 0). The robe is one shape; sleeve lines are left
 * open at the shoulder.
 */
import React, { createContext, useContext } from "react";
import { Hand } from "./Hand";
import { Leaf, Mum, Plum } from "./Flora";
import { brush, CREAM, curve, OCHRE, RED, SKIN, SUMI, type P } from "./ink";
import {
  bodyWarp,
  chain,
  farWarp,
  handAt,
  NEAR,
  sleeveWarp,
  type Motion,
  type Warp,
} from "./motion";

/** How the cloth under the drawing has moved. */
const Moved = createContext<Warp>((q) => q);

const B: React.FC<{
  p: readonly P[];
  w: number;
  c?: string;
  h?: number;
}> = ({ p, w, c = SUMI, h }) => {
  const warp = useContext(Moved);
  return <path d={brush(p.map(warp), w, h)} fill={c} />;
};

export const ROBE: P[] = [
  [6, -694],
  [36, -676],
  [68, -648],
  [92, -600],
  [97, -535],
  [90, -470],
  [97, -400],
  [110, -300],
  [120, -200],
  [142, -110],
  [186, -44],
  [240, -8],
  [206, 16],
  [110, 20],
  [20, 12],
  [-50, 18],
  [-112, 12],
  [-138, -4],
  [-120, -60],
  [-100, -150],
  [-93, -250],
  [-96, -350],
  [-88, -430],
  [-80, -500],
  [-90, -560],
  [-88, -615],
  [-68, -652],
  [-48, -676],
];

const FAR: P[] = [
  [-70, -648],
  [-104, -596],
  [-130, -530],
  [-152, -458],
  [-162, -424],
  [-160, -340],
  [-150, -262],
  [-140, -244],
  [-104, -248],
  [-84, -280],
  [-80, -420],
  [-76, -540],
];

/** Outline used for the shadow on the screen. */
export const silhouette = (m: Motion) => {
  const body = bodyWarp(m);
  return [
    ROBE.map(body),
    NEAR.map(chain(sleeveWarp(m), body)),
    FAR.map(chain(farWarp(m), body)),
  ]
    .map((q) => curve(q, true))
    .join("");
};

const HAIR: P[] = [
  [-33, -48],
  [-40, -66],
  [-30, -92],
  [0, -106],
  [32, -102],
  [56, -82],
  [72, -50],
  [76, -14],
  [70, 16],
  [80, 40],
  [70, 58],
  [50, 46],
  [37, 24],
  [34, 0],
  [30, -22],
  [17, -42],
  [-4, -52],
  [-22, -51],
];
const KNOT: P[] = [
  [4, -98],
  [-12, -118],
  [-2, -140],
  [26, -150],
  [56, -142],
  [72, -120],
  [60, -100],
  [32, -94],
];
export const hairSilhouette = curve(HAIR, true) + curve(KNOT, true);
export const FACE: P[] = [
  [-28, -52],
  [-38, -30],
  [-40, -12],
  [-42, 8],
  [-40, 30],
  [-33, 51],
  [-20, 65],
  [-4, 65],
  [16, 50],
  [29, 28],
  [35, 4],
  [32, -28],
  [6, -58],
];

const MUMS: [number, number, number, string][] = [
  [80, -572, 17, CREAM],
  [-62, -606, 15, "#c9654a"],
  [78, -505, 19, "#c9654a"],
  [12, -505, 15, CREAM],
  [50, -420, 21, CREAM],
  [88, -335, 18, "#c9654a"],
  [16, -345, 17, "#c9654a"],
  [52, -285, 16, CREAM],
  [66, -215, 23, CREAM],
  [18, -165, 19, "#c9654a"],
  [98, -125, 21, "#c9654a"],
  [44, -85, 25, CREAM],
  [-120, -500, 15, CREAM],
  [-128, -395, 19, "#c9654a"],
  [-122, -300, 17, CREAM],
  [130, -45, 23, CREAM],
  [-104, -90, 16, CREAM],
];
const PLUMS: [number, number, number, number][] = [
  [30, -640, 9, 0],
  [72, -612, 8, 30],
  [48, -540, 8, 10],
  [36, -450, 9, 50],
  [94, -450, 9, 20],
  [16, -400, 8, 0],
  [62, -360, 9, 40],
  [30, -305, 8, 15],
  [92, -290, 8, 60],
  [36, -215, 9, 25],
  [104, -190, 10, 0],
  [60, -150, 9, 45],
  [2, -200, 8, 10],
  [14, -60, 10, 30],
  [90, -30, 9, 5],
  [176, -46, 9, 35],
  [128, -92, 9, 20],
  [-100, -560, 8, 0],
  [-140, -440, 9, 25],
  [-104, -430, 8, 50],
  [-146, -345, 8, 10],
  [-108, -270, 9, 40],
  [-100, -160, 8, 0],
  [-116, -40, 9, 30],
];
/** Stems the flowers grow along. */
const STEMS: P[][] = [
  [
    [96, -640],
    [62, -590],
    [74, -530],
    [36, -470],
    [56, -400],
    [20, -340],
    [44, -262],
  ],
  [
    [-60, -640],
    [-112, -540],
    [-116, -450],
    [-140, -380],
    [-116, -300],
    [-128, -250],
  ],
  [
    [70, -240],
    [40, -190],
    [92, -140],
    [50, -90],
    [110, -50],
    [190, -34],
  ],
];
const LEAVES: [number, number, number][] = [
  [70, -556, 110],
  [40, -475, 200],
  [70, -385, 40],
  [0, -310, 250],
  [30, -240, 160],
  [88, -180, 70],
  [40, -130, 20],
  [-6, -110, 110],
  [80, -60, 330],
  [-136, -450, 80],
  [-112, -340, 240],
  [20, -575, 130],
  [165, -30, 200],
];

const Cloth: React.FC<{
  id: string;
  shape: string;
  shade?: React.ReactNode;
}> = ({ id, shape, shade }) => {
  const warp = useContext(Moved);
  const [gx, gy] = warp([30, -420]);
  return (
    <g>
      <clipPath id={id}>
        <path d={shape} />
      </clipPath>
      <pattern
        id={`hemp-${id}`}
        href="#hemp"
        patternTransform={`translate(${gx} ${gy})`}
      />
      <path d={shape} fill="url(#robe)" />
      <path d={shape} fill={`url(#hemp-${id})`} />
      <g clipPath={`url(#${id})`}>
        {/* Stream winding along the hem */}
        {[0, 6, 12, 18, 24, 30, 36].map((o, i) => (
          <B
            key={o}
            c={i % 2 ? CREAM : "#d8b878"}
            w={2.2}
            p={[
              [-150, -40 - o],
              [-90, -62 - o],
              [-30, -28 - o],
              [40, -34 - o],
              [90, -86 - o],
              [160, -60 - o],
              [250, -14 - o],
            ]}
          />
        ))}
        {STEMS.map((p, i) => (
          <B key={i} c="#a59a68" w={3.2} p={p} />
        ))}
        {LEAVES.map(([x, y, t]) => (
          <React.Fragment key={`${x}${y}`}>
            <Leaf at={warp([x, y])} t={t} />
            <Leaf at={warp([x, y])} t={t + 55} c="#5f7a68" />
          </React.Fragment>
        ))}
        {PLUMS.map(([x, y, r, t]) => (
          <Plum key={`${x}${y}`} at={warp([x, y])} r={r} t={t} />
        ))}
        {MUMS.map(([x, y, r, c]) => (
          <Mum key={`${x}${y}`} at={warp([x, y])} r={r} c={c} />
        ))}
        {shade}
      </g>
    </g>
  );
};

/** Darker print along a fold. */
const Shade: React.FC<{ p: P[]; w: number }> = ({ p, w }) => {
  const warp = useContext(Moved);
  return <path d={brush(p.map(warp), w)} fill="#1c1f38" opacity={0.3} />;
};

const Collar: React.FC<{ p: P[]; w: number; c: string }> = ({
  p: drawn,
  w,
  c,
}) => {
  const p = drawn.map(useContext(Moved));
  const [[x, y], [nx, ny]] = p;
  const l = Math.hypot(nx - x, ny - y);
  const dx = (-(ny - y) / l) * (w / 2 + 1);
  const dy = ((nx - x) / l) * (w / 2 + 1);
  return (
    <g fill="none" strokeLinecap="butt">
      <path d={curve(p)} stroke={SUMI} strokeWidth={w + 3} />
      <path d={curve(p)} stroke={c} strokeWidth={w} />
      <path
        d={`M${x - dx} ${y - dy}L${x + dx} ${y + dy}`}
        stroke={SUMI}
        strokeWidth={1.6}
        strokeLinecap="round"
      />
    </g>
  );
};

const Head: React.FC<{ gaze: number; lid: number; wind: number }> = ({
  gaze,
  lid,
  wind,
}) => (
  <g>
    <path d={curve(KNOT, true)} fill={SUMI} />
    {/* Back pins */}
    <g stroke={SUMI} strokeWidth={1.2} fill={OCHRE}>
      <path d="M56 -116L112 -140L113 -135L57 -109Z" />
      <circle cx={114} cy={-138} r={6} fill={RED} />
      <path d="M58 -104L116 -112L116 -107L58 -98Z" />
      <circle cx={118} cy={-110} r={5} />
    </g>
    <path d={curve(FACE, true)} fill={SKIN} />
    <radialGradient id="blush">
      <stop offset={0} stopColor="#dd8f74" stopOpacity={0.5} />
      <stop offset={1} stopColor="#dd8f74" stopOpacity={0} />
    </radialGradient>
    <ellipse cx={2} cy={19} rx={19} ry={13} fill="url(#blush)" />
    {/* Ear */}
    <path d="M33 -12C42 -18 48 -6 43 6C40 14 35 16 33 12Z" fill={SKIN} />
    <B
      w={2}
      p={[
        [33, -12],
        [43, -14],
        [45, 0],
        [39, 13],
        [33, 13],
      ]}
    />
    <B
      w={1.4}
      p={[
        [36, -6],
        [41, -4],
        [38, 5],
      ]}
    />
    {/* Face contour in one breath, brow to jaw */}
    <B
      w={2.6}
      h={0.7}
      p={[
        [-31, -48],
        [-38, -30],
        [-39, -14],
        [-42, 8],
        [-40, 30],
        [-33, 51],
        [-20, 65],
        [-4, 65],
        [16, 50],
        [30, 26],
      ]}
    />
    {/* Brows, soft and high */}
    <B
      w={4.6}
      p={[
        [-10, -33],
        [4, -38.5],
        [21, -36],
      ]}
    />
    <B
      w={3.8}
      p={[
        [-37, -34],
        [-32, -37.5],
        [-26, -35.5],
      ]}
    />
    {/* Long narrow eyes */}
    <clipPath id="near-eye">
      <path d={`M-13 -4Q2 ${-15 + lid * 9} 20 -8Q4 2 -13 -4Z`} />
    </clipPath>
    <path d={`M-13 -4Q2 ${-15 + lid * 9} 20 -8Q4 2 -13 -4Z`} fill="#fbf3e2" />
    <circle
      cx={1 + gaze * 5}
      cy={-6.5}
      r={4.2}
      fill={SUMI}
      clipPath="url(#near-eye)"
    />
    <B
      w={3.4}
      h={0.6}
      p={[
        [-15, -3],
        [-4, -8.5 + lid * 4],
        [8, -9.8 + lid * 4],
        [24, -9],
      ]}
    />
    <B
      w={1.2}
      p={[
        [-11, -3.5],
        [3, -0.5],
        [17, -6.5],
      ]}
    />
    <B
      w={1.1}
      p={[
        [-9, -13],
        [4, -17],
        [18, -14],
      ]}
    />
    <path
      d={`M-37 -6Q-31 ${-12 + lid * 6} -25 -5Q-31 -1 -37 -6Z`}
      fill="#fbf3e2"
    />
    <ellipse
      cx={-31.5 + gaze * 2.5}
      cy={-6}
      rx={2.5}
      ry={3 - lid * 2}
      fill={SUMI}
    />
    <B
      w={2.7}
      p={[
        [-39, -5],
        [-32, -10 + lid * 4],
        [-24, -4],
      ]}
    />
    <B
      w={1}
      p={[
        [-36, -4],
        [-31, -2],
        [-26, -4],
      ]}
    />
    {/* Nose in one hooked line */}
    <B
      w={2.3}
      h={0.75}
      p={[
        [-20, -14],
        [-24, -2],
        [-31, 13],
        [-32, 18],
        [-25, 20],
      ]}
    />
    <B
      w={1.5}
      p={[
        [-21, 14],
        [-18, 18],
        [-22, 21],
      ]}
    />
    {/* Small mouth */}
    <path
      d="M-32 37Q-29 32 -25.500 35Q-20 31.500 -13 37Q-19 45 -26 44Q-30 43 -32 37Z"
      fill={RED}
    />
    <B
      w={1.8}
      p={[
        [-34, 37],
        [-26, 38.5],
        [-19, 37.5],
        [-11, 36],
      ]}
    />
    <B
      w={1.2}
      p={[
        [-28, 51],
        [-23, 53],
        [-18, 51],
      ]}
    />
    {/* Hair mass and comb tracks */}
    <path d={curve(HAIR, true)} fill={SUMI} />
    {Array.from({ length: 13 }, (_, i) => (
      <B
        key={i}
        c={i % 3 ? "#5d5761" : "#8a828c"}
        w={i % 3 ? 0.9 : 1.3}
        p={[
          [-28 + i * 3.9, -56 + i * 0.6],
          [-6 + i * 3.9, -90 + i * 2.7],
          [34 + i * 2.2, -80 + i * 4.8],
          [47 + i * 1.7, -24 + i * 2.4],
          [44 + i * 2, 12 + i * 2.6],
        ]}
      />
    ))}
    {Array.from({ length: 8 }, (_, i) => (
      <B
        key={i}
        c={i % 3 ? "#5d5761" : "#8a828c"}
        w={i % 3 ? 0.9 : 1.3}
        p={[
          [0 + i * 3.4, -104 - i * 1.4],
          [-4 + i * 4, -126 + i * 2],
          [26 + i * 2.6, -144 + i * 4.4],
          [62 - i * 1.6, -122 + i * 2.2],
        ]}
      />
    ))}
    {/* Ribbon and comb */}
    <path
      d="M2 -103Q28 -90 62 -104L60 -95Q28 -82 0 -96Z"
      fill={RED}
      stroke={SUMI}
      strokeWidth={1.5}
    />
    <path
      d="M-24 -86Q-14 -112 16 -110Q4 -98 -4 -80Q-14 -78 -24 -86Z"
      fill={OCHRE}
      stroke={SUMI}
      strokeWidth={1.8}
    />
    <B
      w={1.2}
      p={[
        [-16, -86],
        [-7, -98],
        [8, -104],
      ]}
    />
    {/* Front pin with a hanging ornament */}
    <path
      d="M-10 -106L-62 -124L-63 -119L-12 -100Z"
      fill={OCHRE}
      stroke={SUMI}
      strokeWidth={1.2}
    />
    <g transform={`translate(-62 -121) rotate(${wind * 1.3})`}>
      <path d="M0 0V26M-6 3V22M6 3V22" stroke={SUMI} strokeWidth={1.3} />
      {[
        [-6, 24],
        [0, 29],
        [6, 24],
      ].map(([x, y]) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r={3.4}
          fill={RED}
          stroke={SUMI}
          strokeWidth={1}
        />
      ))}
      <circle r={5} fill={CREAM} stroke={SUMI} strokeWidth={1.2} />
    </g>
    {/* Loose strands */}
    <B
      w={2}
      h={0.2}
      p={[
        [34, 12],
        [31, 30],
        [36 + wind * 0.5, 48],
        [31 + wind, 68],
      ]}
    />
  </g>
);

export const Woman: React.FC<{
  tilt: number;
  gaze: number;
  lid: number;
  wind: number;
  breath: number;
  m: Motion;
}> = ({ tilt, gaze, lid, wind, breath, m }) => {
  const near = NEAR;
  const far = FAR;
  const body = bodyWarp(m);
  const onFar = chain(farWarp(m), body);
  const onNear = chain(sleeveWarp(m), body);
  const drawn = (warp: Warp, p: readonly P[], closed = false) =>
    curve(p.map(warp), closed);
  const hand = handAt(m);
  const neck = body([-31, -708]);
  const step = body([-128, 6]);
  return (
    <g>
      <defs>
        <linearGradient
          id="robe"
          gradientUnits="userSpaceOnUse"
          x1={0}
          y1={-690}
          x2={0}
          y2={20}
        >
          <stop offset={0} stopColor="#34405e" />
          <stop offset={0.5} stopColor="#3f4663" />
          <stop offset={0.78} stopColor="#6d5565" />
          <stop offset={1} stopColor="#a5654c" />
        </linearGradient>
        {/* Hemp-leaf ground, printed faintly under the flowers */}
        <pattern id="hemp" width={26} height={45} patternUnits="userSpaceOnUse">
          <path
            d="M13 0V15M0 7.5L13 15L26 7.5M0 7.5V37.5M26 7.5V37.5M13 15L0 22.500M13 15L26 22.500M13 30L0 22.500M13 30L26 22.500M13 15V30M13 30V45M0 37.500L13 30L26 37.500"
            fill="none"
            stroke="#c9b98f"
            strokeWidth={0.7}
            opacity={0.3}
          />
        </pattern>
        <pattern
          id="brocade"
          width={18}
          height={18}
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M9 0L18 9L9 18L0 9Z"
            fill="none"
            stroke="#e0c98e"
            strokeWidth={1.3}
          />
          <path d="M9 5L13 9L9 13L5 9Z" fill="#c9654a" />
          <circle r={1.6} fill="#e0c98e" />
          <circle cx={18} r={1.6} fill="#e0c98e" />
          <circle cy={18} r={1.6} fill="#e0c98e" />
          <circle cx={18} cy={18} r={1.6} fill="#e0c98e" />
        </pattern>
      </defs>
      <Moved.Provider value={onFar}>
        {/* Far sleeve with its red lining */}
        <path
          d={drawn(
            onFar,
            far.map(([x, y]) => [x - 7, y + 9] as P),
            true,
          )}
          fill={RED}
          stroke={SUMI}
          strokeWidth={1.5}
        />
        <Cloth id="far" shape={drawn(onFar, far, true)} />
        <B w={4} p={far.slice(0, 5)} />
        <B w={4.5} p={far.slice(4, 10)} />
        <B
          w={2.6}
          p={[
            [-128, -500],
            [-138, -440],
            [-132, -360],
            [-138, -290],
          ]}
        />
        <B
          w={2.2}
          p={[
            [-112, -480],
            [-114, -400],
            [-106, -310],
          ]}
        />
      </Moved.Provider>
      {/* White toe showing under the hem as she steps */}
      <path
        d={`M${step[0] + 40} ${step[1] - 22}C${step[0] + 8} ${step[1] - 24} ${step[0] - 10} ${step[1] - 12} ${step[0] - 21} ${step[1] - 1}C${step[0] - 27} ${step[1] + 7} ${step[0] - 18} ${step[1] + 12} ${step[0] - 6} ${step[1] + 12}L${step[0] + 40} ${step[1] + 12}Z`}
        fill="#f6ecd6"
        stroke={SUMI}
        strokeWidth={2.2}
      />
      <Moved.Provider value={body}>
        {/* Bow of the sash behind her */}
        <path
          d={drawn(
            body,
            [
              [84, -520],
              [128, -548],
              [150, -512],
              [146, -440],
              [120, -412],
              [86, -436],
            ],
            true,
          )}
          fill="#5f7152"
          stroke={SUMI}
          strokeWidth={3}
        />
        <path
          d={drawn(
            body,
            [
              [84, -520],
              [128, -548],
              [150, -512],
              [146, -440],
              [120, -412],
              [86, -436],
            ],
            true,
          )}
          fill="url(#brocade)"
          stroke={SUMI}
          strokeWidth={3}
        />
        <B
          w={2.6}
          p={[
            [92, -505],
            [122, -500],
            [138, -450],
          ]}
        />
        <B
          w={2.2}
          p={[
            [92, -470],
            [116, -462],
            [124, -428],
          ]}
        />

        <Cloth
          id="body"
          shape={drawn(body, ROBE, true)}
          shade={
            <>
              <Shade
                w={34}
                p={[
                  [-30, -262],
                  [40, -246],
                  [104, -262],
                ]}
              />
              <Shade
                w={22}
                p={[
                  [100, -440],
                  [84, -330],
                  [90, -200],
                  [128, -80],
                  [186, -10],
                ]}
              />
              <Shade
                w={18}
                p={[
                  [68, -250],
                  [58, -170],
                  [82, -70],
                  [124, 14],
                ]}
              />
            </>
          }
        />
        {/* Under-robes seen where the front parts */}
        <path
          d={drawn(
            body,
            [
              [-34, -436],
              [-52, -330],
              [-66, -200],
              [-92, -70],
              [-124, 8],
              [-70, 15],
              [-12, 14],
              [-26, -80],
              [-28, -200],
              [-22, -330],
            ],
            true,
          )}
          fill={RED}
        />
        <path
          d={drawn(
            body,
            [
              [-44, -420],
              [-62, -300],
              [-78, -170],
              [-104, -50],
              [-130, 6],
              [-100, 11],
              [-78, -50],
              [-60, -170],
              [-48, -300],
            ],
            true,
          )}
          fill={CREAM}
        />
        {Array.from({ length: 22 }, (_, i) => {
          const y = -360 + Math.floor(i / 2) * 33;
          const x = -44 - (y + 360) * 0.045 + (i % 2) * 17;
          const [px, py] = body([x, y]);
          return (
            <path key={i} d={`M${px} ${py}l4 4l-4 4l-4 -4z`} fill="#e9c98f" />
          );
        })}
        <B
          w={4.5}
          h={0.7}
          p={[
            [-34, -436],
            [-24, -330],
            [-30, -200],
            [-26, -80],
            [-10, 14],
          ]}
        />
        <B
          w={2.8}
          p={[
            [-38, -430],
            [-52, -300],
            [-64, -170],
            [-82, -50],
            [-100, 10],
          ]}
        />
        <B
          w={2.2}
          p={[
            [-34, -300],
            [-44, -180],
            [-48, -70],
            [-56, 8],
          ]}
        />
        {/* Folds */}
        <B
          w={3.6}
          h={0.3}
          p={[
            [92, -440],
            [74, -330],
            [80, -200],
            [118, -80],
            [172, -16],
          ]}
        />
        <B
          w={3}
          h={0.3}
          p={[
            [60, -250],
            [48, -170],
            [72, -70],
            [112, 8],
          ]}
        />
        <B
          w={2.6}
          h={0.4}
          p={[
            [22, -250],
            [6, -150],
            [22, -50],
            [40, 8],
          ]}
        />
        <B
          w={2.6}
          p={[
            [108, -200],
            [130, -100],
            [190, -26],
          ]}
        />
        <B
          w={2.4}
          p={[
            [-90, -330],
            [-84, -230],
            [-98, -120],
          ]}
        />
        {/* Outer contour, back then front */}
        <B w={6} h={0.6} p={ROBE.slice(1, 12)} />
        <B w={5.5} p={ROBE.slice(11, 18)} />
        <B w={5} h={0.4} p={ROBE.slice(17, 27)} />
        {/* Padded hem */}
        <B
          c={RED}
          w={7}
          p={[
            [232, -2],
            [204, 12],
            [110, 16],
            [20, 8],
          ]}
        />

        {/* Neck and nape */}
        <path
          d={drawn(
            body,
            [
              [-36, -745],
              [-41, -712],
              [-46, -676],
              [-62, -640],
              [-54, -600],
              [-36, -582],
              [-8, -640],
              [1, -684],
              [-4, -706],
              [-1, -736],
              [-2, -770],
              [-30, -770],
            ],
            true,
          )}
          fill={SKIN}
        />
        <B
          w={2.4}
          p={[
            [-41, -708],
            [-46, -676],
            [-53, -652],
          ]}
        />
        <B
          w={2.4}
          p={[
            [-1, -734],
            [-4, -706],
            [2, -683],
          ]}
        />
        <B
          w={1.6}
          p={[
            [-27, -684],
            [-21, -662],
            [-28, -642],
          ]}
        />
        {/* Collars, inner to outer */}
        <Collar
          w={9}
          c={CREAM}
          p={[
            [-51, -665],
            [-57, -636],
            [-50, -604],
            [-34, -574],
          ]}
        />
        <Collar
          w={9}
          c={CREAM}
          p={[
            [0, -688],
            [-9, -654],
            [-22, -612],
            [-42, -572],
          ]}
        />
        <Collar
          w={10}
          c={RED}
          p={[
            [-60, -661],
            [-67, -630],
            [-60, -594],
            [-42, -562],
          ]}
        />
        <Collar
          w={10}
          c={RED}
          p={[
            [10, -687],
            [1, -650],
            [-12, -606],
            [-36, -558],
          ]}
        />
        <Collar
          w={15}
          c="#2b3350"
          p={[
            [24, -683],
            [14, -643],
            [0, -598],
            [-28, -545],
          ]}
        />

        {/* Sash */}
        <path
          d={drawn(
            body,
            [
              [-84, -528],
              [-20, -516],
              [50, -520],
              [97, -534],
              [94, -480],
              [92, -440],
              [30, -426],
              [-40, -428],
              [-88, -438],
              [-82, -480],
            ],
            true,
          )}
          fill="#5f7152"
        />
        <path
          d={drawn(
            body,
            [
              [-84, -528],
              [-20, -516],
              [50, -520],
              [97, -534],
              [94, -480],
              [92, -440],
              [30, -426],
              [-40, -428],
              [-88, -438],
              [-82, -480],
            ],
            true,
          )}
          fill="url(#brocade)"
        />
        <B
          w={4}
          p={[
            [-84, -528],
            [-20, -516],
            [50, -520],
            [97, -534],
          ]}
        />
        <B
          w={4}
          p={[
            [-88, -438],
            [-40, -428],
            [30, -426],
            [92, -440],
          ]}
        />
        <path
          d={drawn(body, [
            [-84, -486],
            [-20, -474],
            [50, -476],
            [95, -490],
          ])}
          fill="none"
          stroke={SUMI}
          strokeWidth={11}
        />
        <path
          d={drawn(body, [
            [-84, -486],
            [-20, -474],
            [50, -476],
            [95, -490],
          ])}
          fill="none"
          stroke={RED}
          strokeWidth={7.5}
        />
      </Moved.Provider>
      <Moved.Provider value={onNear}>
        {/* Near sleeve: painted over the body, outlined only below the shoulder */}
        <g transform={`translate(0 ${breath})`}>
          <path
            d={drawn(
              onNear,
              [
                [-26, -286],
                [-24, -370],
                [-36, -460],
                [-55, -524],
                [-64, -500],
                [-50, -420],
                [-42, -330],
                [-38, -276],
              ],
              true,
            )}
            fill={RED}
            stroke={SUMI}
            strokeWidth={2}
          />
          {/* Hand comes out from inside the sleeve, under-sleeves at the wrist */}
          <g
            transform={`translate(${hand.at[0]} ${hand.at[1]}) rotate(${hand.turn}) scale(1.08)`}
          >
            <Hand open={m.reach} />
          </g>
          <Collar
            w={7}
            c={CREAM}
            p={[
              [-59, -540],
              [-46, -554],
              [-30, -557],
              [-17, -541],
            ]}
          />
          <Collar
            w={7}
            c={RED}
            p={[
              [-59, -532],
              [-46, -546],
              [-30, -549],
              [-14, -534],
            ]}
          />
          <Cloth
            id="near"
            shape={drawn(onNear, near, true)}
            shade={
              <>
                <Shade
                  w={20}
                  p={[
                    [96, -530],
                    [72, -480],
                    [68, -390],
                    [76, -270],
                  ]}
                />
                <Shade
                  w={16}
                  p={[
                    [80, -540],
                    [44, -480],
                    [34, -390],
                    [38, -270],
                  ]}
                />
                <Shade
                  w={14}
                  p={[
                    [-40, -480],
                    [-18, -390],
                    [-16, -290],
                  ]}
                />
              </>
            }
          />
          <B w={5} h={0.6} p={near.slice(1, 7)} />
          <B w={5.5} p={near.slice(6, 10)} />
          <B w={4.2} p={near.slice(9, 14)} />
          <B
            w={3.6}
            h={0.3}
            p={[
              [-46, -548],
              [-14, -544],
              [28, -556],
              [52, -580],
            ]}
          />
          <B
            w={3}
            h={0.3}
            p={[
              [86, -520],
              [62, -480],
              [58, -390],
              [66, -290],
            ]}
          />
          <B
            w={2.6}
            h={0.3}
            p={[
              [70, -530],
              [34, -480],
              [24, -390],
              [28, -290],
            ]}
          />
          <B
            w={2.2}
            h={0.3}
            p={[
              [30, -540],
              [2, -480],
              [-2, -400],
              [2, -310],
            ]}
          />
        </g>
      </Moved.Provider>

      <g
        transform={`translate(${neck[0] - 5} ${neck[1] - 50 + breath}) rotate(${tilt} 5 50)`}
      >
        <Head gaze={gaze} lid={lid} wind={wind} />
      </g>
    </g>
  );
};
