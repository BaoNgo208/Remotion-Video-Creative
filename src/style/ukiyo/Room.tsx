/** Paper screen, night garden, lamp and mats, in 720 x 1280 pixels. */
import React from "react";
import { random } from "remotion";
import { Blossom } from "./Flora";
import { brush, curve, SUMI } from "./ink";

const WOOD = "#6e4a30";

export const Room: React.FC<{
  frame: number;
  /** Lamp brightness, about 0.15 to 1. */
  glow: number;
  /** Drawn on the paper screen, in frame pixels. */
  shadow?: React.ReactNode;
  /** Sideways travel of the figure, for the shadow on the mats. */
  x?: number;
}> = ({ frame, glow, shadow, x: walked = 0 }) => (
  <g>
    <defs>
      <linearGradient id="night" x1={0} y1={0} x2={0} y2={1}>
        <stop offset={0} stopColor="#1f2a47" />
        <stop offset={0.6} stopColor="#3c587a" />
        <stop offset={1} stopColor="#90a59d" />
      </linearGradient>
      <radialGradient
        id="lit"
        gradientUnits="userSpaceOnUse"
        cx={330}
        cy={720}
        r={620}
      >
        <stop offset={0} stopColor="#f6dfa6" />
        <stop offset={0.6} stopColor="#e2c48b" />
        <stop offset={1} stopColor="#b99867" />
      </radialGradient>
      <radialGradient id="halo">
        <stop offset={0} stopColor="#ffe2a0" stopOpacity={0.75} />
        <stop offset={1} stopColor="#ffe2a0" stopOpacity={0} />
      </radialGradient>
      <clipPath id="screen">
        <rect x={0} y={150} width={352} height={748} />
      </clipPath>
    </defs>

    <rect x={0} y={0} width={720} height={130} fill="#c4a878" />
    {/* Night garden through the open side */}
    <rect x={340} y={130} width={380} height={640} fill="url(#night)" />
    <circle cx={606} cy={262} r={62} fill="#eee0b8" />
    {[
      [430, 318, 190],
      [560, 336, 170],
      [380, 352, 150],
      [600, 474, 130],
      [520, 490, 120],
    ].map(([x, y, w], i) => (
      <rect
        key={x}
        x={x + Math.sin(frame / 60 + i) * 8}
        y={y}
        width={w}
        height={13}
        rx={6.5}
        fill="#c4c6ac"
        opacity={0.75}
      />
    ))}
    <path
      d={curve(
        [
          [340, 700],
          [400, 640],
          [470, 668],
          [540, 610],
          [620, 650],
          [720, 600],
          [720, 780],
          [340, 780],
        ],
        false,
      )}
      fill="#2c4654"
    />
    {/* Plum branch */}
    <path
      d={brush(
        [
          [730, 150],
          [668, 196],
          [610, 200],
          [560, 238],
          [500, 236],
        ],
        22,
        0.05,
      )}
      fill={SUMI}
    />
    <path
      d={brush(
        [
          [640, 198],
          [604, 170],
          [560, 172],
          [526, 150],
        ],
        9,
        0.1,
      )}
      fill={SUMI}
    />
    <path
      d={brush(
        [
          [662, 200],
          [664, 258],
          [636, 302],
          [640, 342],
        ],
        9,
        0.1,
      )}
      fill={SUMI}
    />
    {[
      [500, 234, 13, 10],
      [536, 222, 15, 40],
      [574, 244, 12, 70],
      [528, 152, 13, 20],
      [566, 160, 15, 0],
      [604, 214, 14, 33],
      [640, 306, 14, 15],
      [656, 268, 12, 50],
      [640, 344, 11, 60],
      [684, 178, 15, 25],
      [612, 158, 11, 60],
    ].map(([x, y, r, t]) => (
      <Blossom key={`${x}${y}`} x={x} y={y} r={r} t={t} />
    ))}

    {/* Low panel with waves in gold */}
    <rect x={340} y={724} width={380} height={190} fill="#b08a4c" />
    {Array.from({ length: 30 }, (_, i) => {
      const x = 350 + (i % 8) * 52 + (Math.floor(i / 8) % 2) * 26;
      const y = 780 + Math.floor(i / 8) * 34;
      return (
        <g key={i} fill="none" stroke="#7a5a2c" strokeWidth={2}>
          <path
            d={`M${x - 26} ${y}a26 26 0 0 1 52 0M${x - 17} ${y}a17 17 0 0 1 34 0M${x - 8} ${y}a8 8 0 0 1 16 0`}
          />
        </g>
      );
    })}
    <g fill={WOOD} stroke={SUMI} strokeWidth={2.5}>
      <rect x={340} y={714} width={390} height={22} />
      <rect x={-10} y={120} width={740} height={34} />
      <rect x={-10} y={890} width={740} height={24} />
    </g>

    {/* Paper screen with the shadow falling on it */}
    <rect x={0} y={150} width={352} height={748} fill="url(#lit)" />
    <g clipPath="url(#screen)" opacity={0.5 + glow * 0.3}>
      {shadow}
    </g>
    <g fill={WOOD} stroke={SUMI} strokeWidth={1.5}>
      {[84, 168, 252].map((x) => (
        <rect key={x} x={x} y={154} width={6} height={738} />
      ))}
      {[260, 366, 472, 578, 684, 790].map((y) => (
        <rect key={y} x={0} y={y} width={340} height={6} />
      ))}
      <rect x={334} y={150} width={24} height={744} strokeWidth={2.5} />
      <rect x={-4} y={150} width={16} height={744} strokeWidth={2.5} />
    </g>

    {/* Mats */}
    <path d="M0 914H720V1280H0Z" fill="#8d9a72" />
    {Array.from({ length: 46 }, (_, i) => (
      <path
        key={i}
        d={`M0 ${922 + i * 8}H720`}
        stroke="#76845e"
        strokeWidth={0.8 + random(`m${i}`)}
        opacity={0.7}
      />
    ))}
    <path
      d="M250 914L150 1280H196L280 914Z"
      fill="#2f3a4c"
      stroke={SUMI}
      strokeWidth={2}
    />
    <path
      d="M0 1168H176L166 1196H0ZM206 1168H720V1196H198Z"
      fill="#2f3a4c"
      stroke={SUMI}
      strokeWidth={2}
    />
    {/* Her shadow running to the foot of the screen */}
    <path
      transform={`translate(${walked} 0)`}
      d={curve(
        [
          [560, 1118],
          [420, 1126],
          [250, 1030],
          [120, 914],
          [310, 914],
          [420, 1000],
          [600, 1080],
        ],
        true,
      )}
      fill="#2c3326"
      opacity={0.3 + glow * 0.12}
    />

    <g transform="translate(-24 0)">
      {/* Lamp */}
      <circle
        cx={654}
        cy={930}
        r={210 + glow * 20}
        fill="url(#halo)"
        opacity={0.4 + glow * 0.6}
      />
      <g stroke={SUMI} strokeWidth={2.5} strokeLinejoin="round">
        <path d="M610 850H698V1042H610Z" fill="#f8e6b4" />
        <path d="M610 850L596 838H684L698 850Z" fill="#a33b2a" />
        <path d="M610 850V1042L596 1026V838Z" fill="#e3bf7c" />
        <path
          d="M640 850V1042M668 850V1042M610 914H698M610 978H698"
          fill="none"
          stroke="#a33b2a"
          strokeWidth={4}
        />
        <path d="M604 846H704V858H604ZM604 1036H704V1050H604Z" fill="#a33b2a" />
        <path
          d="M608 1050H620V1074H608ZM688 1050H700V1074H688Z"
          fill="#a33b2a"
        />
      </g>
      <ellipse
        cx={654}
        cy={968}
        rx={13}
        ry={26 + glow * 5}
        fill="#fff6d2"
        opacity={0.7}
      />
    </g>
  </g>
);
