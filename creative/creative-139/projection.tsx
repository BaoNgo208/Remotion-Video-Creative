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
  hills,
  pine,
  house,
  town,
  bloom,
  face,
  wheel,
  chair,
  trace,
} from "./prints";

const bike = (x: number, y: number, s: number, r: number, p: number) => (
  <g transform={T(x, y, s, r)}>
    {wheel(-142, 0, 1, p * 360)}
    {wheel(142, 0, 1, p * 360)}
    <path
      d="M-142 0L-56 -139L0 0H-142L-56 -139L90 -139L0 0M142 0L75 -194L131 -200M-56 -139L-68 -177"
      fill="none"
      stroke={red}
      strokeWidth="11"
      strokeLinejoin="round"
    />
    <path d="M-109 -172H-30M109 -200H147" stroke={ink} strokeWidth="15" />
    <circle r="25" stroke={ink} strokeWidth="5" fill={gold} />
    <path d="M-28 33H-9L12 -33H31" transform={R(180 * p)} stroke={ink} strokeWidth="7" />
  </g>
);
const reel = (x: number, y: number, p: number) => (
  <g transform={T(x, y, 1, p * 294)}>
    <circle r="137" fill={sea} />
    <circle r="124" stroke={mint} strokeWidth="5" fill={blue} />
    {list(6, (i) => (
      <circle transform={R(i * 60)} cy="-76" r="33" fill={night} />
    ))}
    <circle r="24" fill={cream} />
  </g>
);
const bank = (x: number, y: number, p: number) => (
  <g transform={T(x, y)}>
    {list(9, (i) => (
      <g transform={T(i * 112 - 40, (-i % 3) * 55)}>
        <path d="M0 0V-206L50 -288L101 -206V0Z M0 -192H101" fill="none" stroke={ink} strokeWidth="6" />
        {list(3, (k) => (
          <path d="M22 0V-30H39V0ZM62 0V-30H79V0Z" transform={T(0, -27 - k * 51)} fill={blue} />
        ))}
      </g>
    ))}
    {trace("M-40 7Q301 -42 671 44", p, ink, 5)}
  </g>
);
const mask = (x: number, y: number, s: number, r: number, c: string) => (
  <g transform={T(x, y, s, r)}>
    <path d="M-160 -156Q0 -243 160 -156Q188 106 0 212Q-188 106 -160 -156" fill={c} />
    <path d="M0 -199Q84 -202 160 -156Q188 106 0 212L-27 55L12 33Z" fill="url(#hatch)" />
    <path
      d="M-119 -61Q-46 -87 -24 -11Q-84 10 -119 -61M119 -61Q46 -87 24 -11Q84 10 119 -61"
      fill={night}
    />
    <path d="M-60 89Q0 114 60 89Q0 159 -60 89" fill={rust} />
    <path
      d="M-126 -93Q-71 -145 -19 -65M126 -93Q71 -145 19 -65"
      fill="none"
      stroke={rust}
      strokeWidth="8"
    />
  </g>
);
export const Projection = ({ id, p, t }: Shot) => {
  const q = ease(p);
  switch (id) {
    case "film":
      return (
        <>
          {bg("url(#sand)")}
          <g transform={T(0, 0, 1, -17)}>
            <g transform={T(-84, 0 - 413 * q)}>
              <rect x="30" y="-150" width="530" height="2270" fill={ink} />
              {list(43, (i) => (
                <path transform={T(46, i * 48)} d="M0 0h26v31H0ZM474 0h26v31H474Z" fill={cream} />
              ))}
              {list(5, (i) => (
                <g transform={T(295, 211 + i * 413)}>
                  <rect x="-207" y="-195" width="414" height="386" fill={i % 2 ? mint : peach} />
                  {i % 2 ? house(0, 62, 1.6) : bike(0, 51, 0.72, 0, 0)}
                </g>
              ))}
            </g>
          </g>
          <g transform={T(737 - 338 * q, 490 + 69 * q)}>
            <path d="M98 114L344 478" stroke={rust} strokeWidth="54" />
            <circle r="168" stroke={gold} strokeWidth="24" fill={cream} fillOpacity=".28" />
            <path d="M-122 27Q-153 -92 11 -131" stroke={cream} strokeWidth="10" fill="none" />
          </g>
        </>
      );
    case "photo":
      return (
        <>
          {bg(blue)}
          <g transform={T(70, 110, 1, 4 - 8 * q)}>
            <rect x="-23" y="-22" width="622" height="877" fill={cream} />
            <clipPath id="snap">
              <rect width="578" height="738" />
            </clipPath>
            <g clipPath="url(#snap)">
              {bg(paper)}
              <path d="M0 603H638V768H0Z" fill={peach} />
              <path d="M97 0H369V352H97Z" fill={sea} />
              <path stroke={ink} strokeWidth="16" d="M235 0V359M88 215H385" />
              <path d="M0 517L519 0H777V107L0 779" fill="url(#hatch)" />
              {bike(301, 531, 1, 0, 0)}
              <rect width="634" height="740" fill={cream} opacity={1 - ease(p, 0, 0.45)} />
            </g>
          </g>
        </>
      );
    case "flight":
      return (
        <>
          {bg("url(#day)")}
          {clouds(p)}
          {sun(504, 375, 137, cream)}
          {town(p, 888 + 423 * q, 0.92)}
          {bike(208 + 258 * p, 770 - 392 * q, 1.03, -17 * Math.sin(p * 3), p)}
          {birds(90, 272, p, 0.65)}
        </>
      );
    case "beam":
      return (
        <>
          {bg(night)}
          <path
            d={"M356 572L761 " + (542 - 390 * q) + "V" + (615 + 378 * q) + "L356 625"}
            fill={gold}
            opacity=".72"
          />
          {list(32, (i) => (
            <circle
              cx={409 + ((i * 137) % 316)}
              cy={587 + Math.sin(i * 16 + t) * 118 * q}
              r={i % 4}
              fill={cream}
              opacity={q * 0.7}
            />
          ))}
          <path d="M0 473H284V548L396 501V682L284 629V745H0" fill={rust} />
          <path d="M22 784L96 711L189 1097M96 711L-52 1100" stroke={blue} strokeWidth="24" fill="none" />
          {reel(45, 350, p)}
          {reel(307, 335, p)}
        </>
      );
    case "chairs":
      return (
        <>
          {bg("url(#night)")}
          <ellipse cx="361" cy="845" rx="512" ry="74" fill={blue} />
          <g transform={R(14 - 27 * q, 360, 97)}>
            <path d="M360 -40V262" stroke={ink} strokeWidth="12" />
            <path d="M280 291L-52 863H772L440 291" fill={paper} opacity=".63" />
            <path d="M251 312Q360 138 469 312Z" fill={red} />
          </g>
          {chair(146, 853, 1.35)}
          {chair(558, 853, 1.33, -1)}
        </>
      );
    case "marks":
      return (
        <>
          {bg(ink)}
          {list(60, (i) => (
            <rect
              x={(i % 6) * 120 + 5}
              y={Math.floor(i / 6) * 120 + 4}
              width="110"
              height="110"
              rx="9"
              fill={night}
            />
          ))}
          <g opacity={0.83 - q * 0.65}>{label(361, 818, 798, "?", blue)}</g>
          {list(42, (i) => {
            const h = (i / 31) * Math.PI * 1.54 - 3.18,
              x = i > 31 ? 337 : 342 + 180 * Math.cos(h),
              y = i > 31 ? 516 + (i - 32) * 17 : 427 + 154 * Math.sin(h),
              u = ease(p, i * 0.012, 0.43 + i * 0.012);
            return (
              <g
                transform={T(
                  ((i * 245) % 710) * (1 - u) + x * u,
                  ((i * 139) % 931) * (1 - u) + y * u,
                  1,
                  (1 - u) * 44,
                )}
              >
                {label(0, 0, 59, "?", i % 3 ? gold : cream)}
              </g>
            );
          })}
          <circle cx="337" cy="786" r={42 * q} fill={red} />
        </>
      );
    case "scroll":
      return (
        <>
          {bg(sea)}
          <g transform={R(-6, 360, 600)}>
            <rect x="27" y="227" width={161 + 490 * q} height="615" fill={paper} />
            <clipPath id="unroll">
              <rect x="27" y="227" width={161 + 490 * q} height="615" />
            </clipPath>
            <g clipPath="url(#unroll)">
              {sun(235, 397, 93, red)}
              {bank(12, 706, p)}
              {birds(164, 427, p, 0.65)}
            </g>
            {[38, 190 + 490 * q].map((x) => (
              <g key={x}>
                <rect x={x - 22} y="197" width="53" height="678" rx="25" fill={cream} />
                <path d={"M" + x + " 195v-53m0 735v54"} stroke={gold} strokeWidth="27" />
              </g>
            ))}
          </g>
        </>
      );
    case "quill":
      return (
        <>
          {bg(paper)}
          {list(18, (i) => (
            <path d="M0 0H720" transform={T(0, 70 * i)} stroke={sea} opacity=".57" strokeWidth="2" />
          ))}
          {list(96, (i) => {
            const k = Math.min(q, i / 95);
            return (
              <circle cx={318 + 162 * Math.sin(k * 8)} cy={177 + 663 * k} r={3 + k * 13} fill={blue} />
            );
          })}
          <g transform={T(318 + 162 * Math.sin(q * 8), 177 + 663 * q, 1, 31)}>
            <path fill={gold} stroke={ink} strokeWidth="4" d="M0 0L-61 -126L-44 -198H44L61 -126Z" />
            <path d="M-48 -175V-1030H48V-175Z" fill={ink} />
            <circle cy="-100" r="13" fill={ink} />
            <path d="M0 0V-97" stroke={ink} strokeWidth="5" />
          </g>
        </>
      );
    case "blot":
      return (
        <>
          {bg(cream)}
          {list(14, (i) => (
            <path transform={T(0, i * 92)} d="M0 0H720" stroke={sea} strokeWidth="2" />
          ))}
          <g transform={T(347, 562, 0.09 + q)}>
            {list(27, (i) => (
              <circle
                cx={263 * Math.cos(i * 4)}
                cy={394 * Math.sin(i * 4)}
                r={188 + ((i * 13) % 191)}
                fill={ink}
              />
            ))}
            <circle r="293" fill={ink} />
          </g>
        </>
      );
    case "mirror":
      return (
        <>
          {bg(rust)}
          <path d="M117 900V368A251 251 0 0 1 619 368V900Z" fill={mint} stroke={gold} strokeWidth="27" />
          {sun(283, 399, 118)}
          {face(428, 581, 0.97, peach, blue, -1)}
          <path d={"M" + (431 - 265 * q) + " 238l-206 634h96l227 -634Z"} fill={cream} opacity=".37" />
          {face(50, 755, 1.91, ink, night)}
        </>
      );
    case "train":
      return (
        <>
          {bg("url(#day)")}
          {hills(p, 569)}
          {list(6, (i) => house(212 * i + 50 - 414 * p, 548, 0.62))}
          {list(4, (i) => (
            <path
              d="M-56 341H56M0 318V930"
              transform={T(650 + i * 738 - 2520 * p, 0)}
              stroke={ink}
              strokeWidth="19"
            />
          ))}
          <rect
            x="1"
            y="131"
            width="718"
            height="784"
            rx="119"
            stroke={night}
            strokeWidth="105"
            fill="none"
          />
          <path d="M0 0H720V148H0ZM0 911H720V1280H0" fill={night} />
          <path d="M0 855H720" stroke={gold} strokeWidth="13" />
        </>
      );
    case "rails":
      return (
        <>
          {bg("url(#day)")}
          {sun(356, 412, 83, cream)}
          {hills(p, 484)}
          {list(14, (i) => {
            const k = ((i + p * 5) % 14) / 14;
            return (
              <g transform={T(360, 456 + 773 * k * k, 0.02 + k * k)}>
                <path stroke={blue} strokeWidth="22" d="M-450 0H450" />
              </g>
            );
          })}
          {[-1, 1].map((d) => (
            <g key={d} transform={"translate(360 450) scale(" + d + " 1)"}>
              <path d="M0 0L348 916H391ZM0 0Q76 196 417 342L427 369Q110 258 0 0" fill={ink} />
              {list(6, (i) => pine(120 + i * 68, i * i * 17, 0.3 + i * 0.26))}
            </g>
          ))}
        </>
      );
    case "album":
      return (
        <>
          {bg(blue)}
          <g transform={R(8, 360, 517)}>
            <rect x="21" y="217" width="678" height="631" rx="15" fill={paper} />
            <path d="M360 217V848" stroke={rust} strokeWidth="10" />
            <rect x="54" y="299" width="262" height="352" fill={peach} />
            {face(188, 456, 0.63, paper)}
            <g transform={T(401 + 282 * (1 - q), 402 - 477 * (1 - q), 1, 20 * (1 - q))}>
              <rect x="-12" y="-13" width="267" height="322" fill={cream} />
              <rect width="244" height="293" fill={mint} />
              {sun(81, 81, 56)}
              {house(117, 234, 0.86)}
            </g>
            <path fill={rust} d="M381 381h64l-64 64ZM665 718h-64l64 -64Z" />
          </g>
        </>
      );
    case "masks":
      return (
        <>
          {bg("url(#night)")}
          {mask(473, 942 - 562 * q, 1, -13, paper)}
          {mask(275 - 51 * q, 521 + 121 * q, 1.27, 20, red)}
        </>
      );
    case "cast":
      return (
        <>
          {bg("url(#sun)")}
          {list(4, (i) => (
            <g opacity={0.43 + 0.14 * i} transform={T(0, (1 - ease(p, 0.15 * i, 0.5 + 0.15 * i)) * 697)}>
              {face(45 + 201 * i, 484 + 73 * i, 0.91 + i * 0.15, ink, night, i % 2 ? -1 : 1)}
            </g>
          ))}
          <path fill={ink} d="M0 933H720V1280H0Z" />
        </>
      );
    default:
      return (
        <>
          {bg(ink)}
          {list(3, (i) => (
            <g transform={T(47 + i * 217, 231 + (i % 2) * 63, 0.62, i % 2 ? 7 : -5)}>
              <rect width="298" height="383" stroke={paper} strokeWidth="18" fill={blue} />
              {i === 1 ? bloom(145, 187) : house(152, 261, 1.16)}
            </g>
          ))}
          <path d="M0 892H720V1280H0Z" fill={rust} />
          <g opacity={0.62 * (1 - q)}>
            <rect width="720" height="1280" fill={gold} />
          </g>
          <path
            d={"M180 649L" + (-280 + 537 * q) + " 46H" + (1177 - 664 * q) + "L344 678Z"}
            fill={gold}
            opacity=".33"
          />
          <path d="M194 893V703" stroke={gold} strokeWidth="16" />
          <path d="M44 707L97 551H272L351 707ZM72 900Q190 804 314 900" fill={red} />
        </>
      );
  }
};
