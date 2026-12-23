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
  sail,
  hills,
  pine,
  house,
  town,
  bloom,
  face,
  wheel,
  rays,
  trace,
} from "./prints";

const curtain = (x: number, f: number) => (
  <g transform={T(x, 0) + " scale(" + f + " 1)"}>
    <path d="M0 0Q20 445 -102 645L-24 1280H-495V0" fill={rust} />
    {list(6, (i) => (
      <path
        transform={T(-59 * i, 0)}
        d="M0 0Q-1 338 -112 655Q-66 883 -41 1280L-104 1280L-138 655Z"
        fill={i % 2 ? red : night}
        opacity=".44"
      />
    ))}
    <path d="M-412 588L-75 644" stroke={gold} strokeWidth="26" />
  </g>
);
const king = (
  <path d="M-102 0V-35L-71 -53L-42 -165H-63V-199L-86 -265Q-69 -337 0 -298Q75 -337 87 -265L63 -199V-165H42L71 -53L102 -35V0ZM-12 -289V-333H-40V-357H-12V-382H12V-357H40V-333H12V-289Z" />
);
const arch = "M0 220V-14A171 171 0 0 1 342 -14V220Z";
export const Theatre = ({ id, p, t }: Shot) => {
  const q = ease(p),
    a = Math.sin(t * 2.5);
  switch (id) {
    case "book":
      return (
        <>
          {bg(rust)}
          {list(5, (i) => (
            <rect
              transform={T(115, 265, 1, i * 3 - 16)}
              width="505"
              height="670"
              fill={paper}
              stroke={peach}
              strokeWidth="2"
            />
          ))}
          <g transform={T(110, 246, 1, -5)}>
            <rect width="500" height="659" fill={cream} />
            {label(250, 228, 64, "Margaret", ink)}
            {label(236, 517, 254, "?", rust)}
            <g transform={"scale(" + (1 - 1.35 * ease(p, 0.22, 0.74)) + " 1)"}>
              <rect width="500" height="663" rx="9" fill={blue} />
              <rect x="26" y="26" width="448" height="611" stroke={gold} strokeWidth="4" fill="none" />
              {rays(250, 340, 1.1)}
              {bloom(250, 340, 0.88)}
            </g>
          </g>
        </>
      );
    case "cameo":
      return (
        <>
          {bg("url(#night)")}
          <g transform={T(357, 549, 1, -7)}>
            <ellipse rx="296" ry="393" fill={gold} />
            <ellipse rx="285" ry="379" fill={rust} />
            <clipPath id="oval">
              <ellipse rx="262" ry="353" />
            </clipPath>
            <g clipPath="url(#oval)">
              <ellipse rx="262" ry="353" fill={paper} />
              {face(-5, 7, 1.22, peach, blue, -1)}
              <path
                transform={T(660 - 1250 * q, 0)}
                d="M-163 -530H16L255 530H74Z"
                fill={cream}
                opacity=".38"
              />
              <ellipse rx="262" ry="353" fill={paper} opacity={0.85 * ease(p, 0.65, 1)} />
            </g>
          </g>
        </>
      );
    case "stage":
      return (
        <>
          {bg("url(#sun)")}
          {sun(244, 462, 163, cream)}
          {town(p, 773, 0.88)}
          <path d="M0 863H720V1280H0Z" fill={night} />
          <g transform={T(427, 800 - 290 * ease(p, 0.28, 0.72))}>
            <path d="M0 250V-201" stroke={night} strokeWidth="8" />
            {[blue, cream, red].map((c, i) => (
              <path key={c} transform={T(i * 56, -196 + a * i * 5)} d="M0 0H57V108H0Z" fill={c} />
            ))}
          </g>
          {curtain(445 - 372 * q, 1)}
          {curtain(275 + 372 * q, -1)}
          {list(7, (i) => (
            <circle cx={i * 126 - 18} cy="37" r="118" fill={rust} />
          ))}
          {list(11, (i) => (
            <circle cx={60 * i + 60} cy="898" r="12" fill={gold} />
          ))}
        </>
      );
    case "chess":
      return (
        <>
          {bg("url(#fire)")}
          <path fill={cream} d="M0 539H720V1280H0Z" />
          {list(7, (i) => {
            const r = i * i * 19 + 539,
              h = 19 * (2 * i + 1),
              w = 62 + i * 36;
            return list(14, (j) => (
              <path
                d={
                  "M" +
                  (360 + (j - 7) * w) +
                  " " +
                  r +
                  "h" +
                  w +
                  "l" +
                  36 * (j - 6) +
                  " " +
                  h +
                  "h" +
                  (-w - 36) +
                  "Z"
                }
                fill={(i + j) % 2 ? ink : paper}
              />
            ));
          })}
          {list(6, (i) => (
            <g transform={T(i * 144, 589, 0.61)} fill={i % 2 ? rust : blue}>
              {king}
            </g>
          ))}
          <g transform={T(141, 738, 1, -10)} fill={ink}>
            {king}
          </g>
          <g transform={T(399, 812)} fill={cream} stroke={rust} strokeWidth="5">
            <g transform={R(72 * ease(p, 0.32, 0.81) ** 2, 102, 0)}>{king}</g>
          </g>
        </>
      );
    case "farm":
      return (
        <>
          {bg("url(#sun)")}
          {sun(512, 380, 168)}
          {clouds(p)}
          {hills(p, 643)}
          {pine(208 - 88 * p, 601, 0.91)}
          {house(333 - 88 * p, 604, 1.22)}
          {birds(260 - 88 * p, 443 - 91 * q, p, 0.79, ink, 7)}
          {list(31, (i) => (
            <g transform={T(i * 39 - 412 * p, 966 + (i % 3) * 36, 1, 13 + a * 3)}>
              <path stroke={gold} strokeWidth="4" d="M0 -132V278" />
              <path fill={paper} d="M0 -212Q30 -165 0 -96Q-30 -165 0 -212" />
            </g>
          ))}
        </>
      );
    case "steam":
      return (
        <>
          {bg("url(#sand)")}
          {list(3, (i) => (
            <g transform={T(143 + 205 * i, 490 - i * 59)}>
              <path d="M-32 0L-59 495H59L32 0Z" fill={rust} />
              {list(9, (j) => (
                <circle
                  cx={j * 36 + 13 * Math.sin(j + t)}
                  cy={-j * 39 - 51 * p}
                  r={36 + j * 10 + p * 36}
                  fill={blue}
                  opacity=".42"
                />
              ))}
            </g>
          ))}
          <path d="M0 610L205 526V624L464 538V634L720 535V1280H0" fill={ink} />
          {wheel(245, 764, 2.26, p * 360, gold)}
          <path
            stroke={peach}
            strokeWidth="35"
            d={
              "M" +
              (245 + 143 * Math.cos(p * 6.28)) +
              " " +
              (764 + 143 * Math.sin(p * 6.28)) +
              "L" +
              (801 + 143 * Math.cos(p * 6.28)) +
              " 764"
            }
          />
        </>
      );
    case "torn":
      return (
        <>
          {bg(night)}
          {list(4, (i) => (
            <g
              transform={T(
                (i % 2 ? 1 : -1) * (1 - q) * 210,
                (i < 2 ? -1 : 1) * (1 - q) * 280,
                1,
                (i - 1.5) * 13 * (1 - q),
              )}
            >
              <clipPath id={"scrap" + i}>
                <path
                  transform={T(55 + (i % 2) * 309, 213 + Math.floor(i / 2) * 336)}
                  d="M0 0L96 15L144 0L181 16L307 0L301 121L309 202L299 330L201 337L165 326L60 330L0 335Z"
                />
              </clipPath>
              <g clipPath={"url(#scrap" + i + ")"}>
                {bg(paper)}
                {sun(382, 425, 137, red)}
                {town(0, 753, 0.86)}
              </g>
            </g>
          ))}
          <path fill={cream} opacity={q} transform={T(190, 586)} d={arch} />
        </>
      );
    case "fill":
      return (
        <>
          {bg(rust)}
          {list(14, (i) => (
            <path
              transform={T(0, 90 * i)}
              stroke={peach}
              strokeWidth="7"
              d={"M0 0H720M" + (i % 2 ? 120 : 10) + " 0v90m220 0v-90m220 0v90m220 0v-90"}
            />
          ))}
          <g transform={T(72, 497, 1.68)}>
            <path d={arch} fill={cream} />
            {trace(
              "M32 193V9Q34 -151 172 -152Q308 -151 310 10V193H32M36 79H309M49 77L138 -10L174 25L223 -30L301 77",
              ease(p, 0, 0.69),
              blue,
              4,
            )}
            <g opacity={ease(p, 0.48, 0.82)}>
              {sun(132, -64, 36, red)}
              {sail(130 + 64 * p, 162, 0.46)}
            </g>
          </g>
        </>
      );
    case "loom":
      return (
        <>
          {bg(ink)}
          <g transform={R(-12, 360, 500)}>
            {list(19, (i) => (
              <path
                d={"M" + (i * 44 - 38) + " -200v1900"}
                stroke={i % 2 ? mint : sea}
                strokeWidth="13"
              />
            ))}
            {list(12, (i) => (
              <path
                d={"M-180 " + (273 + i * 31) + "h1130"}
                stroke={i % 2 ? gold : paper}
                strokeWidth="20"
                strokeDasharray="73 15"
                strokeDashoffset={i % 2 ? 10 : 54}
              />
            ))}
            <path d={"M-100 671H" + (1020 * q - 110)} stroke={red} strokeWidth="21" />
            <g transform={T(1020 * q - 110, 670)}>
              <path d="M-167 0Q0 -95 167 0Q0 95 -167 0" fill={peach} />
              <rect x="-76" y="-21" rx="16" width="152" height="42" fill={red} />
            </g>
          </g>
        </>
      );
    case "links":
      return (
        <>
          {bg("url(#night)")}
          {list(74, (i) => (
            <circle cx={(i * 131) % 710} cy={(i * 241) % 1076} r={i % 4} fill={cream} />
          ))}
          {list(28, (i) => (
            <path
              d="M0 -10V10"
              transform={T(31 + i * 24, 541)}
              stroke={mint}
              strokeWidth="3"
              opacity={1 - q}
            />
          ))}
          {trace("M147 689Q107 90 492 317Q748 553 468 756Q276 913 147 689", q, gold, 4)}
          {bloom(492, 317, 0.79, p)}
          {sail(468, 756, 0.91)}
          <path d="M155 690Q17 674 156 468Q261 684 155 690Z" fill={red} />
          <path d="M155 690Q101 641 163 566Q214 654 155 690" fill={gold} />
        </>
      );
    case "tiles":
      return (
        <>
          {bg(sea)}
          <g transform={T(345, 552, 1, 45)}>
            {list(49, (i) => {
              const x = (i % 7) - 3,
                y = Math.floor(i / 7) - 3,
                k = 1 - ease(p, (i % 7) * 0.05, 0.68 + (i % 7) * 0.05);
              return x || y ? (
                <g transform={T(x * (122 + 56 * k), y * (122 + 47 * k), 1, ((i % 6) - 3) * 23 * k)}>
                  <rect x="-58" y="-58" width="116" height="116" fill={i % 2 ? blue : mint} />
                  <path d="M-58 -58Q-58 47 58 58Q58 -47 -58 -58" fill={paper} />
                </g>
              ) : null;
            })}
          </g>
        </>
      );
    default:
      return (
        <>
          {bg(blue)}
          <g transform={T(360, 553)}>
            {list(26, (i) => (
              <g transform={R((i * 360) / 26)}>
                <path
                  d="M0 -143L-84 -793L83 -793Z"
                  fill={i % 2 ? mint : sea}
                  stroke={ink}
                  strokeWidth="4"
                />
                <path d="M0 -152L-43 -377L44 -377Z" fill="url(#hatch)" />
              </g>
            ))}
            <circle r="198" fill={red} />
            <path d="M0 0L-132 -148Q-20 -233 115 -162L33 -24Z" fill={ink} />
            <path
              transform={T(156 * (1 - q), -318 * (1 - q), 1, 42 * (1 - q))}
              d="M0 0L-132 -148Q-20 -233 115 -162L33 -24Z"
              fill={gold}
            />
            <circle r={q * 445} fill="url(#glow)" />
          </g>
        </>
      );
  }
};
