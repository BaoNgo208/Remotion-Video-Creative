import {
  bg,
  blue,
  clamp,
  ease,
  ink,
  ivory,
  many,
  paper,
  rand,
  red,
  rust,
  steel,
  stroke,
  tag,
  tr,
  zoom,
  type Shot,
} from "./print";
import { lander, tower } from "./flight";
function pencil(x: number, y: number, a: number) {
  return (
    <g transform={tr(x, y, 1, a)}>
      <path d="M0 0L53 -17L735 -17V17H53Z" fill="#f5bc77" stroke={ink} strokeWidth="3" />
      <path d="M0 0L19 -6V6ZM55 -16H735V16H55Z" fill={red} />
      <path d="M55 -8H735" stroke="#fc8960" strokeWidth="5" />
      <path d="M57 10H735" stroke="#81231c" strokeWidth="9" />
    </g>
  );
}
function ledger() {
  return (
    <g>
      <rect width="584" height="1067" fill={paper} stroke="#7f5e45" strokeWidth="10" />
      {many(27, (i) => (
        <g key={i} transform={tr(42, 70 + 36 * i)}>
          <path d="M0 0H502" stroke={steel} strokeWidth="2" />
          {many(4, (j) => (
            <rect
              key={j}
              x={130 * j}
              y="-22"
              width={40 + rand(47 * i + j) * 64}
              height="11"
              fill={blue}
              opacity=".62"
            />
          ))}
        </g>
      ))}
      {many(5, (i) => (
        <path key={i} d={"M" + (30 + 131 * i) + " 25v1000"} stroke={red} opacity=".54" strokeWidth="2" />
      ))}
    </g>
  );
}
function nozzle(line: boolean) {
  const pale = line ? "#d5fff8" : "#606d76",
    edge = line ? "#d5fff8" : ink;
  return (
    <g stroke={edge} strokeWidth={line ? 2 : 5} fill={line ? "none" : "url(#metal)"}>
      <path d="M-84 -214H84L63 -70Q86 110 232 291Q0 347 -232 291Q-86 110 -63 -70Z" />
      {many(23, (i) => (
        <path
          key={i}
          d={
            "M" +
            (i - 11) * 5.8 +
            " -70Q" +
            (i - 11) * 7.5 +
            " 104 " +
            (i - 11) * 20 +
            " " +
            (315 - 24 * ((i - 11) / 11) ** 2)
          }
          stroke={line ? pale : ink}
          fill="none"
          opacity=".74"
          strokeWidth="2"
        />
      ))}
      {many(9, (i) => {
        const w = 65 + i * 7 + i * i * 1.66;
        return (
          <path
            key={i}
            transform={tr(0, -56 + 40 * i)}
            d={"M-" + w + " 0q" + w + " 34 " + 2 * w + " 0v11q-" + w + " 34 -" + 2 * w + " 0Z"}
          />
        );
      })}
      <ellipse cy="297" rx="232" ry="28" fill={line ? "none" : ink} />
      <ellipse cy="297" rx="217" ry="17" stroke={line ? pale : rust} fill="none" />
      {[-1, 1].map((n) => (
        <g key={n} transform={"scale(" + n + " 1)"}>
          <path d="M25 -341V-298H128V-139H78V-176H94V-259H25V-215H1V-341Z" />
          <circle cx="106" cy="-254" r="61" />
          <circle cx="106" cy="-254" r="37" />
          <circle cx="106" cy="-254" r="14" />
          <path d="M128 -208Q198 -185 184 -106L123 71L95 12L151 -123Q155 -158 128 -166Z" />
          {many(4, (i) => (
            <rect key={i} x="67" y={-188 + i * 25} width="41" height="13" />
          ))}
        </g>
      ))}
      {many(5, (i) => (
        <rect key={i} x="-76" y={-207 + i * 26} width="152" height="16" />
      ))}
    </g>
  );
}
function plan(p: number) {
  return (
    <>
      {bg("#144965")}
      {bg("url(#grid)")}
      <g transform={tr(343, 582, 0.96)}>
        {nozzle(true)}
        <path
          stroke="#fbc16b"
          strokeWidth="8"
          d="M27 -334V-281H119Q217 -196 161 -40L112 85L206 268"
          {...stroke(ease(p, 0.03, 0.68))}
        />
        <path
          d="M-268 296H261M-260 -346H228M-254 -346V296M0 -394V366M-233 372H233M-233 345V381M233 345V381"
          stroke={ivory}
          strokeDasharray="8 6"
          fill="none"
          strokeWidth="1.6"
        />
        {many(23, (i) => (
          <path key={i} d={"M-267 " + (i * 28 - 337) + "h19"} stroke={paper} strokeWidth="2" />
        ))}
      </g>
    </>
  );
}
function hall(p: number) {
  return (
    <>
      {bg("url(#deep)")}
      <path fill="#738082" d="M-50 1081L324 632H411L779 1081V1280H-50Z" />
      <path fill="#bbc6bb" d="M312 575H407V718H312Z" />
      {many(8, (i) => {
        const s = 0.17 * 1.43 ** i;
        return (
          <g key={i} transform={tr(360, 663, s)}>
            <path
              d="M-248 264V-290L0 -406L248 -290V264M-250 -252H250M-239 -280L0 -265L228 -280"
              stroke="#091723"
              fill="none"
              strokeWidth="22"
            />
            <path
              d="M-242 -277L-169 -352L-130 -274L-55 -365L24 -270L92 -361L150 -277L202 -320"
              fill="none"
              stroke={ink}
              strokeWidth="9"
            />
            {[-1, 1].map((n) => (
              <g key={n} transform={"scale(" + n + " 1)"}>
                <path
                  d="M229 -213L180 -178V-52L229 -66Z"
                  fill={ivory}
                  opacity={0.19 + 0.68 * (1 - ease(p, (7 - i) * 0.077, (7 - i) * 0.077 + 0.35))}
                />
                <path
                  d="M232 -66L180 -52L-14 336L76 309Z"
                  fill={paper}
                  opacity={0.11 * (1 - ease(p, 0.11, 0.94))}
                />
                <path d="M112 263V170H195V263M112 207H195" stroke={ink} fill="none" strokeWidth="14" />
              </g>
            ))}
            <path d="M0 -249V-174" stroke={ink} strokeWidth="4" />
            <path d="M-39 -159L-17 -192H17L39 -159Z" fill={ink} />
            <rect x="-33" y="-160" width="66" height="6" fill={p >= (7 - i) * 0.116 ? ink : ivory} />
          </g>
        );
      })}
      <path d="M139 1280L336 707M581 1280L384 707" stroke={ink} strokeWidth="7" />
    </>
  );
}
export const works: Record<string, Shot> = {
  ledger: (p) => (
    <>
      {bg("#49322c")}
      <g transform={tr(-65, 163, 1.25, -12)}>
        {ledger()}
        <path d="M32 368H535" {...stroke(ease(p, 0.03, 0.61))} stroke={red} strokeWidth="9" />
        {pencil(31 + 504 * ease(p, 0.03, 0.61), 368 - 121 * ease(p, 0.63, 0.96), -28)}
      </g>
      <path
        d={"M-50 0H" + (14 + 544 * ease(p, 0.23, 0.94)) + "l-397 1280H-50Z"}
        fill="#112632"
        opacity=".74"
      />
    </>
  ),
  cancel: (p) => {
    const k = clamp((p - 0.35) / 0.56) * 3,
      row = Math.min(2, Math.floor(k)),
      u = k - row;
    return (
      <>
        {bg("#52352c")}
        <g transform={tr(67, 138 + 186 * (1 - ease(p, 0, 0.29)), 1, -4)}>
          <rect width="595" height="1067" fill="url(#page)" stroke={ink} strokeWidth="6" />
          {tag(42, 117, "1970", 81, red)}
          {tag(318, 105, "12.1972", 50, blue)}
          {tag(329, 148, "APOLLO 17", 27, blue)}
          <path d="M32 185H565M32 195H565" stroke={blue} strokeWidth="4" />
          {many(3, (i) => (
            <g key={i} transform={tr(47, 236 + 172 * i)}>
              {lander(83, 119, 0.32)}
              <path
                d="M180 30H497M180 52H454M180 74H485M180 96H352"
                stroke={blue}
                strokeWidth="9"
                opacity=".6"
              />
              <path d="M0 79L512 42" stroke={red} strokeWidth="15" {...stroke(ease(k - i, 0, 0.64))} />
            </g>
          ))}
          {pencil(
            46 + 512 * (ease(u, 0, 0.64) - (row === 2 ? 0 : ease(u, 0.67, 1))),
            315 + 172 * row - 37 * ease(u, 0, 0.64) + (row === 2 ? -138 : 209) * ease(u, 0.64, 1),
            -24,
          )}
        </g>
        <path d="M-5 663Q35 820 112 828L260 904L460 1280H-5Z" fill={ink} />
        <path d="M-10 686Q49 809 126 808L201 876L126 861Z" fill={steel} />
      </>
    );
  },
  blueprint: (p) => {
    const y = 1192 - 1324 * ease(p, 0.09, 0.88);
    return (
      <>
        {bg("#946846")}
        <g transform={tr(12, 246, 1, -14)}>
          {ledger()}
          {pencil(345, 423, -58)}
        </g>
        <clipPath id="sheet">
          <rect y={y} width="720" height="1440" />
        </clipPath>
        <g clipPath="url(#sheet)">{plan(0)}</g>
        <g transform={tr(0, y)}>
          <rect y="-51" width="720" height="106" fill={paper} />
          <path d="M0 38H720" stroke="#a39d8a" strokeWidth="31" />
          {many(37, (i) => (
            <path key={i} d={"M" + 20 * i + " -44v" + (i % 5 ? 16 : 39)} stroke={ink} strokeWidth="3" />
          ))}
        </g>
      </>
    );
  },
  nozzle: (p) => (
    <>
      {hall(0)}
      <g transform={tr(0, -1477 * ease(p, 0.62, 1))}>
        <g transform={zoom(347, 463, 1.08 + 0.18 * p)}>{plan(p)}</g>
      </g>
    </>
  ),
  factory: (p) => <g transform={zoom(360, 663, 1 + 0.18 * p)}>{hall(p)}</g>,
  lockers: (p) => (
    <>
      {bg("#142736")}
      <g transform={tr(143 - 280 * ease(p), 0)}>
        {many(5, (i) => (
          <g key={i} transform={tr(-260 + i * 283, 0)}>
            <rect
              width="281"
              height="1200"
              fill={i === 3 ? "#2f464e" : "#47616b"}
              stroke={ink}
              strokeWidth="13"
            />
            <rect x="21" y="202" width="239" height="610" fill={ink} />
            <path d="M32 212H250L232 234H53V797L32 812Z" fill="#13202a" />
            {many(4, (j) => (
              <path key={j} d={"M56 " + (96 + j * 19) + "h163"} stroke={ink} strokeWidth="10" />
            ))}
            <path d="M132 305V388Q162 416 170 359" fill="none" stroke="url(#metal)" strokeWidth="13" />
          </g>
        ))}
        <g transform={tr(716, 412, 1, -18)}>
          <path
            d="M-102 63Q-95 -61 -26 -71H25Q115 -49 107 76L147 104H-121V76Z"
            fill="#d3823e"
            stroke={ink}
            strokeWidth="6"
          />
          <path d="M-32 -70Q-79 -12 -67 59L-41 58Q-56 -29 4 -69Z" fill="#ffca75" />
          <path d="M-99 73H110" stroke="#744122" strokeWidth="18" />
        </g>
        <path
          d="M338 793L313 741L375 689L391 658L407 700L467 682L527 687L519 700L478 710L539 713L538 731L474 738L532 742L520 761L455 764L490 776L459 792Z"
          fill="#d3b881"
          stroke="#54392b"
          strokeWidth="6"
        />
      </g>
      {bg("url(#shade)")}
    </>
  ),
  parts: (p) => (
    <>
      {bg("url(#deep)")}
      <g transform={tr(368, 807, 1, 13)}>
        {[-147, 147].map((x) => (
          <g key={x}>
            <rect x={x - 12} y="-519" width="24" height="580" fill="url(#metal)" />
            {many(10, (i) => (
              <path
                key={i}
                d={"M" + (x - 14) + " " + (-516 + i * 9) + "l29 2"}
                stroke={ink}
                strokeWidth="4"
              />
            ))}
          </g>
        ))}
        {many(4, (i) => (
          <g
            key={i}
            transform={tr(0, -i * 67 - (91 * i + 68) * (1 - ease(p, 0.1 * i, 0.54 + 0.14 * i)), 1)}
          >
            <path d="M-211 0V55A211 70 0 0 0 211 55V0Z" fill="url(#metal)" stroke={ink} strokeWidth="6" />
            <ellipse rx="211" ry="77" fill={i === 2 ? rust : steel} stroke={ivory} strokeWidth="4" />
            <ellipse rx="124" ry="45" fill={ink} stroke={blue} strokeWidth="9" />
            {many(12, (j) => (
              <ellipse
                key={j}
                cx={Math.cos((Math.PI * j) / 6) * 163}
                cy={Math.sin((Math.PI * j) / 6) * 59}
                rx="13"
                ry="6"
                fill={ink}
              />
            ))}
          </g>
        ))}
      </g>
    </>
  ),
  test: (p, f) => {
    const a = ease(p, 0.17, 0.57);
    return (
      <>
        {bg(ink)}
        {tower(29, 0, 13, steel)}
        {tower(584, 0, 13, steel)}
        <path d="M-15 184H746M-15 251H746" stroke="#556474" strokeWidth="38" />
        <g transform={tr(360, 376, 0.84)}>{nozzle(false)}</g>
        <ellipse cx="360" cy="756" rx={652 * a} ry={604 * a} fill="url(#heat)" />
        <g opacity={a}>
          {many(17, (i) => (
            <path
              key={i}
              transform={tr(189 + i * 21, 623)}
              d={"M-21 0H21L" + (i - 8) * 22 + " " + a * (435 + rand(i + f) * 557) + "Z"}
              fill={i % 3 === 0 ? ivory : "url(#plume)"}
            />
          ))}
        </g>
      </>
    );
  },
  years: (p) => {
    const a = (p * 2.55) % 1,
      l = Math.sin(Math.PI * a),
      h = 1 + 8 * ease(p, 0, 0.89);
    return (
      <>
        {bg("url(#sky)")}
        <rect width="720" height="1180" fill="#d6764c" opacity={0.56 * l} />
        <circle cx={-196 + 1120 * a} cy={883 - l * 641} r="84" fill={paper} />
        <path d="M0 783L112 758L216 790L356 762L608 787L728 741V1280H0Z" fill="#162837" />
        <path d="M0 856H720V1280H0Z" fill="#465966" />
        {many(42, (i) => (
          <path
            key={i}
            d={
              "M" +
              (-200 + 1120 * a + rand(i) * 218 - 109) +
              " " +
              (872 + i * 9) +
              "h" +
              rand(i + 10) * 95
            }
            stroke={paper}
            opacity={l * 0.6}
            strokeWidth="4"
          />
        ))}
        <clipPath id="rise">
          <rect width="720" height="797" />
        </clipPath>
        <g clipPath="url(#rise)">{tower(173, 797 - 90 * h, 9, ink)}</g>
        <g transform={tr(221, 790 - 90 * h)}>
          <path
            d="M-126 0L0 -47L334 0ZM0 0L0 -40L-19 -3M278 0V112"
            stroke={ink}
            fill="none"
            strokeWidth="8"
          />
          <path d="M183 154L278 107L350 154Z" fill="none" stroke={ink} strokeWidth="4" />
          <rect x="181" y="151" width="172" height="26" fill={ink} />
        </g>
        <path d="M0 811H720M93 796H580" stroke={ink} strokeWidth="28" />
        {many(9, (i) => (
          <circle key={i} cx={123 + 51 * i} cy="792" r={4} fill="#ffb655" opacity={1 - l} />
        ))}
      </>
    );
  },
};
