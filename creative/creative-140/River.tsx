import {
  type Beat,
  at,
  Back,
  Bowl,
  Bust,
  ease,
  Flower,
  Fritter,
  gold,
  ink,
  Line,
  red,
  series,
  sin,
  skin,
  Vapor,
  Water,
  white,
} from "./ink";

function Vendor({ x, y, t }: { x: number; y: number; t: number }) {
  return (
    <g transform={at(x, y + 5 * sin(t * 2), 0.89)}>
      <ellipse cy="36" rx="247" ry="27" fill="#145461" opacity=".5" />
      <g transform={at(97, -174, 0.48)}>
        <Bust tilt={-8} />
        <path
          d="M-203 -32L0 -207L209 -34Q-12 16 -203 -32"
          fill="#f0af59"
          stroke="#944537"
          strokeWidth="8"
        />
        <Line d="M-160 -41L0 -176L163 -39M-91 -38L0 -176L77 -36" c="#ffde80" w={9} />
      </g>
      {series(3).map((i) => (
        <g key={i} transform={at(-158 + 87 * i, -54)}>
          {series(8).map((j) => (
            <circle
              key={j}
              cx={(j % 3) * 24 - 24}
              cy={-Math.floor(j / 3) * 24}
              r="18"
              fill={[gold, red, "#85be5d"][i]}
              stroke="#763e2f"
              strokeWidth="2"
            />
          ))}
          <path d="M-55 -5Q0 98 55 -5" fill="#e18b3c" />
        </g>
      ))}
      <path
        d="M-285 -99Q-32 -28 261 -80L183 20Q18 56 -202 6Z"
        fill="url(#wood)"
        stroke="#552d36"
        strokeWidth="7"
      />
      <Line d="M-263 -77Q-14 -11 237 -63" c={gold} w={8} />
      <g transform={at(97, -75, 1, 36 + sin(t * 1.6) * 13)}>
        <Line d="M0 -137V164" c="#663933" w={12} />
        <path d="M-7 97Q-29 122 -23 189H22Q26 130 6 97" fill="#9c5335" />
        <circle cy="-14" r="16" fill={skin} />
      </g>
      <Line d="M-274 17L-152 24M-98 46L13 44M144 25L222 21" c={white} w={5} />
    </g>
  );
}
export function School({ t, dry = false, p = 0 }: { t: number; dry?: boolean; p?: number }) {
  const lost = ease(p, 0, 0.55);
  return (
    <>
      <Back c="url(#sky)" />
      <circle cx="550" cy="222" r="116" fill="#fff3bd" />
      <path d="M-20 354Q120 256 265 333T720 245V657H0" fill="#74b189" />
      <g transform="translate(-40 366) skewY(-4)">
        <path d="M-33 0H867V370H-33Z" fill="url(#wall)" />
        {[0, 147].map((y) => (
          <g key={y} transform={at(0, y)}>
            {series(8).map((i) => (
              <g transform={at(104 * i, 0)} key={i}>
                <path d="M13 139V63Q15 16 53 16Q92 16 92 64V139Z" fill="#985039" />
                <rect x="25" y="59" width="55" height="77" fill="#286362" />
                <Line d="M52 65V133M25 94H80" c="#8ba478" />
                <path d="M2 112H106V144H2" fill="#ffdb85" />
                <Line
                  d="M14 118V139M32 118V139M50 118V139M68 118V139M86 118V139"
                  c="#ad7041"
                  w={7}
                />
              </g>
            ))}
            <path d="M0 -2H850V9H0" fill="#b24a31" />
          </g>
        ))}
        <path d="M-20 2L68 -67H792L890 2" fill="#b64735" />
        <Line d="M3 -2H867M37 -19H835M54 -37H824" c="#f17b42" w={7} />
      </g>
      <Line d="M411 748V172" w={7} />
      <path
        d={`M411 185Q464 ${166 + 9 * sin(4 * t)} 507 193T601 190L595 287Q540 304 488 280T411 284Z`}
        fill="#dc3328"
      />
      <path d="M496 206l9 22h25l-20 15 7 23-21-14-21 14 8-23-21-15h26Z" fill="#ffdf49" />
      <path
        d="M0 803Q109 624 37 377L0 331V193L84 321Q91 235 208 123Q99 317 150 372Q200 225 358 229Q191 301 179 442Q217 560 138 815"
        fill="#543840"
      />
      <path d="M50 766Q134 583 102 416Q175 574 106 754" fill="#a8613d" />
      {series(32).map((i) => (
        <g
          key={i}
          transform={at(
            ((i * 97) % 850) - 75,
            20 + 175 * sin(i * 7) + Math.max(0, 130 - i * 4),
            1,
            6 * sin(t + i),
          )}
        >
          <ellipse
            rx={98 - (i % 3) * 13}
            ry="87"
            fill={["#195957", "#24755d", "#50994c", "#88ac48"][i % 4]}
          />
          <g transform="translate(67 60)">
            <Flower size={0.9} />
            <g transform="translate(-41 20)">
              <Flower size={0.61} c="#ff802e" />
            </g>
          </g>
        </g>
      ))}
      <path d="M0 700L720 670V1280H0" fill="#ecb66b" />
      {series(8).map((i) => (
        <Line
          key={i}
          d={`M${90 * i} 689L${320 * i - 900} 1300M0 ${700 + i * i * 13}h720`}
          c="#ab7754"
          w={3}
        />
      ))}
      <path d="M0 758L457 779L200 805L640 928L0 879" fill="#744858" opacity=".31" />
      <g opacity={dry ? 0.36 * (1 - lost) : 1}>
        <g transform="translate(0 680) scale(1 .71)">
          <Water t={t} />
        </g>
        <Vendor x={550 - 315 * p} y={768} t={t} />
      </g>
      {series(8).map((i) => (
        <g
          key={i}
          transform={at(
            (i * 113 + 52 * sin(t + i)) % 740,
            (t * 95 + i * 231) % 1090,
            0.23,
            t * 65 + i * 57,
          )}
        >
          <Flower c="#ff572a" />
        </g>
      ))}
    </>
  );
}

function Reflection({ p, t, clear }: { p: number; t: number; clear: boolean }) {
  const wave = clear ? 1 - ease(p, 0, 0.8) : ease(p, 0.23, 0.72);
  return (
    <>
      <Water t={t} />
      <defs>
        <g id="image">
          <g transform="translate(370 585) scale(1.57 -1.57)">
            <Bust elder />
            {!clear ? <ellipse rx="145" ry="170" fill="#146771" /> : null}
          </g>
        </g>
      </defs>
      <g opacity={0.74 - 0.36 * wave}>
        {series(25).map((i) => (
          <svg
            key={i}
            x="0"
            y={i * 40}
            width="720"
            height="40.4"
            viewBox={`0 ${i * 40} 720 40.4`}
            overflow="hidden"
          >
            <use href="#image" x={(6 + wave * 120) * sin(i * 0.96 - t * 5)} />
          </svg>
        ))}
      </g>
      {series(4).map((i) => {
        const u = ease(p, 0.18 + i * 0.07, 0.74 + i * 0.08);
        return (
          <ellipse
            key={i}
            cx="351"
            cy="563"
            rx={565 * u}
            ry={218 * u}
            fill="none"
            stroke={white}
            opacity={sin(u * Math.PI)}
            strokeWidth={9 - 6 * u}
          />
        );
      })}
      {clear ? (
        <>
          <path d="M0 0H720V1280H0" fill="#ffb648" opacity=".19" />
          <g transform={at(305 + 92 * p, 702 - 50 * p, 1.35, 32 * p)}>
            <Flower />
          </g>
        </>
      ) : null}
    </>
  );
}
function Carry({ t, p, close }: { t: number; p: number; close: boolean }) {
  return (
    <>
      {close ? <School t={t} p={p} /> : <Water t={t} />}
      <g transform={at(360, 0, 1, 1.6 * sin(t * 2))}>
        <path
          d="M-465 1365L-235 620Q-28 535 239 613L453 1317"
          fill="url(#grain)"
          stroke="#582d30"
          strokeWidth="18"
        />
        <Line d="M-441 1274L-225 615M226 610L420 1280" c="#ffce77" w={14} />
        {!close ? <path d="M-362 -22H229L149 143Q-140 119 -390 361Z" fill="url(#silk)" /> : null}
        {[-1, 1].map((d) => (
          <g
            key={d}
            transform={at(
              d * 169,
              (close ? 762 : 633) +
                16 * sin(2.45 * t + d) +
                d * 38 +
                (close && d === 1 ? 300 * (1 - ease(p, 0.03, 0.64)) : 0),
              0.89,
              d * 3,
            )}
          >
            <g transform={`scale(${d} 1)`}>
              <path
                d="M225 710L33 271Q-65 141 -75 115Q-79 91 -32 97L140 26Q165 -3 181 18Q201 61 176 138L362 525Z"
                fill={skin}
                stroke="#a35144"
                strokeWidth="5"
              />
              <path d="M84 175L205 123L350 417L203 474" fill="#247e7d" />
            </g>
            <Bowl t={t + (d + 1) * 0.4} />
            <g transform={`scale(${d} 1)`}>
              <path d="M170 104Q202 30 173 8Q143 -14 141 18L146 60" fill={skin} />
              <ellipse cx="163" cy="23" rx="10" ry="15" fill="#ffdab1" />
            </g>
          </g>
        ))}
      </g>
    </>
  );
}

function Hands({ p, t }: { p: number; t: number }) {
  const split = ease(p, 0.11, 0.31),
    reach = ease(p, 0.3, 0.56),
    drop = ease(p, 0.53, 0.67),
    back = ease(p, 0.56, 0.87);
  return (
    <>
      <Water t={t} />
      <path d="M56 -40H675L833 1320H-83" fill="url(#grain)" />
      <path d="M75 -40H637L680 364L33 389Z" fill="url(#silk)" />
      <g transform="translate(353 780) scale(1.48)">
        <Bowl t={t} steam={false} />
      </g>
      {[-1, 1].map((d) => {
        const offer = d === 1;
        const x = 360 + d * (82 * split + (offer ? -71 * reach + 135 * back : 38 * reach));
        const y = 439 + 23 * sin(p * 12) + (offer ? 153 * reach - 117 * back : -49 * reach);
        return (
          <g key={d}>
            <g transform={`translate(${x} ${y}) scale(${d} 1)`}>
              <path d="M58 -23L113 -202L260 -132L172 6Z" fill="url(#silk)" />
              <path d="M54 6Q5 -58 66 -82L113 -98L198 -46Q189 21 132 26L74 35Z" fill="#d47953" />
              <g
                transform={
                  offer
                    ? at(-135 * back, 184 * drop + 117 * back, 1, 9 * split + 11 * drop)
                    : at(0, 0, 1, 11 * split)
                }
              >
                <Fritter />
              </g>
              <g transform={at(0, -21 * back)}>
                <path
                  d="M184 -37Q150 49 93 43Q45 47 45 19Q45 -1 69 -4L99 -15Q24 -8 30 -39Q38 -64 95 -70L125 -76"
                  fill={skin}
                  stroke="#ab5746"
                  strokeWidth="4"
                />
                <Line d="M113 9L70 25M127 22L98 40M67 -35L44 -34" c="#bb6651" w={4} />
              </g>
            </g>
          </g>
        );
      })}
      <Vapor t={t} x={310} y={768} s={1.1} />
    </>
  );
}
function Street({ p, t }: { p: number; t: number }) {
  return (
    <>
      <Back c="url(#sky)" />
      <circle cx="495" cy="449" r="176" fill="#fff3b4" />
      <g transform={at(-45 * p, 0)}>
        {series(6).map((i) => (
          <g key={i} transform={at(i * 155 - 50, 229 + (i % 3) * 100)}>
            <rect width="161" height="535" fill={["#b75b44", "#d79b4f", "#4d9984"][i % 3]} />
            <path d="M-5 10L75 -76L169 10" fill="#933c33" />
            <rect x="28" y="89" width="80" height="167" fill={ink} />
            <Line d="M0 290H156M69 93V256" c="#ffd277" w={11} />
          </g>
        ))}
        <Line d="M0 77Q300 340 850 188M0 75Q400 388 850 206" w={6} />
      </g>
      <path d="M0 719L720 694V1280H0Z" fill="#789d93" />
      <path d="M263 740L720 718L559 749L678 784L214 827L453 773" fill="#fed790" />
      <g transform={at(-172 * p, 0)}>
        <path d="M-10 -42H661L920 213H-22" fill="#c73536" />
        {series(6).map((i) => (
          <path key={i} d={`M${i * 133} -8h50l98 221h-98Z`} fill={white} />
        ))}
        <Line d="M183 200V932" c="#563434" w={21} />
        <path d="M0 721H650V1020H0" fill="#9b473a" />
        <rect y="701" width="680" height="42" fill="#f5ac57" />
        <path
          d="M232 449L266 692Q395 744 547 684L570 449"
          fill="url(#china)"
          stroke={ink}
          strokeWidth="6"
        />
        <ellipse
          cx="401"
          cy="447"
          rx="170"
          ry="55"
          fill="#c74326"
          stroke={white}
          strokeWidth="18"
        />
        <Line d="M472 439L593 292" w={14} />
        <Vapor x={387} y={438} t={t} s={1.35} />
      </g>
      <g transform={at(570 - 396 * p, 917, 1.25)}>
        <path d="M-145 320L-115 0H118L150 320H93L61 105H-63L-92 320" fill="#cb302a" />
        <ellipse rx="134" ry="42" fill={red} />
      </g>
    </>
  );
}
export function River({ id, p, t }: Beat) {
  switch (id) {
    case "market":
    case "yard":
      return <School t={t} p={p} dry={id === "yard"} />;
    case "pov":
    case "carry":
      return <Carry t={t} p={p} close={id === "carry"} />;
    case "echo":
    case "after":
      return <Reflection t={t} p={p} clear={id === "after"} />;
    case "cuff":
      return (
        <>
          <Water t={t} />
          <path d="M-20 470L788 191V331L-38 632" fill="url(#wood)" />
          <g transform={at(-325 * ease(p, 0.16, 0.91), -216 * ease(p, 0.16, 0.91))}>
            <path d="M0 0H316L497 402L199 579L0 329" fill="url(#silk)" />
            <path d="M208 570L499 403L520 437L235 615" fill="#f69862" />
          </g>
          <g opacity={ease(p, 0.71, 1)}>
            <Back c={white} />
          </g>
        </>
      );
    case "street":
      return <Street t={t} p={p} />;
    case "sizzle":
      return (
        <>
          <Back c={ink} />
          <g transform={at(375, 659, 1.03 + ease(p) * 0.29)}>
            <ellipse rx="480" ry="417" fill="url(#soup)" stroke="url(#china)" strokeWidth="32" />
            {series(48).map((i) => (
              <g
                key={i}
                transform={at(
                  341 * sin(i * 78) * sin(i),
                  304 * sin(6 * i),
                  0.8 + (i % 3) * 0.3,
                  i * 65 + t * 9,
                )}
              >
                <Line d="M-24 -10Q-20 25 28 5" c={i % 2 ? "#8d3c23" : "#ffce66"} w={12} />
                <circle
                  r={20 * ((t + i * 0.31) % 1)}
                  fill="none"
                  stroke="#ffe692"
                  strokeWidth="3"
                  opacity={1 - ((t + i * 0.31) % 1)}
                />
              </g>
            ))}
          </g>
          <g opacity={ease(p, 0.54, 0.96)}>
            <Back c="url(#silk)" />
          </g>
          <Vapor t={t} x={342} y={820} s={2.8} />
        </>
      );
    case "grandmother":
      return (
        <>
          <School t={t} p={0.19} />
          <g transform={at(355, 439 + 8 * ease(p), 1.69)}>
            <Bust elder tilt={-6 + 11 * ease(p, 0.1, 0.86)} />
          </g>
          <g opacity={1 - ease(p, 0, 0.32)}>
            <Vapor t={t} x={285} y={815} s={2.9} />
          </g>
        </>
      );
    case "share":
      return <Hands t={t} p={p} />;
    default: {
      const detail = id === "clue";
      return (
        <>
          <Back c="url(#dawn)" />
          <path d="M0 0H210V598H0M540 0H720V640H540" fill="#347672" />
          <circle cx="412" cy="295" r="103" fill="#fff6c6" />
          <Line d="M0 125Q421 341 720 37M0 175Q420 341 720 85" w={6} />
          <g transform={detail ? at(-426 + 130 * p, -903 + 129 * p, 2.27 - 0.34 * p) : at(0, 0)}>
            <path d="M0 578L720 463V1280H0" fill="url(#grain)" />
            <path
              d={`M${-150 + 160 * p} 602L297 533L768 1000L720 1280H549Z`}
              fill="#ffcf67"
              opacity=".31"
            />
            <ellipse cx="367" cy="824" rx="297" ry="92" fill="#63343a" opacity=".58" />
            <Line d="M88 951L696 834M99 964L705 855" c="#632a28" w={14} />
            <g transform={at(350, 633, 1.55)}>
              <Bowl t={t} steam={false} />
              <g transform={at(45, 38, 1.33, -29)}>
                <Fritter />
              </g>
              <g transform="translate(0 110) scale(1 .71)">
                <Flower c={red} size={0.72} />
              </g>
            </g>
            <Vapor t={t} x={311} y={624} s={1.07} />
          </g>
        </>
      );
    }
  }
}
