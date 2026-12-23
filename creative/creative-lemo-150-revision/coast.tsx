import {
  C,
  bg,
  camera,
  e,
  Halo,
  log,
  mix,
  pose,
  range,
  Scale,
  Scout,
  seed,
  Spark,
  Stars,
  type ShotProps,
} from "./ink";
import { Arch } from "./sky";

function Telescope() {
  return (
    <g transform={pose(510, 745)}>
      <ellipse cx="26" cy="192" rx="155" ry="12" fill={C.deep} />
      <path d="M9 -25L21 147" stroke={C.deep} strokeWidth="18" />
      <path d="M-4 -25L-94 185M9 -25L105 197" stroke={C.deep} strokeWidth="20" />
      <path d="M-7 -26L-73 126M10 -25L85 143" stroke={C.mist} strokeWidth="11" />
      <path d="M-47 80H54" stroke={C.deep} strokeWidth="7" />
      <g transform="translate(0 -40) rotate(36)">
        <rect x="47" y="-17" width="77" height="29" rx="8" fill={C.halo} />
        <rect x="105" y="-24" width="23" height="42" rx="7" fill={C.deep} />
        <rect x="-208" y="-49" width="291" height="80" rx="21" fill={C.violet} />
        <rect x="-208" y="-49" width="291" height="54" rx="21" fill={C.milk} />
        <rect x="-134" y="-68" width="16" height="20" fill={C.sea} />
        <rect x="-182" y="-77" width="98" height="16" rx="6" fill={C.mist} />
        <rect x="-189" y="-81" width="19" height="24" rx="5" fill={C.red} />
        <rect x="-194" y="-53" width="23" height="88" rx="4" fill={C.red} />
        <rect x="42" y="-48" width="16" height="79" rx="5" fill={C.red} />
        <rect x="-66" y="-53" width="43" height="89" rx="9" fill={C.halo} />
        <path d="M-45 0V46H30" stroke={C.deep} strokeWidth="23" fill="none" />
        <rect x="-241" y="-60" width="56" height="103" rx="9" fill={C.sea} />
        <rect x="-241" y="-60" width="56" height="69" rx="8" fill={C.blue} />
        <ellipse cx="-241" cy="-8" rx="19" ry="52" fill={C.mist} />
        <ellipse cx="-245" cy="-8" rx="15" ry="44" fill={C.deep} />
        <ellipse cx="-249" cy="-18" rx="7" ry="24" fill={C.blue} />
        <ellipse cx="-252" cy="-28" rx="3.6" ry="11" fill={C.milk} />
      </g>
      <circle cy="-25" r="31" fill={C.deep} />
      <circle cy="-25" r="19" fill={C.amber} />
      <circle cy="-25" r="10" fill={C.gold} />
    </g>
  );
}

// Group dim stars into filled paths. No texture images or random per-frame noise.
const points = range(1630).map((i) => {
  const u = seed(8 * i),
    x = 950 * u - 110;
  const t = seed(i * 8 + 1) + seed(i * 8 + 2) + seed(i * 8 + 3) - 1.5;
  const y = 652 - x * 0.78 + Math.sin(u * 10) * 26 + t * 149;
  return { x, y, r: 0.85 + seed(i * 8 + 4) ** 4 * 2.1, kind: i % 5, rank: seed(i * 8 + 6) };
});
const dot = (x: number, y: number, r: number) => `M${x.toFixed(1)} ${y.toFixed(1)}h${r.toFixed(1)}`;
const dust = range(10).map((k) =>
  range(5).map((j) =>
    points
      .filter((q) => q.kind === j && Math.floor(q.rank * 10) === k)
      .map((q) => dot(q.x, q.y, q.r))
      .join(""),
  ),
);
function MilkyWay({ g, k }: { g: number; k: number }) {
  return (
    <>
      <g transform={pose(351, 365, 1, -38)}>
        <path
          d="M-830 -56Q-593 -194 -282 -106Q-154 -63 35 -154T408 -101L860 -58V88Q639 39 292 122T-171 127T-759 150Z"
          fill={C.mid}
        />
        <path
          d="M-781 22Q-480 -106 -285 -46T55 -61T451 -28T786 -23Q554 68 195 83T-290 56T-762 72Z"
          fill={C.halo}
        />
        <path
          d="M-806 -13Q-497 -24 -260 14T125 -21T581 -8Q372 -22 89 26T-241 54T-806 -13Z"
          fill={C.mid}
        />
      </g>
      {dust.map((row, n) =>
        n * 0.083 < k ? (
          <g key={n} opacity={e(k, n * 0.083, n * 0.083 + 0.2)}>
            {row.map((d, i) => (
              <path
                key={i}
                d={d}
                fill="none"
                stroke={[C.violet, C.mist, C.milk, C.mist, C.blue][i]}
                strokeWidth={1.6 + i * 0.24}
              />
            ))}
          </g>
        ) : null,
      )}
      <g opacity={e(k, 0, 0.38)}>
        <Stars g={g} count={293} salt={53} />
      </g>
      {range(13).map((i) => (
        <Spark
          key={i}
          x={points[i].x}
          y={points[i].y}
          r={(5 + seed(i) * 7) * e(k, 0, 0.7)}
          color={i % 3 === 0 ? C.gold : C.milk}
        />
      ))}
    </>
  );
}
function Water({ g, k }: { g: number; k: number }) {
  const tide = Math.sin(g * 0.057),
    wave = 867 + 27 * tide - k * 86,
    light = 1 - k;
  const crestY = wave - 12;
  // Project the water glint from (233, 689) to the same crest as the sand.
  const crest = `M-40 ${wave - 35}Q87 ${wave + 23} 248 ${crestY}T513 ${wave - 6}T811 ${wave - 41}`;
  return (
    <>
      <rect y="679" width="720" height="601" fill={C.deep} />
      <rect y="679" width="720" height="217" fill={C.halo} />
      <path d="M0 679H720V687H0Z" fill={C.mist} />
      <path
        d="M0 615L58 627L109 645L185 657L234 686H0ZM720 566L661 629L603 649L550 681H720Z"
        fill={C.deep}
      />
      <g fill={C.amber}>
        {range(12).map((i) => (
          <rect
            key={i}
            x={14 + i * 15}
            y={649 + i * 2.1}
            width={3 + seed(i) * 6}
            height={4 + (i % 4)}
            rx="2"
          />
        ))}
      </g>
      <g transform={`matrix(${light} 0 ${15 / 166} ${(crestY - 689) / 166} 233 689)`}>
        <path d="M-20 -1H20L78 166H-77Z" fill={C.blue} />
        {range(15).map((i) => (
          <rect
            key={i}
            x={-24 - i * 4 + 19 * Math.sin(g * 0.06 + i * 74)}
            y={i * 9}
            width={42 + i * 6}
            height={3 + i * 0.25}
            rx="3"
            fill={i % 4 ? C.mist : C.milk}
          />
        ))}
      </g>
      {range(30).map((i) => (
        <rect
          key={i}
          x={seed(i * 4) * 830 - 94 + 14 * Math.sin(i + g * 0.046)}
          y={700 + seed(i * 7) * 143}
          width={14 + seed(i + 21) * 84}
          height={3 + (i % 3)}
          rx="3"
          fill={i % 3 ? C.mid : C.violet}
        />
      ))}
      <path
        d={`${crest}V1310H-40Z`}
        fill={C.mid}
      />
      <path
        d={`M-40 ${wave - 20}Q87 ${wave + 38} 248 ${wave + 3}T513 ${wave + 9}T811 ${wave - 26}V1310H-40Z`}
        fill={C.night}
      />
      <g transform={`translate(248 ${crestY}) scale(${light}) translate(0 14)`}>
        <path d="M-77 -14L78 -14L-122 325H-338Z" fill={C.halo} />
        <path d="M-50 -14L47 -14L-153 325H-298Z" fill={C.blue} />
        <path d="M-3 8L34 8L-148 276Z" fill={C.mist} />
        <Spark x={-37} y={48} r={11 + tide * 4} />
        <Spark x={-130} y={182} r={6} />
      </g>
      <path d={crest} stroke={C.mist} strokeWidth="12" />
      <path d={crest} stroke={C.violet} strokeWidth="12" opacity={e(k, 0.57, 0.95)} />
      {range(28).map((i) => (
        <ellipse
          key={i}
          cx={seed(i * 4 + 3) * 720}
          cy={wave + 22 + seed(i * 2 + 5) * 222}
          rx={2 + seed(i) * 11}
          ry={2 + seed(i) * 3}
          fill={i % 3 ? C.mid : C.halo}
        />
      ))}
    </>
  );
}
function Ocular({ f, g, p }: ShotProps) {
  const r = log(680, 286, e(f, 0, 19)),
    sweep = e(p, 0.15, 0.77);
  return (
    <>
      {bg(C.deep)}
      <Halo x={356} y={511} r={r + 9} />
      <circle cx={356} cy={511} r={r + 10} fill={C.mist} />
      <clipPath id="eyepiece">
        <circle cx={356} cy={511} r={r} />
      </clipPath>
      <g clipPath="url(#eyepiece)">
        {bg()}
        <Stars count={520} g={g} />
        <path d={`M-1 -20H${-460 + 1720 * sweep}L${-1210 + 1720 * sweep} 1230H-1Z`} fill={C.halo} />
        <Stars g={g} count={62} salt={145} />
        <Spark x={303} y={414} r={21} />
        <Spark x={501} y={576} r={14} color={C.mint} />
        <path d="M54 511H219M493 511H659M356 214V347M356 675V810" stroke={C.mist} strokeWidth="3" />
      </g>
      <Scout g={g} s={0.79} x={540} y={836} tilt={-17} lookY={-0.8} lookX={-1} focus={1 - sweep} />
    </>
  );
}
// Look up from the reflection, past the rocks at the waterline. The light
// spreads away from the arc, swallowing the weaker stars as it reaches them.
function Surf({ f, g }: ShotProps) {
  const up = e(f, 3, 80);
  const z = log(1.74, 1.1, up);
  const spread = e(f, 28, 105);
  const front = 210 + 805 * spread;
  return (
    <>
      {bg()}
      <g transform={camera(mix(232, 337, up), mix(838, 489, up), z)}>
        <Stars g={g} count={238} />
        <path
          d={`M0 -250H720V${front + 358}Q362 ${front - 136} 0 ${front}Z`}
          fill={C.mid}
        />
        <Stars g={g} salt={359} count={61} />
        <g transform="translate(140 116) scale(1.26) translate(-360 0)">
          <Arch g={g} top={0} w={143} gap={74} />
        </g>
        <Water g={g} k={0} />
        <g transform={pose(412, 942 + 42 * up, 1.23)}>
          <ellipse cx="80" cy="12" rx="171" ry="16" fill={C.deep} />
          <path d="M-56 4L-24 -39L17 -51L53 -109L113 -127L185 -69L234 5Z" fill={C.halo} />
          <path d="M-56 4L-24 -39L17 -51L53 -109L113 -127L60 -97L27 -39L-20 -29Z" fill={C.mist} />
          <path d="M8 4L58 -46L79 -92L113 -127L185 -69L234 5Z" fill={C.deep} />
          <path d="M-113 9L-99 -7H-71L-47 9Z" fill={C.violet} />
          <Spark x={-25} y={-37} r={6 + 6 * Math.sin(f * 0.11) ** 2} />
        </g>
      </g>
      <Scale z={z} />
    </>
  );
}

export function Coast(props: ShotProps) {
  const { id, g, p } = props;
  if (id === "ocular") return <Ocular {...props} />;
  if (id === "surf") return <Surf {...props} />;
  const scope = id === "scope";
  const final = id === "choice";
  const reveal = e(g, 2490, 2544);
  const pull = scope ? e(p, 0.01, 0.83) : 1;
  const z = log(4.65, 1, pull);
  const x = mix(319, 360, pull);
  const y = mix(564, 570, pull);
  const cutoff = 1 - e(g, 2485, 2529);
  return (
    <>
      {bg()}
      <g transform={camera(x, y, z)}>
        <Stars g={g} count={73} />
        {final && reveal > 0 ? <MilkyWay g={g} k={reveal} /> : null}
        <clipPath id="litSky">
          <path d={`M-100 -20H${1840 - 2200 * reveal}L${759 - 2200 * reveal} 865H-100Z`} />
        </clipPath>
        <g clipPath="url(#litSky)">
          <path d="M-10 -20H740V738Q360 585 -10 738Z" fill={C.mid} />
          <Stars g={g} count={64} />
          <Arch g={g} top={227} w={112 * cutoff + 1} bend={1.28} gap={77} />
        </g>
        <Water g={g} k={reveal} />
        <Telescope />
        {scope && (
          <Scout
            g={g}
            x={100 + 130 * e(p, 0.16, 0.505) - 64 * e(p, 0.58, 0.96)}
            y={692 + 55 * e(p, 0.48, 1)}
            s={0.66}
            tilt={12}
            lookY={-0.8}
            lookX={0.9}
            focus={p}
          />
        )}
      </g>
      {!final && <Scale z={z} />}
    </>
  );
}
