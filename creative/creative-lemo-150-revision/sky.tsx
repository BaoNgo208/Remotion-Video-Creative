import {
  C,
  bg,
  camera,
  Dots,
  e,
  Halo,
  Label,
  log,
  mix,
  pose,
  range,
  Scale,
  Scout,
  seed,
  Spark,
  Stars,
  Target,
  type ShotProps,
} from "./ink";

// Ribbon seen from the ground. Every stripe follows the same family of projected arcs.
export function Arch({
  top = 276,
  w = 134,
  gap = 0,
  bend = 1,
  g = 0,
}: {
  top?: number;
  w?: number;
  gap?: number;
  bend?: number;
  g?: number;
}) {
  const y = (x: number, h: number) => top + bend * x * x * 0.00161 + w * h * (1 - 0.0000029 * x * x);
  const curve = (a: number, b: number) =>
    `M-140 ${y(-500, a)}Q360 ${2 * y(0, a) - y(500, a)} 860 ${y(500, a)}V${y(500, b)}Q360 ${2 * y(0, b) - y(500, b)} -140 ${y(-500, b)}Z`;
  const stripes: [number, number, string][] = [
    [-0.32, 1.36, C.mid],
    [-0.15, 1.15, C.halo],
    [0, 0.05, C.mint],
    [0.09, 0.18, C.milk],
    [0.19, 0.28, C.sand],
    [0.32, 0.63, C.milk],
    [0.63, 0.68, C.sand],
    [0.72, 0.8, C.mint],
    [0.85, 0.96, C.mist],
    [1, 1.025, C.milk],
  ];
  return (
    <>
      {stripes.map(([a, b, c], i) => (
        <path key={i} fill={c} d={curve(a, b)} />
      ))}
      {gap > 0 && (
        <>
          <clipPath id="umbra">
            <path
              d={`M${360 - gap * 1.25} ${top - w * 0.4}L${360 - gap * 0.64} ${top + w * 1.55}H${360 + gap * 0.64}L${360 + gap * 1.25} ${top - w * 0.4}Z`}
            />
          </clipPath>
          <g clipPath="url(#umbra)">
            {stripes.map(([a, b], i) => (
              <path key={i} fill={i < 2 ? C.night : i % 3 === 0 ? C.mid : C.halo} d={curve(a, b)} />
            ))}
          </g>
        </>
      )}
      {range(46).map((i) => {
        const x = ((seed(i + 88) * 830 + g * 0.76) % 830) - 415,
          dy = ((i * 17) % 43) / 43;
        return (
          <circle
            key={i}
            cx={360 + x}
            cy={y(x, dy)}
            r={1 + 1.7 * seed(i)}
            fill={Math.abs(x) < gap * (1.15 - dy * 0.34) ? C.violet : dy > 0.4 ? C.milk : C.mist}
          />
        );
      })}
    </>
  );
}
export function Skyline({
  y = 760,
  dx = 0,
  river = false,
}: {
  y?: number;
  dx?: number;
  river?: boolean;
}) {
  return (
    <g transform={pose(dx, y)}>
      {range(21).map((i) => {
        const x = i * 65 - 255,
          h = 45 + seed(i * 41) * (river ? 197 : 102);
        return (
          <g key={i} transform={pose(x, -h)}>
            <path d={`M0 4H14V-8H38V4H69V${h + 80}H0Z`} fill={i % 2 ? C.halo : C.mid} />
            <rect x={54} width={16} height={h + 45} fill={C.mid} />
            {range(river ? 12 : 6).map((j) => (
              <rect
                key={j}
                x={8 + (j % 3) * 15}
                y={20 + Math.floor(j / 3) * 22}
                width="8"
                height="10"
                rx="1"
                fill={seed(i * 19 + j) > 0.72 ? C.sand : C.violet}
              />
            ))}
          </g>
        );
      })}
      {river ? (
        <g transform="translate(507 -299)">
          <path d="M0 300L7 98H20V62H34V29H45V-45H49V34H57V62H68V94H82L85 300Z" fill={C.sea} />
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M${15 + 14 * i} 286V${116 - 29 * (2 - Math.abs(i - 2))}`}
              stroke={i % 2 ? C.mist : C.blue}
              strokeWidth="5"
            />
          ))}
          <circle cx="47" cy="-44" r="5" fill={C.red} />
        </g>
      ) : (
        range(6).map((i) => (
          <g key={i} transform={pose(-173 + 197 * i, -42 - 65 * seed(i + 18))}>
            <path d="M0 0H200V243H0Z" fill={i % 2 ? C.sea : C.halo} />
            <path d="M145 0H200V244H145Z" fill={C.mid} />
            <path d="M-10 4L36 -37H156L206 4Z" fill={C.rust} />
            <path d="M-10 -3L36 -40H156L202 -3Z" fill={C.red} />
            {range(9).map((j) => (
              <path key={j} d={`M${40 + j * 14} -36l${j * 8 - 31} 31`} stroke={C.rust} strokeWidth="4" />
            ))}
            <path d="M50 -39V-91M31 -84H82M35 -74H73" stroke={C.mist} strokeWidth="4" />
            {[15, 60, 105].map((n) => (
              <g key={n}>
                <rect x={n} y="29" width="26" height="43" fill={n === 60 ? C.gold : C.mist} />
                <path d={`M${n + 13} 29V72`} stroke={C.mid} strokeWidth="4" />
              </g>
            ))}
            <path d="M0 64H143V83H0" fill={C.mid} />
          </g>
        ))
      )}
    </g>
  );
}

function Tank() {
  return (
    <g transform="translate(25 -275) rotate(-3 95 140)">
      <path
        d="M19 270L41 119H145L173 271M30 246L157 140M159 246L33 140"
        stroke={C.violet}
        strokeWidth="11"
        fill="none"
      />
      <rect x="56" y="-8" width="73" height="26" rx="7" fill={C.mist} />
      <rect width="190" height="162" rx="56" fill={C.sea} />
      <rect width="182" height="130" rx="48" fill={C.mist} />
      <rect x="26" y="7" width="50" height="137" rx="23" fill={C.milk} />
      {range(5).map((i) => (
        <rect
          key={i}
          x={21 + i * 36}
          y={i === 0 || i === 4 ? 9 : 0}
          rx="4"
          width="8"
          height={i === 0 || i === 4 ? 143 : 160}
          fill={C.violet}
        />
      ))}
      <path d="M94 161V193Q94 203 108 203H187V282" fill="none" stroke={C.mist} strokeWidth="12" />
    </g>
  );
}
function Plant({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={pose(x, y, s)}>
      {[-64, -39, -7, 22, 62].map((a, i) => (
        <g key={i} transform={pose(0, -94, 0.75 + seed(i) * 0.5, a)}>
          <path d="M0 14V-125" stroke={C.jade} strokeWidth="6" />
          <path d="M0 -33Q-87 -75 0 -213Q74 -82 0 -33Z" fill={C.jade} />
          <path d="M0 -33Q-87 -75 0 -213Z" fill={C.mint} />
        </g>
      ))}
      <path fill={C.rust} d="M-68 -111H68L48 0H-48Z" />
      <path fill={C.red} d="M-68 -111H28L13 0H-48Z" />
      <rect x="-78" y="-123" width="156" height="30" rx="6" fill={C.red} />
    </g>
  );
}
function Landing() {
  return (
    <g>
      <rect width="720" height="1280" fill={C.mid} />
      <path d="M214 0H604L179 890H-285Z" fill={C.blue} />
      <path d="M230 0H582L412 362H37Z" fill={C.mist} />
      {range(8).map((i) => (
        <path key={i} d={`M${i * 134 - 93} 0L${i * 273 - 777} 920`} stroke={C.night} strokeWidth="5" />
      ))}
      {[31, 100, 192, 322, 489, 696].map((y) => (
        <path key={y} d={`M-40 ${y}H790`} stroke={C.night} strokeWidth="5" />
      ))}
      <path
        d="M0 19L720 85M133 0L-240 880M309 0L-84 880M490 0L64 880M680 0L205 880"
        stroke={C.halo}
        strokeWidth="22"
      />
      <ellipse cx="593" cy="431" rx="148" ry="31" fill={C.night} />
      <Plant x={630} y={415} s={1.3} />
    </g>
  );
}
function Lamp({ lit }: { lit: boolean }) {
  return (
    <g>
      {lit ? <Halo x={0} y={0} r={63} /> : null}
      <circle r="56" fill={lit ? C.milk : C.violet} />
      <circle cy="5" r="39" fill={lit ? C.gold : C.halo} />
      <path d="M-76 -22L-35 -66H35L76 -22Z" fill={C.rust} />
      <path d="M-76 -22L-35 -66H8L26 -22Z" fill={C.red} />
      <rect x="-15" y="-194" width="30" height="131" fill={C.deep} />
    </g>
  );
}
function Switch({ f, g, p }: ShotProps) {
  const press = e(f, 1, 11),
    pull = e(f, 14, 36),
    lit = f < 11,
    z = log(1.21, 1, e(p));
  // The switch face, mark and finger pad share the same 24-unit stroke.
  const faceY = 450 + 24 * press;
  const padX = 234.5 + 333 * pull;
  const padY = faceY + 88 + 395 * pull;
  return (
    <>
      <g transform={camera(344 + 90 * pull, 557, z)}>
        <rect x="-140" y="-80" width="900" height="1530" fill={lit ? C.red : C.halo} />
        <rect x="493" y="-80" width="546" height="1530" fill={C.night} />
        <Stars g={g} count={60} />
        <rect x="-140" y="-80" width="602" height="1510" fill={lit ? C.rust : C.mid} />
        <path d="M-100 -40H418V1360H-100Z" fill={lit ? C.red : C.halo} />
        <path d="M493 884L842 688V1425H493Z" fill={C.blue} />
        <path d="M493 919L871 706V773L493 1008Z" fill={C.mist} />
        <g transform="translate(239 262)">
          <Lamp lit={lit} />
        </g>
        <rect x="101" y="416" width="286" height="336" rx="47" fill={C.deep} />
        <rect x="101" y="411" width="274" height="325" rx="42" fill={lit ? C.sand : C.violet} />
        <rect x="101" y="411" width="268" height="309" rx="40" fill={lit ? C.milk : C.mist} />
        <rect x="156" y="443" width="157" height="245" rx="25" fill={C.mid} />
        <rect x="168" y="453" width="133" height="217" rx="15" fill={lit ? C.amber : C.sea} />
        <g transform={pose(168, faceY)}>
          <rect width="133" height="195" rx="14" fill={lit ? C.gold : C.blue} />
          <rect x="43" y="33" width="47" height="13" rx="6" fill={lit ? C.milk : C.mid} />
        </g>
        <g transform={`${pose(padX, padY, 1, -29 + 3 * press + 10 * pull)} translate(0 -22)`}>
          <path
            d="M-38 485L-82 319Q-100 275 -80 222L-64 155Q-52 119 -25 144L-29 35Q-30 0 0 0Q32 -2 34 33L41 146Q63 124 87 155Q120 146 136 182Q169 182 171 226L160 340L185 484Z"
            fill={C.rust}
          />
          <path
            d="M-38 485L-82 319Q-100 275 -80 222L-64 155Q-52 119 -25 144L-29 35Q-30 0 0 0Q26 0 26 33L33 180Q64 130 78 159L84 203Q98 146 125 182L130 223Q144 191 158 219L140 317Q126 359 136 412L150 484Z"
            fill={lit ? C.sand : C.red}
          />
          <path d="M-14 49V28Q4 11 14 28V48Q0 53 -14 49Z" fill={lit ? C.milk : C.sand} />
          <path
            d="M-25 144Q-10 174 -33 210M35 165L41 213M84 176L89 224M129 203L131 237"
            fill="none"
            stroke={C.rust}
            strokeWidth="5"
          />
          <g transform={`rotate(${-3 * press + 5 * pull} 51 407)`}>
            <rect x="-69" y="376" width="266" height="470" rx="24" fill={C.jade} />
            <rect x="-69" y="376" width="205" height="470" rx="24" fill={C.mint} />
          </g>
        </g>
      </g>
      <Scale z={z} />
    </>
  );
}
// From just above the parapet, keep both ends of the light path in view.
function ReflectedLight({ f, g }: ShotProps) {
  const tilt = e(f, 2, 64);
  const top = mix(222, 128, tilt);
  const floor = mix(754, 641, tilt);
  const fromX = 155;
  const fromY = top + 0.00161 * (fromX - 360) ** 2
    + 112 * 0.48 * (1 - 0.0000029 * (fromX - 360) ** 2);
  const toX = 422;
  const toY = floor + 167;
  const travel = e(f, 3, 59);
  const light = e(f, 47, 75);
  const scoutY = 443 + 66 * tilt;
  return (
    <>
      {bg()}
      <Stars g={g} dy={-64 * tilt} />
      <Arch top={top} w={112} gap={84} g={g} />
      <Skyline y={floor - 24} dx={38 * tilt} />
      <g transform={pose(0, floor)}>
        <rect width="720" height="720" fill={C.mid} />
        <path d="M276 0H437L825 720H485Z" fill={C.sea} />
        <path d={`M276 0H437L${437 + 388 * light} ${720 * light}H${276 + 209 * light}Z`} fill={C.blue} />
        <path d="M302 0H418L532 234H375Z" fill={C.mist} />
        <path
          d="M0 49H720M0 144H720M0 315H720M0 659H720M108 0L-304 721M309 0L213 721M503 0L811 721M651 0L1114 721"
          stroke={C.night}
          strokeWidth="5"
        />
        <path d="M0 -51H720M0 -6H720M47 -51V0M231 -51V0M468 -51V0M674 -51V0" stroke={C.deep} strokeWidth="17" />
        <path d="M0 -60H720" stroke={C.mist} strokeWidth="5" />
        <path d="M231 0L362 720M468 0L892 720M0 83L720 71" stroke={C.halo} strokeWidth="17" />
        <ellipse cx="108" cy="266" rx="193" ry="31" fill={C.night} />
        <Plant x={66} y={264} s={1.49} />
      </g>
      <Dots x={fromX} y={fromY} tx={toX} ty={toY} t={f * 0.38} color={C.milk} />
      <Spark x={mix(fromX, toX, travel)} y={mix(fromY, toY, travel)} r={17 + 9 * light} />
      <Dots x={574} y={scoutY} tx={toX} ty={toY} t={f - 48} />
      <Scout
        x={574}
        y={scoutY}
        s={1.05}
        g={g}
        lookX={-1}
        lookY={mix(-0.9, 0.95, travel)}
        tilt={mix(-12, 12, travel)}
        focus={light}
      />
      <Target x={toX} y={toY} r={42} t={f - 52} />
      <Scale z={1} />
    </>
  );
}

export function Rooftop(props: ShotProps) {
  const { f, g, id } = props;
  if (id === "switch") return <Switch {...props} />;
  if (id === "bounce") return <ReflectedLight {...props} />;
  if (id === "tiles") {
    const h = e(f, 2, 40);
    const y = mix(82, 283, h);
    const z = log(1.26, 1, h);
    const tx = 340 * z;
    const ty = y + 272 * z;
    const x = 505 - 54 * h;
    const sy = 349;
    return (
      <>
        <Stars g={g} />
        <Arch top={y - 496} w={92} gap={96} g={g} />
        <Skyline y={y - 75} />
        <g transform={pose(0, y, z)}>
          <Landing />
          <path d="M0 -146H762M0 -18H762" stroke={C.deep} strokeWidth="24" />
          <path d="M0 -154H762" stroke={C.mist} strokeWidth="6" />
          {range(6).map((i) => (
            <rect key={i} x={i * 151 - 8} y="-146" width="17" height="146" fill={C.deep} />
          ))}
        </g>
        <Spark x={tx} y={ty} r={12 + 9 * e(f, 5, 27)} />
        <Dots x={x} y={sy} tx={tx} ty={ty} t={f - 3} />
        <Scout x={x} y={sy} g={g} lookX={-1} lookY={0.68} s={0.91} tilt={-8} focus={h} />
        <Target x={tx} y={ty} r={42 + 27 * e(f, 35, 49)} t={f - 15} />
        <Scale z={z} />
      </>
    );
  }
  if (id === "notch") {
    const z = log(1.01, 2.34, e(f, 3, 70)),
      ty = 337;
    return (
      <>
        <Stars g={g} z={z ** 0.18} />
        <g transform={camera(360, mix(564, ty, e(f, 3, 70)), z)}>
          <Arch g={g} top={257} w={157} gap={99} />
          <Skyline y={881} />
        </g>
        <Target x={360} y={570 + (ty - mix(564, ty, e(f, 3, 70))) * z} r={58 * z} t={f - 6} />
        <Dots x={523} y={817} tx={376} ty={570 + (ty - mix(564, ty, e(f, 3, 70))) * z} t={f - 7} />
        <Scout g={g} x={532} y={832} s={1.04} tilt={-13} lookX={-0.7} lookY={-1} focus={e(f, 13, 39)} />
      </>
    );
  }
  const tilt = e(g, 418, 513),
    base = 619 + 333 * tilt,
    lit = g < 417;
  return (
    <>
      {bg()}
      <Stars g={g} dy={tilt * 82} />
      <Arch top={-386 + tilt * 640} w={145} gap={93} g={g} />
      <Skyline y={base - 92} dx={-31 * tilt} />
      <g transform={pose(-60 * tilt, base)}>
        <Tank />
        <rect x={-10} width="851" height="820" fill={C.mid} />
        <path d="M0 -15H830V16H0" fill={C.mist} />
        <path d="M309 15L563 15L213 717H-72Z" fill={C.blue} />
        <g transform={pose(509 + 121 * tilt, -397)}>
          <rect width="339" height="413" fill={C.halo} />
          <rect x="39" y="74" width="165" height="339" fill={lit ? C.rust : C.deep} />
          <path d="M-17 0H377L329 -46H22Z" fill={C.red} />
          <g transform={pose(121, 157, 0.69)}>
            <Lamp lit={lit} />
          </g>
          {lit ? <path d="M40 413H206L-50 699H-379Z" fill={C.sand} /> : null}
        </g>
        <Plant x={491} y={154} s={0.86} />
      </g>
      <Scout
        x={319 + 192 * tilt}
        y={666 + 59 * tilt}
        s={1.08}
        g={g}
        tilt={13 - 22 * tilt}
        lookX={1 - 1.64 * tilt}
        lookY={-e(g, 413, 443)}
        focus={e(g, 426, 482)}
      />
      {id === "roof" ? (
        <Label
          x={79}
          y={156}
          tag="ĐÊM HÈ"
          title="Hà Nội"
          tx={143}
          ty={base - 277}
          t={Math.min(f + 2, 93 - f)}
        />
      ) : null}
    </>
  );
}
