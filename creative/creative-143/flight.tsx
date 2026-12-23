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
  terrain,
  tr,
  type Shot,
} from "./print";

export function lander(x: number, y: number, s: number) {
  return (
    <g transform={tr(x, y, s)} stroke={ink} strokeWidth="5">
      <path d="M-114 -169H113V-71H-114Z" fill="#ce9034" />
      {many(7, (i) => (
        <path
          key={i}
          d="M0 0L29 91L31 0L0 91Z"
          fill={i % 2 ? "#6d4116" : "#ffda72"}
          strokeWidth="2"
          transform={tr(i * 32 - 111, -165)}
        />
      ))}
      <path d="M-80 -168L-129 -229L-98 -296L-13 -322L105 -300L137 -209L85 -167Z" fill={steel} />
      <path d="M-31 -302H66L99 -256L72 -179H-37L-79 -252Z" fill={ivory} />
      <path d="M-57 -258L-26 -290L-16 -254ZM31 -254L50 -290L81 -265Z" fill={ink} />
      <circle cy="-216" cx="8" r="31" fill="#788389" />
      <path d="M-100 -293L-147 -361M116 -240V-397M66 -303L85 -364M-35 -72L-53 -38H53L35 -72" fill={ink} />
      <path d="M-182 -320Q-103 -287 -114 -393Z" fill={paper} />
      {[-1, 1].map((a) => (
        <g key={a} transform={"scale(" + a + " 1)"}>
          <path d="M89 -161L178 -6M147 -62L79 -71L122 -102" strokeWidth="9" fill="none" />
          <ellipse cx="178" cy="-6" rx="37" ry="8" fill={rust} />
        </g>
      ))}
    </g>
  );
}

export function tower(x: number, y: number, h: number, color: string) {
  return (
    <g transform={tr(x, y)} stroke={color} fill="none">
      {many(h, (i) => (
        <path key={i} transform={tr(0, i * 90)} d="M0 0H99V90H0V0L99 90M99 0L0 90" strokeWidth="8" />
      ))}
      <path d={"M22 0V" + 90 * h + "M72 0V" + 90 * h} strokeWidth="5" />
    </g>
  );
}
function ascent(p: number, f: number, station: boolean) {
  const a = clamp((p - 0.12) / 0.88) ** 1.8,
    t = ease(p, 0, 0.26);
  return (
    <>
      {bg(station ? "url(#sky)" : paper)}
      {!station && <circle cx="545" cy="370" r="336" fill={red} />}
      {bg("url(#dot)")}
      <g transform={tr(0, 550 * a)}>
        {tower(103, 181, 13, station ? ink : blue)}
        {many(4, (i) => (
          <path
            key={i}
            d={"M123 " + (369 + i * 155) + "h" + (195 - 107 * t)}
            stroke={blue}
            strokeWidth="23"
          />
        ))}
      </g>
      <g transform={tr(station ? 394 : 346, 927 - 884 * a, station ? 1.32 : 1, station ? 8 : 0)}>
        <circle cy="39" r={267 * t} fill="url(#heat)" />
        {[-34, 0, 34].map((x, i) => (
          <path
            key={i}
            transform={tr(x, 0)}
            d={"M-21 0L-26 88L0 " + (345 + rand(i + f) * 81) * t + "L26 76L21 0Z"}
            fill="url(#plume)"
            opacity={t}
          />
        ))}
        <path
          d={
            "M-56 -36V-587" +
            (station ? "V-674L0 -765L56 -674" : "L-20 -662V-709L0 -746L20 -709V-662L56 -587") +
            "V-36Z"
          }
          fill={ivory}
          stroke={ink}
          strokeWidth="6"
        />
        {!station && <path d="M0 -739V-814" stroke={ink} strokeWidth="8" />}
        <path
          d="M-56 -200H-20V-71H22V-200H56V-31H-56ZM-56 -504H56V-461H-56ZM-22 -402H22V-318H-22ZM-56 -587H56V-556H-56Z"
          fill={ink}
        />
        <path d="M13 -719L55 -653V-45H13Z" fill="url(#hatch)" />
        <path fill={ink} d="M-49 -110L-85 -15L-49 -32ZM49 -110L85 -15L49 -32ZM-43 -36H43L60 0H-60Z" />
        {tag(-19, -234, "US", 24, red)}
      </g>
      {many(32, (i) => (
        <circle
          key={i}
          cx={360 + (rand(i) - 0.5) * (169 + 950 * p)}
          cy={1150 + rand(i + 303) * 190 - t * 180 + 190 * a}
          r={t * (76 + rand(i + 96) * 141)}
          fill={i % 3 ? paper : steel}
          stroke={ivory}
          strokeWidth="3"
        />
      ))}
    </>
  );
}
export const flight: Record<string, Shot> = {
  orbit: (p) => {
    const a = -2.23 + p * 1.32;
    return (
      <>
        {bg(red)}
        {bg("url(#dot)")}
        <Earth x={275} y={1038} s={1.66} angle={p * 17} />
        <circle cx="275" cy="1038" r="675" fill="none" stroke={paper} strokeWidth="6" />
        <g transform={tr(275 + 675 * Math.cos(a), 1038 + 675 * Math.sin(a), 0.81, 23 + p * 45)}>
          <path
            d="M-49 -41L-207 -255M12 -41L-64 -262M50 0L233 53M41 12L153 144"
            stroke={ink}
            strokeWidth="6"
          />
          <path d="M-76 -38L-133 -143H135L77 -38" fill={blue} stroke={paper} strokeWidth="5" />
          <circle cy="37" r="98" fill={paper} stroke={ink} strokeWidth="8" />
          <circle cy="37" r="92" fill="url(#dot)" />
          <circle cx="-24" cy="29" r="41" fill={ink} stroke={red} strokeWidth="11" />
          <path d="M-89 95Q37 101 95 4Q140 131 -18 142Z" fill={blue} />
        </g>
        {tag(54, 174, "LIÊN XÔ", 40, paper)}
      </>
    );
  },
  return: (p) => (
    <>
      {bg(blue)}
      {bg("url(#grid)")}
      <Earth x={84} y={933} s={0.85} angle={-20} />
      {moon(545, 265, 0.39)}
      <path d="M126 673Q-11 284 436 241" stroke={paper} strokeWidth="7" {...stroke(ease(p, 0, 0.43))} />
      <path
        d="M652 321C718 504 575 827 311 846"
        stroke={red}
        strokeWidth="10"
        {...stroke(ease(p, 0.38, 0.88))}
      />
      <g opacity={ease(p, 0.8, 0.91)}>
        <path d="M357 801L297 848L378 877" fill={red} />
      </g>
      <circle
        cx="545"
        cy="265"
        r={120 + 86 * ease(p, 0.25, 0.52)}
        stroke={paper}
        fill="none"
        opacity={1 - ease(p, 0.28, 0.68)}
        strokeWidth="4"
      />
    </>
  ),
  gantry: (p, f) => ascent(p, f, false),
  launch: (p, f) => ascent(p, f, true),
  landing: (p) => (
    <>
      {bg(ink)}
      {terrain(654)}
      <ellipse cx="428" cy="811" rx={100 + p * 167} ry="36" fill={ink} />
      {lander(346, 816 - 372 * (1 - ease(p, 0, 0.83)), 1.06)}
      {many(55, (i) => (
        <ellipse
          key={i}
          cx={347 + (rand(i) - 0.5) * 998 * ease(p, 0.27, 0.96)}
          cy={805 - 76 * rand(326 + i) * Math.sin(p * 3.14)}
          rx="19"
          ry="4"
          fill={paper}
          opacity={ease(p, 0.24, 0.55) * (1 - ease(p, 0.75, 1))}
        />
      ))}
      {tag(64, 187, "07.1969", 36, paper)}
    </>
  ),
  splash: (p) => {
    const fall = Math.min(p / 0.58, 1);
    return (
      <>
        {bg("#a6c4c4")}
        <circle cx="530" cy="374" r="248" fill={paper} />
        {bg("url(#dot)")}
        <path d="M0 723H720V1280H0Z" fill={blue} />
        <g transform={tr(331 + 30 * p, 436 + 367 * fall, 1, -8 + 10 * fall)}>
          <g transform={tr(0, 300 * ease(p, 0.57, 1), 1, 27 * ease(p, 0.58, 1))}>
            {[-1, 1, 0].map((i) => (
              <g key={i} transform={tr(i * 185, -416 + 54 * Math.abs(i), 1, i * 7)}>
                <path
                  d={"M-108 0L" + -i * 132 + " 343L108 0M-45 -16L" + -i * 132 + " 343L48 -13"}
                  fill="none"
                  stroke={ink}
                  strokeWidth="2.8"
                />
                <path
                  d="M-128 0A128 128 0 0 1 128 0Q105 -31 78 -8Q39 -27 0 -9Q-35 -37 -76 -8Q-105 -31 -128 0"
                  fill={red}
                />
                <path
                  d="M-77 -9Q-65 -127 0 -128Q-41 -93 -32 -19ZM77 -9Q65 -127 0 -128Q41 -93 32 -19Z"
                  fill={ivory}
                />
              </g>
            ))}
          </g>
          <path
            d="M-104 -13L-33 -131H29L104 -13L74 14H-74Z"
            fill="url(#metal)"
            stroke={ink}
            strokeWidth="7"
          />
          <path d="M-72 -51H70M-24 -97H23" stroke={ink} strokeWidth="22" />
        </g>
        {many(8, (i) => (
          <path
            key={i}
            transform={tr(-220 + p * 110 * (i % 2 ? 1 : -1), 798 + i * 47)}
            d="M-50 10q75 -39 150 0t150 0t150 0t150 0t150 0t150 0t150 0V122H-50Z"
            fill={i % 2 ? blue : "#28627a"}
            stroke={paper}
            strokeWidth="8"
          />
        ))}
        {many(50, (i) => {
          const v = clamp((p - 0.55) * 2.7);
          return (
            <circle
              key={i}
              cx={352 + (rand(i) - 0.5) * (152 + 464 * v)}
              cy={802 - 4 * v * (1 - v) * rand(i + 72) * 204}
              r={v ? rand(i + 189) * 22 * (1 - v) : 0}
              fill={ivory}
            />
          );
        })}
      </>
    );
  },
  skylab: (p) => (
    <>
      {bg(ink)}
      {moon(590, 204, 0.09)}
      <Earth x={565} y={1774} s={3.43} angle={15 + p * 8} />
      <g transform={tr(195 + 267 * p, 566 - 64 * p, 0.86, -23)}>
        <rect x="-221" y="-79" width="321" height="158" rx="32" fill="url(#metal)" />
        <path d="M-180 -79H-19V78H-180Z" fill="#b68137" />
        <rect x="-179" y="-79" width="160" height="158" fill="url(#hatch)" />
        <path d="M27 -82H114L161 -37H260V43H161L114 73H27Z" fill={ivory} />
        <path d="M-170 76H-105V328H-170Z" fill={blue} stroke={paper} strokeWidth="5" />
        {many(10, (i) => (
          <path key={i} d={"M-169 " + (89 + i * 24) + "h64"} stroke={steel} strokeWidth="3" />
        ))}
        <g transform={tr(108, -91, 1, 36)}>
          {many(4, (i) => (
            <g key={i} transform={tr(0, 0, 1, i * 90)}>
              <rect x="-29" y="-247" width="58" height="211" fill={blue} stroke={paper} strokeWidth="5" />
              {many(8, (k) => (
                <path key={k} d={"M-29 " + (-222 + 24 * k) + "h58"} stroke={steel} strokeWidth="3" />
              ))}
            </g>
          ))}
          <circle r="49" fill={steel} stroke={ivory} strokeWidth="6" />
          <circle r="24" fill={ink} />
        </g>
      </g>
      {tag(64, 220, "SKYLAB", 45, ivory)}
    </>
  ),
};
