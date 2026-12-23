import {
  C,
  Aperture,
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
  Stars,
  Stone,
  Target,
  type ShotProps,
} from "./ink";

import { Rooftop } from "./sky";
import { Ferry } from "./journey";
import { Globe } from "./earth";

const bands: [number, number, string][] = [
  [1.43, 1.51, C.mist],
  [1.55, 1.61, C.sand],
  [1.62, 1.96, C.milk],
  [1.96, 2.04, C.sand],
  [2.07, 2.12, C.milk],
  [2.21, 2.37, C.mint],
  [2.37, 2.43, C.jade],
  [2.46, 2.52, C.milk],
  [2.58, 2.61, C.mist],
];
function Belt({ h, near = false, dark = false }: { h: number; near?: boolean; dark?: boolean }) {
  return (
    <g transform={`scale(1 ${near ? h : -h})`}>
      {bands.map(([lo, hi, color], i) => {
        const a = lo * 100,
          b = hi * 100;
        return (
          <path
            key={i}
            fill={dark ? (i % 3 ? C.halo : C.mid) : color}
            d={`M${-a} 0A${a} ${a} 0 0 0 ${a} 0H${b}A${b} ${b} 0 0 1 ${-b} 0Z`}
          />
        );
      })}
    </g>
  );
}
function Planet({ h, t, angle = 0 }: { h: number; t: number; angle?: number }) {
  return (
    <>
      <Halo x={0} y={0} r={103} />
      <Belt h={h} />
      <Globe drift={t} angle={angle} />
      <Belt h={h} near />
    </>
  );
}
function Heliograph({ f, p, g }: ShotProps) {
  // Along the top of the far ring the direction to the Sun is down-screen.
  const open = 1 - (1 - e(f, 5, 74)) ** 1.5,
    z = log(6.6, 1.18, open),
    h = 0.81;
  // Settle the Sun above the caption block, retaining the full shadow axis.
  const cy = mix(-166, 112, open);
  const py = (y: number) => 570 + (y - cy) * z;
  return (
    <>
      <Stars g={g} z={z ** 0.18} />
      <g transform={camera(0, cy, z)}>
        <path d="M-99 0V-510H99V0Z" fill={C.deep} />
        <Belt h={h} />
        <clipPath id="shadow">
          <path d="M-99 0V-410H99V0Z" />
        </clipPath>
        <g clipPath="url(#shadow)">
          <Belt h={h} dark />
        </g>
        {range(49).map((i) => {
          const a = ((i * 37 + f * 0.23) % 200) - 100;
          const b = -h * Math.sqrt((157 + seed(i) * 92) ** 2 - a * a);
          return (
            <circle key={i} cx={a} cy={b} r={0.8 + seed(i * 2) * 1.6} fill={i % 2 ? C.violet : C.halo} />
          );
        })}
        <Globe angle={-118} drift={-6 + p * 9} />
        <Belt h={h} near />
        {range(7).map((i) => {
          const x = (i - 3) * 57,
            stop = Math.abs(x) < 100 ? Math.sqrt(10000 - x * x) : -315;
          const y = 342 - (342 - stop) * e(f, 40 + i, 76 + i);
          return (
            <g key={i} fill={C.gold}>
              <path
                d={`M${x} 344V${y}`}
                stroke={C.gold}
                strokeWidth="2.6"
                strokeDasharray="12 11"
                strokeDashoffset={-f * 1.6}
              />
              <path d="M-6 10L0 0L6 10Z" transform={pose(x, y)} />
            </g>
          );
        })}
        <Halo x={0} y={342} r={72} />
        <circle cy={342} r="72" fill={C.gold} />
        <circle cy={348} r="66" fill={C.amber} />
      </g>
      <Label
        x={77}
        y={136}
        tx={340}
        ty={py(-193)}
        t={f - 65}
        tag="VÙNG KHUẤT NẮNG"
        title="Bóng Trái Đất"
      />
      <Scale z={z} />
      {f > 135 && f < 157 ? <Target x={398} y={py(-20)} r={26} t={f - 135} /> : null}
      {f >= 157 ? (
        <Aperture x={398} y={py(-20)} r={log(25, 965, e(f, 157, 173))}>
          {bg()}
          <Ferry id="ferry" g={g} f={0} p={0} d={101} />
        </Aperture>
      ) : null}
    </>
  );
}
export function Space(props: ShotProps) {
  const { id, f, g, p } = props;
  if (id === "eclipse") return <Heliograph {...props} />;
  if (id === "grains") {
    const z = log(1.55, 0.84, e(p, 0.06, 0.97));
    return (
      <>
        <Stars g={g} dx={-p * 55} />
        <g transform={camera(360, 565, z)}>
          <Globe x={155} y={1420} r={683} drift={p * 10} />
          <g transform={pose(360, 501, 1, -24)}>
            {range(88).map((i) => {
              const depth = seed(i * 8 + 6),
                speed = 1.5 + depth ** 3 * 9;
              const x = ((seed(i * 8) * 1720 + f * speed) % 1720) - 860;
              const y = (seed(i * 8 + 1) - 0.5) * 480;
              const s = 0.13 + depth ** 4 * 1.04;
              return <Stone key={i} x={x} y={y} s={s} a={seed(i) * 360 + f * depth} />;
            })}
            <Stone x={-384 + f * 10} y={17} s={3.2} a={-30 + f * 0.74} />
            <Stone x={70 + f * 12} y={240} s={4.5} a={70 - f * 0.67} shade />
          </g>
        </g>
        <Scale z={z} />
      </>
    );
  }
  const first = id === "world";
  const z = first ? log(3.9, 1.46, e(f, 0, 57)) * log(1, 1.54, e(f, 71, 91)) : log(1.53, 1.21, e(p));
  const h = first ? 0.41 : mix(0.76, 0.052, e(f, 5, 87));
  const a = first ? -25 : mix(-14, 0, e(p, 0, 0.65));
  const cx = first ? 360 - 145 * e(f, 71, 91) : 360,
    cy = first ? 548 : 565;
  const rx = cx + z * (Math.cos((a * Math.PI) / 180) * 168 - Math.sin((a * Math.PI) / 180) * 111 * h);
  const ry = cy + z * (Math.sin((a * Math.PI) / 180) * 168 + Math.cos((a * Math.PI) / 180) * 111 * h);
  const art = (
    <>
      {bg()}
      <Stars g={g} z={z ** 0.18} />
      <g transform={pose(cx, cy, z, a)}>
        <Planet h={h} t={-10 + p * 14} />
        {!first && (
          <path
            d={`M-100 0Q0 ${h * 200} 100 0`}
            stroke={C.gold}
            strokeWidth={3 * e(f, 40, 62)}
            strokeDasharray="8 6"
            fill="none"
          />
        )}
      </g>
      {first ? (
        <>
          <Label
            tag="GIẢ SỬ"
            title="Trái Đất có vành"
            x={95}
            y={218}
            tx={cx - 54}
            ty={cy - 95 * z}
            t={Math.min(f - 25, 74 - f)}
          />
          <Target x={rx} y={ry} r={38 + 180 * e(f, 82, 93)} t={f - 52} />
        </>
      ) : (
        <>
          <Label
            x={110}
            y={268}
            tx={330}
            ty={cy + 94 * h * z}
            t={f - 42}
            tag="MẶT PHẲNG"
            title="Xích đạo"
          />
          <Scout
            g={g}
            x={570 - 60 * e(p)}
            y={824 - 45 * e(p)}
            s={0.89}
            lookX={-0.8}
            lookY={-0.9}
            tilt={-13}
            focus={e(f, 58, 90)}
          />
          <Dots x={493} y={768} tx={399} ty={554} t={f - 73} />
          <Target x={399} y={549} r={19 + 190 * e(f, 105, 119)} t={f - 85} />
        </>
      )}
      <Scale z={z} />
    </>
  );
  return first && f < 14 ? (
    <>
      <Rooftop id="tiles" g={g} f={48} d={49} p={1} />
      <Aperture x={340} y={555} r={log(65, 900, e(f, 0, 14))}>
        {art}
      </Aperture>
    </>
  ) : (
    art
  );
}
