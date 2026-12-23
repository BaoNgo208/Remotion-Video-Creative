import {
  type Shot,
  ink,
  night,
  blue,
  sea,
  mint,
  cream,
  gold,
  rust,
  red,
  peach,
  paper,
  list,
  T,
  R,
  ease,
  bg,
  label,
  sun,
  birds,
  clouds,
  water,
  sail,
  hills,
  pine,
  house,
  town,
  petal,
  bloom,
  leaf,
  trace,
} from "./prints";

const envelope = (
  <>
    <path d="M-285 0V-342L0 -586L285 -342V0Z" fill={rust} />
    <path d="M-285 -342L0 -113L285 -342V0H-285Z" fill={gold} />
    <path d="M-285 0L0 -235L285 0Z" fill={paper} />
  </>
);
const cup = (x: number, y: number, s: number, f: number) => (
  <g transform={T(x, y, s) + " scale(" + f + " 1)"}>
    <ellipse cy="28" rx="151" ry="29" fill={blue} />
    <ellipse cx="112" cy="-82" rx="48" ry="44" fill="none" stroke={paper} strokeWidth="21" />
    <path fill={paper} d="M-124 -144Q-120 29 0 8Q114 21 124 -144" />
    <ellipse cy="-141" rx="124" ry="28" fill={cream} />
    <ellipse cy="-136" rx="111" ry="19" fill={rust} />
    <path d="M-112 -86Q0 -36 115 -86" stroke={sea} strokeWidth="13" fill="none" />
  </g>
);
export const Letter = ({ id, p, t }: Shot) => {
  const q = ease(p),
    a = Math.sin(2.2 * t);
  switch (id) {
    case "light":
      return (
        <>
          {bg("url(#night)")}
          {water(p, 679)}
          <path d="M0 692L117 566L275 613L347 804L0 927" fill={night} />
          <path d="M82 621L126 268H194L237 651Z" fill={paper} />
          <path d="M118 362H204L217 474H106Z" fill={red} />
          <path d="M92 283V182L160 122L222 182V283Z" fill={red} />
          <path d="M108 201H210V260H108Z" fill={cream} />
          <g transform={R(-31 + 75 * q, 161, 226)}>
            <path d="M161 220L1190 -33V419L161 234" fill={gold} opacity=".64" />
          </g>
          {sun(159, 229, 35, cream)}
          {sail(547, 768, 0.54, a * 4)}
        </>
      );
    case "boat":
      return (
        <>
          {bg("url(#night)")}
          {sun(520, 432, 126, cream)}
          {water(p, 576)}
          {list(13, (i) => (
            <ellipse
              cx={523 + 22 * Math.cos(t + i)}
              cy={587 + i * 21}
              rx={102 - 6 * i}
              ry="4"
              fill={gold}
            />
          ))}
          {sail(131 + 313 * p, 719 + a * 22, 1.75, 5 * a)}
          {list(3, (i) => (
            <path
              transform={T(-515 * p - i * 84, 761 + i * 78 + 14 * a)}
              d="M0 0Q117 -57 244 0T488 0T732 0T976 0T1220 0T1464 0T1708 0V750H0Z"
              fill={[sea, blue, ink][i]}
            />
          ))}
        </>
      );
    case "home":
      return (
        <>
          {bg("url(#dusk)")}
          {sun(242, 248, 81, cream)}
          {hills(p, 609)}
          {list(8, (i) => {
            const x = 151 + 441 * (i % 2) + 48 * Math.sin(i * 2),
              y = 460 + 69 * i,
              s = 0.59 + i * 0.101,
              k = ease(p, i * 0.096, 0.24 + i * 0.096);
            return (
              <>
                {house(x, y, s, blue, k > 0.4 ? gold : ink)}
                <circle cx={x} cy={y - 40} r={119 * k} fill="url(#glow)" />
              </>
            );
          })}
          <path
            d="M363 485Q476 593 360 707T302 1234L55 1280Q152 897 336 697Q428 601 363 485"
            fill={paper}
          />
        </>
      );
    case "tea":
      return (
        <>
          {bg("url(#night)")}
          <path d="M0 618L720 534V1280H0" fill={peach} />
          <g transform={R(-8, 357, 694)}>
            {list(8, (i) => (
              <path
                d="M0 0H900"
                transform={T(-80, 666 + i * 64)}
                stroke={rust}
                opacity=".5"
                strokeWidth="4"
              />
            ))}
          </g>
          {cup(514, 693, 0.86, 1)}
          {cup(204, 817, 1.09, -1)}
          {trace("M195 650C26 452 536 464 353 262S247 184 244 133", q, paper, 7)}
          {trace("M518 541C664 344 214 477 353 262S490 202 502 143", q, paper, 7)}
        </>
      );
    case "cord":
      return (
        <>
          {bg("url(#dusk)")}
          {town(0.3, 901, 0.83, blue, gold)}
          {[0, 1].map((i) => (
            <g key={i} transform={T(i ? 720 : 0, 0) + " scale(" + (i ? -1 : 1) + " 1)"}>
              <path fill={ink} d="M0 0H147V1280H0Z" />
              <rect x="7" y="279" width="114" height="242" fill={gold} opacity={i ? q : 1} />
              <path stroke={rust} strokeWidth="12" d="M0 396H119M58 279V521" />
            </g>
          ))}
          <path d="M60 489Q360 683 660 489" fill="none" stroke={night} strokeWidth="6" />
          <g transform={T(60 + 600 * q, 489 + 388 * q * (1 - q), 1, 23 - 46 * q + 2 * a)}>
            <rect x="-63" y="2" width="126" height="101" fill={cream} />
            <path d="M-64 4L0 62L63 4" fill={paper} />
            <circle cy="54" r="14" fill={red} />
            <path d="M0 -17V19" stroke={rust} strokeWidth="9" />
          </g>
        </>
      );
    case "ask":
      return (
        <>
          {bg(blue)}
          <g transform={T(353, 859)}>
            {envelope}
            <g transform={T(0, -173 - 329 * q)}>
              <rect x="-244" width="488" height="322" fill={cream} />
              {label(0, 103, 49, "Còn bạn thì sao?", ink)}
              {label(0, 195, 41, "Anemoia", rust)}
            </g>
            <path d="M-285 -342L0 -113L285 -342V0H-285Z" fill={gold} />
            <path d="M-285 0L0 -235L285 0Z" fill={paper} />
          </g>
        </>
      );
    case "build":
      return (
        <>
          {bg("url(#day)")}
          {clouds(p)}
          <g transform={T(360, 687)}>
            <path d="M-333 0L-273 -354H261L333 0L181 194H-206Z" fill={cream} />
            <path d="M-333 0H333L181 194H-206Z" fill={paper} />
            {list(5, (i) => {
              const k = ease(p, i * 0.093, 0.52 + i * 0.093);
              return (
                <g transform={T(-236 + i * 117, -50 + (i % 2) * 36) + " scale(1 " + k + ")"}>
                  {pine(-32, 0, 1.16 - (i % 2) * 0.51)}
                  {house(0, 0, 0.68 + (i % 2) * 0.37, i % 2 ? mint : peach)}
                </g>
              );
            })}
          </g>
          {birds(71, 343, p, 0.86)}
        </>
      );
    case "keep":
      return (
        <>
          {bg(rust)}
          <g transform={T(356, 881, 1, -6)}>
            {envelope}
            <path d="M-247 -241V-673H247V-241L0 -108Z" fill={cream} />
            {list(4, (i) => (
              <path d="M-181 0H149" transform={T(0, -583 + 43 * i)} stroke={gold} strokeWidth="5" />
            ))}
            <g transform={T(50, -456 + 224 * q, 0.79, -46 * q)}>
              {bloom(0, 0, 0.94, 0)}
              {leaf(-74, 122)}
            </g>
            <path d="M-285 -342L0 -113L285 -342V0H-285Z" fill={gold} />
            <path d="M-285 0L0 -235L285 0Z" fill={paper} />
            <path d={"M-247 -402H247V" + (-673 + 519 * ease(p, 0.32, 0.77)) + "H-247Z"} fill={paper} />
            {petal(117 - 118 * q, -457 + 344 * q, 1.11, 90 * q)}
          </g>
        </>
      );
    default:
      return (
        <>
          {bg("url(#sun)")}
          {sun(441, 524, 123, cream)}
          {water(p, 585)}
          <g transform={T(219 + 221 * q, 809 - 146 * q + a * 6, 1.13 - 0.65 * q, 3 * a)}>
            <path d="M-132 -13L0 -147L127 -13Z" fill={paper} />
            <path d="M0 -147V-6H110Z" fill={peach} />
            {petal(3, -51, 1.08, 26)}
            <path d="M-202 -73L0 -18L196 -73L114 29H-114Z" fill={cream} />
            <path d="M0 -18L196 -73L114 29Z" fill={gold} />
          </g>
          {birds(133, 438, p, 0.74)}
          <g opacity={ease(p, 0, 0.24)}>
            {label(348, 193, 60, "Bạn nhớ thời nào", ink)}
            {label(348, 265, 61, "mình chưa từng sống?", ink)}
          </g>
        </>
      );
  }
};
