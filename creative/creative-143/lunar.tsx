import {
  bg,
  clamp,
  Crater,
  ease,
  Earth,
  ink,
  ivory,
  many,
  paper,
  rand,
  rust,
  steel,
  tag,
  terrain,
  tr,
  zoom,
  type Shot,
} from "./print";

function dust(x: number, y: number, n: number, t: number) {
  return many(n, (i) => {
    const v = clamp((t - rand(i + 44) * 0.26) * 1.5);
    return (
      <path
        key={i}
        transform={tr(
          x + rand(i) * 80 - 40 + (rand(i + 69) - 0.5) * 650 * v,
          y - 4 * v * (1 - v) * (34 + rand(i + 300) * 220) + v * rand(i) * 100,
          0.3 + rand(200 + i) * 2,
          520 * v,
        )}
        d="M-3 1L-2 -3L3 -1L5 2Z"
        fill={i % 3 ? paper : ink}
        opacity={1 - v * v}
      />
    );
  });
}
const rocks = many(110, (i) => (
  <g
    key={i}
    transform={tr(rand(42 + i) * 800 - 40, rand(i + 222) * 1330, 0.1 + rand(i + 672) ** 4 * 1.4)}
  >
    <path d="M-21 7L10 -3L68 10L8 16Z" fill={ink} opacity=".83" />
    <path d="M-26 6L-18 -8L-4 -14L16 -9L25 8L4 13Z" fill="#41414b" />
    <path d="M-26 6L-18 -8L-4 -14L16 -9L0 -5L-6 4Z" fill="#d0cbbb" />
  </g>
));
function vein(x: number, y: number, s: number) {
  return (
    <g transform={tr(x, y, s, -13)}>
      <path
        fill="#682f1d"
        d="M-180 0L-77 -10L-71 -25L1 -17L39 -28L99 -7L154 -8L132 2L51 8L22 27L-54 13Z"
      />
      {many(145, (i) => (
        <ellipse
          key={i}
          cx={(rand(i) - 0.5) * 332}
          cy={(rand(i + 341) - 0.5) * rand(745 + i) * 78}
          rx={2 + rand(621 + i) * 10}
          ry={rand(411 + i) * 6}
          fill={["#ab5027", rust, "#faac57", "#763521"][i % 4]}
        />
      ))}
    </g>
  );
}
const ground = (
  <>
    {bg("url(#dust)")}
    {bg("url(#rock)")}
    {rocks}
  </>
);
function sole(x: number, y: number, s: number, a: number) {
  return (
    <g transform={tr(x, y, s, a)}>
      <rect
        x="-24"
        y="-51"
        width="48"
        height="105"
        rx="18"
        fill="#292f39"
        stroke="#d6ccbc"
        strokeWidth="3"
      />
      {many(9, (i) => (
        <path key={i} d={"M-19 " + (i * 10 - 39) + "h38"} stroke="#979591" strokeWidth="5" />
      ))}
    </g>
  );
}
function bead(x: number, y: number, s: number) {
  return (
    <g transform={tr(x, y, s)}>
      <ellipse cy="74" cx="36" rx="99" ry="48" fill="#4c180c" opacity=".38" />
      <circle r="100" fill="url(#glass)" stroke="#f7ba67" strokeWidth="3" />
      <path d="M-79 -23Q-55 -93 12 -82Q-41 -71 -79 -23M15 86Q59 79 81 13Q86 78 15 86" fill="#ffe4ac" />
      <ellipse cx="-37" cy="-54" rx="18" ry="9" transform="rotate(-26 -37 -54)" fill="white" />
      <circle cx="43" cy="28" r="12" fill="none" stroke="#ffb366" strokeWidth="2" />
    </g>
  );
}
export const lunar: Record<string, Shot> = {
  heel: (p) => {
    const a = ease(p, 0.07, 0.86);
    return (
      <>
        {ground}
        {vein(344, 701, 0.67)}
        <ellipse
          cx={371 - 320 * a}
          cy="691"
          rx={356 - 130 * a}
          ry="97"
          opacity={0.8 - 0.7 * a}
          fill={ink}
        />
        <g transform={tr(60 - 400 * a, 683 - 762 * a, 1, -19 * a)}>
          <path
            d="M52 -842H448L402 -391L420 -318L584 -208Q650 -169 626 -55H8L4 -285L51 -408Z"
            fill={paper}
            stroke={ink}
            strokeWidth="11"
          />
          <path
            d="M58 -592L402 -530L105 -515L344 -468L135 -448L244 -413L31 -373ZM56 -835H146L174 -603L69 -626Z"
            fill="#999c9a"
          />
          <path
            d="M18 -344L409 -384L435 -290L229 -251L194 -129L412 -146L553 -230Q645 -200 633 -92L603 -24H10Z"
            fill={steel}
            stroke={ink}
            strokeWidth="8"
          />
          <path
            d="M26 -314L390 -335M32 -288L405 -307M56 -241L58 -131L161 -139L182 -245Z"
            fill="none"
            stroke={ink}
            strokeWidth="11"
          />
          <path d="M-3 -89L629 -113L642 -36L552 23L21 32Z" fill="#282e38" />
          {many(12, (i) => (
            <path
              key={i}
              transform={tr(i * 50, 21 - i * 1.5)}
              fill="#595d61"
              stroke={ink}
              strokeWidth="6"
              d="M0 -40H36L44 32L3 36Z"
            />
          ))}
        </g>
        {dust(332, 681, 90, p)}
      </>
    );
  },
  ridge: (p) => (
    <>
      {bg("#080d15")}
      <Earth x={541} y={234 - p * 95} s={0.12} angle={-24} />
      <g transform={tr(-44 * p, 80 - 202 * ease(p))}>
        {terrain(574)}
        {many(12, (i) => (
          <g key={i}>{sole(180 + 21 * i + (i % 2) * 26, 593 + 5 * i * i, 0.14 + i * 0.042, 18)}</g>
        ))}
        {vein(481, 854, 0.32)}
        <path d="M481 850L539 644" stroke={ink} strokeWidth="8" />
        <path d="M479 850L538 644" stroke={ivory} strokeWidth="3" />
        <path d="M519 647L524 627L567 639L560 660Z" fill={steel} />
      </g>
      <path
        transform={tr(-210 * p, 170 - 370 * p)}
        d="M-65 1040L158 689L225 705L366 967L320 1236H-60Z"
        fill="#222732"
      />
      <path
        transform={tr(-210 * p, 170 - 370 * p)}
        d="M-35 963L158 689L225 705L135 801L114 941Z"
        fill="#898585"
      />
      <g opacity={1 - ease(p, 0.6, 0.95)}>
        {tag(62, 214, "APOLLO 17", 38, paper)}
        {tag(63, 262, "12.1972", 29, rust)}
      </g>
    </>
  ),
  sample: (p) => {
    const a = ease(p, 0, 0.55),
      b = ease(p, 0.52, 0.99);
    return (
      <>
        {ground}
        {vein(328, 634, 1.16)}
        <g transform={tr(788 - 475 * a + 174 * b, 421 + 211 * a - 382 * b, 1 + b * 0.47, -30 + 19 * b)}>
          <path d="M87 -15H970V17H87" fill="url(#metal)" stroke={ink} strokeWidth="6" />
          <path d="M-135 -77H60L135 -21V24L60 72H-135Z" fill="#4a5864" stroke={ivory} strokeWidth="9" />
          <g opacity={ease(a, 0.64, 0.91)}>{vein(-24, 2, 0.56)}</g>
          <path d="M-135 68L68 63L125 22L74 86L-129 98Z" fill={steel} />
        </g>
        {dust(320, 635, 50, clamp((p - 0.42) * 1.7))}
      </>
    );
  },
  lab: (p) => (
    <>
      {bg("url(#deep)")}
      <circle cx="358" cy="764" r="302" fill="#bcece0" opacity=".22" />
      <path d="M-30 711L580 684L814 810L-31 878Z" fill={ink} />
      <path d="M17 750L506 707L652 756L159 807Z" fill="#a4d6ce" stroke={ivory} strokeWidth="4" />
      {vein(355, 755, 0.42)}
      <g transform={tr(350, -66 + 158 * ease(p, 0, 0.64))}>
        <path
          d="M-208 -220H208V352L136 417V512L84 581H-84L-136 512V417L-208 352Z"
          fill="url(#metal)"
          stroke={ink}
          strokeWidth="9"
        />
        {many(10, (i) => (
          <rect key={i} x="-209" y={211 + 12 * i} width="418" height="7" fill={ink} />
        ))}
        <path d="M-136 470H136M-104 557H104" stroke={ink} strokeWidth="20" />
        <path d="M-135 421H135" stroke={rust} strokeWidth="12" />
      </g>
      <circle cx="355" cy="746" r={640 * ease(p, 0.67, 1)} fill={paper} />
    </>
  ),
  glass: (p) => (
    <>
      {bg(ink)}
      <g transform={zoom(346, 575, 1 + 6 * ease(p, 0.53, 1))}>
        <circle cx="346" cy="575" r="438" fill={paper} />
        <circle cx="346" cy="575" r="422" fill="url(#dot)" opacity=".27" />
        {many(34, (i) => (
          <g key={i}>
            {bead(
              346 + Math.cos(2.4 * i) * (161 + i * 6.7),
              575 + Math.sin(2.4 * i) * (161 + i * 6.7),
              0.24 + rand(i) * 0.52,
            )}
          </g>
        ))}
        {bead(346, 575, 1.16)}
      </g>
    </>
  ),
  fountain: (p, f) => (
    <>
      {bg("#0f101b")}
      <circle cx="358" cy="750" r={710 - 260 * p} fill="url(#heat)" />
      <path d="M-30 699L60 697L216 635L353 688L591 577L795 555V1280H-30" fill="#572e2b" />
      <path d="M-20 859L185 779L270 730L374 757L482 719L730 835V1280H-20" fill="#1c1921" />
      <path
        d="M167 786L269 730L373 750L463 728L392 779L403 821L306 901L365 944L216 1062L327 946L263 895L374 810L356 769Z"
        fill="url(#plume)"
      />
      {many(125, (i) => {
        const t = (f + 27 - i * 0.96) / (60 + rand(i + 3) * 55);
        if (t < 0 || t > 1) return null;
        const h = 112 + rand(i + 134) * 580,
          dx = rand(i) * 1220 - 610;
        return (
          <g
            key={i}
            transform={tr(
              350 + dx * t,
              748 - 4 * h * t * (1 - t) + 124 * t,
              1,
              (Math.atan2(dx, 4 * h * (1 - 2 * t)) * 180) / Math.PI,
            )}
          >
            <path d="M0 0L0 44" stroke="#ff993d" strokeWidth="2" opacity={0.74 * (1 - t)} />
            <circle
              r={2 + rand(i + 512) ** 4 * 17}
              fill={t < 0.36 ? "#ffdf8a" : t < 0.67 ? rust : "#703024"}
            />
          </g>
        );
      })}
      <rect width="720" height="1280" fill="#080f17" opacity={0.8 * ease(p, 0.67, 1)} />
    </>
  ),
  valley: (p) => (
    <>
      {bg(ink)}
      <g transform={tr(47 - 233 * p, 72 - 166 * p, 1.25, 9)}>
        {terrain(360)}
        <Crater x={413} y={596} s={2.6} />
        <Crater x={540} y={798} s={1.2} />
      </g>
      <path d={"M" + (742 - 270 * p) + " 0q-422 451 -293 1280h650V0"} fill={ink} opacity=".83" />
    </>
  ),
  rust: (p) => (
    <g transform={zoom(352, 562, 1 + 3 * (1 - ease(p, 0.13, 1)))}>
      {ground}
      {vein(352, 562, 0.86)}
      {bead(352, 562, 0.17)}
    </g>
  ),
  choice: (p) => {
    const a = ease(p, 0, 0.39);
    return (
      <g transform={zoom(360, 416, 1 + 1.22 * (1 - a))}>
        {ground}
        <Crater x={124} y={245} r={-33} s={2.8} />
        <Crater x={623} y={707} r={-64} s={1.33} />
        {vein(363, 419, 0.42)}
        {many(11, (i) => (
          <g key={i} opacity={ease(p, 0.36 + i * 0.02, 0.39 + i * 0.02)}>
            {sole(97 + i * 21 + (i % 2) * 30, 1090 - i * 56, 0.55, -8 + 28 - (i % 2) * 12)}
          </g>
        ))}
        {many(51, (i) => (
          <g
            key={i}
            opacity={ease(p, 0.595 + i * 0.0056, 0.61 + i * 0.0056)}
            transform={tr(624 - 4.1 * i, 1113 - 12.6 * i, 1, -18)}
          >
            {[-33, 33].map((x) => (
              <path
                key={x}
                transform={tr(x, 0)}
                d="M-14 -3L0 1L14 -3"
                fill="none"
                stroke={ink}
                strokeWidth="7"
              />
            ))}
          </g>
        ))}
      </g>
    );
  },
};
