import {
  type Beat,
  at,
  Back,
  Bust,
  ease,
  Flower,
  gold,
  green,
  ink,
  Line,
  red,
  series,
  sin,
  skin,
  white,
} from "./ink";
import { School } from "./River";

function Tap({ p }: { p: number }) {
  const d = ease(p, 0.28, 0.62),
    wave = ease(p, 0.61, 0.99);
  return (
    <g>
      <path
        d="M-80 365H203Q316 364 316 505V581H405V476Q405 285 205 283H-80Z"
        fill="#5f8696"
        stroke={ink}
        strokeWidth="7"
      />
      <Line d="M-20 306H201Q374 310 374 475V518" c="#eafdff" w={23} />
      <Line d="M313 556H408" c={ink} w={9} />
      <path
        d="M-14 0Q-14 -11 0 -32Q19 -4 13 6Q-1 25 -14 0"
        fill="#3ba7b2"
        transform={at(359, 611 + 235 * d, 1 - wave)}
      />
      <ellipse
        cx="360"
        cy="849"
        rx={wave * 215}
        ry={wave * 38}
        fill="none"
        stroke="#43869c"
        strokeWidth="6"
        opacity={1 - wave}
      />
    </g>
  );
}
function Brush({ x, y, r = 0 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={at(x, y, 1, r)}>
      <path
        d="M-67 -8H39Q129 -5 214 -26L500 -30Q549 0 498 24L213 11L53 21H-67Q-88 6 -67 -8"
        fill={red}
      />
      <Line d="M221 -6H460" c="#ffac79" w={10} />
      {series(11).map((i) => (
        <rect
          key={i}
          x={i * 10 - 65}
          y={-60 + 4 * sin(i * 0.67)}
          width="11"
          height="52"
          rx="4"
          fill={i % 4 ? "#fffef2" : "#649cba"}
        />
      ))}
    </g>
  );
}
function Tube({ p }: { p: number }) {
  const retreat = ease(p, 0.43, 0.87),
    press = ease(p, 0.07, 0.42);
  return (
    <g>
      <Brush x={313} y={728} r={3} />
      <path
        d={`M254 668Q277 ${670 - 72 * press} 317 ${667 - 40 * press}T359 646L362 667Z`}
        fill="#28adac"
        opacity={ease(p, 0, 0.18)}
      />
      <g transform={at(292 + 45 * press - 490 * retreat, 639 - 197 * retreat, 1, -34)}>
        <rect x="-28" y="-69" width="56" height="61" fill="#528fa3" />
        <path
          d="M-73 -421H68L79 -97L31 -44H-33L-80 -97Z"
          fill="url(#china)"
          stroke={ink}
          strokeWidth="5"
        />
        <path d="M-79 -102L74 -242V-124L-22 -54H-36Z" fill="#10968d" />
        <path d="M-75 -173L69 -296L74 -248L-78 -115Z" fill={red} />
        <path
          d="M-581 -381L-130 -360Q-81 -386 -24 -367L71 -330Q117 -303 80 -268L54 -238Q-5 -259 -87 -255L-66 -213Q-27 -227 9 -184Q24 -144 -25 -141L-88 -141L-160 -167L-600 -144"
          fill={skin}
          stroke="#9e5449"
          strokeWidth="5"
        />
        <path
          d={`M-130 -256Q-92 -297 ${21 + press * 20} -256Q63 -211 18 -203L-93 -196`}
          fill={skin}
          stroke="#b35145"
          strokeWidth="4"
        />
        <Line d="M43 -307L-31 -333M-80 -179L-40 -185" c="#c3634c" w={4} />
      </g>
    </g>
  );
}
function Tiles() {
  return (
    <>
      <Back c="url(#tile)" />
      <Back c="url(#tiles)" />
      <path d="M0 309L526 0H720V243L0 741" fill="#fffdf2" opacity=".48" />
    </>
  );
}
export function Morning({ id, p, t }: Beat) {
  const blink = sin(Math.PI * ease(p, 0.35, 0.45));
  if (id === "mirror" || id === "look") {
    const closer = id === "look";
    return (
      <>
        <Tiles />
        <defs>
          <clipPath id="mirror">
            <rect x="88" y="114" width="549" height="707" rx="241" />
          </clipPath>
        </defs>
        <g transform={closer ? at(-221, -297, 1.65) : undefined}>
          <rect x="72" y="110" width="586" height="743" rx="260" fill="#397080" />
          <rect x="78" y="100" width="569" height="731" rx="250" fill={white} />
          <g clipPath="url(#mirror)">
            <Back c="url(#tile)" />
            <g transform={at(330, 505, 1.27)}>
              <Bust blink={blink} gaze={-6 * ease(p, 0.23, 0.79)} tilt={6 * ease(p)} />
            </g>
            {!closer ? (
              <g opacity={0.82 * (1 - ease(p, 0.01, 0.77))}>
                <School t={t} p={p} />
              </g>
            ) : (
              <g transform={at(499, 578 - 60 * p, 1.05, 32 * p)} opacity={1 - ease(p, 0.07, 0.84)}>
                <Flower />
              </g>
            )}
            <path
              d="M0 370L546 18H678L0 530M0 566L697 103V147L0 601M0 978L676 485V611L199 1043"
              fill="white"
              opacity=".24"
            />
            {series(16).map((i) => (
              <ellipse
                key={i}
                cx={106 + ((i * 241) % 509)}
                cy={169 + ((i * 122) % 560) + p * (i % 4) * 40}
                rx={4 + (i % 4)}
                ry={8 + (i % 6)}
                fill={white}
                opacity=".65"
              />
            ))}
          </g>
          <path d="M0 861H720V1280H0" fill="url(#china)" />
          <ellipse cx="357" cy="966" rx="327" ry="113" fill="#73a9b7" />
          <g transform="translate(-61 512) scale(.55)">
            <Tap p={0} />
          </g>
          <Brush x={504} y={606} r={77} />
          <path d="M460 739H627L601 928Q545 957 482 928Z" fill="#e76846" />
          <Line d="M476 765H609" c={gold} w={10} />
        </g>
      </>
    );
  }
  if (id === "drain") {
    return (
      <>
        <Back c="url(#tile)" />
        <ellipse
          cx="336"
          cy="607"
          rx="438"
          ry="515"
          fill="url(#china)"
          stroke={white}
          strokeWidth="53"
        />
        <g transform={at(333, 626, 1 + 0.34 * p)}>
          <circle r="99" fill={ink} stroke="#6b9da8" strokeWidth="22" />
          {series(5).map((i) => (
            <g key={i} transform={at(0, 0, 1, i * 36)}>
              <Line d="M-86 0H86" c="#8cb3b9" w={9} />
            </g>
          ))}
          {series(7).map((i) => {
            const u = ease(p, i * 0.051, 0.59 + i * 0.063);
            return (
              <g key={i} transform={at(0, 0, 1 - u, i * 51 + 295 * u)}>
                <Line
                  d="M339 -38Q345 167 188 222T-43 185"
                  c={i % 2 ? green : "#59c6c5"}
                  w={14}
                  o={0.5}
                />
                <g transform={at(290, 138, 0.61)}>
                  <Flower c={i % 3 ? red : gold} />
                </g>
              </g>
            );
          })}
        </g>
      </>
    );
  }
  if (id === "paste")
    return (
      <>
        <Tiles />
        <Tube p={p} />
        <rect x="0" width="92" height="1280" fill="#508494" />
        <rect x="71" width="21" height="1280" fill={white} />
      </>
    );
  if (id === "choice")
    return (
      <>
        <Tiles />
        <rect width="360" height="1280" fill={gold} opacity=".34" />
        <g transform="translate(34 186) scale(.53 .68)">
          <Tube p={p * 0.45} />
        </g>
        <g transform="translate(686 186) scale(-.53 .68)">
          <Tube p={Math.max(0, p - 0.25) * 0.49} />
        </g>
        <Line d="M360 0V1280" c={white} w={12} />
      </>
    );
  return (
    <>
      <Tiles />
      <path d="M0 710H720V1280H0" fill={white} />
      <ellipse cx="367" cy="915" rx="457" ry="163" fill="url(#tile)" />
      <Tap p={p} />
      <Brush x={168} y={991} r={-5} />
    </>
  );
}

export function Keys() {
  return (
    <g>
      <circle r="52" fill="none" stroke={ink} strokeWidth="10" />
      {[-1, 1].map((d) => (
        <g key={d} transform={at(18 * d, 46, 1, d * 24)}>
          <path d="M-14 32H15V115H39V135H14V154H36V174H-14" fill={d === 1 ? gold : "#a6c3c1"} />
          <rect x="-38" y="0" width="76" height="68" rx="18" fill={d === 1 ? red : green} />
          <circle cy="14" r="9" fill={ink} />
        </g>
      ))}
    </g>
  );
}
export function Table({ p, id }: Beat) {
  const detail = id === "print";
  return (
    <>
      <Back c={detail ? "url(#page)" : "url(#grain)"} />
      <g transform={detail ? at(-650, -1285, 3) : at(0, 0)}>
        <path d="M-133 460L534 244L787 820L30 1058Z" fill="#f8edcc" />
        <g transform="translate(333 603)">
          {series(37).map((i) => (
            <g
              key={i}
              transform={at(0, 0, 1, 9.73 * i)}
              opacity={detail ? 1 - ease(p, ((i * 7) % 13) * 0.042, 0.58 + (i % 5) * 0.1) : 0.76}
            >
              <path d={`M0 112l24 ${3 * sin(i)}v${7 + (i % 9)}l-25 -3Z`} fill="#af562f" />
            </g>
          ))}
        </g>
        <g
          transform={at(333 - 562 * ease(p, 0.16, 0.91), 603 - 234 * ease(p, 0.16, 0.91))}
          opacity={detail ? 0 : 1}
        >
          <circle r="147" fill="#fcf3cd" stroke="#245769" strokeWidth="9" />
          <rect x="75" y="-29" width="98" height="63" rx="28" fill={white} />
          <circle r="104" fill="#602e2b" stroke="#add5ca" strokeWidth="13" />
          <circle r="81" fill="#843c26" />
          <path d="M-72 -10Q-49 -77 37 -64Q-40 -32 -72 -10" fill="#efaa65" />
        </g>
        <g transform={at(515, 153, 1, 25)}>
          <Keys />
        </g>
        <g transform={at(556, 559, 1, -22)}>
          <ellipse rx="41" ry="68" fill="#799daa" />
          <Line d="M0 33V273" w={23} c="#799daa" />
          <Line d="M-14 -28Q-28 0 -19 21" w={7} c={white} />
        </g>
      </g>
      {detail ? (
        <g opacity={ease(p, 0.76, 1)}>
          <Back c="#172944" />
        </g>
      ) : null}
    </>
  );
}
