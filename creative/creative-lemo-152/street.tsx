import type { Projector } from "./human/camera";
import { ramp } from "./human/curves";
import {
  ink,
  paper,
  coral,
  red,
  gold,
  deep,
  mint,
  sky,
  jade,
  peach,
  chalk,
  move,
  times,
  Line,
  Cel,
  Star,
} from "./ink";

export const Sprig = ({
  x = 0,
  y = 0,
  s = 1,
  c = deep,
}: {
  x?: number;
  y?: number;
  s?: number;
  c?: string;
}) => (
  <g transform={move(x, y, s)}>
    {[-66, -35, -14, 21, 51, 80].map((a, i) => (
      <g transform={"rotate(" + a + ") scale(" + (1 - 0.17 * (i % 3)) + ")"} key={a}>
        <path d="M0 0Q-41 -47 -14 -92Q22 -75 0 0" fill={i % 2 ? c : jade} />
        <Line d="M0 0Q-1 -48 -12 -80" w={1.8} c={ink} />
      </g>
    ))}
  </g>
);
export const WindowPane = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={move(x, y, s)}>
    <path d="M0 0h85v121H0Z" fill={paper} />
    <path d="M6 6h34v109H6ZM45 6h34v109H45Z" fill={deep} />
    <path d="M6 6h34L6 55ZM45 6h34v55L45 95Z" fill={jade} />
    <Line d="M-2 47V-1h89v122H8M43 0v115M-6 122h97" w={2} />
    {times(4).map((i) => (
      <path key={i} d={"M-2 " + (83 + i * 10) + "h89"} stroke={sky} strokeWidth="6" />
    ))}
  </g>
);
export const Awning = ({ w = 320, h = 72 }: { w?: number; h?: number }) => (
  <g transform={`scale(${w / 320} ${h / 72})`}>
    <path fill={red} d="M0 0h320v62L0 78Z" />
    {times(10).map((i) => (
      <path key={i} fill={i % 2 ? paper : coral} d={`M${i * 32} 0h32l-14 50q-15 27 -32 0Z`} />
    ))}
    <Line
      d="M-14 49L0 0h320l-14 50H-15M-14 50q16 26 32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0"
      w={2.5}
      dash="82 4"
    />
  </g>
);
const House = ({ x, h, c, i }: { x: number; h: number; c: string; i: number }) => (
  <g transform={move(x, 0)}>
    <path d={`M0 0V-${h}l215 ${i % 2 ? -16 : 12}V0Z`} fill={c} />
    <path d={`M0 -${h}l215 ${i % 2 ? -16 : 12}v18L0 -${h - 54}Z`} fill={ink} opacity=".15" />
    <Line d={`M0 -66V-${h}l214 ${i % 2 ? -16 : 12}M0 -249h212`} w={1.4} dash="110 9 24 6" />
    <WindowPane x={24} y={-h + 22} s={0.67} />
    <WindowPane x={119} y={-h + 22} s={0.67} />
    <path d="M23 0v-212h173V0" fill={i % 2 ? "#52827f" : "#c27751"} />
    {times(10).map((j) => (
      <path
        key={j}
        d={`M24 ${-8 - 16 * j}h170`}
        stroke={ink}
        opacity=".32"
        strokeWidth="1.8"
      />
    ))}
    <g transform="translate(1 -262)">
      <Awning w={216} h={49} />
    </g>
    <Sprig x={20} y={-9} s={0.65} />
    <path d="M3 -25h37L34 0H8Z" fill={red} />
  </g>
);
export const Street = ({ p, road = false }: { p: Projector; road?: boolean }) => {
  const z = road ? -2.6 : -1.3;
  const y = p.point(0, 0, z)[1],
    kerb = p.point(0, 0, 0.64)[1];
  return (
    <>
      <rect width="720" height="1280" fill={sky} />
      <circle cx="157" cy="184" r="118" fill={paper} />
      <rect y={y - 1} width="720" height={1600} fill="#f1cb92" />
      <g transform={p.plane(z)}>
        {times(8).map((i) => (
          <House
            key={i}
            x={-812 + i * 214}
            i={i}
            h={[480, 365, 392, 421, 347, 442, 379, 403][i]}
            c={[mint, "#eda06c", "#ffda92", "#efa570"][i % 4]}
          />
        ))}
        <path d="M-840 -95L890 -250V0H-840Z" fill="#503047" opacity=".11" />
        <Line
          d="M-880 -489 Q-329 -307 -276 -465Q415 -325 877 -472M-799 -476 Q-274 -323 -276 -468 Q441 -301 934 -480"
          w={2}
        />
        <path d="M-288 0L-285 -505H-274L-271 0Z" fill={deep} />
        <Line d="M-295 -476h38M-296 -453h38" w={5} />
      </g>
      <path d={`M0 ${kerb}l720 -7v820H0Z`} fill={road ? deep : "#648c89"} />
      <Line d={`M0 ${kerb}l720 -7`} w={5} dash="99 7 35 6" />
      <Line d={`M0 ${kerb + 76}l720 -8`} w={10} dash="124 88" c={paper} opacity={0.7} />
      <g transform={p.plane(0)} fill="#97524c" opacity=".34">
        {times(17).map((i) => (
          <path key={i} d={`M${-570 + i * 69} ${-16 + ((i * 13) % 31)}l23 -1l-9 2Z`} />
        ))}
      </g>
    </>
  );
};
export const Loaf = ({
  x = 0,
  y = 0,
  s = 1,
  a = 0,
}: {
  x?: number;
  y?: number;
  s?: number;
  a?: number;
}) => (
  <g transform={move(x, y, s) + " rotate(" + a + ")"}>
    <Cel
      d="M-60 -1Q-59 -22 -8 -23Q48 -25 59 -4C71 21 -36 35 -57 11Q-61 6 -60 -1Z"
      c={gold}
      w={2.2}
      off={1.5}
    />
    <path d="M-58 7Q-33 21 58 -3Q57 14 -2 20Q-44 24 -58 7" fill="#cf7332" />
    {[-37, -8, 22].map((t) => (
      <path key={t} d={`M${t} -18q21 7 18 22q-13 -2 -18 -22`} fill={paper} />
    ))}
    <Line d="M-48 5l3 1M-18 10l4 -1M30 3l3 -1M42 -9l2 2" c={red} w={2} />
  </g>
);
export const Sign = () => (
  <g transform="rotate(-3)">
    <Cel d="M-140 -40L131 -36Q150 -36 142 -17L134 36L-129 41Z" c={gold} w={3.6} off={3} />
    <text
      x="3"
      y="23"
      fill={red}
      textAnchor="middle"
      fontFamily="Arial"
      fontSize="51"
      fontWeight="900"
      letterSpacing="-1.3"
    >
      BÁNH MÌ
    </text>
    <text
      x="0"
      y="20"
      fill={ink}
      textAnchor="middle"
      fontFamily="Arial"
      fontSize="51"
      fontWeight="900"
      letterSpacing="-1.3"
    >
      BÁNH MÌ
    </text>
    <Star x={-118} y={0} r={12} c={coral} />
    <Star x={114} y={0} r={12} c={coral} />
  </g>
);
export const CartRoof = ({ p }: { p: Projector }) => (
  <g transform={p.plane(-0.15)}>
    <Line d="M42 -46V-226H131V-51" w={3.1} />
    <path d="M42 -218H131V-170L42 -189Z" fill={deep} />
    <g transform="translate(-20 -230)">
      <Awning w={157} h={36} />
    </g>
    <g transform={move(32, -222, 0.335)}>
      <Sign />
    </g>
  </g>
);
export const Counter = ({ p }: { p: Projector }) => (
  <g transform={p.plane(0.315)}>
    {[14, 104].map((x) => (
      <g key={x}>
        <circle cx={x} cy="-16" r="15" stroke={ink} strokeWidth="3" fill={paper} />
        <circle cx={x} cy="-16" r="5" fill={red} />
      </g>
    ))}
    <path d="M-5 -87H127V-24H-5Z" fill={deep} stroke={ink} strokeWidth="1" />
    <path d="M-1 -85H123V-51H-1Z" fill={sky} />
    {times(6).map((i) => (
      <Loaf
        key={i}
        x={20 + 40 * (i % 3)}
        y={-60 - 14 * Math.floor(i / 3)}
        s={0.34}
        a={-8 + i}
      />
    ))}
    <path
      d="M36 -85h6L14 -52H7ZM49 -85h17L36 -52H23ZM95 -85h12L80 -52H69Z"
      fill={chalk}
      opacity=".47"
    />
    <path
      d="M-8 -91H130V-85H-8ZM-2 -49H124V-28H-2Z"
      fill={coral}
      stroke={ink}
      strokeWidth="1.3"
    />
    {times(10).map((i) => (
      <Star x={7 + i * 12} y={-38} key={i} r={3.1} c={gold} />
    ))}
    <Loaf x={92} y={-98} s={0.33} a={4} />
    <Sprig x={79} y={-92} s={0.25} />
  </g>
);
export const BreadInsert = ({ f }: { f: number }) => {
  const t = ramp(f, 3, 16),
    up = ramp(f, 20, 42);
  return (
    <>
      <rect width="720" height="1280" fill={mint} />
      <g transform="translate(-26 -9)">
        <Awning w={830} h={223} />
      </g>
      <g transform={move(331, 225, 1.98)}>
        <Sign />
      </g>
      <path fill={deep} d="M0 527L720 458V1280H0Z" />
      <Sprig x={89} y={854} s={3.78} />
      <Loaf x={181} y={851} s={3.06} a={-14} />
      <Loaf x={577} y={825} s={3.3} a={-26} />
      <g transform={move(0, -91 * up)}>
        <Loaf x={335} y={658} s={3.7} a={-19 + 4 * up} />
        <g transform="translate(748 352) rotate(-35)">
          {[-1, 1].map((k, i) => (
            <g key={k} transform={"rotate(" + k * (22 - 16 * t) + ")"}>
              <Line d="M0 0L-397 0l-53 -15" w={32} />
              <Line d="M0 0L-397 0l-53 -15" c={i ? paper : sky} w={22} />
              <Line d="M-414 -10l-4 11M-428 -13l-4 11M-442 -17l-4 11" w={4} />
            </g>
          ))}
        </g>
      </g>
      <path
        fill={paper}
        opacity=".26"
        d="M-22 532L268 502L-5 919ZM605 475L711 466L415 976H319Z"
      />
      <path fill={coral} stroke={ink} strokeWidth="6" d="M-20 936L751 888V1280H-20Z" />
    </>
  );
};
export const Roofs = ({ f }: { f: number }) => {
  const t = ramp(f, 2, 60);
  return (
    <>
      <rect width="720" height="1280" fill={sky} />
      <g transform={move(88 - 95 * t, 397 * t)}>
        <path d="M-175 61L245 164L119 1026H-150Z" fill={peach} />
        <g transform="translate(-6 275) skewY(12) scale(1.8)">
          <WindowPane x={0} y={0} />
        </g>
        <path fill={red} d="M-212 50L225 139L300 219L-130 131Z" />
        {times(11).map((i) => (
          <path
            key={i}
            d={`M${-212 + 42 * i} ${49 + 8.6 * i}l76 81`}
            stroke={coral}
            strokeWidth="14"
          />
        ))}
        <Line d="M-103 142L300 219L221 136L-112 71M243 212L174 1017" w={6} />
        <Sprig x={18} y={93} s={1.7} />
        <path d="M460 32L901 -221V1099H525Z" fill={paper} />
        <path d="M460 32L902 -221V-5L468 204Z" fill={gold} />
        <g transform="translate(499 290) skewY(-19) scale(2.4)">
          <WindowPane x={0} y={0} />
        </g>
        <Line d="M516 830L460 32L872 -207M419 54L895 -224" w={8} />
        <path d="M406 33L827 -222L856 -175L420 62Z" fill={deep} />
      </g>
      <g transform={move(-54 * t, 580 * t)}>
        <Line d="M-160 33Q371 530 922 -50M-100 57Q330 666 949 4" w={4} />
        <Line d="M-113 151Q491 491 949 1" w={2.8} />
      </g>
    </>
  );
};
