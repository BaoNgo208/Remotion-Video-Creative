import React from "react";
import { type Projector } from "../../src/characters/human";
import {
  At,
  ContactShadow,
  LightPool,
  PerspectiveFloor,
  range,
  ShadowFall,
  Slab,
  Steam,
} from "../../src/style/museum";
import {
  Cloths,
  CutLoaf,
  FrozenLoaf,
  hash,
  Loaf,
  PaperLoaf,
  PlateLoaf,
  Quad,
  SlicePack,
  WrappedLoaf,
} from "./props";

/** Bác Tư's shop: shop window, bread shelves, brick oven, glass freezer. */
const WALL = -1.4;
export const COUNTER = { x0: -0.32, x1: 1.2, h: 1, zb: 0.1, zf: 0.56 };
const OVEN_Z = -1;
export const OVEN_X = 1.05;

export type CounterItems = {
  paper?: boolean;
  plate?: { dent?: number; old?: number };
  hot?: number;
  cut?: number;
  cloths?: { k: number; puff?: number; wet?: number };
  tray?: boolean;
  wrapped?: boolean;
  pack?: boolean;
  water?: boolean;
};

const Upright: React.FC<{ n: number; w: number }> = ({ n, w }) => (
  <g>
    {range(0, n, 1).map((i) => (
      <g
        key={i}
        transform={`translate(${-w / 2 + ((i + 0.5) * w) / n} -8) rotate(${-90 + (hash(i + n) - 0.5) * 22}) scale(.82)`}
      >
        <g transform="translate(6 4)">
          <Loaf />
        </g>
      </g>
    ))}
    <path d={`M${-w / 2 - 2}-13H${w / 2 + 2}L${w / 2 - 2} 0H${-w / 2 + 2}Z`} fill="#a87144" />
    <path d={`M${w / 4}-13H${w / 2 + 2}L${w / 2 - 2} 0H${w / 4 - 2}Z`} fill="#744634" />
    <path d={`M${-w / 2}-9H${w / 2}M${-w / 2 + 1}-4.500H${w / 2 - 1}`} stroke="#6b4033" strokeWidth="1" />
    <path d={`M${-w / 2 - 2}-13H${w / 2 + 2}`} stroke="#f0cb8d" strokeWidth="1.500" />
  </g>
);

const Wall = () => (
  <g>
    <defs>
      <pattern id="bPaper" width="40" height="50" patternUnits="userSpaceOnUse">
        <path
          d="M20 6q9 10 0 22-9-12 0-22zM20 28v12M20 34q-7-1-9-7M20 34q7-1 9-7M0 31q9 10 0 22M40 31q-9 10 0 22"
          fill="none"
          stroke="#c67b63"
          strokeWidth="1.400"
          opacity=".22"
        />
      </pattern>
    </defs>
    <rect x="-900" y="-900" width="1800" height="900" fill="#874044" />
    <rect x="-900" y="-310" width="1800" height="210" fill="url(#bPaper)" />
    <LightPool cx={40} cy={-180} rx={270} ry={180} strength={1} />
    {/* wainscot */}
    <rect x="-900" y="-100" width="1800" height="100" fill="#8a6a54" />
    {range(-10, 10, 1).map((i) => (
      <g key={i} transform={`translate(${i * 46} 0)`}>
        <rect x="5" y="-86" width="36" height="66" fill="#6f5049" />
        <rect x="7" y="-84" width="34" height="64" fill="#94735a" />
        <path d="M7-20h34v-64" stroke="#c39c71" strokeWidth="1" fill="none" />
      </g>
    ))}
    <rect x="-900" y="-104" width="1800" height="7" fill="#b28a63" />
    <rect x="-900" y="-104" width="1800" height="1.600" fill="#f3d6a0" />
    <rect x="-900" y="-12" width="1800" height="12" fill="#55343c" />
    {/* shop window to the lane */}
    <g>
      <linearGradient id="bSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8fb0a2" />
        <stop offset="1" stopColor="#f3d397" />
      </linearGradient>
      <rect x="-262" y="-258" width="136" height="150" fill="#41303a" />
      <rect x="-254" y="-250" width="120" height="134" fill="url(#bSky)" />
      <path d="M-254-196h44v-16l20-12 22 13v15h34v80h-120z" fill="#b97a57" />
      <path d="M-216-212l26-16 28 17z" fill="#8c4a42" />
      <path d="M-246-180h20v26h-20zM-162-182h18v24h-18z" fill="#5d5a5c" />
      <path d="M-202-196h18v22h-18z" fill="#f4cd80" />
      <path d="M-206-116v-40q12-14 26 0v40z" fill="#6b3f41" />
      <path d="M-254-138q14-20 30-4 10-12 18 2v24h-48z" fill="#5c7a58" />
      <path d="M-194-250v134M-254-206h120" stroke="#6b4338" strokeWidth="6" />
      <path d="M-197-250v134M-254-209h120" stroke="#c98f5f" strokeWidth="1.200" />
      <rect x="-268" y="-114" width="148" height="9" fill="#a5694a" />
      <rect x="-268" y="-114" width="148" height="1.800" fill="#f3cf94" />
      <path d="M-252-238h116" stroke="#fff0c9" strokeWidth="1" opacity=".4" />
    </g>
    {/* bread shelves */}
    <g>
      <rect x="-114" y="-262" width="146" height="262" fill="#5b3336" />
      <rect x="-106" y="-226" width="130" height="126" fill="#43262f" />
      <LightPool cx={-42} cy={-190} rx={70} ry={50} strength={0.6} />
      <rect x="-120" y="-268" width="158" height="8" fill="#a5694a" />
      <rect x="-120" y="-268" width="158" height="1.800" fill="#f3cf94" />
      {[-184, -138].map((y) => (
        <g key={y}>
          <rect x="-106" y={y} width="130" height="5" fill="#a5694a" />
          <rect x="-106" y={y} width="130" height="1.300" fill="#f0c78a" />
          <rect x="-106" y={y + 5} width="130" height="6" fill="#24182b" opacity=".35" />
        </g>
      ))}
      {[-86, -52, -12].map((x, i) => (
        <g key={x} transform={`translate(${x} -184)`}>
          {i === 1 ? <Upright n={4} w={26} /> : <Loaf />}
        </g>
      ))}
      <g transform="translate(-82 -138)">
        <Upright n={5} w={36} />
      </g>
      <g transform="translate(-40 -138)">
        <Loaf />
      </g>
      <g transform="translate(-38 -147) scale(.9)">
        <Loaf />
      </g>
      <g transform="translate(2 -138)">
        <Upright n={4} w={30} />
      </g>
      {[-82, -41, 0].map((x) => (
        <g key={x} transform={`translate(${x} -100)`}>
          <Loaf />
        </g>
      ))}
      <rect x="-106" y="-100" width="130" height="5" fill="#a5694a" />
      <rect x="-106" y="-90" width="62" height="78" fill="#74443a" />
      <rect x="-38" y="-90" width="62" height="78" fill="#74443a" />
      <rect x="20" y="-262" width="12" height="262" fill="#3e2430" />
      <path d="M-113-262V0" stroke="#d3945f" strokeWidth="1.400" />
      {/* sign */}
      <rect x="-98" y="-257" width="114" height="25" rx="2" fill="#2f4a4c" />
      <rect x="-96" y="-255" width="110" height="21" rx="1.500" fill="none" stroke="#e9c98c" strokeWidth="1" />
      <text x="-41" y="-239" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="11" letterSpacing=".3" fill="#f5dfae">
        BÁNH MÌ NÓNG
      </text>
    </g>
    {/* right of the freezer: sacks and shelf */}
    <g transform="translate(290 0)">
      <rect x="-30" y="-190" width="120" height="6" fill="#a5694a" />
      <rect x="-30" y="-190" width="120" height="1.500" fill="#f0c78a" />
      <path d="M-20-190v-26h22v26zM10-190v-20h24v20z" fill="#d5bd8c" />
      <path d="M-20-206h22M10-200h24" stroke="#a8483c" strokeWidth="4" />
      <path d="M-26 0q-8-40 4-62 20-10 44 0 12 26 4 62z" fill="#d1b485" />
      <path d="M12-64q20 4 16 64H8q14-30 4-64z" fill="#9c7b62" />
      <path d="M-18-30h28" stroke="#a8483c" strokeWidth="5" />
    </g>
    <ShadowFall x={-900} y={-900} width={1800} height={790} strength={0.8} />
    <rect x="-900" y="-326" width="1800" height="26" fill="#9d7d62" />
    <rect x="-900" y="-302" width="1800" height="3" fill="#4a2a38" />
    <rect x="-900" y="-326" width="1800" height="3" fill="#e0c08c" />
    {range(-40, 40, 1).map((i) => (
      <rect key={i} x={i * 14} y="-317" width="7" height="10" fill="#5f3c44" />
    ))}
    <rect x="-900" y="-900" width="1800" height="574" fill="#33182f" />
    {[-190, -40, 110, 260].map((x) => (
      <g key={x}>
        <path d={`M${x}-326h20l12-300h-44z`} fill="#4c2834" />
        <path d={`M${x}-326l-12-300`} stroke="#8a5447" strokeWidth="1.500" />
      </g>
    ))}
  </g>
);

const MOUTH = "M-37 0V-24Q-35-56 0-57 35-56 37-24V0z";
const Oven: React.FC<{ frame: number; inside?: React.ReactNode }> = ({
  frame,
  inside,
}) => {
  const glow = 0.8 + 0.1 * Math.sin(frame * 0.13) + 0.06 * Math.sin(frame * 0.31);
  return (
    <g>
      <defs>
        <radialGradient id="ovGlow" cx=".72" cy=".75" r=".9">
          <stop offset="0" stopColor="#ffc864" />
          <stop offset=".35" stopColor="#e0712f" />
          <stop offset="1" stopColor="#4e1d2a" />
        </radialGradient>
        <radialGradient id="ovHalo">
          <stop offset="0" stopColor="#ffb452" stopOpacity=".6" />
          <stop offset="1" stopColor="#ffb452" stopOpacity="0" />
        </radialGradient>
        <pattern id="ovBrick" width="26" height="16" patternUnits="userSpaceOnUse">
          <rect width="26" height="16" fill="#84483d" />
          <path d="M.7.7h24.600v6.600H.7zM-12.300 8.700h24.600v6.600h-24.600zM13.700 8.700h24.600v6.600H13.700z" fill="#b56a4c" />
          <path d="M.7 1h24.600M13.700 9h12M0 9h12" stroke="#d98f64" strokeWidth=".7" />
        </pattern>
      </defs>
      <ContactShadow rx={72} />
      {/* chimney and body */}
      <rect x="-24" y="-420" width="48" height="230" fill="url(#ovBrick)" />
      <rect x="8" y="-420" width="16" height="230" fill="#2a1530" opacity=".35" />
      <path d="M-64 0V-182Q-60-206-34-212H34Q60-206 64-182V0z" fill="#c69b6c" />
      <path d="M40 0V-211Q60-206 64-182V0z" fill="#2a1530" opacity=".28" />
      <path d="M-63-4V-182Q-59-205-34-211H30" stroke="#ffe5b0" strokeWidth="1.600" fill="none" />
      <path d="M-50-196l8 4 3 9M30-190l-6 7 3 6M-54-140l5 6-2 8" stroke="#8d6350" strokeWidth="1" fill="none" />
      <rect x="-68" y="-186" width="136" height="7" fill="#a4774f" />
      <rect x="-68" y="-186" width="136" height="1.600" fill="#ffe2a6" />
      {/* brick arch */}
      <g transform="translate(0 -104)">
        <path d="M-52 0V-24Q-49-72 0-73 49-72 52-24V0z" fill="#7c4138" />
        {range(0, 13, 1).map((i) => {
          const a = Math.PI + (i / 12) * Math.PI;
          return (
            <g
              key={i}
              transform={`translate(${(Math.cos(a) * 44).toFixed(2)} ${(-24 + Math.sin(a) * 41).toFixed(2)}) rotate(${(a * 180) / Math.PI + 90})`}
            >
              <rect x="-4.800" y="-7" width="9.600" height="14" fill={i % 2 ? "#c47450" : "#ac5c45"} />
              <path d="M-4.800-7H4.800" stroke="#f0ab78" strokeWidth=".9" />
            </g>
          );
        })}
        <path d="M-51-1v-20h13v20zM38-1v-20h13v20z" fill="#b56a4c" />
        <path d={MOUTH} fill="url(#ovGlow)" />
        <path d="M-37 0V-10H37V0z" fill="#8f4a36" />
        <path d="M-37-10H37" stroke="#f0a257" strokeWidth="1" opacity=".7" />
        {[14, 21, 28].map((x, i) => {
          const h = 13 + i * 3 + 3 * Math.sin(frame * 0.17 + i * 2);
          return (
            <path
              key={x}
              d={`M${x - 5} -10Q${x - 6} ${-10 - h * 0.6} ${x + Math.sin(frame * 0.11 + i) * 2} ${-10 - h}Q${x + 6} ${-10 - h * 0.5} ${x + 5} -10z`}
              fill={i % 2 ? "#ffd77e" : "#ff9d3f"}
              opacity=".9"
            />
          );
        })}
        <path d="M8-8h28M12-11h20" stroke="#5b2a2c" strokeWidth="3.500" strokeLinecap="round" />
        {!inside && (
          <g transform="translate(-15 -5) scale(.8)">
            <Loaf />
          </g>
        )}
      </g>
      <rect x="-70" y="-104" width="140" height="9" fill="#a77c58" />
      <rect x="-70" y="-104" width="140" height="1.800" fill="#ffe2a6" />
      <rect x="-70" y="-95" width="140" height="5" fill="#2a1530" opacity=".3" />
      {/* wood store */}
      <path d="M-40 0V-46Q-38-70 0-71 38-70 40-46V0z" fill="#3a1f2b" />
      {range(0, 13, 1).map((i) => {
        const row = i < 5 ? 0 : i < 9 ? 1 : 2;
        const col = row === 0 ? i : row === 1 ? i - 5 : i - 9;
        return (
          <g key={i} transform={`translate(${-28 + col * 14 + row * 7} ${-9 - row * 13})`}>
            <circle r="6.600" fill="#7a4a35" />
            <circle r="4.800" fill="#b9854f" />
            <circle r="2.200" fill="none" stroke="#7a4a35" strokeWidth=".8" />
          </g>
        );
      })}
      <ellipse cy="-128" rx="82" ry="66" fill="url(#ovHalo)" opacity={glow} />
      {inside}
    </g>
  );
};

const Freezer: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <linearGradient id="fzIn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#86b0b3" />
      <stop offset=".6" stopColor="#4d7d8b" />
      <stop offset="1" stopColor="#345a6e" />
    </linearGradient>
    <ContactShadow rx={44} />
    <rect x="-37" y="-204" width="74" height="199" rx="3" fill="#4c7078" />
    <rect x="25" y="-204" width="12" height="199" rx="3" fill="#2f4a58" />
    <path d="M-36-8V-203H26" stroke="#d6e4cf" strokeWidth="1.500" fill="none" />
    <rect x="-29" y="-200" width="52" height="14" rx="1.500" fill="#efe0b6" />
    <text x="-3" y="-189.500" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="8.500" letterSpacing=".8" fill="#2f4a58">
      TỦ ĐÔNG
    </text>
    <rect x="-33" y="-182" width="64" height="150" fill="#2f4a58" />
    <rect x="-30" y="-179" width="58" height="144" fill="url(#fzIn)" />
    <rect x="-30" y="-179" width="58" height="4" fill="#fff3cc" opacity=".8" />
    {[-148, -115, -82, -50].map((y, i) => (
      <g key={y}>
        <rect x="-30" y={y} width="58" height="2.600" fill="#cfe2d6" />
        <rect x="-30" y={y + 2.6} width="58" height="4" fill="#24384a" opacity=".3" />
        {i === 1 ? (
          <>
            <g transform={`translate(-15.500 ${y}) scale(.92)`}>
              <FrozenLoaf />
            </g>
            <g transform={`translate(14 ${y}) scale(.62)`}>
              {/* half folded and perfectly still */}
              <Cloths k={0.42} />
            </g>
          </>
        ) : (
          <>
            <g transform={`translate(-15.500 ${y}) scale(.9)`}>
              <FrozenLoaf />
            </g>
            <g transform={`translate(13 ${y}) scale(.88)`}>
              <FrozenLoaf />
            </g>
          </>
        )}
        {range(0, 9, 1).map((j) => (
          <path
            key={j}
            d={`M${-29 + j * 6.6} ${y + 2.4}h3.200l-1.600 ${2.5 + hash(j + i * 9) * 5}z`}
            fill="#eef5e6"
            opacity=".85"
          />
        ))}
      </g>
    ))}
    {/* frost on the glass */}
    <path d="M-30-179h58v10q-10-5-18 1-12-7-20 1-10-5-20 2zM-30-35v-22q5 12 14 13 8 6 18 3 12 0 18-6 6-6 8-14v26z" fill="#eaf3e6" opacity=".55" />
    <path d="M-30-179v60q5-20 4-34 6-14 12-26zM28-179v50q-5-18-4-30-4-12-10-20z" fill="#eaf3e6" opacity=".38" />
    <path d="M-12-179L-28-100V-140L-20-179zM8-179L-22-35H-10L20-179z" fill="#fff6dc" opacity=".12" />
    {range(0, 14, 1).map((i) => {
      const u = (hash(i + 60) + frame * 0.0016 * (0.6 + hash(i))) % 1;
      return (
        <circle
          key={i}
          cx={-28 + hash(i + 80) * 54 + Math.sin(frame * 0.02 + i) * 1.5}
          cy={-176 + u * 136}
          r={0.35 + hash(i + 99) * 0.4}
          fill="#fbfbe8"
          opacity={0.85 * Math.sin(Math.PI * u)}
        />
      );
    })}
    <rect x="-35.500" y="-130" width="3" height="42" rx="1.500" fill="#f0dfae" />
    <rect x="-33" y="-28" width="64" height="18" fill="#3b5c68" />
    {[-24, -20, -16].map((y) => (
      <path key={y} d={`M-28 ${y}H26`} stroke="#263f50" strokeWidth="1.600" />
    ))}
  </g>
);

const Lamp: React.FC<{ p: Projector; x: number }> = ({ p, x }) => (
  <g transform={`${p.plane(-0.6)} translate(${x} -240)`}>
    <path d="M0-300V-20" stroke="#24182b" strokeWidth="1.500" />
    <path d="M-4-22H4Q8-10 20 0H-20Q-8-10-4-22z" fill="#3f6b66" />
    <path d="M1-22H4Q8-10 20 0H8Q4-12 1-22z" fill="#24454a" />
    <path d="M-4-22Q-8-10-20 0" stroke="#d6e4b8" strokeWidth="1.200" fill="none" />
    <ellipse rx="20" ry="2.800" fill="#ffdf95" />
    <circle cy="2" r="5" fill="#fff0c0" />
    <LightPool cx={0} cy={10} rx={62} ry={48} strength={0.8} />
  </g>
);

export const Bakery: React.FC<{
  p: Projector;
  frame: number;
  inOven?: React.ReactNode;
}> = ({ p, frame, inOven }) => (
  <>
    <g transform={p.plane(WALL)}>
      <Wall />
    </g>
    <PerspectiveFloor p={p} back={WALL} base="#a87358" dark="#7d4a47" line="#532c35" pattern="tiles" size={0.46} lightX={0.3} />
    <g transform={`${p.plane(OVEN_Z)} translate(${OVEN_X * 100} 0)`}>
      <Oven frame={frame} inside={inOven} />
    </g>
    <g transform={`${p.plane(-0.8)} translate(212 0)`}>
      <Freezer frame={frame} />
    </g>
    <Lamp p={p} x={-112} />
    <Lamp p={p} x={50} />
  </>
);

/** Peel sliding a cut loaf into the oven mouth. */
export const OnPeel: React.FC<{ k: number; frame: number; slide: number }> = ({
  k,
  frame,
  slide,
}) => (
  <g transform={`translate(${-4 - (1 - slide) * 34} ${-105 + (1 - slide) * 9}) scale(${1.42 + (1 - slide) * 0.35})`}>
    <path d="M-20 1.200Q-21-1.500-14-1.800H16Q21-1.500 20 1.200z" fill="#8a5439" />
    <path d="M-20 .2Q-19-1.700-14-1.800H16" stroke="#f0c78a" strokeWidth=".6" fill="none" />
    <CutLoaf k={k} frame={frame} warm={slide} />
    <g transform="translate(0 -9)">
      <Steam frame={frame} w={11} h={22} opacity={0.4 * slide} />
    </g>
  </g>
);

export const Counter: React.FC<{
  p: Projector;
  frame: number;
  items: CounterItems;
}> = ({ p, frame, items }) => {
  const { x0, x1, h, zb, zf } = COUNTER;
  const front = zf - 0.03;
  const w = (x1 - x0) * 100;
  const z = 0.34;
  return (
    <g>
      <Quad p={p} fill="#3d2230" pts={[[x0 + 0.02, h, zb], [x0 + 0.02, h, front], [x0 + 0.02, 0, front], [x0 + 0.02, 0, zb]]} />
      <Quad p={p} fill="#4a2833" pts={[[x1 - 0.02, h, zb], [x1 - 0.02, h, front], [x1 - 0.02, 0, front], [x1 - 0.02, 0, zb]]} />
      <g transform={`${p.plane(front)} translate(${x0 * 100} 0)`}>
        <g transform={`translate(${w / 2} 0)`}>
          <ContactShadow rx={w / 2 + 6} />
        </g>
        <rect x="2" y="-98" width={w - 4} height="98" fill="#6d3f39" />
        <rect x="2" y="-96" width={w - 4} height="7" fill="#2a1530" opacity=".4" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${7 + (i * (w - 10)) / 4} 0)`}>
            <rect y="-84" width="33" height="66" fill="#532e33" />
            <rect x="1.500" y="-82.500" width="31.500" height="64.500" fill="#7a4840" />
            <path d="M1.500-18H33V-82" stroke="#a96c50" strokeWidth=".9" fill="none" />
            <path d="M17-66l9 16-9 16-9-16z" fill="#65393a" />
          </g>
        ))}
        <rect x="2" y="-11" width={w - 4} height="11" fill="#432630" />
        <path d={`M2-11H${w - 2}`} stroke="#a96c50" strokeWidth="1" />
      </g>
      <Slab p={p} x0={x0 - 0.03} x1={x1 + 0.03} h={h} zb={zb} zf={zf} top="#a86a42" glow="#d99a5c" edge="#8a5439" lip="#ffdc9e" thick={5} grain="#74443a" />
      {items.paper && (
        <At p={p} x={-0.1} h={h} z={z}>
          {(t) => <PaperLoaf t={t} />}
        </At>
      )}
      {items.wrapped && (
        <At p={p} x={0.02} h={h} z={z}>
          {() => <WrappedLoaf />}
        </At>
      )}
      {items.water && (
        <At p={p} x={-0.02} h={h} z={z - 0.06}>
          {(t) => (
            <g>
              <ContactShadow rx={10} />
              <path d="M-9-8Q-7 0-4 0H4Q7 0 9-8z" fill="#e2cfa0" />
              <path d="M3-8Q3 0 1 0H4Q7 0 9-8z" fill="#a78a6c" />
              <ellipse cy="-8" rx="9" ry={9 * t} fill="#fff0c9" />
              <ellipse cy="-7.900" rx="8" ry={7.8 * t} fill="#5fa3ad" />
              <path d="M-8-4.500Q0-3 8-4.500" stroke="#4186a0" strokeWidth="1" fill="none" />
            </g>
          )}
        </At>
      )}
      {items.plate && (
        <At p={p} x={0.29} h={h} z={z}>
          {(t) => (
            <g>
              <PlateLoaf t={t} {...items.plate} />
              {(items.hot ?? 0) > 0 && (
                <Steam frame={frame} w={11} h={26} y={-9} opacity={0.34 * (items.hot ?? 0)} />
              )}
            </g>
          )}
        </At>
      )}
      {items.cut !== undefined && (
        <At p={p} x={0.24} h={h} z={z} s={1.3}>
          {(t) => (
            <g>
              <PlateLoaf t={t} empty />
              <g transform="translate(0 -1)">
                <CutLoaf neat k={items.cut ?? 0} frame={frame} />
              </g>
            </g>
          )}
        </At>
      )}
      {items.cloths && (
        <At p={p} x={0.67} h={h} z={z - 0.02} s={0.92}>
          {() => <Cloths frame={frame} {...items.cloths!} />}
        </At>
      )}
      {items.tray && (
        <At p={p} x={1.02} h={h} z={z}>
          {() => (
            <g>
              <ContactShadow rx={19} />
              <g transform="translate(-6 -6) scale(.8)">
                <Loaf />
              </g>
              <g transform="translate(6 -5) scale(.8)">
                <Loaf />
              </g>
              <g transform="translate(0 -1.500) scale(.86)">
                <Loaf />
              </g>
              <path d="M-19-3.500H19L17 .5H-17z" fill="#5a4a55" />
              <path d="M-19-3.500H19" stroke="#e8c79a" strokeWidth=".9" />
              <Steam frame={frame} w={14} h={30} y={-12} opacity={0.36} />
            </g>
          )}
        </At>
      )}
      {items.pack && (
        <At p={p} x={0.84} h={h} z={z}>
          {() => (
            <g>
              <ContactShadow rx={24} />
              <path d="M-22-2.500H22L23 .3H-23z" fill="#9a643f" />
              <path d="M-22-2.500H22" stroke="#f3cb8c" strokeWidth=".8" />
              <g transform="translate(1 -2.500) scale(1.150)">
                <SlicePack />
              </g>
            </g>
          )}
        </At>
      )}
    </g>
  );
};
