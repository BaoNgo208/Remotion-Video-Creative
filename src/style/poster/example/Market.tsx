import React from "react";
import { C } from "../palette";

/** Facing left, centred on (x, y). About 210 px long. */
export const Fish: React.FC<{
  x: number;
  y: number;
  s?: number;
  r?: number;
}> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M70 0L116 -30L104 0L116 30Z" fill={C.dusk} />
    <path d="M-90 0Q-20 -58 84 0Z" fill={C.sea} />
    <path d="M-90 0Q-20 58 84 0Z" fill={C.cream} />
    <path
      d="M-46 -26Q-28 0 -46 25Q-70 14 -90 0Q-70 -16 -46 -26Z"
      fill={C.dusk}
    />
    <circle cx={-62} cy={-5} r={5} fill={C.cream} />
    {[-14, 14, 42].map((v) => (
      <path key={v} d={`M${v} -24L${v + 14} 0H${v - 8}Z`} fill={C.dusk} />
    ))}
  </g>
);

/** Moon and two gabled houses. */
export const NightTown: React.FC = () => (
  <>
    <circle cx={590} cy={300} r={74} fill={C.cream} />
    <path d="M0 520L130 400L260 520V940H0Z" fill={C.dusk} />
    <path d="M130 400L260 520V940H130Z" fill={C.deep} />
    <path d="M470 560L610 430L760 560V940H470Z" fill={C.dusk} />
    <path d="M610 430L760 560V940H610Z" fill={C.deep} />
    {[
      [40, 580],
      [82, 580],
      [500, 620],
      [544, 620],
    ].map(([x, y]) => (
      <rect key={x} x={x} y={y} width={26} height={44} fill={C.beam} />
    ))}
  </>
);

/** Light as two flat planes. Draw it behind the people. */
export const LampBeam: React.FC = () => (
  <>
    <path d="M356 236L20 950H720V910L424 236Z" fill={C.beam} />
    <path d="M372 236L190 950H610L408 236Z" fill={C.glow} />
  </>
);

/** Striped awning across the top edge. */
export const Awning: React.FC = () => (
  <>
    {Array.from({ length: 6 }, (_, i) => (
      <g key={i} fill={i % 2 ? C.cream : C.red}>
        <path d={`M${i * 120} 0h120v130h-120z`} />
        <path d={`M${i * 120} 130h120l-60 62z`} />
        <path
          d={`M${i * 120 + 60} 130h60l-60 62z`}
          fill={i % 2 ? C.glow : C.wine}
        />
      </g>
    ))}
  </>
);

/** Hanging lamp, at the point of the beam. */
export const Lamp: React.FC = () => (
  <>
    <path d="M387 130h6v70h-6z" fill={C.hair} />
    <path d="M390 192L450 240H330Z" fill={C.green} />
    <path d="M390 192L450 240H390Z" fill={C.pine} />
    <path d="M364 240a26 26 0 0 0 52 0z" fill={C.cream} />
  </>
);

/** Crushed ice on the right of the table. */
export const IceBed: React.FC = () => (
  <>
    <path d="M430 914L720 890V950H430Z" fill={C.ice} />
    {[450, 500, 556, 610, 664].map((x, i) => (
      <path
        key={x}
        d={`M${x} 916l${24} ${-34 - (i % 2) * 12}l30 34z`}
        fill={i % 2 ? C.cream : C.sea}
      />
    ))}
  </>
);

/** Table and the dark under it. */
export const Table: React.FC = () => (
  <>
    <path d="M0 940H720V984H0Z" fill={C.wood} />
    <path d="M0 984H720V1280H0Z" fill={C.deep} />
    <path d="M60 984h60v296h-60zM600 984h60v296h-60z" fill={C.bark} />
  </>
);

/** Ice heaped in the bucket. Draw it behind whatever dips into it. */
export const BucketIce: React.FC = () => (
  <>
    <path
      d="M44 846L84 800L112 830L142 786L176 836L200 812L214 850Z"
      fill={C.ice}
    />
    <path d="M142 786L176 836L200 812L214 850H130Z" fill={C.sea} />
  </>
);

export const BucketFront: React.FC = () => (
  <>
    <path d="M36 846H222L200 984H58Z" fill={C.green} />
    <path d="M150 846H222L200 984H142Z" fill={C.pine} />
    <path d="M41 878H217L213 902H45Z" fill={C.cream} />
  </>
);
