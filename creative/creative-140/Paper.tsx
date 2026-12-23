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
  white,
} from "./ink";
import { Keys } from "./Morning";

export function Ruled() {
  return (
    <>
      <Back c="url(#page)" />
      {series(25).map((i) => (
        <Line key={i} d={`M0 ${i * 55}h720`} c="#488296" w={2} o={0.29} />
      ))}
      <Line d="M95 0V1280" c={red} o={0.4} w={3} />
    </>
  );
}
export function Pencil() {
  return (
    <g transform="rotate(31)">
      <path d="M0 0L-17 -63V-514H17V-63Z" fill="#ea9f39" stroke={ink} strokeWidth="4" />
      <path d="M-17 -63H17L0 0" fill="#fed3a1" />
      <path d="M-6 -21H6L0 0" fill={ink} />
      <Line d="M-7 -77V-481" c="#ffcf71" w={6} />
      <rect x="-18" y="-523" width="36" height="43" rx="4" fill={red} />
    </g>
  );
}
export function Sketch({ u = 1, breaks = 0 }: { u?: number; breaks?: number }) {
  return (
    <>
      {[
        "M-163 -39Q-14 6 168 -47L108 38Q8 63 -103 34Z",
        "M-128 -17Q0 19 144 -29M-103 32L-63 -18M-89 38L-54 -18M-68 40L-43 -20",
        "M-146 48Q-68 73 -4 60T161 43M-120 72Q-6 95 87 70",
        "M54 -103L-43 15L-78 76L-36 36L62 -98Z",
        "M-131 -33Q-112 -115 -43 -63L1 -14M-86 -28L-73 -62M-63 -24L-58 -59",
      ].map((d, i) => (
        <g
          key={d}
          transform={at(71 * breaks * sin(i * 4), breaks * (i - 2) * 51, 1, breaks * 19 * sin(i))}
          opacity={1 - breaks * (0.2 + i * 0.16)}
        >
          <Line d={d} draw={u} w={4} />
          <g transform="translate(2 -3)">
            <Line d={d} draw={u} w={2} o={0.43} />
          </g>
        </g>
      ))}
    </>
  );
}
function Drawing({ p, interrupted = false }: { p: number; interrupted?: boolean }) {
  const q = interrupted ? 0.45 * ease(p, 0, 0.38) : ease(p, 0.06, 0.93);
  const x = 195 + q * 260 + 154 * sin(q * 5.8),
    y = 337 + q * 478;
  const d = series(51)
    .map((i) => `${i ? "L" : "M"}${195 + i * 5.2 + 154 * sin(i * 0.116)} ${337 + i * 9.56}`)
    .join(" ");
  return (
    <>
      <g transform={at(205, 293, 0.91, -8)}>
        <Sketch />
      </g>
      <g transform={at(499, 487, 1.66, 12)} opacity={0.21 + 0.79 * ease(q, 0.15, 0.32)}>
        <Flower />
      </g>
      <g transform={at(357, 819, 1.1, 2)} opacity={0.32 + 0.68 * ease(q, 0.68, 1)}>
        <ellipse rx="139" ry="54" stroke={ink} fill="#ffeabf" strokeWidth="5" />
        <Line d="M-138 0Q-120 113 0 112T138 0M-117 58Q0 130 116 58M-67 -16Q-29 -51 0 -14T67 -23M-16 -16L137 -105M-2 -16L146 -94" />
        <g transform={at(0, 82, 0.44)}>
          <Flower />
        </g>
      </g>
      <Line d={d} c={red} draw={q} w={7} />
      {q < 1 ? (
        <g transform={at(x, y, 1, -7 + 12 * q)}>
          <Pencil />
        </g>
      ) : null}
    </>
  );
}
function Search({ id, p }: Beat) {
  const record = id === "record";
  const lift = ease(p, 0.14, 0.83);
  const x = 155 + 347 * ease(p, 0.06, 0.63) - 209 * ease(p, 0.63, 1),
    y = 439 + 255 * ease(p, 0.15, 1);
  return (
    <>
      <Ruled />
      {record ? (
        <>
          <path
            d="M158 875Q358 764 378 479"
            fill="none"
            stroke={green}
            strokeWidth="7"
            opacity=".48"
          />
          <g transform="translate(367 455) scale(4.7)" opacity=".38">
            <Flower />
          </g>
          <path d="M339 421L587 359L559 637L391 661Z" fill="#fff2d1" />
          <g transform={at(364 + 531 * lift, 454 - 347 * lift, 4.7, 24 * lift)}>
            <Flower />
            <path d="M13 -23L-4 26L-32 119" fill="none" stroke={green} strokeWidth="2" />
          </g>
        </>
      ) : (
        <>
          {series(8).map((i) => (
            <g
              key={i}
              transform={at(
                152 + ((i * 293) % 463),
                209 + ((217 * i) % 570),
                1 + (i % 3) * 0.49,
                i * 56,
              )}
              opacity=".57"
            >
              <path d="M0 0Q-68 -10 -48 -52Q-7 -66 0 0" fill={i % 3 ? red : green} />
              <Line d="M-34 -36L0 0" c="#913435" w={2} />
            </g>
          ))}
          <g transform={at(x, y)}>
            <Line d="M87 94L264 302" w={47} />
            <Line d="M103 118L238 282" w={9} c="#507a83" />
            <circle r="153" fill="#79cdd1" fillOpacity=".24" stroke={ink} strokeWidth="17" />
            <Line d="M-114 -22Q-84 -118 8 -117" c="white" w={14} />
          </g>
        </>
      )}
      <g transform={at(record ? 148 : 128, record ? 818 : 327, 1, -6)}>
        <path d="M-7 -57L421 -81L408 35L-51 60Z" fill={white} opacity=".96" />
        <text fontSize="91" fontWeight="bold" fontStyle="italic" fill={ink}>
          {record ? "ghi nhớ" : "nhớ lại"}
        </text>
        <Line d="M-17 33Q135 4 354 27" draw={ease(p, 0.24, 0.8)} w={8} c={red} />
      </g>
    </>
  );
}
export function Phone({ time = false }: { time?: boolean }) {
  return (
    <g>
      <rect
        x="-144"
        y="-276"
        rx="38"
        width="288"
        height="552"
        fill="#102938"
        stroke="#497b83"
        strokeWidth="6"
      />
      <rect x="-132" y="-262" rx="31" width="264" height="518" fill="url(#dawn)" />
      <circle cy="-238" r="10" fill={ink} />
      <circle cy="54" r="72" fill="#fff5bc" />
      <path d="M-132 125L-12 44L132 156V201H-132" fill="#4f9896" />
      <path d="M-132 202L132 113V222Q132 256 102 256H-96Q-132 256 -132 222" fill="#215672" />
      <Line d="M-45 239H45" c={white} w={6} />
      {time ? (
        <text y="-86" textAnchor="middle" fontSize="78" fontWeight="bold" fill={white}>
          06:42
        </text>
      ) : null}
    </g>
  );
}
export function Paper(beat: Beat) {
  const { id, p } = beat;
  if (id === "record" || id === "search") return <Search {...beat} />;
  if (id === "loose")
    return (
      <>
        <Ruled />
        <g transform={at(346, 540, 1.68, -13)}>
          <Sketch breaks={ease(p, 0.38, 0.99)} />
        </g>
        <g transform={at(490 + 251 * ease(p, 0, 0.54), 623 - 205 * ease(p, 0, 0.54))}>
          <Pencil />
        </g>
      </>
    );
  if (id === "join")
    return (
      <>
        <Ruled />
        <Drawing p={p} />
      </>
    );
  if (id === "trace")
    return (
      <>
        <Ruled />
        <g transform="translate(375 580) rotate(-18) scale(4.7)">
          <path d="M0 0Q-68 -10 -48 -52Q-7 -66 0 0" fill={red} />
          <Line d="M-34 -36L0 0" c="#a13133" w={1.5} />
        </g>
        <g transform={at(0, -809 * ease(p, 0, 0.82))}>
          <path d="M0 0H720V568L0 833Z" fill="#e9c286" />
          <path d="M0 0H720V568Q422 584 0 833Z" fill={white} />
        </g>
      </>
    );
  const bind = id === "bind",
    turn = ease(p, 0.12, 0.72);
  return (
    <>
      <Back c="url(#grain)" />
      <g transform={at(105, 207, 0.71, -5)}>
        <rect x="-19" y="-16" width="762" height="1055" rx="19" fill={ink} />
        <rect width="720" height="1003" fill={white} />
        <Drawing p={bind ? 1 : p} interrupted={!bind} />
        {bind ? (
          <>
            <g transform={`scale(${Math.cos((1 - turn) * Math.PI)} 1)`}>
              <rect width="735" height="1018" rx="16" fill="#126660" />
              <rect
                x="37"
                y="35"
                width="661"
                height="940"
                fill="none"
                stroke={gold}
                strokeWidth="5"
              />
              <g transform={at(362, 437, 2.7)}>
                <Flower c="#ff9b55" />
              </g>
            </g>
            <path
              d="M516 0H579V1119L546 1070L516 1119Z"
              fill={red}
              transform={at(0, -112 * (1 - ease(p, 0.6, 0.95)))}
              opacity={ease(p, 0.55, 0.77)}
            />
          </>
        ) : null}
      </g>
      {!bind ? (
        <>
          <g transform={at(956 - 474 * ease(p, 0.18, 0.5), 502, 1.36, 17)}>
            <Phone time />
          </g>
          <g transform={at(100, -238 + 855 * ease(p, 0.44, 0.73), 1.28, -16)}>
            <Keys />
          </g>
          <g opacity={ease(p, 0.71, 1) * 0.84}>
            <Back c="#ffeabb" />
          </g>
        </>
      ) : null}
    </>
  );
}
