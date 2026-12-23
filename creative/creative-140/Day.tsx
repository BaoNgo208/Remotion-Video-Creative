import {
  type Beat,
  at,
  Back,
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
import { Keys } from "./Morning";
import { Phone, Sketch } from "./Paper";

function Alarm() {
  return (
    <g>
      <Line d="M-45 63L-73 110M45 63L72 110M-85 -75Q0 -203 85 -75" w={15} />
      <circle r="97" fill={white} stroke={red} strokeWidth="19" />
      {series(12).map((i) => (
        <g key={i} transform={at(0, 0, 1, 30 * i)}>
          <Line d="M0 -72V-80" w={5} />
        </g>
      ))}
      <Line d="M-56 21L0 0L-18 40" w={8} />
      <path d="M-109 -50Q-150 -129 -47 -116M42 -116Q139 -129 102 -58" fill={red} />
    </g>
  );
}
function Rain({ p }: { p: number }) {
  return (
    <>
      <Back c="url(#tile)" />
      <circle cx="172" cy="427" r="106" fill="#fff4d4" />
      {series(6).map((i) => (
        <g key={i} transform={at(-78 + i * 162, 557 + 92 * sin(i * 5))}>
          <rect width="177" height="550" fill={i % 2 ? "#cc8058" : "#59938c"} />
          <path d="M-20 0L79 -111L203 0" fill="#9b4239" />
          <rect x="37" y="49" width="84" height="145" fill="#193f56" />
          <Line d="M79 52V194M37 113H121" c={gold} w={9} />
        </g>
      ))}
      <Line d="M0 194Q309 472 720 226M0 201Q478 474 720 299M576 0V1280" w={8} />
      <rect width="720" height="1280" fill="#527f97" opacity=".33" />
      {series(43).map((i) => (
        <g
          key={i}
          transform={at(
            (i * 191) % 732,
            ((i * 89) % 1102) + (i % 4 === 1 ? p * p * 234 : 0),
            0.32 + (i % 5) * 0.23,
          )}
        >
          <path
            d="M0 -37Q33 18 0 19Q-28 18 0 -37"
            fill="#77b3c7"
            stroke="#50768b"
            strokeWidth="2"
          />
          <Line d="M-4 -9L-7 2" c={white} w={5} />
        </g>
      ))}
    </>
  );
}
function Classroom({ p }: { p: number }) {
  return (
    <>
      <Back c="#ffe0a3" />
      <path d="M0 0L197 252H614L720 0M0 1280V653L189 557H600L720 630V1280" fill="#bd7954" />
      <path d="M0 0L188 249V542L0 653M720 0L600 248V550L720 630" fill="#d59953" />
      <rect
        x="227"
        y="307"
        width="349"
        height="182"
        fill="#1a6258"
        stroke="#934533"
        strokeWidth="12"
      />
      <path d="M0 168L151 286V489L0 542" fill="#ffffcf" />
      <Line d="M68 222V518M8 361L140 388" c="#ae6036" w={12} />
      <path d="M0 542L151 489L720 854V1280" fill="#ffd782" opacity=".54" />
      {[0, 1, 2, 3].map((i) =>
        [-1, 1].map((d) => (
          <g
            key={i * 10 + d}
            transform={at(369 + d * (114 + 66 * i), 548 + [0, 79, 203, 396][i], 0.54 + i * 0.28)}
          >
            <path d="M-134 0H-111L-120 182H-143M134 0H111L120 182H143" fill="#5c3636" />
            <path d="M-163 8L-121 -65H128L166 8V46H-163Z" fill="#763838" />
            <path d="M-163 8L-121 -65H128L166 8" fill="#ed994b" />
            <Line d="M-127 -18L136 -18" c="#a75934" w={3} />
            <path d="M-92 55H85L96 173H74L65 117H-68L-76 173H-98Z" fill="#8e3b2f" />
          </g>
        )),
      )}
      <g transform={at(-483 * ease(p, 0, 0.74), 0)}>
        <path d="M0 0H484V1280H0" fill="url(#grain)" />
        <Line d="M449 0V1280" c="#633432" w={23} />
        <circle cx="399" cy="624" r="44" fill={gold} />
      </g>
      <path d="M676 0H720V1280H676" fill="#603a32" />
    </>
  );
}
export function Day({ id, p }: Beat) {
  const raised = ease(p, 0.36, 1);
  switch (id) {
    case "class":
      return <Classroom p={p} />;
    case "desk":
      return (
        <>
          <Back c="url(#grain)" />
          <path d="M0 90L720 381V791L0 561" fill="#ffecac" opacity=".33" />
          <g transform={at(337, 623, 1.65, -14)} opacity={1 - ease(p, 0.09, 0.57)}>
            <Sketch />
          </g>
          <g
            transform={at(355, 636 - 113 * raised, 1.2, 7 - 24 * raised)}
            opacity={ease(p, 0.16, 0.61)}
          >
            <path d="M-230 -6L-114 94H110L234 -12L0 29" fill="#ffce83" />
            <path d="M-94 8L6 -143L104 5L0 31" fill={white} />
            <path d="M6 -143L0 31L-94 8" fill="#f1c475" />
            <path d="M-228 -6L0 29L107 94H-114" fill="#fff7d9" />
          </g>
          <g transform="translate(128 315) rotate(-16)">
            <Flower />
          </g>
        </>
      );
    case "rain":
      return <Rain p={p} />;
    case "pack":
      return (
        <>
          <Back c="url(#page)" />
          <Line d="M159 636Q67 222 326 220Q610 175 532 577" w={54} c="#a65934" />
          <rect x="66" y="471" width="588" height="509" rx="73" fill={ink} />
          <g transform={at(134, 45 + 508 * ease(p, 0, 0.6), 1, -8)}>
            <rect width="361" height="496" rx="18" fill={green} stroke="#afe7c2" strokeWidth="9" />
            <g transform="translate(191 231) scale(2)">
              <Flower />
            </g>
          </g>
          <g transform={at(482, 81 + 673 * ease(p, 0.31, 0.93), 1.2, -18)}>
            <Keys />
          </g>
          <path
            d="M66 555Q346 613 654 555V966Q656 1034 583 1034H132Q65 1031 66 969"
            fill="#d07536"
          />
          <Line d="M69 575Q343 627 650 575" w={14} c={gold} />
          <rect x="197" y="729" width="314" height="232" rx="22" fill="#a14a31" />
          <Line d="M219 779H486" c={gold} w={12} />
        </>
      );
    case "time":
      return (
        <>
          <Back c={ink} />
          <g transform={at(344, 787, 2.52 + 0.28 * p, 4 - 4 * p)}>
            <Phone time />
          </g>
        </>
      );
    default:
      return (
        <>
          <Rain p={p * 0.4} />
          <path d="M0 451L720 380V1280H0" fill="url(#grain)" />
          <g transform={at(128, 451, 1.25, -8)}>
            <Alarm />
          </g>
          <path d="M467 284L803 362L712 460L452 401" fill={red} />
          <path d="M445 401L724 447V523L432 474" fill={white} />
          <g
            transform={at(
              365 + 77 * raised,
              796 - 184 * raised,
              0.89 + 0.27 * raised,
              21 - 17 * raised,
            )}
          >
            <path
              d="M73 144L180 -109Q217 -168 228 -102L214 162L369 616L140 606L20 271Z"
              fill={skin}
              transform={at(433 * (1 - ease(p, 0, 0.4)), 0)}
            />
            <Phone time={raised > 0.28} />
            <path
              d="M188 139Q222 -26 108 -45Q39 -57 67 0L116 75Q97 167 173 260"
              fill={skin}
              transform={at(433 * (1 - ease(p, 0, 0.4)), 0)}
            />
          </g>
        </>
      );
  }
}
