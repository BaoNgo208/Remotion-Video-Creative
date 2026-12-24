import React from "react";
import { INK } from "../ink";
import { Wash } from "../Wash";

/** Facing left, centred on (x, y). About 200 px long. */
export const Fish: React.FC<{
  id: string;
  x: number;
  y: number;
  r: number;
  s?: number;
}> = ({ id, x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Wash
      id={id}
      d="M-92 2C-60 -30 10 -36 62 -6C78 -16 92 -24 108 -26C100 -8 100 10 110 26C94 22 78 14 62 6C10 34 -58 32 -92 2Z"
      fill="#a9b3a2"
      pool="#33443f"
      soft={9}
      at={[4, 10]}
    />
    <circle cx={-66} cy={-3} r={3.4} fill={INK} />
    <path
      d="M-44 -18Q-34 0 -45 18"
      fill="none"
      stroke="#33443f"
      strokeWidth={2}
      opacity={0.6}
    />
  </g>
);

/** Stalls and people fading into the night. */
export const FarStalls: React.FC = () => (
  <>
    <g opacity={0.5}>
      <Wash
        id="roof1"
        d="M-20 330L150 250L300 336L292 372L-20 372Z"
        fill="#4c4335"
      />
      <Wash id="roof2" d="M430 350L590 262L760 340V384H436Z" fill="#4c4335" />
      <path
        d="M20 370h12v470h-12zM262 370h10v470h-10zM462 382h10v460h-10zM690 382h12v460h-12z"
        fill="#4c4335"
      />
    </g>
    {[
      [96, 520, 0.8],
      [178, 540, 0.7],
      [622, 520, 0.85],
    ].map(([x, y, s], i) => (
      <g key={x} transform={`translate(${x} ${y}) scale(${s})`} opacity={0.42}>
        <Wash
          id={`far${i}`}
          d="M-22 34C-60 50 -66 130 -70 330H70C66 130 60 50 22 34Z"
          fill="#54473a"
        />
        <circle cx={0} cy={14} r={26} fill="#9a7a58" />
        <path d="M0 -40L54 10Q0 26 -54 10Z" fill="#c8a970" />
      </g>
    ))}
  </>
);

/** Oil lamp on a crate, with its glow. */
export const OilLamp: React.FC = () => (
  <>
    <defs>
      <radialGradient id="silk-lamp" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fbe3a6" stopOpacity={0.95} />
        <stop offset="0.35" stopColor="#f0c67c" stopOpacity={0.55} />
        <stop offset="1" stopColor="#f0c67c" stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={580} cy={590} r={330} fill="url(#silk-lamp)" />
    <Wash id="crate" d="M476 690H700V900H476Z" fill="#7d5a3b" />
    <path
      d="M476 756H700M476 826H700"
      stroke={INK}
      strokeWidth={3}
      opacity={0.35}
    />
    <Wash
      id="base"
      d="M536 690Q540 650 566 642H594Q620 650 624 690Z"
      fill="#5d6a55"
      soft={8}
    />
    <path
      d="M560 642C530 600 548 560 562 510H598C612 560 630 600 600 642Z"
      fill="#fdf0c4"
      opacity={0.6}
    />
    <path
      d="M580 634C560 612 572 590 580 566C588 590 600 612 580 634Z"
      fill="#fff6d8"
    />
    <path
      d="M580 634C570 620 576 608 580 598C584 608 590 620 580 634Z"
      fill="#d98a45"
    />
  </>
);

/** Round bamboo tray; children lie in it. */
export const Tray: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => (
  <>
    <Wash
      id="tray-side"
      d="M116 936C126 1010 250 1040 360 1040C470 1040 594 1010 604 936Z"
      fill="#a67c49"
    />
    <ellipse cx={360} cy={934} rx={246} ry={58} fill="#c9a066" />
    <ellipse cx={360} cy={932} rx={224} ry={46} fill="#8a6a43" />
    {children}
  </>
);
