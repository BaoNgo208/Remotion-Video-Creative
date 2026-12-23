import {
  ink,
  paper,
  peach,
  coral,
  red,
  chalk,
  gold,
  sky,
  mint,
  jade,
  deep,
  Cel,
  Line,
  Star,
  Trace,
  move,
  times,
} from "./ink";
import { ramp } from "./human/curves";
import { Sprig } from "./street";
import type { Projector } from "./human/camera";
import type { Pose } from "./human/types";

const Ring = ({
  x,
  y,
  s = 1,
  ice = false,
  f = 0,
}: {
  x: number;
  y: number;
  s?: number;
  ice?: boolean;
  f?: number;
}) => (
  <g transform={move(x, y, s)}>
    <ellipse cx="19" cy="24" rx="105" ry="94" fill={ink} opacity=".24" />
    <circle cx="3" cy="4" r="98" fill={chalk} />
    <circle r="98" stroke={ink} fill="none" strokeWidth="3" strokeDasharray="183 13 109 6" />
    <circle r="89" stroke={jade} fill="none" strokeWidth="3" />
    <path d="M47 -19Q111 -28 105 2Q107 28 47 18Z" stroke={ink} strokeWidth="3" fill={paper} />
    <circle r="68" stroke={ink} fill={ice ? sky : gold} strokeWidth="3" />
    <circle r="57" fill="#512d32" />
    <g transform={"rotate(" + f * 3 + ")"}>
      {ice ? (
        times(3).map((i) => (
          <g key={i} transform={"rotate(" + 120 * i + ") translate(0 -28)"}>
            <rect
              x="-17"
              y="-19"
              width="34"
              height="34"
              rx="7"
              fill="#c28c70"
              stroke={ink}
              strokeWidth="2"
            />
            <Line d="M-10 -6v-6h13" w={4} c={paper} />
          </g>
        ))
      ) : (
        <>
          <Line d="M-42 -16Q-21 -63 27 -37" c={peach} w={5} />
          <Line
            d="M39 11Q-12 71 -37 16Q-50 -16 -7 -28Q23 -34 23 1Q21 16 -6 11"
            c="#996046"
            w={6}
          />
        </>
      )}
      <ellipse cx="-21" cy="16" rx="14" ry="19" fill={sky} stroke={ink} strokeWidth="3" />
      <Line d="M-24 12L-97 -76" w={14} />
      <Line d="M-24 12L-97 -76" w={8} c={chalk} />
    </g>
  </g>
);
const Top = ({ f }: { f: number }) => {
  const s = 1 + 1.86 * (1 - ramp(f, 9, 61));
  return (
    <>
      <rect width="720" height="1280" fill={deep} />
      <g transform={move(342, 472, s) + " translate(-300 -390)"}>
        <path
          d="M-121 406Q-82 -14 394 -16Q876 19 678 572Q455 1071 55 945Q-163 856 -121 406"
          fill={coral}
          stroke={ink}
          strokeWidth="6"
        />
        {times(42).map((i) => (
          <path
            key={i}
            fill={i % 3 ? gold : paper}
            opacity=".42"
            transform={
              move(-76 + ((i * 123) % 720), 26 + ((i * 89) % 821)) + " rotate(" + 31 * i + ")"
            }
            d="M-10 -3L8 -6L4 4Z"
          />
        ))}
        <Ring x={300} y={390} s={1.59} f={f} />
        <Ring x={95} y={631} s={1.28} ice f={-12} />
        <circle
          cx="542"
          cy="266"
          r="83"
          fill="none"
          stroke={red}
          strokeWidth="9"
          strokeDasharray="204 22 84 8"
        />
        <path d="M430 523L605 496L625 714L420 735Z" fill={paper} />
        <path d="M430 523L610 713L420 735Z" fill={chalk} />
        <Star x={563} y={565} r={22} c={red} />
        <Sprig x={54} y={136} s={1.95} />
      </g>
    </>
  );
};
export const MapView = ({ f }: { f: number }) => (
  <>
    <rect width="720" height="1280" fill={paper} />
    <g transform="translate(0 88)">
      <path d="M0 30L720 8V855L0 910Z" fill={mint} />
      <path d="M62 790V163H662V790Z" fill={chalk} />
      <Line d="M91 795H62V161H109M249 161H473M613 161H662V799H616M550 799H169" w={12} />
      <path
        d="M101 164V111C101 4 251 4 251 111V164Z"
        fill={coral}
        stroke={ink}
        strokeWidth="5"
      />
      <path d="M478 160V50H609V160Z" fill={jade} stroke={ink} strokeWidth="5" />
      <Line d="M491 75h103M491 96h103M491 117h103" w={7} c={sky} />
      {[
        [178, 328],
        [534, 354],
        [357, 503],
        [153, 651],
        [552, 654],
      ].map(([x, y], i) => (
        <g key={x} transform={move(x, y, i === 2 ? 1.3 : 1)}>
          <rect x="-117" y="-38" width="46" height="70" rx="17" fill={deep} />
          <rect x="71" y="-38" width="46" height="70" rx="17" fill={deep} />
          <circle r="78" fill={i === 2 ? coral : gold} stroke={ink} strokeWidth="3" />
          <Ring x={-32} y={-13} s={0.27} />
          {i !== 4 && <Ring x={29} y={14} s={0.27} ice />}
        </g>
      ))}
      <Trace
        d="M352 476C406 132 681 472 541 567S229 902 168 619"
        t={ramp(f, 0, 34) * (1 - ramp(f, 36, 50))}
        c={deep}
        w={5}
      />
      <Trace d="M354 482Q344 240 176 128" t={ramp(f, 34, 61)} c={red} w={9} />
      <path d="M208 129L162 118L187 167" fill={red} opacity={ramp(f, 55, 61)} />
      <Star x={170} y={93} r={28 * ramp(f, 55, 66)} c={paper} />
    </g>
  </>
);
const Lamp = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={move(x, y, s)}>
    <Line d="M0 -500V-17" w={4} />
    <circle r="26" fill={chalk} stroke={ink} strokeWidth="3" />
    <Cel c={gold} d="M-78 3Q-70 -41 -16 -46L-10 -62H10L18 -47Q58 -46 78 3Z" />
    <Line d="M-43 -12L-30 -23" c={paper} w={6} />
  </g>
);
const Arch = () => (
  <>
    <Cel d="M0 552V134C0 -41 258 -48 258 131V552Z" c={coral} w={4} />
    <path
      d="M24 552V139C24 -12 234 -18 234 137V552Z"
      fill={sky}
      stroke={ink}
      strokeWidth="3"
    />
    <path d="M25 552V258L234 178V552Z" fill={paper} />
    <path d="M24 552V359L234 379V552Z" fill={gold} />
    <Line d="M24 148h210M129 148V24M54 68L129 148L206 66" w={8} c={red} />
    <path d="M25 161L99 191V522L25 552Z" fill={red} stroke={ink} strokeWidth="3" />
    <path d="M36 188L85 206V411L36 422Z" fill={peach} />
    <circle cx="81" cy="439" r="9" fill={paper} stroke={ink} strokeWidth="2" />
    <Sprig x={216} y={507} s={0.98} />
  </>
);
const Square = () => (
  <>
    <Cel d="M0 0H258V549H0Z" c={deep} w={4} />
    <path d="M18 23H239V550H18Z" fill={sky} />
    <path d="M18 247L238 192V549H18Z" fill={mint} />
    <path d="M18 549V376H238V549" fill={paper} />
    <path d="M235 123L143 159V519L235 547Z" stroke={ink} strokeWidth="3" fill={jade} />
    {times(9).map((i) => (
      <path
        key={i}
        d={`M155 ${179 + 29 * i}l68 ${-20 + i * 4}`}
        stroke={deep}
        strokeWidth="14"
      />
    ))}
    <Line d="M18 110h222M77 18v92M173 18v92" c={deep} w={9} />
    <circle cx="160" cy="447" r="9" fill={gold} stroke={ink} strokeWidth="2" />
  </>
);
// Distant patrons drawn as one small, flat shadow behind each booth.
const Booth = ({ x, y, mirror = false }: { x: number; y: number; mirror?: boolean }) => (
  <g transform={move(x, y) + " scale(" + (mirror ? -1 : 1) + " 1)"}>
    <path
      fill="#9c574e"
      d="M0 56Q12 16 36 22L33 3Q21 -3 20 -34Q3 -44 16 -61Q28 -75 39 -57Q74 -66 77 -36L85 -24L80 -20L77 -6L57 1V22Q98 19 102 56Z"
    />
    <path
      fill={deep}
      d="M164 56Q164 19 192 16L195 1Q173 -3 176 -28L168 -34L176 -39Q174 -78 215 -70Q253 -64 231 -9L219 2L217 17Q246 19 262 56Z"
    />
    <path fill={ink} d="M-9 51H274V72H-9Z" />
    <path fill={chalk} d="M100 21h27l-4 29h-18ZM153 29h-21l2 21h17Z" />
    <Line d="M111 34l-8 -31M142 35l6 -22" w={3} />
  </g>
);
export const CafeWall = ({ scene, f }: { scene: string; f: number }) => {
  if (scene === "coffee") return <Top f={f} />;
  if (scene === "plan") return <MapView f={f} />;
  if (scene === "peek" || scene === "hello")
    return (
      <>
        <rect width="720" height="1280" fill={sky} />
        <circle cx="538" cy="213" r="123" fill={paper} />
        <path fill={gold} d="M-10 505L760 322V1280H-10Z" />
        <path fill={peach} d="M0 666L765 471V1266H0Z" />
        <Line d="M-110 193Q430 338 823 22M-93 232Q319 321 803 80" w={3} />
        <Sprig x={677} y={883} s={3.2} />
      </>
    );
  const front = scene === "doors",
    noticing = scene === "notice";
  const y = front ? 190 : 129;
  return (
    <>
      <rect width="720" height="1280" fill="#f1bb83" />
      <path d="M0 314L720 23V1061H0Z" fill={paper} />
      <path d="M0 752H720V1280H0Z" fill="#ac7868" />
      <path d="M0 743L720 734V775L0 787Z" fill={deep} />
      {times(6).map((i) => (
        <path
          key={i}
          d={`M${-41 + i * 169} 1280L${161 + i * 83} 750`}
          stroke={ink}
          strokeWidth="3"
          opacity=".34"
        />
      ))}
      <g transform={move(noticing ? 18 : 32, y, noticing ? 1.22 : 1)}>
        <Arch />
      </g>
      <g transform={move(noticing ? 522 : 424, y + 5)}>
        <Square />
      </g>
      <Lamp x={361} y={front ? 151 : 88} s={0.81} />
      {front && (
        <>
          <g transform={move(-71, 779, 0.8)}>
            <Booth x={0} y={0} />
          </g>
          <g transform={move(761, 783, 0.81)}>
            <Booth x={0} y={0} mirror />
          </g>
          <Sprig x={39} y={851} s={1.53} />
          <Sprig x={706} y={898} s={1.87} />
          <path d="M55 1156L89 880L0 877V1111M615 1144L566 863L720 847V1149Z" fill={deep} />
          <ellipse
            cx="343"
            cy="1009"
            rx="261"
            ry="116"
            fill={coral}
            stroke={ink}
            strokeWidth="6"
          />
        </>
      )}
      {!front && (
        <path
          d="M-10 558Q300 524 741 585V1121H-21Z"
          fill={deep}
          stroke={ink}
          strokeWidth="6"
        />
      )}
    </>
  );
};
export const DoorPost = ({ wide }: { wide: boolean }) => (
  <g transform={move(wide ? -242 : 0, 0)}>
    <path
      d="M-82 0H972V1280H939V311C939 9 284 1 284 334V1280H-82Z"
      fill={coral}
      stroke={ink}
      strokeWidth="6"
      fillRule="evenodd"
    />
    <path d="M-45 -19H212V1280H-45Z" fill={red} />
    <path d="M-5 167L159 217V740L-5 782Z" fill={peach} stroke={ink} strokeWidth="6" />
    <circle cx="141" cy="826" r="22" stroke={ink} strokeWidth="4" fill={paper} />
    <Line d="M214 53V964" w={5} dash="144 11 45 4" />
  </g>
);
const Glass = ({
  x,
  y,
  s = 1,
  spoon,
}: {
  x: number;
  y: number;
  s?: number;
  spoon?: number[];
}) => (
  <g transform={move(x, y, s)}>
    <ellipse cx="12" cy="99" rx="87" ry="20" fill={ink} opacity=".32" />
    <ellipse cy="95" rx="82" ry="19" fill={paper} stroke={ink} strokeWidth="3" />
    <Cel c={sky} d="M-58 -18L-42 88Q0 110 42 88L58 -18Z" />
    <path d="M-48 4L-36 82Q0 95 36 82L49 4Z" fill="#733936" />
    <ellipse cy="-17" rx="57" ry="15" fill={chalk} stroke={ink} strokeWidth="3" />
    <ellipse cy="4" rx="48" ry="10" fill={ink} />
    <path d="M-35 58Q-18 43 0 61Q25 70 39 53L36 82Q0 95 -36 82Z" fill={peach} />
    <Line d="M-38 15l6 26" w={6} c={paper} />
    {spoon && (
      <>
        <Line d={`M${spoon[0] * 0.65} 4L${spoon[0]} ${spoon[1]}`} w={11} />
        <Line d={`M${spoon[0] * 0.65} 4L${spoon[0]} ${spoon[1]}`} w={5.5} c={paper} />
      </>
    )}
  </g>
);
export const Table = ({ p, pose, stir }: { p: Projector; pose: Pose; stir: boolean }) => {
  const wrist = pose.arms.L.wrist,
    [x, y] = p.point(wrist.x, wrist.y, wrist.z);
  const [gx, gy] = p.point(0.192, 0.968, 0.428);
  return (
    <>
      <path
        transform={move(0, stir ? 0 : -30)}
        d="M-173 987Q290 755 888 912V1360H-165Z"
        fill={coral}
        stroke={ink}
        strokeWidth="6"
      />
      <Line d="M-42 1018Q189 857 788 954" w={5} c={peach} />
      {stir ? (
        <>
          <Glass x={gx} y={gy} s={1.18} spoon={[(x - gx) / 1.18, (y - gy + 8) / 1.18]} />
          <Glass x={118} y={910} s={1.25} />
        </>
      ) : (
        <>
          <Glass x={152} y={870} />
          <Glass x={532} y={857} />
          <ellipse
            cx="351"
            cy="938"
            rx="83"
            ry="21"
            fill="none"
            stroke={red}
            strokeWidth="9"
            strokeDasharray="222 23"
          />
        </>
      )}
    </>
  );
};
