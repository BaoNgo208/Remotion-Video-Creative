import {
  Back,
  Field,
  Sun,
  Rain,
  Trace,
  Type,
  Houses,
  dusk,
  dots,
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

export function City({ id, p, t }: Shot) {
  const q = ease(p);
  switch (id) {
    case "avenue":
      return (
        <>
          <Field color={dusk} />
          <Sun x={375} y={202 + 148 * p} r={145} />
          <g transform={tr(0, 993 + p * 100)}>
            <Houses seed={9} color={jade} />
          </g>
          {[-1, 1].map((n, i) => (
            <g key={i} transform={tr(360, 0, n, 0, 1)}>
              {rows(3, (j) => (
                <g
                  key={j}
                  transform={tr(
                    76 + j * 76,
                    484 - j * 276 + p * 160 * (1 + j) + i * 93,
                    1,
                    -10 - j * 2,
                  )}
                >
                  <path d="M0 0L410 -175V1600H0Z" fill={ink} stroke={mist} strokeWidth="6" />
                  <g transform="skewY(-22)">
                    <rect
                      x="18"
                      width="330"
                      height="1410"
                      fill="url(#lights)"
                      opacity={0.24 + j * 0.12}
                    />
                    {rows(7, (k) => (
                      <rect key={k} x={k * 48 + 7} width="14" height="1430" fill={ink} />
                    ))}
                  </g>
                </g>
              ))}
            </g>
          ))}
          <path
            d="M-40 198Q342 519 816 181M-70 194Q317 539 752 261"
            stroke={ink}
            strokeWidth="5"
            fill="none"
          />
          <Rain t={t} />
        </>
      );
    case "crush":
      return (
        <>
          <Field color={gold} />
          <Field color={dots} />
          {[-1, 1].map((n) => (
            <g key={n} transform={tr(360, 600, n, 0, 1)}>
              <path
                d={`M${317 - q * 229} -680H410V610H56Z`}
                fill={jade}
                stroke={ink}
                strokeWidth="23"
              />
              {rows(8, (i) => (
                <path
                  key={i}
                  d={`M${379 - q * 176} -630L${85 + i * 51} 365`}
                  stroke={ink}
                  strokeWidth="12"
                />
              ))}
            </g>
          ))}
          {rows(3, (i) => (
            <g key={i} transform={tr(0, 618 + i * 139)}>
              {rows(7, (j) => (
                <g
                  key={j}
                  transform={tr(
                    j * 137 - 74 + rand(i + j) * 40,
                    rand(i * 9 + j) * 61,
                    1.26 + i * 0.58,
                  )}
                >
                  <Back style={j + i} color={i === 0 ? jade : ink} rim={i === 0 ? ink : red} />
                </g>
              ))}
            </g>
          ))}
          <Rain t={t} />
        </>
      );
    case "grid":
      return (
        <>
          <Field color={wine} />
          <Sun x={435 - p * 39} y={383 + p * 64} r={270} />
          <g transform={tr(27 - p * 34, 789)}>
            <Houses seed={17} color={jade} />
          </g>
          <g transform={tr(-p * 117, 1027, 1.43)}>
            <Houses seed={4} lit={0.98 - q * 0.84} />
          </g>
          <path d={`M-60 0H${-110 + q * 972}l-187 1280H-60Z`} fill={ink} opacity=".57" />
          <g transform={tr(190 - p * 180, 1189, 1.64)}>
            <Houses seed={10} lit={0.2} />
          </g>
          <Rain t={t} />
        </>
      );
    case "fall":
      return (
        <>
          <Field color={ink} />
          {rows(9, (i) => {
            const z = (i + q * 2) % 9;
            return (
              <g key={i} transform={tr(344, 530, Math.pow(1.34, z), -19)}>
                <rect
                  x="-48"
                  y="-63"
                  width="96"
                  height="126"
                  fill="none"
                  stroke={i % 2 ? jade : wine}
                  strokeWidth="8"
                />
                <path
                  d="M-39 -60H38M-39 61H38"
                  stroke={paper}
                  opacity=".5"
                  strokeWidth="3"
                  strokeDasharray="5 3"
                />
              </g>
            );
          })}
          <g
            transform={tr(367 + Math.sin(7 * p) * 96, 282 + q * 245, 1.75 - 1.69 * q, 16 - 174 * q)}
          >
            <path d="M-109 -89Q-24 -118 77 -75L103 86Q-11 28 -79 99Z" fill={paper} />
            <path d="M-105 -85L55 54L-52 68Z" fill={hatch} />
          </g>
        </>
      );
    case "burn":
      return (
        <>
          <Field color={paper} />
          <g transform={tr(-162, 161, 1, -9)}>
            <rect width="990" height="1330" fill="url(#news)" opacity=".81" />
            <rect y="213" width="931" height="173" fill={ink} />
            <Type x={435} y={333} size={95} fill={paper}>
              THẤT BẠI
            </Type>
          </g>
          {rows(3, (i) => (
            <path
              key={i}
              transform={tr(246, 584, Math.max(0, 0.13 + 1.94 * q - i * 0.1), -7 * p)}
              d={
                rows(59, (j) => {
                  const a = (j / 59) * Math.PI * 2,
                    r = 342 + rand(j) * 76;
                  return `${j ? "L" : "M"}${Math.cos(a) * r} ${Math.sin(a) * r}`;
                }).join("") + "Z"
              }
              fill={[gold, red, ink][i]}
            />
          ))}
          {rows(25, (i) => (
            <path
              key={i}
              transform={tr(
                242 + (rand(i) - 0.5) * 860 * q,
                571 - rand(i + 52) * 716 * p,
                rand(i) + 0.4,
                i * 43,
              )}
              d="M0 0L6 -36L11 6Z"
              fill={gold}
            />
          ))}
        </>
      );
    case "windows":
      return (
        <>
          <Field color={jade} />
          <Field color={hatch} />
          <g transform={tr(363, 495, 1 + q * 0.4, -5 + q * 5)}>
            {rows(25, (i) => {
              const lit = i === 12 ? 1 : 1 - ease(p, rand(i) * 0.64, 0.22 + rand(i) * 0.64);
              return (
                <g key={i} transform={tr(((i % 5) - 2) * 192, (Math.floor(i / 5) - 2) * 244)}>
                  <rect x="-82" y="-109" width="164" height="217" fill={ink} />
                  <g opacity={lit}>
                    <rect x="-72" y="-96" width="143" height="191" fill={i === 12 ? gold : paper} />
                    <g transform={tr((rand(i) - 0.5) * 57, 26, 1.1, rand(i) * 14 - 7)}>
                      <Back style={i} rim={wine} />
                    </g>
                    <path d="M-74 -42H73M-35 -96V97" stroke={ink} strokeWidth="10" />
                  </g>
                  <path d="M-94 99H94" stroke={mist} strokeWidth="9" />
                </g>
              );
            })}
          </g>
          <Rain t={t} />
        </>
      );
    case "stage":
      return (
        <>
          <Field color={ink} />
          <ellipse cx="344" cy="791" rx={308 - 146 * q} ry="61" fill={gold} />
          <path d={`M265 0H395L${652 - 146 * q} 791H${36 + 146 * q}Z`} fill={paper} opacity=".38" />
          {[-1, 1].map((n) => (
            <g key={n} transform={tr(360 + n * q * 90, 0, n, 0, 1)}>
              <path d="M17 0Q129 380 258 533Q130 704 165 1149H521V0Z" fill={wine} />
              {rows(5, (i) => (
                <path
                  key={i}
                  d={`M${48 + i * 70} 0Q${93 + i * 70} 261 ${260 + i * 27} 529Q${164 + i * 43} 729 ${190 + i * 64} 1112`}
                  stroke={red}
                  strokeWidth="18"
                  fill="none"
                />
              ))}
            </g>
          ))}
          <g transform={tr(345, 653, 1, -3)}>
            <path
              d="M-96 138L-86 -159H57L69 138M-92 0H112L117 133M-74 0L-89 138"
              fill="none"
              stroke={ink}
              strokeWidth="19"
            />
            <path
              d="M-98 -160H61V-63H-98ZM-95 -10L55 -25L123 9H-96Z"
              fill={wine}
              stroke={ink}
              strokeWidth="8"
            />
          </g>
        </>
      );
    case "rings":
      return (
        <>
          <Field color={red} />
          <Field color={hatch} />
          <path d="M-20 307L472 41L820 796L157 1146Z" fill={paper} />
          <g transform={tr(335, 536, 1, -21)}>
            {[0, 1].map((i) => (
              <g key={i} transform={tr(-135 + i * 271, i * 57, 1, 8 - i * 17)}>
                <ellipse cy="64" rx="141" ry="82" fill={wine} opacity=".48" />
                {rows(5, (j) => (
                  <ellipse
                    key={j}
                    cy={36 - j * 9}
                    rx="128"
                    ry="74"
                    fill="none"
                    stroke={[ink, wine, gold, ink, gold][j]}
                    strokeWidth="19"
                  />
                ))}
                <path d="M-117 28Q-99 61 -44 69" stroke={paper} strokeWidth="8" fill="none" />
              </g>
            ))}
          </g>
          <path
            transform={tr(334 * q, 0)}
            d="M-410 0H-104L276 1300H-410Z"
            opacity=".85"
            fill={ink}
          />
        </>
      );
    case "strings":
      return (
        <>
          <Field color={gold} />
          <Field color={dots} />
          <g transform={tr(346 + 80 * q, 565 - q * 72, 1.27, -9 + 31 * q)}>
            <ellipse cy="377" rx="138" ry="17" fill={wine} />
            <path
              fill={ink}
              d="M-59 -68L43 -70L87 129H31L36 282H4L-16 133L-39 282H-68L-66 125H-97Z"
            />
            <circle cy="-120" r="47" fill={ink} />
            <path
              d="M-43 -54L-125 21L-194 -100M36 -53L122 4L189 -130"
              fill="none"
              stroke={ink}
              strokeWidth="34"
              strokeLinejoin="round"
            />
            <path
              d="M-195 -94L-411 -827M187 -130L147 -811M0 -146L-86 -777"
              stroke={red}
              strokeWidth="6"
              fill="none"
            />
            <path d="M-56 -66L50 107L-76 106Z" fill={jade} />
          </g>
        </>
      );
    case "shaft":
      return (
        <>
          <Field color={ink} />
          <g transform={tr(334, 515, 1.86 - q * 1.14, 8 - 8 * q)}>
            {rows(10, (i) => (
              <g key={i} transform={tr(0, 0, Math.pow(1.36, 9 - i))}>
                <path
                  d="M-61 97V-24A61 61 0 0 1 61 -24V97Z"
                  fill={i === 9 ? paper : i % 2 ? jade : ink}
                  stroke={i === 9 ? gold : mist}
                  strokeWidth="1.3"
                />
                <path d="M-62 97V-36L-36 -63L-4 -84L-49 -20V82L48 70L64 99Z" fill={hatch} />
              </g>
            ))}
            <path d="M-33 96L-413 1004H458L34 96Z" fill={paper} opacity=".12" />
          </g>
        </>
      );
    case "shadow":
      return (
        <>
          <Field color={paper} />
          <Field color={dots} />
          <path fill={gold} d="M222 145H489V724L709 1240H0L222 724Z" />
          <g transform={tr(347, 485, 1.23)}>
            <path d="M-47 59H50L36 194L8 194L-1 95L-14 194H-42Z" fill={ink} />
            <Back />
          </g>
          <path d={`M289 712H396L${507 + 566 * q} 1301H${113 - 740 * q}Z`} fill={ink} />
        </>
      );
    default:
      return (
        <>
          <Field color={dusk} />
          <Rain t={t} />
          <Sun x={361} y={626} r={176 + q * 156} />
          <g transform={tr(356, 501)}>
            <path d="M0 -220V405" stroke={ink} strokeWidth="14" />
            <g transform={tr(0, 0, 0.21 + q * 0.79, 0, 1)}>
              <path
                d="M-349 2Q-303 -177 0 -196Q294 -184 349 2Q242 -70 182 7Q100 -62 0 8Q-96 -56 -180 7Q-252 -64 -349 2"
                fill={red}
                stroke={ink}
                strokeWidth="10"
              />
              <path d="M-182 0Q-142 -138 0 -196Q154 -121 182 1L0 -36Z" fill={wine} />
            </g>
            <g transform={tr(-102, 239, 2.42)}>
              <Back style={1} />
            </g>
            <g transform={tr(103, 189, 2.81)}>
              <Back />
            </g>
          </g>
          <Trace d="M-7 921L730 921" p={p * 2} color={mist} />
        </>
      );
  }
}
