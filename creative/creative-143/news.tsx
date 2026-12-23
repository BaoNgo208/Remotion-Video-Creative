import {
  bg,
  blue,
  clamp,
  ease,
  Earth,
  ink,
  ivory,
  many,
  moon,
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
import { lander } from "./flight";

function columns(x: number, y: number, n: number, rows: number, w: number) {
  return (
    <g transform={tr(x, y)} fill={ink} opacity=".73">
      {many(n, (j) => (
        <g key={j} transform={tr(j * w, 0)}>
          {many(rows, (i) => (
            <rect
              key={i}
              y={i * 13}
              height="5"
              width={(w - 16) * (i % 7 === 6 ? 0.63 : 0.94 + rand(i + j) * 0.06)}
            />
          ))}
        </g>
      ))}
    </g>
  );
}
function year(x: number, y: number, t: string, color: string) {
  return (
    <g transform={tr(x, y)}>
      <path d="M0 -127H533M0 29H533" stroke={color} strokeWidth="6" />
      <text
        fill={color}
        fontFamily="Georgia,serif"
        fontWeight="900"
        fontSize={t.length > 4 ? 123 : 170}
        textLength="520"
        lengthAdjust="spacingAndGlyphs"
      >
        {t}
      </text>
    </g>
  );
}
function listener(x: number, y: number, s: number, a: number) {
  return (
    <g transform={tr(x, y, s, a)} fill="#0c0e18" stroke="#915339" strokeWidth="4">
      <path d="M-160 483L-145 204Q-142 157 -90 142L-45 116L-47 80Q-75 61 -81 7Q-98 -105 -13 -107Q73 -122 84 -32L79 17Q101 0 92 39L68 61L46 85L47 112L125 153Q153 174 161 228L199 485Z" />
      <path
        d="M-65 -78Q-16 -156 71 -79L96 -27L48 -61L60 -45L0 -79L-42 -68Z"
        fill="#2e2021"
        stroke="none"
      />
      <path d="M-100 158L-56 119L21 151L60 123L104 151L34 191Z" fill="#532e28" stroke="none" />
    </g>
  );
}
export const news: Record<string, Shot> = {
  television: (p, f) => {
    const q = 1 - ease(p, 0.65, 0.83);
    return (
      <>
        {bg("#4a2d28")}
        {many(14, (i) => (
          <path key={i} d={"M" + 56 * i + " 0v950"} stroke="#653528" strokeWidth="32" />
        ))}
        <circle cx="37" cy="371" r="386" fill="url(#heat)" />
        <path d="M42 245H127L180 423H-23Z" fill="#e6ac68" />
        <path d="M397 376L221 135M397 376L605 86" stroke={ink} strokeWidth="6" />
        <rect
          x="124"
          y="347"
          width="500"
          height="386"
          rx="26"
          fill="#8b4c2f"
          stroke="#301a1c"
          strokeWidth="18"
        />
        <rect x="145" y="369" width="458" height="335" rx="15" fill={ink} />
        <g transform={"translate(339 529) scale(" + (1 - ease(p, 0.81, 0.93)) + " " + q + ")"}>
          <rect x="-179" y="-137" width="358" height="274" rx="50" fill="#b2c1b8" />
          <rect x="-165" y="-125" width="330" height="249" rx="48" fill="#263036" />
          <path d="M-162 54Q-86 22 59 53L161 29Q181 128 103 125H-112Q-172 125 -162 54" fill={steel} />
          {lander(0, 82, 0.47 - 0.25 * p)}
          {many(33, (i) => (
            <rect
              key={i}
              x="-168"
              y={-111 + 7 * i + (f % 3)}
              height="2"
              width="336"
              fill={ivory}
              opacity=".22"
            />
          ))}
        </g>
        <rect
          x="181"
          y="528"
          width="316"
          height="3"
          opacity={ease(p, 0.75, 0.83) * (1 - ease(p, 0.82, 0.96))}
          fill={ivory}
        />
        {[435, 514].map((y) => (
          <circle key={y} cx="559" cy={y} r="26" fill="#5f5b4f" stroke={paper} strokeWidth="6" />
        ))}
        {many(9, (i) => (
          <path key={i} d={"M532 " + (581 + i * 10) + "h51"} stroke={steel} strokeWidth="3" />
        ))}
        <path fill="#1c161c" d="M0 725H720V1280H0Z" />
        {listener(72, 733, 1.46, 8)}
        {listener(624, 699, 1.56, -11)}
        {listener(330, 843, 0.93, -5 + 8 * ease(p, 0.12, 0.44))}
        <rect width="720" height="1280" fill={ink} opacity={0.7 * ease(p, 0.8, 1)} />
      </>
    );
  },
  dates: (p) => {
    const a = ease(p, 0.08, 0.78);
    return (
      <>
        {bg(blue)}
        <g transform={tr(15, 93, 1, -3)}>
          <rect width="693" height="1160" fill={paper} />
          {columns(90, 33, 3, 8, 177)}
          {year(96, 318, "1970", red)}
          {columns(90, 403, 3, 40, 179)}
          {many(8, (i) => (
            <circle key={i} cx="35" cy={60 + i * 130} r="13" fill={blue} />
          ))}
        </g>
        <g transform={tr(55 + 22 * a, 103 + 468 * a, 1, 3 + 2 * a)}>
          <rect width="740" height="1180" fill="url(#page)" stroke={ink} strokeWidth="5" />
          {tag(51, 87, "APOLLO 17", 36, blue)}
          {year(50, 249, "12.1972", blue)}
          {columns(51, 324, 3, 45, 183)}
          <path d="M0 0L114 0L10 133Z" fill={ivory} />
        </g>
      </>
    );
  },
  routes: (p) => (
    <>
      {bg("url(#page)")}
      <Earth x={-39} y={971} s={1.09} />
      {moon(611, 246, 0.57)}
      {many(3, (i) => (
        <g key={i}>
          <path
            d={"M104 689Q" + (71 + 305 * i) + " " + (196 + 240 * i) + " 491 361"}
            fill="none"
            stroke={blue}
            strokeWidth="8"
            strokeDasharray="18 9"
            opacity={1 - 0.9 * ease(p, 0.3 + i * 0.18, 0.56 + i * 0.18)}
          />
          <path
            d={"M" + (73 + 143 * i) + " " + (329 + 117 * i) + "l113 102m-107 -2l104 -109"}
            stroke={red}
            strokeWidth="16"
            {...stroke(ease(p, 0.07 + i * 0.18, 0.35 + i * 0.18))}
          />
        </g>
      ))}
    </>
  ),
  press: (p) => (
    <>
      {bg(ink)}
      {["1961", "1969", "1970"].map((t, i) => {
        const a = i ? ease(p, 0.03 + (2 - i) * 0.24, 0.39 + (2 - i) * 0.24) : 0;
        return (
          <g key={t} transform={tr(16 - i * 28 - 1040 * a, 42 + 45 * i - 307 * a, 1, 2 - i * 4 - 17 * a)}>
            <rect width="800" height="1300" fill={paper} stroke={blue} strokeWidth="7" />
            {columns(48, 72, 4, 10, 162)}
            {year(85, 402, t, i ? blue : red)}
            <rect x="52" y="477" width="389" height="397" fill={blue} />
            <g transform={tr(247, 644, 0.51, -29)}>
              <circle r="243" fill={red} />
              <ellipse rx="384" ry="122" fill="none" stroke={paper} strokeWidth="12" />
              <circle cx="347" cy="53" r="34" fill={ivory} />
            </g>
            {columns(469, 477, 1, 31, 169)}
            {columns(53, 891, 3, 21, 205)}
          </g>
        );
      })}
    </>
  ),
  pledge: (p) => {
    const a = ease(p, 0.33, 1);
    return (
      <>
        {bg(paper)}
        {many(6, (i) => (
          <rect key={i} x={158 * i - 105} width="83" height="1280" fill={red} />
        ))}
        {bg("url(#dot)")}
        <path d={"M-15 0H750V" + (100 + 845 * a) + "L-10 " + (426 + 844 * a) + "Z"} fill={blue} />
        <g opacity={a}>{moon(539, 269, 0.39)}</g>
        <g transform={tr(-150 * a, 276 * a, 1.1, -7)}>
          {[
            [-5, 536, -30],
            [567, 444, 23],
            [222, 390, -7],
            [386, 487, 8],
          ].map(([x, y, r]) => (
            <g key={x} transform={tr(x, y, 1, r)}>
              <path d="M0 10V650" stroke={ink} strokeWidth="20" />
              <path d="M-5 16V650" stroke={steel} strokeWidth="5" />
              <rect
                x="-65"
                y="-96"
                rx="51"
                width="130"
                height="207"
                fill={ink}
                stroke={paper}
                strokeWidth="8"
              />
              {many(8, (i) => (
                <rect key={i} x="-51" y={i * 19 - 68} width="102" height="8" fill={steel} rx="4" />
              ))}
              <rect x="-9" y="-90" width="18" height="191" fill={paper} />
            </g>
          ))}
          <path d="M-92 718L810 623V1240H-92" fill={ink} stroke={paper} strokeWidth="14" />
        </g>
      </>
    );
  },
  funding: (p) => (
    <>
      {bg("#264640")}
      {bg("url(#hatch)")}
      {many(9, (i) => (
        <g
          key={i}
          transform={tr(
            61 + (1 - ease(p, i * 0.073, i * 0.073 + 0.28)) * 831,
            98 + 68 * i,
            1,
            12 - i * 2.9,
          )}
        >
          <rect width="592" height="292" fill="#ccd2b1" stroke={ink} strokeWidth="6" />
          <rect
            x="16"
            y="15"
            width="560"
            height="262"
            fill="url(#dot)"
            stroke="#24634d"
            strokeWidth="7"
          />
          {[67, 525].map((x) => (
            <g key={x}>
              <circle cx={x} cy="142" r="51" fill={paper} stroke={ink} strokeWidth="5" />
              {tag(x - 25, 174, "$", 88, "#275443")}
            </g>
          ))}
          {many(12, (k) => (
            <ellipse
              key={k}
              cx="297"
              cy="146"
              rx={92 + 6 * k}
              ry={121 - 3 * k}
              fill="none"
              stroke="#24574e"
              strokeWidth="3"
            />
          ))}
        </g>
      ))}
      <g transform={tr(-120 + 185 * ease(p, 0.68, 0.99), 691, 1, -11)} opacity={ease(p, 0.68, 0.81)}>
        <rect width="533" height="154" fill={red} />
        {tag(26, 114, "APOLLO", 112, paper)}
      </g>
    </>
  ),
  finish: (p) => (
    <>
      {bg(paper)}
      <g transform={tr(431, 521, 1, 19)}>
        {many(21, (i) => (
          <g key={i} transform={tr(0, i * 64 - 640)}>
            <path d="M-57 0H0V32H-57ZM0 32H57V64H0Z" fill={blue} />
          </g>
        ))}
      </g>
      <path d="M-19 954Q144 522 470 501" {...stroke(ease(p, 0, 0.52))} stroke={red} strokeWidth="29" />
      {many(80, (i) => (
        <path
          key={i}
          d={
            "M" +
            (461 + rand(411 + i) * 73) +
            " " +
            (488 + rand(i) * 25) +
            "l" +
            rand(151 + i) * 155 +
            " -8"
          }
          stroke={red}
          strokeWidth={1 + rand(i + 21) * 3}
          {...stroke(clamp((p - 0.44) * 4))}
        />
      ))}
    </>
  ),
  survey: (p) => {
    const a = ease(p, 0.05, 0.72),
      x = 149 + 261 * a,
      y = 703 - 245 * a;
    return (
      <>
        {bg("#bdad91")}
        <g transform={zoom(358, 570, 1.53)}>{moon(358, 570, 1.21)}</g>
        {bg("url(#grid)")}
        <clipPath id="lens">
          <circle cx={x} cy={y} r="173" />
        </clipPath>
        <path d={"M" + x + " " + y + "l310 472"} stroke={ink} strokeWidth="66" />
        <g clipPath="url(#lens)">
          <g transform={zoom(x, y, 1.7)}>{moon(358, 570, 1.85)}</g>
          <circle
            cx="410"
            cy="458"
            r="66"
            fill="none"
            stroke={red}
            strokeWidth="7"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - ease(p, 0.65, 0.94)}
          />
        </g>
        <circle cx={x} cy={y} r="174" fill="none" stroke={ink} strokeWidth="22" />
        <circle cx={x} cy={y} r="160" fill="none" stroke={ivory} strokeWidth="4" />
      </>
    );
  },
  capitol: (p) => (
    <>
      {bg(red)}
      {bg("url(#dot)")}
      <g transform={tr(355, 418 - 246 * ease(p), 1.14, -7)} fill={paper} stroke={blue} strokeWidth="6">
        <path d="M-217 475L-171 264Q-182 68 -41 19L-39 -17H-26V-72L0 -135L26 -72V-17H39L41 19Q182 68 171 264L217 475Z" />
        {many(11, (i) => (
          <path
            key={i}
            d={"M" + (-36 + i * 7.2) + " 25Q" + (-155 + 31 * i) + " 95 " + (-164 + 32.8 * i) + " 243"}
            fill="none"
          />
        ))}
        <path d="M-182 214H182V266H-182ZM-206 416H206V491H-206Z" />
        {many(13, (i) => (
          <rect key={i} x={-179 + 28 * i} y="274" width="17" height="142" fill={blue} />
        ))}
        <path d="M-520 624L0 433L520 624V1180H-520Z" />
        <path d="M-431 612L0 465L431 612Z" fill="url(#hatch)" />
        {many(9, (i) => (
          <rect key={i} x={i * 93 - 413} y="660" width="59" height="366" fill={blue} />
        ))}
      </g>
      <path
        d={"M-20 " + (1395 - 754 * ease(p, 0.64, 1)) + "l800 252v725h-800Z"}
        fill={ink}
        opacity=".76"
      />
    </>
  ),
};
