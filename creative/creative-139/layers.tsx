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
  portrait,
  trace,
} from "./prints";

import { garden } from "./coast";
const wet = (p: number) => (
  <>
    {bg("url(#night)")}
    {town(0, 553, 0.89, blue, gold)}
    {water(p, 712, "url(#deep)")}
    {list(11, (i) => (
      <path
        d="M0 0L9 199L27 0Z"
        fill={gold}
        opacity={0.23 + 0.14 * Math.sin(i + p * 11)}
        transform={T(i * 71, 712, 0.4 + (i % 4) * 0.28)}
      />
    ))}
    <path d="M172 833V285" stroke={night} strokeWidth="16" />
    <circle cx="172" cy="261" r="345" fill="url(#glow)" />
    <path d="M142 299L123 207L172 171L219 207L201 299Z" fill={cream} stroke={night} strokeWidth="8" />
    {list(84, (i) => (
      <path
        d="M0 0l-16 55"
        transform={T(((i * 57 - 368 * p + 880) % 850) - 33, ((i * 139 + 1321 * p) % 1200) - 66)}
        stroke={mint}
        strokeWidth="2"
        opacity=".7"
      />
    ))}
  </>
);
const tree = (q: number) => (
  <g transform={T(321, 830)}>
    <path
      fill={ink}
      d="M-78 0Q3 -72 -20 -282L-246 -490L-44 -352L-96 -599L3 -374L193 -628L50 -342L284 -478Q64 -242 33 -254Q26 -56 94 0Z"
    />
    {list(44, (i) => {
      const x = Math.sin(i * 7) * ((i * 33) % 244),
        y = -470 + Math.cos(i * 7) * ((i * 41) % 194);
      return (
        <circle
          cx={x}
          cy={y}
          r={47 + ease(q, 0, 0.62) * 44}
          fill={i % 4 ? [sea, blue, mint][i % 3] : gold}
        />
      );
    })}
    {list(9, (i) =>
      leaf(
        -170 + i * 46 + q * 92,
        -391 + (i % 3) * 63 + ease(q, 0.34 + 0.034 * i, 1) * 563,
        0.42,
        113 * q + i * 45,
        red,
      ),
    )}
  </g>
);
export const Layers = ({ id, p, t }: Shot) => {
  const q = ease(p);
  switch (id) {
    case "sheets":
      return (
        <>
          {bg(night)}
          {[1, -1].map((d, i) => (
            <g
              key={i}
              transform={T(363, 589 + d * q * 186, 1, -18) + " matrix(1 .15 -.27 .64 0 0)"}
              opacity=".86"
            >
              <rect
                x="-231"
                y="-287"
                width="462"
                height="574"
                fill={i ? mint : peach}
                stroke={paper}
                strokeWidth="10"
              />
              {i ? (
                <>
                  {sun(77, -125, 93, cream)}
                  {birds(-131, 32, p, 0.61)}
                </>
              ) : (
                <>
                  {house(-69, 142, 1.35)}
                  {pine(129, 151, 1.36)}
                </>
              )}
            </g>
          ))}
        </>
      );
    case "street":
      return wet(p);
    case "paint":
      return (
        <>
          {wet(p)}
          <clipPath id="strokes">
            {list(13, (i) => (
              <rect
                transform={T(-153, i * 124, 1, -17)}
                width={1180 * ease(p, i * 0.051, i * 0.051 + 0.325)}
                height="147"
                rx="46"
              />
            ))}
          </clipPath>
          <g clipPath="url(#strokes)">{garden(p)}</g>
        </>
      );
    case "union":
      return (
        <>
          {wet(p)}
          <clipPath id="lens">
            <circle
              cx={87 + 465 * q}
              cy={628 - 223 * Math.sin(p * 3.14)}
              r={153 + 678 * ease(p, 0.48, 1)}
            />
          </clipPath>
          <g clipPath="url(#lens)">{garden(p)}</g>
          <circle
            cx={87 + 465 * q}
            cy={628 - 223 * Math.sin(p * 3.14)}
            r={153 + 678 * ease(p, 0.48, 1)}
            fill="none"
            stroke={gold}
            strokeWidth="10"
          />
        </>
      );
    case "pool":
      return (
        <>
          {water(p, 0, "url(#night)")}
          {sun(421, 503, 151, cream)}
          {list(7, (i) => {
            const u = ease(p, 0.31 + i * 0.075, 0.55 + i * 0.075);
            return (
              <ellipse
                cx="362"
                cy="591"
                rx={459 * u}
                ry={161 * u}
                stroke={blue}
                strokeWidth={13 * (1 - u)}
                fill="none"
              />
            );
          })}
          {petal(218 + 187 * q, 179 + 423 * ease(p, 0, 0.43), 1.19, 194 * q)}
          {list(19, (i) => leaf(i * 41 - 26, 1022 + (i % 4) * 68, 1.6, -81 + (i % 6) * 15, ink))}
        </>
      );
    case "empty":
      return (
        <>
          {bg("url(#sun)")}
          {hills(p, 673)}
          <clipPath id="absence">
            <path transform={T(391, 554, 1.63)} d={portrait} />
          </clipPath>
          <g clipPath="url(#absence)">
            {bg(cream)}
            {list(21, (i) => (
              <g
                transform={T(
                  66 + (i % 5) * 133,
                  273 + Math.floor(i / 5) * 168 + 94 * Math.sin(i),
                  ease(p, i * 0.021, 0.45 + i * 0.021),
                )}
              >
                {leaf(-33, 80, 0.94)}
                {bloom(0, 0, 0.55, p)}
              </g>
            ))}
          </g>
        </>
      );
    case "seed":
      return (
        <>
          {bg("url(#day)")}
          <rect y="519" width="720" height="800" fill="#733e37" />
          {list(85, (i) => (
            <ellipse
              cx={(i * 117) % 723}
              cy={539 + ((i * 131) % 559)}
              rx={3 + (i % 6)}
              ry="3"
              fill={peach}
              opacity=".35"
            />
          ))}
          {list(7, (i) => (
            <g transform={T(331, 602, 1, i * 19 - 53)}>
              {trace(
                "M0 0Q-51 83 4 163T-17 390M-9 142L27 223L72 246M9 278L-80 359",
                ease(p, 0, 0.68),
                paper,
                6,
              )}
            </g>
          ))}
          <ellipse cx="327" cy="575" rx="54" ry="33" fill={gold} transform={R(-33, 327, 575)} />
          {trace("M336 550Q212 394 395 240", ease(p, 0.26, 0.85), blue, 17)}
          {leaf(298, 410, ease(p, 0.47, 0.82) * 1.31, -109)}
          {leaf(341, 301, 1.5 * ease(p, 0.64, 1), 6)}
        </>
      );
    case "tree":
      return (
        <>
          {bg("url(#dusk)")}
          {sun(567, 316, 102, cream)}
          {hills(p, 891)}
          {tree(p)}
        </>
      );
    case "record":
      return (
        <>
          {bg(rust)}
          <g transform={T(199, 598, 1, 290 * p)}>
            <circle r="449" fill={night} />
            {list(38, (i) => (
              <circle r={147 + i * 7.6} stroke={blue} strokeWidth="2" fill="none" />
            ))}
            <path d="M0 0L-218 -381L-107 -427ZM0 0L218 381L107 427Z" fill={mint} opacity=".23" />
            <circle r="142" fill={gold} />
            {label(0, -46, 44, "Anemoia", ink)}
            <circle r="11" fill={night} />
          </g>
          <g transform={T(646, 186, 1, 24 * q)}>
            <circle r="61" fill={ink} />
            <path stroke={cream} strokeWidth="21" d="M0 0L31 317L-44 442" fill="none" />
            <rect x="-72" y="409" width="61" height="88" fill={sea} />
          </g>
        </>
      );
    case "song":
      return (
        <>
          {bg("url(#day)")}
          {clouds(p)}
          {list(5, (i) => (
            <g transform={T(0, i * 19)}>
              {trace("M-50 377C318 297 257 813 786 563", ease(p, 0, 0.55), blue, 3)}
            </g>
          ))}
          {list(7, (i) => {
            const k = ease(p, 0.22 + i * 0.048, 0.64 + i * 0.048);
            return (
              <g transform={T(74 + 77 * i, 415 + 235 * ease(i, 0, 5))}>
                <g opacity={1 - k}>
                  <ellipse rx="16" ry="11" fill={ink} />
                  <path d="M14 0V-74" stroke={ink} strokeWidth="5" />
                </g>
                <g opacity={k}>{birds(-48, -211 * k, k, 0.91, ink, 1)}</g>
              </g>
            );
          })}
        </>
      );
    case "frame":
      return (
        <>
          {bg("url(#dusk)")}
          {sun(420, 442, 148)}
          {water(p, 565)}
          <g transform={T(64, 198, 1, 5 - 9 * q)}>
            <clipPath id="outside">
              <rect width="542" height="648" />
            </clipPath>
            <g clipPath="url(#outside)">
              {bg("url(#day)")}
              {sun(320, 257 - 133 * q, 91, cream)}
              {water(p, 360 + 121 * q)}
              {sail(238, 428 + 108 * q, 1.1)}
            </g>
            <rect width="542" height="648" fill="none" stroke={gold} strokeWidth="35" />
            <rect width="542" height="648" fill="none" stroke={rust} strokeWidth="4" />
          </g>
        </>
      );
    default:
      return (
        <>
          {bg("url(#sun)")}
          {water(p, 537)}
          <g opacity={1 - q}>{sail(178, 633, 1.36)}</g>
          <clipPath id="half">
            <rect x="360" width="360" height="1280" />
          </clipPath>
          <g clipPath="url(#half)">
            {bg("url(#night)")}
            {water(p, 537, blue)}
            <g opacity={q}>{sail(541, 633, 1.36, 0, gold)}</g>
          </g>
          <path d="M360 0V1280" stroke={cream} strokeWidth="10" />
        </>
      );
  }
};
