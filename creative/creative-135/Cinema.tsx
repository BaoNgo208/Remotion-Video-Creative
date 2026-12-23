import {
  Back,
  Cottage,
  Eye,
  Field,
  Hills,
  Profile,
  Sun,
  Trace,
  Type,
  dots,
  dusk,
  ease,
  gold,
  hatch,
  ink,
  jade,
  mist,
  paper,
  red,
  rows,
  tr,
  wine,
  type Shot,
} from "./press";

export function Reel({ a }: { a: number }) {
  return (
    <g transform={tr(0, 0, 1, a)}>
      <circle r="141" fill={ink} stroke={gold} strokeWidth="5" />
      <circle r="125" stroke={paper} fill={jade} strokeWidth="7" />
      {rows(6, (i) => (
        <g key={i} transform={tr(0, 0, 1, i * 60)}>
          <circle cx="78" r="32" fill={ink} stroke={mist} strokeWidth="4" />
          <path d="M54 12Q75 38 104 12Q84 49 54 12" fill={paper} />
        </g>
      ))}
      <circle r="28" fill={ink} />
      <circle r="12" fill={gold} />
    </g>
  );
}
export function Cinema({ id, p, t }: Shot) {
  const q = ease(p);
  switch (id) {
    case "split":
      return (
        <>
          <Field color={paper} />
          <Field color={dots} />
          <path d="M416 -40H790V1300H242L381 487L330 520Z" fill={ink} />
          <Sun x={360} y={448} r={274 + q * 70} />
          <g transform={tr(227 + q * 42, 510, 2.42, -6 + q * 7)}>
            <Profile />
          </g>
          <g transform={tr(494 - q * 36, 507, -2.51, 6, 2.51)}>
            <Profile skin={jade} hair={ink} accent={wine} />
          </g>
          <path d="M413 -30L310 546L379 486L253 1289L414 424L349 474L437 -30" fill={red} />
          <Trace d="M423 0L334 502L393 456L295 1090" p={p * 2.4} color={paper} w={5} />
          <g transform={tr(355, 807 - q * 35, 1, -6)}>
            <path d="M-259 -79L247 -97L262 36L-270 51Z" fill={red} />
            <Type x={0} y={0} size={87} roman fill={paper}>
              Mê kẻ ác?
            </Type>
          </g>
        </>
      );
    case "tear":
      return (
        <>
          <Field color={gold} />
          <Field color={dots} />
          <path fill={paper} d="M-36 846L-10 230L752 36L720 803L185 985Z" />
          <path fill={hatch} d="M0 0H720V253L42 400L0 525ZM0 567L405 730L720 601V1250H0Z" />
          <g transform={tr(353, 477, 1.86, -10)}>
            {rows(8, (i) => (
              <path
                key={i}
                d={`M-208 ${-69 - i * 10}Q-94 ${-142 - i * 8} 100 ${-104 - i * 10} M-180 ${19 + i * 9}l-62 ${i * 6}`}
                stroke={wine}
                strokeWidth="3"
                fill="none"
              />
            ))}
            <Eye close={ease(p, 0.15, 0.65)} look={-12 + q * 9} />
          </g>
          <g transform={tr(542, 486 + ease(p, 0.44, 1) * 380, 0.23 + q * 0.84)}>
            <path d="M0 -61Q-66 33 0 43Q61 34 0 -61" fill={jade} />
            <path d="M-17 4Q-24 23 -7 27" fill="none" stroke={paper} strokeWidth="7" />
          </g>
        </>
      );
    case "seat":
      return (
        <>
          <Field color={wine} />
          <Field color={hatch} />
          <path d="M30 175L688 88V593L27 522Z" stroke={ink} strokeWidth="26" fill={paper} />
          <path d="M92 192L650 133L641 436L115 464Z" fill={gold} opacity={0.63} />
          <g transform={tr(365, 334, 1.28)}>
            <Eye look={-19 + q * 32} />
          </g>
          {rows(4, (i) => (
            <g
              key={i}
              transform={tr(-70 + i * 44, 561 + i * 125 - p * 30, 1 + i * 0.26, 4 - i * 3)}
            >
              {rows(8, (j) => (
                <g
                  key={j}
                  transform={tr(114 * j - 120, 14 * Math.sin(i * 7 + j), 0.91 + (j % 3) * 0.055)}
                >
                  <Back style={j + i} />
                  <rect
                    x="-54"
                    y="43"
                    width="110"
                    height="100"
                    rx="21"
                    fill={i % 2 ? wine : red}
                    stroke={ink}
                    strokeWidth="9"
                  />
                </g>
              ))}
            </g>
          ))}
          <path
            d={`M80 164L-60 ${650 + q * 222}L720 ${790 + q * 112}V99Z`}
            opacity={0.14 + 0.12 * q}
            fill={paper}
          />
          <g transform={tr(253, 804, 3.7)}>
            <Back style={2} />
          </g>
        </>
      );
    case "machine":
      return (
        <>
          <Field color={jade} />
          <Field color={hatch} />
          <g transform={tr(139 - 74 * q, 632, 1.24, -8)}>
            <path d="M-130 337L14 15L131 332" fill="none" stroke={ink} strokeWidth="27" />
            <rect
              x="-207"
              y="-28"
              width="405"
              height="231"
              rx="24"
              fill={ink}
              stroke={mist}
              strokeWidth="7"
            />
            <path d="M-200 12H90V166H-200Z" fill={wine} />
            {rows(6, (i) => (
              <rect key={i} x="-70" y={32 + i * 20} width="124" height="11" fill={ink} />
            ))}
            <g transform={tr(-100, -152)}>
              <Reel a={t * 62} />
            </g>
            <g transform={tr(177, -152)}>
              <Reel a={t * 62 + 33} />
            </g>
            <path
              d="M190 20H230L319 -7V133L230 109H190Z"
              fill={ink}
              stroke={gold}
              strokeWidth="6"
            />
            <path d={`M317 -7L700 ${-24 - q * 360}V${140 + q * 300}L317 131Z`} fill="url(#light)" />
            <ellipse cx="315" cy="63" rx="14" ry="72" fill={paper} />
          </g>
        </>
      );
    case "bill":
      return (
        <>
          <Field color={red} />
          <Field color={dots} />
          <g transform={tr(355, 370, 2.3, -19)}>
            <Reel a={t * 12} />
          </g>
          {["Joker", "Darth Vader"].map((name, i) => (
            <g
              key={name}
              transform={tr(
                350 + (i ? 1 : -1) * (1 - ease(p, i * 0.43, i * 0.43 + 0.21)) * (i ? 800 : 178),
                411 + i * 214,
                1,
                i ? 7 : -11,
              )}
            >
              <rect x="-345" y="-117" width="690" height="231" fill={ink} />
              <rect x="-353" y="-132" width="690" height="231" fill={i ? gold : paper} />
              <rect
                x="-301"
                y="-106"
                width="584"
                height="176"
                fill="none"
                stroke={ink}
                strokeWidth="4"
              />
              {rows(13, (j) => (
                <path
                  key={j}
                  d={`M-361 ${j * 18 - 121}h28M319 ${j * 18 - 121}h28`}
                  stroke={ink}
                  strokeWidth="8"
                />
              ))}
              <Type x={-8} y={17} size={i ? 99 : 131} roman>
                {name}
              </Type>
            </g>
          ))}
          <g transform={tr(514, 805, 1.03, -11)} opacity={ease(p, 0.78, 0.84)}>
            <circle r="90" fill={paper} stroke={wine} strokeWidth="9" />
            <g transform="scale(.46)">
              <Eye />
            </g>
          </g>
        </>
      );
    case "eclipse":
      return (
        <>
          <Field color={wine} />
          <Sun x={331} y={418} r={300} />
          <circle cx={-243 + q * 574} cy={233 + q * 185} r="296" fill={ink} />
          <g transform="translate(0 285)">
            <Hills p={p} />
          </g>
          <rect width="720" height="1280" fill={ink} opacity={q * 0.45} />
        </>
      );
    case "why":
      return (
        <>
          <Field color={paper} />
          <Field color={dots} />
          <g transform={tr(313, 405, 1, -8)}>
            <Type x={6} y={-67} size={91} roman>
              Họ làm gì?
            </Type>
            <Trace d="M-213 -89L221 -130" p={p * 3} w={13} />
          </g>
          <path
            d={`M-25 ${820 - 430 * q}l116 -42 65 16 138 -18 35 13 246 -30 181 14V1300H-25Z`}
            fill={ink}
          />
          <g opacity={ease(p, 0.32, 0.52)} transform={tr(65, 691 - q * 101, 1, -6)}>
            <Type x={0} y={0} size={149} anchor="start" fill={red}>
              Vì sao
            </Type>
            <Type x={12} y={128} size={94} anchor="start" fill={paper} roman>
              họ làm vậy?
            </Type>
            <Trace p={(p - 0.54) * 2.6} d="M10 167Q346 126 520 169" color={gold} />
          </g>
        </>
      );
    case "strip":
      return (
        <>
          <Field color={gold} />
          <Field color={dots} />
          <g transform={tr(359, 488 + 445 * q, 1, 15)}>
            <rect x="-288" y="-1552" width="576" height="3000" fill={ink} />
            {rows(60, (i) => (
              <path
                key={i}
                d={`M-269 ${i * 47 - 1497}h31m474 0h31`}
                stroke={paper}
                strokeWidth="24"
              />
            ))}
            {rows(6, (i) => (
              <g key={i} transform={tr(0, (i - 3) * 445)}>
                <rect x="-218" y="-205" width="436" height="410" fill={i === 3 ? wine : mist} />
                {i === 3 ? (
                  <Type x={0} y={38} size={141} fill={paper} roman>
                    Hết
                  </Type>
                ) : (
                  <g transform={tr(0, 93)}>
                    <Cottage />
                  </g>
                )}
              </g>
            ))}
          </g>
        </>
      );
    default:
      return (
        <>
          <Field color={dusk} />
          <Sun x={260} y={371} r={205} />
          <Hills p={p} />
          <path d="M0 862L227 746L486 775L720 925V1300H0Z" fill={ink} />
          <g transform={tr(302, 765, 1.86)}>
            <Cottage p={ease(p, 0.12, 0.97)} />
          </g>
        </>
      );
  }
}
