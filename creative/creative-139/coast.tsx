import {
  type Shot,
  ink,
  night,
  blue,
  sea,
  mint,
  cream,
  gold,
  rust,
  red,
  peach,
  paper,
  list,
  T,
  R,
  ease,
  bg,
  label,
  sun,
  birds,
  clouds,
  water,
  sail,
  hills,
  pine,
  house,
  town,
  petal,
  bloom,
  leaf,
  portrait,
  face,
  wheel,
  chair,
  rays,
  trace,
} from "./prints";

const tower = (
  <path
    fill={blue}
    fillRule="evenodd"
    d="M0 0Q-48 -44 -88 0H-132Q-64 -84 -54 -360H-43Q-32 -83 36 0ZM-79 -91H-21L-49 -232Z M-92 -81H-5V-69H-92ZM-75 -170H-22V-161H-75Z"
  />
);
export const garden = (p: number) => (
  <>
    {bg("url(#sun)")}
    {clouds(p)}
    <path fill={mint} d="M0 506H720V1280H0Z" />
    <path fill={cream} d="M344 507H376L820 1280H-100Z" />
    {list(8, (i) => (
      <g>
        {[-1, 1].map((d) => (
          <g key={d}>
            {pine(
              360 + d * (67 + 43 * i + 33 * p),
              530 + i * i * 8 + 30 * p,
              0.38 + 0.22 * i,
              i % 2 ? blue : sea,
            )}
            {bloom(360 + d * (50 + i * 39 + 35 * p), 540 + i * i * 8 + 30 * p, 0.08 + i * 0.066)}
          </g>
        ))}
      </g>
    ))}
    <ellipse cx="360" cy="557" rx="77" ry="17" fill={blue} />
    <path
      d="M360 548Q260 356 297 494M360 548Q448 332 425 490"
      fill="none"
      stroke={cream}
      strokeWidth="6"
      strokeDasharray="22 5"
      strokeDashoffset={-p * 250}
    />
    {birds(115, 360, p, 1.2, ink, 2)}
  </>
);
const slit = "M-34 518Q289 172 746 495Q375 879 -34 518";
const car = (p: number) => (
  <g transform={T(-242 + 1240 * p, 790, 1.16)}>
    <path
      d="M-221 -26V-73L-190 -93L-172 -184H-21L10 -106L154 -93L167 -30Z"
      fill={red}
      stroke={ink}
      strokeWidth="9"
    />
    <path d="M-162 -166H-98V-106H-173ZM-88 -166H-29L-6 -106H-88Z" fill={ink} />
    <path d="M-193 -188H-9M-224 -24H190" stroke={ink} strokeWidth="16" />
    {list(6, (i) => (
      <path transform={T(39 + i * 11, -86)} d="M0 0V38" stroke={rust} strokeWidth="5" />
    ))}
    {[-145, 112].map((x) => (
      <g key={x}>
        <circle cx={x} r="51" fill={paper} />
        {wheel(x, 0, 0.53, 1255 * p)}
      </g>
    ))}
    <circle cx="163" cy="-83" r="15" fill={gold} />
  </g>
);
export const Coast = ({ id, p, t }: Shot) => {
  const q = ease(p),
    a = Math.sin(t * 2);
  switch (id) {
    case "iris":
      return (
        <>
          {bg("url(#sand)")}
          <defs>
            <clipPath id="eye">
              <path d={slit} />
            </clipPath>
          </defs>
          <path d="M-15 394Q219 46 630 287Q263 165 -15 394" fill={ink} />
          <g clipPath="url(#eye)">
            <path d={slit} fill={cream} />
            <g transform={T(66 - 95 * q, 0)}>
              <clipPath id="iris">
                <circle cx="347" cy="516" r="177" />
              </clipPath>
              <g clipPath="url(#iris)">
                {bg("url(#dusk)")}
                {sun(349, 481, 88)}
                {water(p, 528)}
                {sail(275 + 122 * p, 554, 0.65, a * 2)}
                <circle cx="415" cy="435" r="19" fill={cream} />
              </g>
              <circle cx="347" cy="516" r="182" stroke={ink} strokeWidth="17" fill="none" />
            </g>
            <path
              d={"M-20 0H760V500Q336 " + (510 - 370 * ease(p, 0, 0.32)) + " -20 525Z"}
              fill={paper}
            />
          </g>
          <path
            d="M-40 522Q305 121 762 492Q281 197 -40 522M0 547Q344 841 729 497Q343 878 0 547"
            fill={ink}
          />
          {label(351, 829, 52, "Nhớ một thời chưa sống?", ink)}
        </>
      );
    case "name":
      return (
        <>
          {bg("url(#night)")}
          {rays(354, 515, 2.5)}
          {sun(354, 515, 245, red)}
          {label(350, 541, 132, "Anemoia")}
          {water(p, 575, ink)}
          {list(16, (i) => (
            <path
              fill={i % 3 === 0 ? cream : red}
              opacity={0.85 - i * 0.045}
              transform={T(136 + i * 8 + 42 * Math.sin(i * 2 + t * 2), 590 + i * 18)}
              d={"M0 0h" + (425 - i * 16) + "l-73 10H65Z"}
            />
          ))}
          {birds(62, 283, p, 0.7, cream)}
        </>
      );
    case "age":
      return (
        <>
          {bg("url(#sun)")}
          <g transform={T(240 + 210 * q, 565, 1.36)} opacity=".52">
            <path d={portrait} fill={rust} />
          </g>
          {face(291 - 80 * q, 584, 1.4, peach, blue)}
          <path
            d={"M" + (840 - 1190 * q) + " 0l-505 1280h212L" + (1052 - 1190 * q) + " 0Z"}
            fill={cream}
            opacity=".23"
          />
        </>
      );
    case "beach":
      return (
        <>
          {bg("url(#day)")}
          {clouds(p)}
          {sun(198, 390, 104, cream)}
          <g transform={T(573, 596, 0.89)}>{tower}</g>
          {water(p)}
          {sail(222 + 82 * p, 650, 0.4, a * 3)}
          <path d="M0 757Q253 863 720 713V1280H0" fill={paper} />
          <g transform={T(147, 882, 1, -9 + a * 0.6)}>
            <path stroke={ink} strokeWidth="10" d="M0 0V-423" />
            <path fill={cream} d="M-264 -288Q0 -556 264 -288Z" />
            <path
              fill={red}
              d="M-264 -288Q0 -556 264 -288H171Q0 -556 -171 -288ZM-68 -288Q0 -556 68 -288Z"
            />
          </g>
          {chair(370, 917, 0.81)}
          {birds(146, 235, p, 0.88)}
          {label(357, 128, 38, "Trong tưởng tượng…", ink)}
        </>
      );
    case "wind":
      return (
        <>
          {bg(paper)}
          <g transform={T(488, 728, 1.2, 23)}>
            {list(13, (i) => (
              <path
                transform={R(i * 11 - 66)}
                fill={i % 2 ? peach : rust}
                d="M0 0L-19 -123Q0 -173 19 -123Z"
              />
            ))}
          </g>
          {list(5, (i) => (
            <path
              transform={T(0, 435 + 351 * Math.sin(p * 2.8) - i * 40)}
              d="M0 -900H720V30Q492 99 320 -15T0 -68Z"
              fill={[cream, mint, sea, blue, "url(#deep)"][i]}
            />
          ))}
          {list(28, (i) => (
            <circle
              cx={i * 29}
              cy={423 + 351 * Math.sin(p * 2.8) - 65 * Math.sin(i * 0.21)}
              r={4 + (i % 6)}
              fill={cream}
            />
          ))}
        </>
      );
    case "motor":
      return (
        <>
          {bg("url(#dusk)")}
          {sun(554, 421, 138)}
          {water(p, 556)}
          <path d="M0 740H720V1280H0Z" fill={blue} />
          <path d="M0 740H720M0 912H720" stroke={cream} strokeWidth="10" />
          {car(p)}
          {list(3, (i) => (
            <path
              d="M-16 930L-5 283H5L16 930ZM-24 286L-41 196L0 159L41 196L24 286Z"
              transform={T(260 + i * 787 - 1320 * p, 0)}
              fill={ink}
            />
          ))}
          <rect width="720" height="1280" fill={cream} opacity={ease(p, 0.67, 1) * 0.85} />
        </>
      );
    case "room":
      return (
        <>
          {bg(night)}
          <clipPath id="pane">
            <path d="M127 824V310A251 238 0 0 1 629 310V824Z" />
          </clipPath>
          <g clipPath="url(#pane)">
            {bg("url(#dusk)")}
            {sun(475, 474, 105)}
            {water(p, 551)}
            {sail(439 + 44 * p, 620, 0.55)}
            <rect width="720" height="1280" opacity={q * 0.36} fill={night} />
          </g>
          <path stroke={night} strokeWidth="15" d="M363 40V849M100 331H700" />
          <path
            d={"M660 0Q" + (560 - q * 460) + " 395 " + (547 - q * 207) + " 938L750 990V0"}
            fill={paper}
            opacity=".7"
          />
          {face(210, 694, 0.92, ink, blue)}
          <path d="M0 824Q96 801 308 897L386 1280H0" fill={rust} />
        </>
      );
    case "door":
      return (
        <>
          {bg(ink)}
          {list(6, (i) => (
            <path
              transform={T(360, 477, 1 + i * 0.44)}
              d="M-134 275V-233H134V275"
              fill="none"
              stroke={blue}
              strokeWidth="6"
            />
          ))}
          <path
            d={"M226 244H" + (495 - 266 * q) + "V752L" + (743 - 508 * q) + " 1280H-110L226 752Z"}
            fill="url(#sun)"
          />
          <path d="M226 752H495" stroke={gold} strokeWidth="5" />
        </>
      );
    case "dial":
      return (
        <>
          {bg(rust)}
          <g transform={T(256, 580, 1.16, -20)}>
            <circle cy="-358" r="58" stroke={gold} strokeWidth="24" fill="none" />
            <circle r="332" fill={gold} />
            <circle r="304" fill={paper} stroke={ink} strokeWidth="8" />
            {list(60, (i) => (
              <path
                opacity={1 - ease(p, 0.18 + i / 100, 0.41 + i / 102)}
                transform={R(i * 6)}
                d={i % 5 ? "M0 -290v17" : "M0 -290v57"}
                stroke={ink}
                strokeWidth={i % 5 ? 3 : 10}
              />
            ))}
            <path transform={R(77 - 432 * q)} fill={ink} d="M0 -259L13 -20L0 50L-13 -20Z" />
            <path transform={R(-40 - 36 * q)} fill={red} d="M0 -184L19 0L0 52L-19 0Z" />
            <circle r="16" fill={ink} />
          </g>
        </>
      );
    case "sands":
      return (
        <>
          {bg("url(#night)")}
          <clipPath id="glass">
            <path d="M141 236Q143 446 350 547Q147 663 141 853H579Q573 663 370 547Q571 446 579 236Z" />
          </clipPath>
          <g clipPath="url(#glass)">
            {bg(blue)}
            <rect x="100" y={269 + 274 * q} width="520" height={280 * (1 - q)} fill={gold} />
            {sun(396, 807 - 152 * q, 62)}
            <g transform={T(0, 250 * (1 - q))}>
              {hills(p, 819)}
              {house(408, 801, 0.46)}
            </g>
            <path
              d="M360 533V802"
              stroke={gold}
              strokeWidth="6"
              strokeDasharray="8 6"
              strokeDashoffset={-320 * p}
              opacity={1 - ease(p, 0.82, 1)}
            />
          </g>
          <path d="M99 218H621M99 873H621" stroke={gold} strokeWidth="37" />
          <path d="M118 218V873M602 218V873" stroke={paper} strokeWidth="9" />
        </>
      );
    case "spool":
      return (
        <>
          {bg(paper)}
          {trace("M142 272C659 153 638 534 267 573S289 981 535 764", q, rust, 12)}
          {[
            [142, 272],
            [535, 764],
          ].map(([x, y], i) => (
            <g key={i} transform={T(x, y, 1, 360 * p * (i ? -1 : 1))}>
              <circle r="157" fill={ink} />
              {list(13, (k) => (
                <circle r={45 + k * 8} fill="none" stroke={i ? red : mint} strokeWidth="5" />
              ))}
              <circle r="28" fill={gold} />
              <path d="M0 42V138" stroke={paper} strokeWidth="7" />
            </g>
          ))}
        </>
      );
    case "border":
      return (
        <>
          {bg("url(#dusk)")}
          {hills(1 - p, 542)}
          {town(p, 708, 0.65)}
          {water(p, 744 - 267 * q)}
          <g transform="translate(720 1210) scale(-1 -1)" opacity=".35">
            {town(1 - p, 356, 0.8)}
          </g>
        </>
      );
    case "cake":
      return (
        <>
          {bg(night)}
          <ellipse cx="360" cy="871" rx="327" ry="58" fill={mint} />
          <rect x="92" y="671" width="536" height="184" rx="34" fill={rust} />
          <ellipse cx="360" cy="667" rx="268" ry="66" fill={cream} />
          {list(13, (i) => (
            <circle r="22" cx={110 + i * 41} cy={698 - 34 * Math.cos(i * 0.52)} fill={paper} />
          ))}
          <path d="M360 654V451" stroke={red} strokeWidth="39" strokeDasharray="22 1" />
          <g transform={T(360, 455, 1 - ease(p, 0.3, 0.45))}>
            <circle cy="-66" r="294" fill="url(#glow)" />
            <path fill={gold} d="M0 0Q-70 -27 3 -132Q72 -19 0 0" />
          </g>
          {trace("M360 450Q429 382 353 307T460 125", ease(p, 0.42, 1), mint, 5)}
        </>
      );
    case "rose":
      return (
        <>
          {bg("url(#day)")}
          {list(9, (i) => (
            <path
              d="M-400 0L600 1300M600 0L-400 1300"
              transform={T(i * 164 - 540, 0)}
              stroke={blue}
              opacity=".4"
              strokeWidth="12"
            />
          ))}
          <path d="M333 492Q445 764 256 1280" stroke={ink} strokeWidth="22" fill="none" />
          {leaf(368, 754, 2, 0, blue)}
          {leaf(346, 849, 2, -108)}
          {bloom(313, 459, 1.95, q)}
          {petal(429 + 155 * q, 507 + 425 * ease(p, 0.36, 1), 1.3, 160 * q)}
        </>
      );
    default:
      return garden(p);
  }
};
