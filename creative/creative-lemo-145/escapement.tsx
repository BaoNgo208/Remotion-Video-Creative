import {
  at,
  clamp,
  ease,
  edge,
  gray,
  green,
  ink,
  Label,
  paper,
  point,
  purple,
  rad,
  red,
  Screw,
  shade,
  Slow,
  View,
} from "./plate";
import { Hair, Rim } from "./oscillator";
import { Macro } from "./station";
import { Case, EscapeWheel, Hit, Train } from "./train";

const pivot = 153;
const lever =
  "M-94 98L-74 91Q-52 132 -15 136Q0 126 15 136Q52 132 74 91L94 98Q72 151 24 161Q8 165 8 179L7 237Q7 244 20 249L20 271L11 271L8 254H-8L-11 271H-20V249Q-7 244 -7 237L-8 179Q-8 165 -24 161Q-72 151 -94 98Z";
const stone = (side: number, angle: number) => {
  const x = side * 85,
    y = 96 - pivot;
  return [
    x * Math.cos(angle * rad) - y * Math.sin(angle * rad),
    pivot + x * Math.sin(angle * rad) + y * Math.cos(angle * rad),
  ];
};
type State = {
  beat: number;
  tilt: number;
  angle: number;
  phase: number;
  side: number;
};
const clock = (f: number): State => {
  if (f < 1478) return { beat: 0, tilt: 5, angle: -66, phase: 1, side: -1 };
  if (f < 1838) {
    const one = ease(f, 1540, 1626),
      two = ease(f, 1707, 1786);
    const beat = ease(f, 1578, 1676) + ease(f, 1720, 1797);
    const angle =
      -10 +
      20 * (one - two) -
      56 * (1 - ease(f, 1478, 1540)) +
      26 * Math.sin(Math.PI * ease(f, 1626, 1707)) -
      24.5 * ease(f, 1786, 1838);
    return {
      beat,
      tilt: 5 - 10 * (one - two),
      angle,
      phase: clamp((f - 1675) / 17),
      side: beat > 0.55 && beat < 1.55 ? 1 : -1,
    };
  }
  const time = (f - 1838) / 21;
  const i = Math.floor(time),
    u = time - i,
    sign = i % 2 ? -1 : 1;
  const beat = 2 + i + ease(u, 0.75, 0.98);
  return {
    beat,
    angle: -76 * sign * Math.cos(Math.PI * (u - 0.35)),
    tilt: sign * (5 - 10 * ease(u, 0.77, 0.93)),
    phase: ((f - 1838 + 1) % 21) / 15,
    side: Math.round(beat) % 2 ? 1 : -1,
  };
};

const Fork = ({
  angle,
  lit,
  pulse = 0,
}: {
  angle: number;
  lit: number;
  pulse?: number;
}) => (
  <g transform={`rotate(${angle} 0 ${pivot})`}>
    <path
      d={lever}
      transform="translate(0 6)"
      fill={shade(purple)}
      stroke={edge(purple)}
      strokeWidth="1.8"
    />
    <path d={lever} fill={purple} stroke={edge(purple)} strokeWidth="1.7" />
    <path
      d="M-75 111Q-57 141 -16 146M75 111Q57 141 16 146M0 181V236"
      stroke={edge(purple)}
      strokeWidth="1.3"
      fill="none"
    />
    {[-1, 1].map((s) => (
      <g key={s} transform={at(s * 85, 96, s * 23)}>
        <rect
          x="-10"
          y="-9"
          width="20"
          height="19"
          rx="2"
          fill={lit === s ? red : shade(purple)}
          stroke={edge(lit === s ? red : purple)}
          strokeWidth="1.5"
        />
        <path d="M-9 2H9" stroke={edge(purple)} strokeWidth="1.3" />
      </g>
    ))}
    <Screw y={pivot} r={15} c={purple} />
    {pulse > 0 && pulse < 1 && (
      <path
        d="M85 96 Q63 146 0 153V249L10 261"
        pathLength={1}
        strokeWidth="8"
        strokeLinecap="round"
        stroke={red}
        strokeDasharray=".27 1"
        strokeDashoffset={0.27 - 1.27 * pulse}
        fill="none"
      />
    )}
  </g>
);

const Regulator = ({ s, v }: { s: State; v: View }) => {
  const { id, f, t } = v;
  const [px, py] = point(55, s.angle - 90);
  const jewel = id === "jewel" || id === "tilt" || (id === "impulse" && t > 69);
  const c = id === "tilt" || id === "drop" ? gray : purple;
  return (
    <>
      <g transform={at(0, 319)}>
        <Rim angle={s.angle} c={c} mark={false} />
        <Hair angle={s.angle} c={c} />
        <g transform={`rotate(${s.angle})`}>
          <circle r="49" fill={c} stroke={edge(c)} strokeWidth="2" />
          <path
            d="M-12 -38L-8 -57H8L12 -38"
            fill={c}
            stroke={edge(c)}
            strokeWidth="1.7"
          />
          <Screw r={18} c={c} />
        </g>
      </g>
      {id === "jewel" && (
        <path
          d="M0 175V310"
          stroke={ink}
          strokeWidth="1"
          strokeDasharray="5 4"
        />
      )}
      <Fork
        angle={s.tilt}
        lit={jewel || id === "assembly" ? 0 : s.side}
        pulse={ease(f, 1725, 1784)}
      />
      <circle
        cx={px}
        cy={319 + py}
        r="7.7"
        fill={jewel ? red : shade(purple)}
        stroke={jewel ? edge(red) : edge(purple)}
        strokeWidth="1.6"
      />
      {jewel && (
        <circle
          cx={px}
          cy={319 + py}
          r="3.6"
          fill={red}
          stroke={paper}
          strokeWidth="1"
        />
      )}
    </>
  );
};
const FreeRun = ({ id, t, f, p }: View) => {
  const run = id === "run";
  const beat = run ? 5 + 55 * clamp((t - 13) / 92) ** 2 : ((f - 687) * 5) / 59;
  const k = ease(t, 0, 35);
  const x = run ? -64 : -144 + 144 * ease(p, 0, 0.46);
  const y = run ? -95 : -258 + 249 * ease(p, 0.28, 1);
  const z = run ? 1.11 : 2.1;
  return (
    <>
      <g
        transform={`translate(360 515) scale(${z} ${z * (run ? 0.88 : 0.72)}) translate(${-x} ${-y})`}
      >
        <Case />
        <Train f={f} beat={beat} />
        {run && (
          <g transform={at(0, 126 * k)}>
            <Fork angle={-5} lit={0} />
          </g>
        )}
      </g>
      {run && (
        <path
          d={`M245 694v${k * 111}M465 694v${k * 111}`}
          stroke={edge(purple)}
          strokeWidth="2"
          strokeDasharray="6 8"
        />
      )}
    </>
  );
};
const Camera = (v: View): [number, number, number, number] => {
  const { id, p, t } = v;
  switch (id) {
    case "escape":
      return [0, -73 + 108 * ease(p), 2.46, 1];
    case "fork":
      return [0, 134, 2.48, 0.94];
    case "lock": {
      const k = ease(t, 51, 97);
      return [-79 + 79 * k, 89 - 140 * k, 5.1 - 3.86 * k, 1];
    }
    case "jewel":
      return [-24 + 20 * ease(p), 261, 5.05, 0.78];
    case "tilt":
      return [0, 182, 3.04, 1];
    case "drop":
      return [-65 + 132 * ease(p, 0.17, 0.78), 86, 4.02, 1];
    case "impulse":
      return [
        72 - 72 * ease(p, 0, 0.55),
        96 + 182 * ease(p, 0.06, 0.88),
        3.38 - 0.79 * ease(p),
        1,
      ];
    case "assembly": {
      const k = ease(t, 0, 47);
      return [-40 * k, 178 - 197 * k, 1.54 - 0.65 * k, 0.89 + 0.11 * k];
    }
    case "sound":
      return [0, 82, 3.61, 0.86];
    default:
      return [0, 82, 2.33, 0.88];
  }
};
export const Escapement = (v: View) => {
  const { id, f, t } = v;
  if (id === "train" || id === "run") return <FreeRun {...v} />;
  const s = clock(f),
    [x, y, z, ratio] = Camera(v);
  const link = id === "link",
    whole = id === "assembly";
  const sy = link ? 318 : 511,
    syScale = z * ratio;
  const [sx, sy0] = stone(s.side, s.tilt);
  const isWide = whole || id === "escape" || id === "lock";
  const [px, py] = point(55, s.angle - 90);
  return (
    <>
      {link && (
        <clipPath id="upper">
          <rect width="720" height="518" />
        </clipPath>
      )}
      <g clipPath={link ? "url(#upper)" : undefined}>
        <g
          transform={`translate(360 ${sy}) scale(${z} ${syScale}) translate(${-x} ${-y})`}
        >
          {whole && <Case />}
          {isWide ? (
            <Train f={f} beat={s.beat} focus={!whole} />
          ) : (
            <EscapeWheel beat={s.beat} c={id === "tilt" ? gray : green} />
          )}
          {id === "fork" || id === "escape" || id === "lock" ? (
            <Fork angle={5} lit={id === "escape" ? 0 : -1} />
          ) : (
            <Regulator s={s} v={v} />
          )}
          {(id === "sound" || link || id === "drop") && (
            <Hit x={sx} y={sy0} u={s.phase} />
          )}
        </g>
      </g>
      {id === "escape" && (
        <Label
          x={360 - 90 * z}
          y={sy - y * syScale}
          tx={334}
          ty={143}
          s="Bánh răng cuối"
          c={green}
          t={t}
        />
      )}
      {id === "fork" && (
        <Label
          x={360}
          y={sy + (pivot - y) * syScale}
          tx={66}
          ty={821}
          s="Ngựa"
          t={t - 6}
          c={purple}
        />
      )}
      {id === "jewel" && (
        <Label
          x={360 + (px - x) * z}
          y={sy + (319 + py - y) * syScale}
          tx={402}
          ty={191}
          s="Chốt"
          t={t}
          c={red}
        />
      )}
      {link && (
        <>
          <clipPath id="lower">
            <rect y="518" width="720" height="450" />
          </clipPath>
          <g clipPath="url(#lower)">
            <Macro a={-3 + s.beat - clock(2125).beat} r={3310} y={755} />
          </g>
          <path d="M0 518H720" stroke={ink} strokeWidth="2" />
        </>
      )}
      {f >= 1478 && (
        <g>
          <rect x="39" y="64" width="235" height="60" rx="5" fill={paper} />
          <Slow />
        </g>
      )}
    </>
  );
};
