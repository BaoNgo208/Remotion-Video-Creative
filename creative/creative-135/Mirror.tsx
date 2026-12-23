import {
  Back,
  Field,
  Houses,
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

export const Heart = () => (
  <path
    d="M0 88C-27 58 -101 13 -90 -42Q-71 -116 0 -62Q67 -119 92 -42C109 13 29 62 0 88"
    fill={red}
    stroke={ink}
    strokeWidth="6"
  />
);
export function Mirror({ id, t, p }: Shot) {
  const q = ease(p);
  switch (id) {
    case "mirror":
      return (
        <>
          <Field color={wine} />
          <Field color={hatch} />
          <defs>
            <clipPath id="glass">
              <ellipse cx="412" cy="484" rx="253" ry="369" />
            </clipPath>
          </defs>
          <ellipse cx="412" cy="484" rx="279" ry="401" stroke={gold} strokeWidth="10" fill={ink} />
          <g clipPath="url(#glass)">
            <Field color={mist} />
            <g transform={tr(368 - q * 41, 464, -1.91, -6, 1.91)}>
              <Profile skin={paper} accent={jade} look={q * 3} />
            </g>
            <path
              d="M173 720L514 82H596L215 776ZM189 855L629 79L697 80L271 873Z"
              opacity=".19"
              fill={paper}
            />
            <Trace
              p={(p - 0.19) * 1.55}
              d="M550 72L441 279L496 310L332 502L367 535L270 876"
              color={ink}
              w={11}
            />
            <Trace
              p={(p - 0.19) * 1.55}
              d="M555 72L446 279L501 310L337 502L372 535L275 876"
              color={paper}
              w={5}
            />
            <Trace p={(p - 0.52) * 2.2} d="M338 502L463 545L515 535L672 699" color={paper} />
          </g>
          <g transform={tr(9 + q * 24, 649, 4)}>
            <Back rim={jade} style={1} />
          </g>
        </>
      );
    case "tide":
      return (
        <>
          <Field color={paper} />
          <Field color={dots} />
          <g transform={tr(514, 512, 2.98)}>
            <Profile skin={red} accent={wine} />
          </g>
          <defs>
            <clipPath id="shade">
              <path d={`M-400 0H${-390 + q * 1190}l383 1280H-400Z`} />
            </clipPath>
          </defs>
          <g clipPath="url(#shade)">
            <Field color={ink} />
            <g transform={tr(514, 512, 2.98)}>
              <Profile skin={jade} hair={paper} accent={wine} look={q * 4} />
            </g>
          </g>
        </>
      );
    case "pulse":
      return (
        <>
          <Field color={ink} />
          <Sun x={351} y={494} r={120 + q * 96} color={wine} />
          {[-1, 1].map((n) => (
            <g key={n} transform={tr(358, 503, n, 0, 1)}>
              <g transform={tr(-137 - 85 * q, 0, 1.81)}>
                <Profile skin={n === 1 ? mist : paper} accent={n === 1 ? jade : red} />
              </g>
              <Trace
                d="M-425 155H-219L-183 89L-152 219L-116 121L-90 155H0"
                p={p * 1.3}
                color={n === 1 ? gold : paper}
                w={10}
              />
            </g>
          ))}
          <g transform={tr(358, 503, 0.4 + ease(p, 0.63, 0.9) * 0.72)} opacity={ease(p, 0.5, 0.85)}>
            <Heart />
          </g>
        </>
      );
    case "scale":
      return (
        <>
          <Field color={mist} />
          <Field color={dots} />
          <Sun x={338} y={458} r={287} color={paper} />
          <path d="M344 277L296 809L162 876H532L389 809Z" fill={ink} />
          <g transform={tr(345, 396, 1, -13 + 25 * q)}>
            <path d="M-266 0H266" stroke={ink} strokeWidth="19" />
            <circle r="24" fill={gold} stroke={ink} strokeWidth="9" />
            {[-1, 1].map((n) => (
              <g key={n} transform={tr(n * 204, 0, 1, 13 - 25 * q)}>
                <path d="M-125 262L0 0L123 262" stroke={ink} strokeWidth="6" fill="none" />
                <path d="M-131 257H131Q0 410 -131 257" fill={ink} />
                <g transform={tr(0, 182, 0.82)}>
                  {n === 1 ? (
                    <Heart />
                  ) : (
                    <path
                      d="M-78 -54L-7 -102L76 -54V62L0 93L-78 61ZM-78 -54L0 -17L76 -54M0 -17V93"
                      fill={jade}
                      stroke={ink}
                      strokeWidth="7"
                    />
                  )}
                </g>
              </g>
            ))}
          </g>
        </>
      );
    case "fork":
      return (
        <>
          <Field color={jade} />
          {rows(17, (i) => (
            <path
              key={i}
              d={`M-40 ${i * 74}q226 -163 360 6T800 ${i * 68}`}
              stroke={mist}
              strokeWidth="3"
              fill="none"
            />
          ))}
          <path
            d="M321 1276Q609 808 331 685Q-50 462 220 -61M330 682Q633 527 551 295Q486 115 779 63"
            stroke={ink}
            strokeWidth="103"
            fill="none"
          />
          <path
            d="M321 1276Q609 808 331 685Q-50 462 220 -61"
            stroke={paper}
            strokeWidth="6"
            fill="none"
            strokeDasharray="30 23"
          />
          <Trace d="M443 1111Q518 782 333 685Q633 527 551 295Q486 115 779 63" p={p * 1.12} w={19} />
          <circle cx="332" cy="676" r="26" fill={gold} />
        </>
      );
    case "desk":
      return (
        <>
          <Field color={wine} />
          <Field color={hatch} />
          {rows(3, (i) => (
            <g key={i} transform={tr(375, 602, 1, 13 - i * 10)}>
              <rect
                x="-284"
                y="-424"
                width="594"
                height="878"
                fill={i === 2 ? paper : mist}
                stroke={ink}
                strokeWidth="6"
              />
              {i === 2 ? (
                <>
                  <rect x="-238" y="-348" width="505" height="145" fill="url(#news)" />
                  <Type x={-231} y={-88} size={83} roman anchor="start">
                    Động cơ
                  </Type>
                  <rect x="-238" y="-27" width="505" height="102" fill="url(#news)" />
                  <Type x={-231} y={181} size={83} roman anchor="start">
                    Nỗi đau
                  </Type>
                  <Trace p={p * 2.3} d="M-242 -64L111 -74" w={12} />
                  <Trace
                    p={(p - 0.54) * 2.65}
                    d="M78 87C-318 40 -382 276 21 218C193 188 121 64 -125 80"
                    w={10}
                  />
                  <g
                    transform={tr(
                      -240 + ease(p, 0, 0.43) * 354 + ease(p, 0.44, 0.7) * 63,
                      -65 + ease(p, 0.41, 0.68) * 244,
                      1,
                      -33,
                    )}
                  >
                    <path d="M0 0L-28 -68V-600H28V-68Z" fill={red} stroke={ink} strokeWidth="5" />
                    <path
                      d="M-28 -68L0 0L28 -68ZM0 -68V-598"
                      fill={gold}
                      stroke={ink}
                      strokeWidth="5"
                    />
                  </g>
                </>
              ) : null}
            </g>
          ))}
        </>
      );
    case "flower":
      return (
        <>
          <Field color={gold} />
          <path d="M32 0H611V683L32 891Z" fill={paper} />
          <path d="M393 0V770M23 202H630" stroke={ink} strokeWidth="29" />
          <path d="M0 895L720 667V1280H0Z" fill={jade} />
          <path
            d="M357 762Q357 514 253 349M322 564L452 405"
            stroke={jade}
            strokeWidth="13"
            fill="none"
          />
          <path
            d="M328 584Q174 578 128 443Q273 441 328 584M371 505Q429 342 537 350Q540 471 371 505"
            fill={jade}
          />
          <g transform={tr(243, 347, 1.14)}>
            {rows(9, (i) => (
              <ellipse
                key={i}
                transform={tr(
                  i === 3 ? q * 230 : 0,
                  i === 3 ? q * 331 : 0,
                  1,
                  i * 40 + (i === 3 ? q * 93 : 0),
                )}
                cy="-63"
                rx="30"
                ry="65"
                fill={i % 2 ? red : wine}
              />
            ))}
            <circle r="40" fill={ink} />
            <circle r="28" fill={gold} />
          </g>
          <path
            d="M245 608L270 814Q339 841 448 804L471 608Z"
            fill={red}
            stroke={ink}
            strokeWidth="9"
          />
          <path d="M262 628H319L356 816H287Z" fill={hatch} />
        </>
      );
    case "beam":
      return (
        <>
          <Field color={dusk} />
          <Sun x={566} y={260} r={86} color={paper} />
          <path d="M-80 677L106 540L231 551L431 946H0Z" fill={ink} />
          <g transform={tr(166, 364)}>
            <path d="M-50 213L-24 0H25L59 213Z" fill={paper} />
            <path d="M0 0H28L53 213H-10Z" fill={wine} />
            <path d="M-54 0V-68L0 -119L54 -68V0Z" fill={ink} />
            <rect x="-35" y="-59" width="71" height="49" fill={gold} />
            <g transform={tr(28, -30, 1, 48 - 76 * q)}>
              <path d="M0 -27L860 -206V270L0 21Z" fill="url(#light)" />
              <circle r="27" fill={paper} />
            </g>
          </g>
          {rows(8, (i) => (
            <path
              key={i}
              d={`M-280 ${669 + i * 64}q66 -65 130 0t130 0t130 0t130 0t130 0t130 0t130 0t130 0t130 0v440h-1300Z`}
              transform={tr(Math.sin(t * 0.87 + i) * 78, 0)}
              fill={i % 2 ? ink : jade}
              stroke={mist}
              strokeWidth="5"
            />
          ))}
        </>
      );
    case "river":
      return (
        <>
          <Field color={dusk} />
          <Sun x={309} y={329} r={197} />
          <g transform={tr(16, 552)}>
            <Houses seed={8} lit={0.68} />
          </g>
          <rect y="562" width="720" height="720" fill={jade} />
          <defs>
            <g id="bank">
              <Houses seed={8} lit={0.88} />
            </g>
          </defs>
          {rows(17, (i) => (
            <svg
              key={i}
              y={562 + i * 28}
              width="720"
              height="24"
              viewBox={`0 ${i * 28} 720 24`}
              overflow="hidden"
            >
              <use
                href="#bank"
                transform={tr(Math.sin(t * 2 + i) * q * (11 + i * 3), 0, 1, 0, -1.29)}
              />
            </svg>
          ))}
          {rows(7, (i) => (
            <ellipse
              key={i}
              cx="366"
              cy={657 + i * 38}
              rx={22 + q * i * 57}
              ry={3 + q * i * 6}
              fill="none"
              stroke={gold}
              strokeWidth="3"
              opacity={0.78 - q * 0.43}
            />
          ))}
        </>
      );
    default:
      return (
        <>
          <Field color={wine} />
          <Field color={dots} />
          {rows(3, (i) => (
            <g key={i} transform={tr(612 - i * 86 - p * 45, 360 + i * 95, 1.44 + i * 0.36, -9)}>
              <Profile skin={i === 2 ? mist : jade} accent={ink} />
            </g>
          ))}
          <g transform={tr(333 + q * 32, 510, 3, -8)}>
            <Profile look={4 * q} />
          </g>
          <path
            d={`M751 ${39 + q * 230}L-10 538V638L751 ${479 + q * 31}Z`}
            fill={gold}
            opacity={0.38 * q}
          />
        </>
      );
  }
}
