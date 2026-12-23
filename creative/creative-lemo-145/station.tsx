import plan from "./visual-plan.json";
import {
  at,
  ease,
  edge,
  gray,
  ink,
  paper,
  red,
  Screw,
  Slow,
  steps,
  View,
  Wheel,
} from "./plate";

const skin = "#E6BE98",
  skinLine = "#A77A59",
  steel = "#B3B9B6",
  outline = edge(gray);
const Carriage = ({ f, open = false }: { f: number; open?: boolean }) => {
  const door = 146 * ease(f, 2250, 2306);
  const travel = open ? 0 : -((f * 6.4) % 320);
  return (
    <g stroke="#858E8F" strokeWidth="2">
      <path fill="#D8DFDD" d="M0 139H720V791H0Z" />
      <path d="M0 149H720M0 168H720M0 593H720M0 604H720M0 730H720" />
      <path d="M0 184H720V426H0Z" fill="#727E81" />
      <path d="M0 461H720V481H0Z" fill="#9EA6A4" />
      {steps(5).map((i) => (
        <g key={i} transform={at((i - 1) * 320 + travel + 22, 200)}>
          <rect
            width="276"
            height="208"
            rx="32"
            stroke="#545F65"
            strokeWidth="7"
            fill="#BFCED0"
          />
          <path d="M8 66H268M104 4V204" stroke="#899A9F" strokeWidth="6" />
          <path
            d="M20 199V151Q20 135 40 135H68Q86 135 86 152V202M160 202V150Q160 135 178 135H207Q226 135 226 152V202"
            fill="#94A6A7"
          />
          <path d="M111 72H268L268 94L111 146Z" stroke="none" fill="#D9E1DF" />
        </g>
      ))}
      {open && (
        <g>
          <rect
            x="165"
            y="164"
            width="390"
            height="578"
            rx="28"
            fill="#586466"
            strokeWidth="6"
          />
          <path fill="#E7E1D3" d="M188 183H532V626H188Z" />
          <path fill="#C1BFB5" d="M188 626H532L555 730H165Z" />
          <rect
            x="207"
            y="267"
            width="306"
            height="168"
            rx="23"
            fill="#9EAEAF"
            strokeWidth="7"
          />
          <path
            d="M217 601V509Q217 494 240 494H480Q503 494 503 518V601Z"
            fill="#B0BDBB"
          />
          <path d="M305 187V693M451 187V693" strokeWidth="9" />
          {[-1, 1].map((s) => (
            <g
              key={s}
              transform={`translate(${360 + s * door} 170) scale(${s} 1)`}
            >
              <rect
                width="191"
                height="562"
                fill="#BCC6C5"
                rx="9"
                strokeWidth="4"
              />
              <rect
                x="25"
                y="45"
                rx="17"
                width="143"
                height="213"
                fill="#819296"
                strokeWidth="5"
              />
              <path d="M5 4V556" stroke="#45545A" strokeWidth="8" />
              <path d="M22 376V428" strokeWidth="8" />
            </g>
          ))}
        </g>
      )}
      <path d="M0 748H720V789H0Z" fill="#636D70" />
      <path d="M0 790H720V932H0Z" fill="#DBD8CF" />
      <path
        d="M0 826H720"
        stroke="#B4ACA0"
        strokeWidth="16"
        strokeDasharray="38 9"
      />
    </g>
  );
};
export const Crown = ({ turn = 0 }: { turn?: number }) => (
  <g stroke={outline} strokeWidth="2">
    <rect x="226" y="-19" width="40" height="38" fill={steel} />
    <rect x="251" y="-32" width="44" height="64" rx="10" fill={gray} />
    {steps(10).map((i) => (
      <path
        key={i}
        strokeWidth="3"
        d={`M256 ${27 * Math.sin(((i + (turn % 1) - 4.5) * Math.PI) / 10)}h34`}
      />
    ))}
    <path d="M294 -20V20" strokeWidth="5" />
  </g>
);

export const Dial = ({
  a,
  turn = 0,
  cut = 0,
}: {
  a: number;
  turn?: number;
  cut?: number;
}) => (
  <g>
    <Crown turn={turn} />
    {[-1, 1].map((s) => (
      <g key={s} transform={`scale(1 ${s})`}>
        <rect
          x="-93"
          y="183"
          width="186"
          height="281"
          rx="24"
          fill="#646C72"
          stroke="#46525B"
          strokeWidth="4"
        />
        <path
          d="M-76 205V466M76 205V466"
          stroke="#BAC0BC"
          strokeDasharray="9 7"
          strokeWidth="2.5"
        />
        {[-1, 1].map((j) => (
          <path
            key={j}
            transform={`scale(${j} 1)`}
            fill={gray}
            stroke={outline}
            strokeWidth="3"
            d="M83 182L93 268Q94 274 112 270L146 165Z"
          />
        ))}
      </g>
    ))}
    <circle cy="9" r="241" fill={steel} stroke={outline} strokeWidth="4" />
    <circle r="241" fill={gray} stroke={outline} strokeWidth="3" />
    <circle r="220" stroke={outline} strokeWidth="5" fill="#FFF9E9" />
    <circle r="191" fill="none" stroke="#9C978A" strokeWidth="1" />
    {steps(60).map((i) => (
      <g key={i} transform={`rotate(${i * 6})`}>
        <path
          d={i % 5 ? "M0 -209V-193" : "M0 -209V-182"}
          stroke={ink}
          strokeWidth={i % 5 ? 3 : 8}
        />
        {i % 5 === 0 && (
          <text
            transform={at(0, -155, -i * 6)}
            textAnchor="middle"
            y="11"
            fontSize="34"
            fontWeight="bold"
            fill={ink}
          >
            {i / 5 || 12}
          </text>
        )}
      </g>
    ))}
    {cut > 0 && (
      <g>
        <clipPath id="aperture">
          <circle r={180 * cut} />
        </clipPath>
        <g clipPath="url(#aperture)">
          <circle r="184" fill="#C7C5BC" />
          <Wheel z={32} r={112} x={-61} y={-64} a={-a} c={gray} />
          <Wheel z={24} r={84} x={82} y={70} a={(a * 4) / 3 + 6} c={gray} />
        </g>
        <circle r={180 * cut} stroke="url(#cut)" strokeWidth="13" fill="none" />
      </g>
    )}
    {[
      [-57, 113],
      [49, 160],
    ].map(([angle, len]) => (
      <g key={angle} transform={`rotate(${angle})`}>
        <path
          d={`M-7 16L-11 -${len - 27}L0 -${len}L11 -${len - 27}L7 16Z`}
          fill={ink}
        />
        <path d={`M0 -38V-${len - 24}`} stroke={paper} strokeWidth="6" />
      </g>
    ))}
    <g transform={`rotate(${a})`} fill={red}>
      <path d="M-3.5 56V-182L0 -203L3.5 -182V56Z" />
      <circle cy="52" r="10" />
    </g>
    <Screw r={15} a={a} c={red} />
  </g>
);

const Arm = ({
  a,
  x,
  y,
  rot,
  s,
}: {
  a: number;
  x: number;
  y: number;
  rot: number;
  s: number;
}) => (
  <g transform={at(x, y, rot) + " scale(" + s + ")"}>
    <path
      d="M-850 -228L-180 -184 Q77 -153 273 -240 Q411 -327 548 -226 L830 -80V255L420 233 Q330 230 240 206 Q60 164 -103 190 L-850 254Z"
      fill={skin}
      stroke={skinLine}
      strokeWidth="4"
    />
    <path
      d="M-850 173L-151 138 Q135 107 324 179 L620 195V239L420 231 Q330 230 240 202Q60 161 -103 187 L-850 250Z"
      fill="#CCA17F"
    />
    <path
      d="M320 -138Q286 -66 305 -26M342 -96Q325 -44 330 -8"
      stroke={skinLine}
      fill="none"
      strokeWidth="3"
    />
    <path
      d="M-890 -290L-345 -247L-301 269L-890 286Z"
      fill="#919B9F"
      stroke="#596267"
      strokeWidth="4"
    />
    <path d="M-391 -250L-350 264" stroke="#68777D" strokeWidth="3" />
    <circle
      cx="-354"
      cy="169"
      r="20"
      fill={gray}
      stroke={outline}
      strokeWidth="3"
    />
    <Dial a={a} />
  </g>
);

export const Macro = ({
  a,
  r = 3400,
  y = 531,
}: {
  a: number;
  r?: number;
  y?: number;
}) => (
  <g transform={at(360, y + r)}>
    <circle r={r + 239} fill={steel} stroke={outline} strokeWidth="6" />
    <circle r={r + 208} fill={gray} stroke={outline} strokeWidth="4" />
    <circle r={r + 171} fill="#FFF9E9" stroke="#6E7776" strokeWidth="9" />
    <circle r={r - 12} fill="none" stroke="#BFBBAE" strokeWidth="3" />
    {steps(11).map((i) => (
      <g key={i} transform={`rotate(${(i - 5) * 6 - 3})`}>
        <path
          d={`M0 -${r + 133}v${i === 3 ? 151 : 112}`}
          stroke={ink}
          strokeWidth={i === 3 ? 40 : 23}
        />
      </g>
    ))}
    <g transform={`rotate(${a})`}>
      <path
        d={`M0 -${r + 41}l22 132 4 730h-52l4 -730Z`}
        fill={red}
        stroke="#B73823"
        strokeWidth="2"
      />
      <path d={`M0 -${r + 41}l22 132 4 730H0Z`} fill="#D73D22" />
    </g>
  </g>
);

export const Station = ({ id, f, t, p }: View) => {
  const end = id === "count",
    slow = id === "replay" || end;
  const a = end
    ? -3 + plan.count_frames.reduce((n, b) => n + ease(f, b - 3, b + 1), 0)
    : id === "replay"
      ? -3 + [180, 220, 262].reduce((n, b) => n + ease(f, b - 3, b + 2), 0)
      : -5 + Math.floor(f / 5) + ease(f % 5, 0, 1);
  const doors = id === "doors",
    wide = id === "wrist" || doors;
  const lift = ease(p, 0.02, 0.64);
  return (
    <>
      {id !== "question" && <Carriage f={f} open={doors || end} />}
      {wide ? (
        <Arm
          a={doors ? Math.floor(t / 5) - 17 : Math.floor(f / 5) - 5}
          x={doors ? 255 + 57 * lift : 347}
          y={doors ? 899 - 234 * lift : 638 - 81 * lift}
          rot={doors ? -16 + 9 * lift : -11 + 5 * lift}
          s={doors ? 0.84 : 0.99 + 0.14 * lift}
        />
      ) : id === "question" ? (
        <g transform={at(335, 540, -9) + " scale(1.51)"}>
          <Dial a={Math.floor(t / 5)} cut={ease(p, 0.17, 0.81)} />
        </g>
      ) : (
        <Macro
          a={a}
          r={end ? 4140 : id === "replay" ? 3400 : 2660}
          y={end ? 561 : 539}
        />
      )}
      {slow && <Slow />}
    </>
  );
};
