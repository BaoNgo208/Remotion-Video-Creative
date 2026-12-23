import {
  C,
  Aperture,
  camera,
  Dots,
  e,
  Label,
  log,
  mix,
  pose,
  range,
  Scale,
  Scout,
  seed,
  Stars,
  Target,
  type ShotProps,
} from "./ink";
import { Arch, Skyline } from "./sky";
import { Globe } from "./earth";

export function Ferry({ f, p, g }: ShotProps) {
  const head = e(f, 12, 70),
    y = 645 + 192 * head;
  return (
    <>
      <Stars g={g} dy={50 * head} dx={-10 * p} />
      <Arch top={-136 + 303 * head} w={69} bend={1.38} g={g} />
      <Skyline river dx={-92 * p} y={y - 24} />
      <g transform={pose(0, y)}>
        <rect width="720" height="759" fill={C.sea} />
        {range(53).map((i) => (
          <rect
            key={i}
            x={((seed(i * 7) * 900 + 900 - f * (1 + seed(i) * 1.6)) % 900) - 117}
            y={10 + seed(i + 20) * 220}
            width={17 + seed(i + 37) * 93}
            height={3 + (i % 6)}
            rx="3"
            fill={[C.blue, C.mist, C.halo, C.blue][i % 4]}
          />
        ))}
        <g transform={pose(67 + p * 117, 55, 0.75)}>
          <path d="M-54 -18H210L176 11H-32Z" fill={C.deep} />
          <path d="M-49 -18H201L191 -8H-43Z" fill={C.red} />
          <path d="M0 -19V-72H67V-49H94V-19Z" fill={C.milk} />
          <path d="M4 -64H24V-50H4ZM33 -64H55V-50H33Z" fill={C.blue} />
          <path d="M-23 -80H64" stroke={C.rust} strokeWidth="12" />
          <path d="M-21 16H-160M68 25H-74" stroke={C.mint} strokeWidth="6" />
        </g>
        <g transform={pose(0, 89, 1, 3)}>
          <path d="M-5 0H831M-5 130H831M71 0V410M399 0V427M670 0V417" stroke={C.deep} strokeWidth="31" />
          <path d="M-5 -10H831M-5 120H831" stroke={C.mist} strokeWidth="8" />
          <path d="M0 256H820V770H0Z" fill={C.halo} />
          <g transform="translate(191 102) rotate(-17)">
            <circle r="112" fill="none" stroke={C.rust} strokeWidth="59" />
            <circle r="112" cy="-7" fill="none" stroke={C.red} strokeWidth="49" />
            <circle
              r="112"
              cy="-7"
              fill="none"
              stroke={C.milk}
              strokeWidth="51"
              strokeDasharray="55 120.93"
            />
          </g>
        </g>
      </g>
      <Dots x={481} y={y - 93} tx={350} ty={-106 + 303 * head} t={f - 34} />
      <Scout
        g={g}
        x={492 - 26 * head}
        y={y - 78 - 61 * head}
        lookX={-0.92 + 0.62 * head}
        lookY={-head}
        tilt={-14 * head}
        s={1.19}
        focus={head}
      />
      <Label
        x={64}
        y={397 + 80 * head}
        tx={138}
        ty={y - 80}
        tag="PHÀ CÁT LÁI"
        title="Sài Gòn"
        t={Math.min(f, 98 - f)}
      />
    </>
  );
}

function Latitude({ g, p }: ShotProps) {
  const k = e(p, 0.03, 0.86),
    cx = 287,
    cy = 748,
    r = 196;
  const theta = 0.195 * (1 - k),
    x = cx + r * Math.cos(theta),
    y = cy - r * Math.sin(theta);
  return (
    <>
      <Stars g={g} />
      <Globe x={cx} y={cy} r={r} drift={-13} />
      <path d={`M47 ${cy}H690`} stroke={C.gold} strokeDasharray="9 9" strokeWidth="4" />
      <path d={`M${x} ${y}L626 589L526 460`} fill="none" stroke={C.gold} strokeWidth="3" />
      <Target x={x} y={y} r={24} t={g - 1007} />
      <circle cx={x} cy={y} r="8" fill={C.gold} />
      <Aperture x={375} y={316} r={210}>
        <rect width="720" height="700" fill={C.mid} />
        <Stars g={g} salt={700} />
        <Arch g={g} top={278 + 33 * k} w={mix(75, 5, k)} bend={0.86 * (1 - k)} />
      </Aperture>
      <Scout g={g} x={112} y={503} s={0.81} lookX={1} lookY={-0.78} tilt={12} focus={k} />
    </>
  );
}

// The underside runs from (97, depth) to (216, 0) through (199, depth).
// Each curled fingertip meets that same quadratic, behind the porcelain.
function Support({ ry, depth }: { ry: number; depth: number }) {
  return (
    <>
      <g transform={pose(188, ry * 0.55, 1, 3)}>
        <path d="M-50 48L-22 -19Q21 -51 62 -16L221 28L224 161L58 80Q18 79 -26 70Z" fill={C.rust} />
        <path d="M-48 42L-16 -19Q21 -51 62 -16L215 25L209 121L66 63L-2 60Z" fill={C.sand} />
        <path d="M94 -18L316 20V195L80 97Z" fill={C.jade} />
        <path d="M94 -18L316 20V134L84 64Z" fill={C.mint} />
        <path d="M101 -16L85 87" stroke={C.milk} strokeWidth="13" />
      </g>
      {[0.24, 0.445, 0.745].map((t, i) => (
        <g
          key={t}
          transform={pose(97 + 204 * t - 85 * t * t, depth * (1 - t * t), 1, -21 + 4 * i)}
        >
          <rect x="-16" y="-14" width="35" height="54" rx="16" fill={C.rust} />
          <rect x="-15" y="-16" width="31" height="50" rx="15" fill={C.sand} />
        </g>
      ))}
    </>
  );
}

function ZenithBand() {
  return (
    <g transform={pose(0, 542)}>
      <rect width="730" height="42" y="-21" fill={C.mid} />
      <rect width="730" height="20" y="-10" fill={C.halo} />
      <rect width="730" height="7" y="-3.5" fill={C.milk} />
    </g>
  );
}

function Plate({ g }: ShotProps) {
  const lift = e(g, 1103, 1154),
    edge = e(g, 1224, 1292);
  const z = log(1, 2.49, edge);
  const cy = 808 - 266 * lift,
    rx = 216,
    ry = 73 * (1 - lift) + 2.4;
  const depth = ry + 32;
  const thumbX = 180;
  const thumbY = ry * Math.sqrt(1 - (thumbX / rx) ** 2);
  // At 1277 the whole grip and both ends of the rim are out of view.
  const match = e(g, 1277, 1292);
  const iris = e(g, 1253, 1292);
  return (
    <>
      <g transform={camera(332, 542, z, 332, 542)}>
        <rect width="720" height="1280" fill={C.mid} />
        <rect x="290" y="92" width="342" height="591" rx="154" fill={C.halo} />
        <rect x="306" y="109" width="310" height="557" rx="146" fill={C.night} />
        <clipPath id="window">
          <rect x="306" y="109" width="310" height="557" rx="146" />
        </clipPath>
        <g clipPath="url(#window)">
          <Stars g={g} count={196} />
          <Skyline y={661} dx={24} />
        </g>
        <path d="M460 110V660M310 366H611" stroke={C.halo} strokeWidth="17" />
        <path d="M0 743H720V1280H0Z" fill={C.rust} />
        <path d="M0 743H720V955H0Z" fill={C.red} />
        <path d="M0 764H720M0 916H720" stroke={C.rust} strokeWidth="5" />
        <ellipse cx={389} cy="852" rx={203 - 64 * lift} ry={72 - 43 * lift} fill={C.rust} />
        {iris > 0 && (
          <>
            <clipPath id="plateSky">
              <circle cx={390} cy={542} r={575 * iris} />
            </clipPath>
            <g clipPath="url(#plateSky)">
              <rect width="720" height="1280" fill={C.night} />
              <g transform={pose(28 * (1 / z - 1), 0)}>
                <Stars g={g} count={180} salt={57} />
              </g>
              <g transform={`translate(0 542) scale(1 ${match}) translate(0 -542)`}>
                <ZenithBand />
              </g>
            </g>
          </>
        )}
        <g transform={pose(390, cy)}>
          <Support ry={ry} depth={depth} />
          <g transform={`scale(1 ${1 - match})`}>
            <path d={`M-216 0Q-199 ${depth} -97 ${depth}H97Q199 ${depth} 216 0Z`} fill={C.sea} />
            <path d={`M-211 1Q-195 ${ry + 24} -86 ${ry + 24}H86Q195 ${ry + 24} 211 1Z`} fill={C.mist} />
            <ellipse rx={rx} ry={ry + 7} fill={C.sand} cy={4} />
            <ellipse rx={rx} ry={ry + 5} fill={C.milk} />
            <g transform={`scale(1 ${ry / 75})`}>
              <ellipse rx={191} ry={66} stroke={C.blue} strokeWidth="7" fill="none" />
              <ellipse rx={174} ry={57} stroke={C.blue} strokeWidth="3" fill="none" />
              <ellipse rx={129} ry={41} fill={C.sand} />
              <ellipse rx={125} ry={38} cy="4" fill={C.milk} />
              {range(8).map((i) => (
                <path
                  key={i}
                  transform={`scale(1 .33) rotate(${i * 45})`}
                  d="M130 0Q155 -17 168 0Q155 17 130 0Z"
                  fill={C.jade}
                />
              ))}
            </g>
          </g>
          <g transform={pose(thumbX, thumbY)}>
            <path d="M70 12Q36 -33 0 -30L-50 -16Q-67 3 -39 10L-4 8L26 35Z" fill={C.sand} />
            <rect x="-49" y="-15" width="26" height="17" rx="8" fill={C.milk} transform="rotate(-14)" />
          </g>
        </g>
        <Dots x={95} y={542} tx={329 - 151 * lift} ty={542} t={g - 1091} />
        <Scout
          x={93}
          y={542}
          s={0.69}
          g={g}
          lookX={1}
          lookY={1 - lift}
          joy={e(g, 1203, 1220)}
          focus={e(g, 1146, 1185)}
          tilt={12 * (1 - lift)}
        />
        <Label
          x={85}
          y={279}
          tx={164}
          ty={535}
          tag="GÓC NHÌN"
          title="Ngang tầm mắt"
          t={Math.min(g - 1138, 1235 - g)}
        />
      </g>
      <Scale z={z} />
    </>
  );
}
export function Frond({
  x,
  y,
  a,
  s = 1,
  light = false,
}: {
  x: number;
  y: number;
  a: number;
  s?: number;
  light?: boolean;
}) {
  return (
    <g transform={pose(x, y, s, a)}>
      <path d="M-7 10Q-29 -147 16 -292Q-9 -143 7 10Z" fill={light ? C.jade : C.deep} />
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          {range(10).map((i) => (
            <path
              key={i}
              transform={pose(side * (10 * (i / 9) ** 3 - 6), -12 - i * 26, 1 - i * 0.068, -i * 3)}
              d="M0 0Q48 -84 100 -63Q72 -65 0 16Z"
              fill={light ? (i % 2 ? C.mint : C.jade) : i % 2 ? C.mid : C.deep}
            />
          ))}
        </g>
      ))}
    </g>
  );
}
function Zenith({ f, g, p }: ShotProps) {
  const z = log(2.49, 1, e(p, 0, 0.43));
  return (
    <>
      <g transform={camera(360, 542, z, 360, 542)}>
        <Stars g={g} count={180} salt={57} />
        <ZenithBand />
        {[
          [0, 0, 117],
          [0, 0, 159],
          [720, 19, 209],
          [730, 29, 242],
          [720, 1098, -54],
          [658, 1117, -5],
          [-31, 1038, 69],
          [0, 1035, 26],
        ].map(([x, y, a], i) => (
          <Frond
            key={i}
            x={x}
            y={y}
            a={a + 2 * Math.sin(g * 0.038 + i)}
            s={1 + (i % 3) * 0.12}
            light={i % 3 === 1}
          />
        ))}
      </g>
      <Label
        x={250}
        y={320}
        tx={360}
        ty={542}
        title="Xích đạo"
        tag="NHÌN THẲNG LÊN"
        t={Math.min(f - 19, 153 - f)}
      />
      <Target x={360} y={542} t={f - 70} r={39} />
      <Dots x={72} y={542} tx={646} ty={542} t={(f - 113) * 0.48} />
      <SparkTravel t={e(f, 122, 168)} />
      {["Đông", "Tây"].map((s, i) => (
        <text
          key={s}
          x={86 + i * 542}
          textAnchor="middle"
          y={607}
          fill={C.milk}
          fontSize={28 * e(f, 86, 104)}
          fontWeight="700"
        >
          {s}
        </text>
      ))}
      <Scout
        g={g}
        x={360 + 126 * e(f, 110, 167)}
        y={837 - 58 * e(f, 70, 138)}
        lookX={2 * e(f, 120, 172) - 1}
        lookY={-1}
        tilt={mix(-16, 17, e(f, 118, 175))}
        s={0.95}
        focus={e(f, 141, 181)}
      />
      <Scale z={z} />
    </>
  );
}
const SparkTravel = ({ t }: { t: number }) => (
  <circle cx={72 + 574 * t} cy="542" r={11 * Math.sin(t * Math.PI)} fill={C.gold} />
);
function Ice({ id, p, g, f }: ShotProps) {
  const north = id === "north",
    dx = -p * (north ? 108 : 150);
  // Both fabric edges share the same fixed mouth at the pole.
  const gust = Math.sin(f * 0.15);
  const sock = `M0 16Q82 ${6 - 6 * gust} 168 ${42 + 9 * gust}v30Q87 ${52 - 6 * gust} 0 87Z`;
  return (
    <>
      <Stars g={g} dx={dx * 0.27} salt={north ? 44 : 24} />
      <path d="M0 652Q365 592 720 672V960H0Z" fill={C.mid} />
      <g transform={pose(dx, 0)}>
        {north ? (
          <>
            <rect y="675" width="1000" height="650" fill={C.sea} />
            <path
              d="M-40 604L79 610L166 427L204 470L273 396L365 581L475 657L365 723H-40Z"
              fill={C.mist}
            />
            <path
              d="M-40 604L79 610L166 427L146 570L204 470L273 396L262 579L339 645L176 622L125 680H-40Z"
              fill={C.milk}
            />
            <path d="M372 714L441 631L591 614L669 509L828 599L945 669Z" fill={C.mist} />
            <path d="M441 631L591 614L669 509L640 622Z" fill={C.milk} />
            {range(10).map((i) => (
              <g key={i} transform={pose(seed(i + 11) * 900, 718 + i * 41, 0.34 + i * 0.13)}>
                <path d="M-120 0H133V26L70 44H-59L-120 32Z" fill={C.mist} />
                <path d="M-120 0L-21 -17L97 -14L133 0L70 22H-59Z" fill={C.milk} />
              </g>
            ))}
          </>
        ) : (
          <>
            <path d="M0 677Q244 585 536 645L1000 607V1280H0Z" fill={C.milk} />
            <path d="M0 793Q332 641 627 704L278 811L971 728V1310H0Z" fill={C.mist} />
            <path d="M0 950L934 754V831L0 1050Z" fill={C.milk} />
            <g transform="translate(600 477)">
              <rect x="-7" width="14" height="284" rx="6" fill={C.sea} />
              <clipPath id="windsock">
                <path d={sock} />
              </clipPath>
              <path d={sock} fill={C.red} />
              <g clipPath="url(#windsock)">
                <path d="M45 0V100M98 0V100" stroke={C.milk} strokeWidth="18" />
              </g>
            </g>
            {range(16).map((i) => (
              <path
                key={i}
                d={`M${((seed(i) * 1283 + f * 5) % 1283) - 240} ${690 + seed(51 + i) * 248}h${32 + seed(9 + i) * 145}`}
                stroke={C.blue}
                strokeWidth="3"
              />
            ))}
          </>
        )}
      </g>
      <Label
        x={89}
        y={251}
        tx={north ? 204 + dx : 600 + dx}
        ty={north ? 461 : 472}
        tag={north ? "BĂNG BIỂN" : "CAO NGUYÊN BĂNG"}
        title={north ? "Bắc Cực" : "Nam Cực"}
        t={f + 3}
      />
      <Scout
        x={north ? 517 : 215}
        y={north ? 467 : 550}
        s={north ? 0.79 : 1.04}
        g={g}
        lookX={mix(-1, 1, e(p))}
        lookY={-0.83}
        tilt={mix(-16, 15, e(p))}
      />
    </>
  );
}
export function Journey(props: ShotProps) {
  switch (props.id) {
    case "ferry":
      return <Ferry {...props} />;
    case "latitude":
      return <Latitude {...props} />;
    case "lift":
    case "rim":
      return <Plate {...props} />;
    case "zenith":
      return <Zenith {...props} />;
    default:
      return <Ice {...props} />;
  }
}
