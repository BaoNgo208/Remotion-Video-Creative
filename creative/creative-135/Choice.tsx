import {
  Back,
  Cottage,
  Eye,
  Field,
  Hills,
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
  rand,
  type Shot,
} from "./press";
import { Heart } from "./Mirror";
import { Reel } from "./Cinema";

function Cog({ a }: { a: number }) {
  return (
    <g transform={tr(0, 0, 1, a)}>
      {rows(16, (i) => (
        <path
          key={i}
          transform={tr(0, 0, 1, i * 22.5)}
          fill={ink}
          d="M-25 -115L-17 -172H17L25 -115Z"
        />
      ))}
      <circle r="133" stroke={ink} strokeWidth="34" fill={jade} />
      {rows(6, (i) => (
        <rect key={i} x="-13" width="26" height="136" fill={ink} transform={tr(0, 0, 1, i * 60)} />
      ))}
      <circle r="41" fill={ink} />
      <circle r="22" fill={gold} />
    </g>
  );
}
export function Choice({ id, p, t }: Shot) {
  const q = ease(p);
  switch (id) {
    case "labels":
      return (
        <>
          <Field color={jade} />
          <Field color={hatch} />
          <Sun x={360} y={458} r={281} />
          <g transform={tr(484, 506, 2.24, -5)}>
            <Profile accent={wine} />
          </g>
          {["THIỆN", "ÁC"].map((v, i) => (
            <g
              key={i}
              transform={tr(
                349 + (i ? 1 : -1) * 774 * ease(p, 0.25 + i * 0.2, 0.7 + i * 0.2),
                399 + 159 * i,
                1,
                i ? 9 : -8,
              )}
            >
              <path d="M-313 -74L303 -78L282 -30L312 46L-314 69L-292 15Z" fill={i ? red : paper} />
              <Type x={0} y={26} size={82} fill={i ? paper : ink}>
                {v}
              </Type>
            </g>
          ))}
        </>
      );
    case "equal":
      return (
        <>
          <Field color={paper} />
          <Field color={dots} />
          <g transform={tr(352, 521, 1, -10)}>
            <path d="M-485 63L492 -71V856H-480Z" fill={ink} />
            <Type x={-65} y={-137} size={175} roman>
              Hiểu
            </Type>
            <circle r="104" fill={red} />
            <path d="M-59 -21H59M-59 21H59" stroke={paper} strokeWidth="21" />
            <Trace p={(p - 0.17) * 2} d="M35 -81L-39 80" color={paper} w={19} />
            <g opacity={ease(p, 0.19, 0.48)}>
              <Type x={-12} y={227} size={108} fill={paper}>
                Biện minh
              </Type>
            </g>
          </g>
        </>
      );
    case "gears":
      return (
        <>
          <Field color={mist} />
          <Field color={hatch} />
          <g transform={tr(211, 274, 1.5)}>
            <Cog a={q * 171} />
          </g>
          <g transform={tr(400, 681, 1.39)}>
            <Cog a={-q * 171 + 6} />
          </g>
          <g transform={tr(35, 878, 1.28)}>
            <Cog a={q * 171} />
          </g>
          <path d={`M${810 - 538 * q} 0H750V1280H${688 - 652 * q}Z`} fill={wine} />
          <g
            transform={tr(
              682 - q * 259,
              479,
              2.12 + 0.17 * Math.pow(Math.max(0, Math.sin(t * 6)), 6),
              -15,
            )}
          >
            <Heart />
          </g>
          <Trace
            p={(p - 0.54) * 2.4}
            d="M-19 571H250L298 513L322 609L372 362L429 666L485 510L533 571H770"
            w={10}
            color={paper}
          />
        </>
      );
    case "book":
      return (
        <>
          <Field color={wine} />
          <Field color={hatch} />
          <g transform={tr(352, 691, 1, -6)}>
            {[-1, 1].map((n) => (
              <g key={n} transform={tr(0, 0, n, 0, 1)}>
                <path
                  d="M0 -176Q107 -257 297 -226L341 171Q113 153 0 221Z"
                  fill={gold}
                  stroke={ink}
                  strokeWidth="23"
                />
                <path d="M0 -201Q116 -271 277 -265L323 142Q113 106 0 185Z" fill={paper} />
                {rows(11, (i) => (
                  <path
                    key={i}
                    d={`M32 ${i * 26 - 139}q98 -51 225 -38`}
                    stroke={wine}
                    fill="none"
                    strokeWidth="6"
                    opacity=".44"
                  />
                ))}
              </g>
            ))}
            <g transform={tr(0, -35, 1, 0, 0.02 + 0.98 * ease(p, 0.36, 0.95))}>
              <Sun x={39} y={-247} r={146} />
              <path d="M-292 8L-74 -404L96 6Z" fill={jade} />
              <path d="M-74 -404L14 0H103Z" fill={ink} />
              <path d="M-60 40L140 -312L289 7Z" fill={mist} />
              <path d="M140 -312L210 12H289Z" fill={jade} />
              <g transform={tr(68, 29, 0.97)}>
                <Cottage />
              </g>
            </g>
            <path
              transform={tr(0, 0, Math.cos(Math.PI * ease(p, 0, 0.57)), 0, 1)}
              d="M0 -202Q128 -312 261 -277L314 121Q109 89 0 183Z"
              fill={mist}
              opacity={1 - ease(p, 0.53, 0.69)}
            />
          </g>
        </>
      );
    case "layers":
      return (
        <>
          <Field color={dusk} />
          <Sun x={489 - 56 * p} y={231 + 91 * p} r={152} />
          <g transform={tr(0, 548, 0.86)}>
            <Houses seed={33} color={jade} />
          </g>
          <Hills p={q} />
          <g transform={tr(394 - 98 * p, 697, 1.4)}>
            <Cottage />
          </g>
          {[-1, 1].map((n) => (
            <g key={n} transform={tr(360 + n * 270 * q, 0, n, 0, 1)}>
              <path d="M-76 821L289 241L496 469L878 1350H-321Z" fill={ink} />
              <path d="M289 241L-78 827L208 641Z" fill={jade} />
              <path d="M289 241L-78 827L208 641Z" fill={hatch} />
            </g>
          ))}
        </>
      );
    case "crowd":
      return (
        <>
          <Field color={ink} />
          {rows(5, (i) => (
            <g key={i} transform={tr(-59 - i * 18, 239 + 139 * i + i * i * 9, 1 + i * 0.15)}>
              {rows(8, (j) => (
                <g
                  key={j}
                  transform={tr(
                    j * 132 + (i % 2) * 56,
                    rand(i + j * 18) * 28,
                    0.91 + rand(i * j) * 0.16,
                    j * 2 - 6,
                  )}
                >
                  <rect
                    x="-66"
                    y="-41"
                    width="131"
                    height="178"
                    rx="31"
                    fill={wine}
                    stroke={ink}
                    strokeWidth="9"
                  />
                  <g transform={tr(0, 77, 1, -1)}>
                    <Back style={i + j} rim={red} />
                  </g>
                  <path d="M-42 1Q-52 -63 0 -68Q53 -68 41 3L32 40L8 58H-11L-36 29Z" fill={mist} />
                  <path
                    d="M-42 1Q-52 -63 0 -68Q53 -68 41 3L32 40L8 58H-11L-36 29Z"
                    fill={paper}
                    opacity={ease(p, 0.105 * i + 0.03 * j, 0.33 + 0.105 * i + 0.03 * j)}
                  />
                  <path
                    d="M-45 -9Q-65 -67 -9 -77Q47 -86 47 -33L46 5L26 -30L-30 -39ZM-35 -9L-7 -6L-15 1ZM7 -6L35 -9L16 1ZM0 0L-8 19H4ZM-14 32L16 31L3 36Z"
                    fill={ink}
                  />
                </g>
              ))}
            </g>
          ))}
        </>
      );
    case "compass":
      return (
        <>
          <Field color={paper} />
          <Field color={dots} />
          <g transform={tr(304, 531, 1.06, -18)}>
            {rows(10, (i) => (
              <ellipse
                key={i}
                cx="-209"
                cy="126"
                rx={165 + i * 51}
                ry={297 + i * 63}
                fill="none"
                stroke={jade}
                strokeWidth="3"
              />
            ))}
            <circle cy="-334" r="51" fill="none" stroke={ink} strokeWidth="21" />
            <circle r="310" fill={gold} stroke={ink} strokeWidth="16" />
            <circle r="274" fill={ink} />
            {rows(60, (i) => (
              <path
                key={i}
                d={`M0 -254v${i % 5 ? 14 : 31}`}
                stroke={paper}
                strokeWidth={i % 5 ? 3 : 6}
                transform={tr(0, 0, 1, i * 6)}
              />
            ))}
            <Type x={0} y={-160} size={48} fill={paper}>
              B
            </Type>
            <g transform={tr(0, 0, 1, 487 * ease(p, 0, 0.82) - 36 * ease(p, 0.8, 1))}>
              <path d="M-51 0L0 -202L51 0Z" fill={red} />
              <path d="M-51 0L0 202L51 0Z" fill={paper} />
              <path d="M0 -202L51 0L0 202Z" fill={hatch} />
              <circle r="27" fill={gold} stroke={ink} strokeWidth="9" />
            </g>
          </g>
        </>
      );
    case "end":
      return (
        <>
          <Field color={ink} />
          <g transform={tr(359 - 719 * q, 487, 1, -7)}>
            {[0, 1].map((i) => (
              <g key={i} transform={tr(i * 720, 0)}>
                <rect x="-325" y="-271" width="650" height="546" rx="21" fill={i ? red : paper} />
                {rows(9, (j) => (
                  <path
                    key={j}
                    d={`M${-296 + 74 * j} -309h43m-43 621h43`}
                    stroke={gold}
                    strokeWidth="36"
                  />
                ))}
                <Type x={0} y={i ? 132 : 64} size={i ? 423 : 184} roman fill={i ? paper : ink}>
                  {i ? "?" : "Hết"}
                </Type>
              </g>
            ))}
          </g>
        </>
      );
    case "doors":
      return (
        <>
          <Field color={jade} />
          <Field color={hatch} />
          <path d="M0 776H720V1280H0Z" fill={ink} />
          {rows(14, (i) => (
            <path key={i} d={`M360 545L${i * 177 - 826} 1280`} stroke={mist} strokeWidth="3" />
          ))}
          {rows(7, (i) => (
            <path key={i} d={`M0 ${776 + i * i * 14}H720`} stroke={mist} strokeWidth="3" />
          ))}
          {[0, 1].map((i) => {
            const u = ease(p, i * 0.34, i * 0.34 + 0.61);
            return (
              <g key={i} transform={tr(i ? 426 : 62, 294)}>
                <rect
                  width="222"
                  height="480"
                  fill={i ? paper : gold}
                  stroke={ink}
                  strokeWidth="22"
                />
                <path
                  d={`M0 483H222L${i ? 438 : 76} 966H${i ? 87 : -326}Z`}
                  fill={i ? paper : gold}
                  opacity={u * 0.83}
                />
                <g transform={tr(0, 0, 1 - u * 0.85, 0, 1)}>
                  <path d={`M0 0L222 ${-63 * u}V${480 + 65 * u}L0 480Z`} fill={i ? wine : ink} />
                  <circle cx="182" cy="254" r="13" fill={paper} />
                </g>
              </g>
            );
          })}
        </>
      );
    case "border":
      return (
        <>
          <Field color={paper} />
          <path d={`M${533 - q * 164} 0H751V1280H${168 + 181 * q}Z`} fill={ink} />
          <g transform={tr(354, 524, 1, -15 + q * 15)}>
            <Type x={-154} y={0} size={83} roman>
              Thiện
            </Type>
            <Type x={145} y={0} size={98} fill={paper} roman>
              Ác
            </Type>
            <path d="M0 -800V800" stroke={red} strokeWidth={73 - q * 69} />
          </g>
          <g transform={tr(356, 786, 0.92)}>
            <Back rim={red} />
          </g>
        </>
      );
    case "knot":
      return (
        <>
          <Field color={ink} />
          {rows(11, (i) => (
            <path
              key={i}
              transform={tr(356, 568, 1, 16 * i)}
              d="M-831 -87C-124 -37 229 428 256 91C293 -312 -243 -268 -147 -7S423 51 914 204"
              fill="none"
              stroke={i % 2 ? jade : mist}
              strokeWidth="5"
            />
          ))}
          <Trace
            d="M351 -100C344 319 87 314 98 553C119 970 676 681 603 415C556 246 294 378 349 575L423 1290"
            p={p * 1.13}
            w={19}
          />
        </>
      );
    case "spool":
      return (
        <>
          <Field color={red} />
          <Field color={dots} />
          <g transform={tr(251, 358, 1.59)}>
            <Reel a={q * 138} />
          </g>
          <path
            d="M476 354Q481 554 273 635T0 819Q81 921 350 790T786 781"
            stroke={ink}
            strokeWidth="98"
            fill="none"
          />
          <path
            d="M476 354Q481 554 273 635T0 819Q81 921 350 790T786 781"
            stroke={gold}
            strokeWidth="68"
            strokeDasharray="79 11"
            strokeDashoffset={-p * 570}
            fill="none"
          />
          <g transform={tr(8 - p * 99, 1192)}>
            <Houses seed={29} lit={0.53} />
          </g>
        </>
      );
    case "reflection":
      return (
        <>
          <Field color={ink} />
          <g transform={tr(-q * 151, 0)}>
            <Houses seed={51} color={jade} />
          </g>
          <g transform={tr(-q * 162, 699)}>
            <Houses seed={28} color={jade} />
          </g>
          <path d="M364 0V414" stroke={ink} strokeWidth="52" />
          <g transform={tr(355, 451, 1, -6 + q * 6)}>
            <rect
              x="-338"
              y="-155"
              width="676"
              height="310"
              rx="76"
              fill={paper}
              stroke={ink}
              strokeWidth="36"
            />
            {[-1, 1].map((i) => (
              <g key={i} transform={tr(i * 158, 19, 0.74)}>
                <Eye look={-26 + 26 * ease(p, 0.28, 0.74)} />
              </g>
            ))}
            <path d="M-42 -139L-6 0L-45 136H21L12 -139Z" fill={hatch} />
            <path
              transform={tr(-280 + q * 580, 0)}
              d="M-31 -133H37L-44 133H-119Z"
              opacity=".4"
              fill={gold}
            />
          </g>
        </>
      );
    case "empty":
      return (
        <>
          <Field color={wine} />
          <Field color={hatch} />
          <path d="M121 0H635V607H121Z" fill={gold} />
          <Sun x={529} y={403 + q * 161} r={95} color={paper} />
          <path d="M370 0V631M118 262H630" stroke={ink} strokeWidth="28" />
          <path d="M0 606H720V1280H0Z" fill={jade} />
          <path d="M127 606H628L396 1098H-120Z" fill={paper} />
          {[0, 1].map((i) => (
            <g key={i} transform={tr(181 + i * 327, 739 - i * 39, i ? 0.87 : 1, 0, i ? 0.87 : 1)}>
              <ellipse cx="-35" cy="61" rx="143" ry="32" fill={ink} />
              <ellipse cx="86" cy="-21" rx="42" ry="32" stroke={ink} strokeWidth="15" fill="none" />
              <path
                d="M-99 -62Q-96 61 0 61Q94 61 99 -62"
                fill={i ? mist : red}
                stroke={ink}
                strokeWidth="9"
              />
              <ellipse cy="-62" rx="99" ry="23" fill={ink} stroke={paper} strokeWidth="7" />
              <g opacity={i ? 0.76 * (1 - ease(p, 0.15, 0.69)) : 0.72} transform={tr(0, -p * 65)}>
                {rows(2, (j) => (
                  <path
                    key={j}
                    transform={tr(j * 34, 0)}
                    d={`M-25 -103C${91 - q * 115} -180 -99 -199 -10 -289`}
                    fill="none"
                    stroke={paper}
                    strokeWidth="10"
                  />
                ))}
              </g>
            </g>
          ))}
        </>
      );
    case "bridge":
      return (
        <>
          <Field color={dusk} />
          <Sun x={456} y={324} r={164} />
          <g transform={tr(0, 213)}>
            <Hills p={q} />
          </g>
          <path d="M0 467L168 574L212 1213H0ZM720 409L591 510L532 1280H720Z" fill={ink} />
          <Trace d="M104 573Q389 779 661 494" p={p * 1.29} w={22} color={gold} />
          <Trace d="M104 461Q389 705 661 383" p={(p - 0.1) * 1.3} w={6} color={paper} />
          {rows(14, (i) => {
            const u = i / 13;
            return (
              <path
                key={i}
                d={`M${104 + u * 557} ${461 + 488 * u - 566 * u * u}v${112 - 76 * u + 75 * u * u}`}
                opacity={ease(p, 0.05 + i * 0.055, 0.18 + i * 0.055)}
                stroke={paper}
                strokeWidth="4"
              />
            );
          })}
          <g transform={tr(98, 498, 0.74)}>
            <Back />
          </g>
        </>
      );
    default:
      return (
        <>
          <Field color={gold} />
          <Field color={dots} />
          <path d="M-20 0H720V689L0 894Z" fill={paper} />
          {[-1, 1].map((i) => (
            <g
              key={i}
              transform={tr(351 - i * (81 + 152 * ease(p, 0, 0.42)), 705, i * 1.72, 0, 1.72)}
            >
              <Profile skin={i === 1 ? red : jade} accent={wine} />
            </g>
          ))}
          <g transform={tr(345, 301, 1, -5)}>
            <Type x={-5} y={0} size={76} roman>
              Bạn có từng
            </Type>
            <Type x={0} y={98} size={83} roman>
              muốn trở
            </Type>
            <Type x={-5} y={211} size={102} fill={red}>
              thành họ?
            </Type>
            <Trace d="M-200 241Q0 209 194 239" p={p * 2} w={9} />
          </g>
          <g opacity={ease(p, 0.36, 0.56)} transform={tr(348, 863, 1, -3)}>
            <path d="M-289 -83H284L277 31H-296Z" fill={ink} />
            <Type x={0} y={-34} size={35} fill={paper}>
              Viết một câu trả lời ngắn gọn
            </Type>
            <Type x={0} y={8} size={35} fill={paper}>
              dưới phần bình luận.
            </Type>
          </g>
        </>
      );
  }
}
