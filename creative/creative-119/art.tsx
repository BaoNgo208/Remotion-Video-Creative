import type { ReactNode } from "react"; 
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion"; 
 
const gold = "#f5cb82"; 
const cream = "#ffdda0"; 
const night = "#111d35"; 
 
export const ramp = (value: number, start: number, end: number) => 
  interpolate(value, [start, end], [0, 1], { 
    extrapolateLeft: "clamp", 
    extrapolateRight: "clamp", 
    easing: Easing.inOut(Easing.sin), 
  }); 
 
const useShot = () => { 
  const frame = useCurrentFrame(); 
  const { fps, durationInFrames } = useVideoConfig(); 
  return { t: frame / fps, length: (durationInFrames - 1) / fps }; 
}; 
 
const Art = ({ children, wash }: { children: ReactNode; wash: readonly [string, string, string] }) => ( 
  <AbsoluteFill> 
    <svg width={720} height={1280} viewBox="0 0 720 1280" aria-hidden="true"> 
      <defs> 
        <linearGradient id="sky" x2="0" y2="1"> 
          <stop stopColor={wash[0]} /> 
          <stop offset=".59" stopColor={wash[1]} /> 
          <stop offset="1" stopColor={wash[2]} /> 
        </linearGradient> 
        <linearGradient id="stone" x2=".17" y2="1"> 
          <stop stopColor="#ffe0a0" /> 
          <stop offset="1" stopColor="#9e4f38" /> 
        </linearGradient> 
        <linearGradient id="shaft" x2="0" y2="1"> 
          <stop stopColor="#ffdc91" stopOpacity=".95" /> 
          <stop offset="1" stopColor="#e58c50" stopOpacity=".08" /> 
        </linearGradient> 
        <radialGradient id="aureole"> 
          <stop stopColor="#ffc97b" stopOpacity=".55" /> 
          <stop offset="1" stopColor="#ffc97b" stopOpacity="0" /> 
        </radialGradient> 
        <pattern id="ink-grain" width="137" height="107" patternUnits="userSpaceOnUse"> 
          {Array.from({ length: 95 }, (_, i) => ( 
            <path key={i} d={["M", random(i + "grain-x") * 137, 
              random(i + "grain-y") * 107, "h", .6 + random(i + "grain-w") * 3].join(" ")} 
              fill="none" stroke={i % 3 === 0 ? "#fff0c4" : "#1f1223"} 
              strokeWidth={.4 + random(i + "grain-h") * .8} /> 
          ))} 
        </pattern> 
      </defs> 
      <rect width="720" height="1280" fill="url(#sky)" /> 
      {children} 
      <rect width="720" height="1280" fill="url(#ink-grain)" opacity=".23" /> 
    </svg> 
  </AbsoluteFill> 
); 
 
const Sun = ({ x, y, radius }: { x: number; y: number; radius: number }) => ( 
  <g transform={["translate(", x, y, ")"].join(" ")}> 
    <circle r={radius * 2.75} fill="url(#aureole)" /> 
    <circle r={radius} fill="#ffce7e" /> 
    <circle r={radius + 8} stroke="#ffdc8e" opacity=".64" fill="none" /> 
    <path d={"M " + (-radius * .92) + " " + (radius * .39) + " h " + (radius * 1.84)} 
      stroke="#ffe0a2" strokeWidth="2" opacity=".38" /> 
  </g> 
); 
 
const Pyramid = ({ x, y, size, silhouetted = false }: { 
  x: number; y: number; size: number; silhouetted?: boolean; 
}) => ( 
  <g transform={["translate(", x, y, ") scale(", size, ")"].join(" ")}> 
    <path d="M 0 -470 L -310 0 -55 56 304 -2 Z" fill={silhouetted ? "#20243a" : "#71372f"} />
    <path d="M 0 -470 L -310 0 -55 56 Z" fill={silhouetted ? "#403243" : "url(#stone)"} /> 
    <path d="M 0 -470 L -55 56 304 -2 Z" fill="url(#ink-grain)" opacity=".51" /> 
    <path d="M -310 0 L 0 -470 -55 56" fill="none" 
      stroke={silhouetted ? "#ae7157" : "#ffe0a0"} strokeWidth="1.8" opacity=".85" /> 
    {Array.from({ length: 17 }, (_, i) => { 
      const row = (i + 2) / 19; 
      return ( 
        <path key={i} d={["M", -310 * row, -470 + 470 * row, "l", 255 * row, 56 * row, 
          359 * row, -58 * row].join(" ")} fill="none" stroke={silhouetted ? "#e0a373" : "#452533"} 
          strokeWidth={i % 4 === 0 ? 2.4 : 1.1} opacity=".24" /> 
      ); 
    })} 
  </g> 
); 
 
const Palm = ({ x, y, size }: { x: number; y: number; size: number }) => ( 
  <g transform={["translate(", x, y, ") scale(", size, ")"].join(" ")} fill="#2e262b"> 
    <path d="M 3 0 Q 21 -66 8 -131 L 17 -134 Q 34 -62 13 2 Z" /> 
    <path d="M 12 -127 Q -22 -162 -63 -130 Q -33 -142 5 -123 
      Q -37 -131 -48 -92 Q -22 -118 13 -123 Q -18 -159 -4 -175 Q -3 -147 14 -132 
      Q 22 -169 54 -161 Q 35 -152 20 -130 Q 60 -145 77 -110 Q 52 -126 22 -124 
      Q 57 -122 53 -82 Q 43 -112 14 -122 Z" /> 
  </g> 
); 
 
const ReedBoat = ({ x, y, size }: { x: number; y: number; size: number }) => ( 
  <g transform={["translate(", x, y, ") scale(", size, ")"].join(" ")}> 
    <path d="M -46 -5 Q -12 10 49 -8 Q 35 13 -24 10 Z" fill="#492932" /> 
    <path d="M -4 3 V -59" stroke="#51363a" strokeWidth="3" /> 
    <path d="M -2 -56 Q 21 -43 34 -12 L 0 -14 Z" fill="#ffdc98" /> 
    <path d="M -46 17 H 59 M -27 23 H 38" stroke="#f9d99f" opacity=".58" /> 
  </g> 
); 
 
const Roof = ({ x, y, size }: { x: number; y: number; size: number }) => ( 
  <g transform={["translate(", x, y, ") scale(", size, ")"].join(" ")}> 
    <path d="M 0 48 V 0 L 44 -12 75 0 V 46 Z" fill="#c7865e" /> 
    <path d="M 44 -12 75 0 V 46 L 44 53 Z" fill="#77504b" /> 
    <path d="M -4 2 L 42 -13 77 -2 M 0 7 L 44 -6" stroke="#f6c18b" strokeWidth="3" fill="none" /> 
    <path d="M 17 48 V 28 Q 25 20 31 26 V 48 Z" fill="#472c34" /> 
  </g> 
); 
 
const stars = Array.from({ length: 87 }, (_, i) => ({ 
  x: random(i + "star-x") * 720, 
  y: random(i + "star-y") * 820, 
  size: .7 + random(i + "star-r") * 2, 
  light: random(i + "star-light"), 
})); 
 
const Stars = ({ t, opacity = 1 }: { t: number; opacity?: number }) => ( 
  <g opacity={opacity}> 
    {stars.map((s, i) => ( 
      <circle key={i} cx={s.x} cy={s.y} r={s.size} fill={i % 5 === 0 ? gold : "#b6c0d7"} 
        opacity={.28 + s.light * .52 + Math.sin(t * 1.15 + i) * .14} /> 
    ))} 
  </g> 
); 
 
export const Village = () => { 
  const { t } = useShot(); 
  return ( 
    <Art wash={["#34263a", "#ac583f", "#d48b54"]}> 
      <Sun x={474} y={514 - t * 4} radius={109} /> 
      <path d="M -20 589 Q 146 527 289 635 T 758 622 V 980 H -20 Z" fill="#b47154" /> 
      <path d="M -20 663 Q 238 570 423 689 Q 600 771 740 680 V 1024 H -20 Z" fill="#db9a62" /> 
      <g transform={["translate(", -t * 3, 0, ")"].join(" ")}> 
        <Pyramid x={642} y={777} size={.66} />
        <Pyramid x={440} y={816} size={1.12} /> 
      </g> 
      <path d="M -20 829 Q 132 777 310 841 T 740 815 V 1280 H -20 Z" fill="#a16a54" /> 
      <path d="M -20 902 C 170 839 246 846 415 884 S 612 944 740 886 V 1119 
        C 530 1029 304 1060 169 1105 S 27 1103 -20 1088 Z" fill="#466467" /> 
      <g fill="none" stroke="#d6b17d" strokeLinecap="round" opacity=".48"> 
        {Array.from({ length: 14 }, (_, i) => { 
          const x = (i * 126 + t * (3 + i % 3)) % 770 - 48; 
          const y = 926 + (i * 27) % 140; 
          return <path key={i} d={["M", x, y, "q", 40, -7, 68 + i % 4 * 11, -2].join(" ")} />; 
        })} 
      </g> 
      <ReedBoat x={308 + t * 10} y={952} size={.7} /> 
      <path d="M -20 1103 Q 129 1041 303 1077 T 740 1080 V 1280 H -20 Z" fill="#573939" /> 
      <Roof x={47} y={1018} size={1.35} /> 
      <Roof x={121} y={1042} size={.81} /> 
      <Palm x={42 - t * 2} y={1083} size={1.7} /> 
      <Palm x={683 - t * 2} y={1124} size={1.36} /> 
    </Art> 
  ); 
}; 
 
const FalconWing = ({ side }: { side: 1 | -1 }) => ( 
  <g transform={"scale(" + side + " 1)"}> 
    <path d="M 31 -6 C 112 -58 175 -49 303 -91 L 294 -53 
      C 240 36 134 111 27 115 L 17 47 Z" fill="#c8804f" stroke={gold} strokeWidth="3" /> 
    {Array.from({ length: 14 }, (_, i) => { 
      const x = 54 + i * 17; 
      const y = -22 - i * 2.5 - i * i * .15; 
      const tip = 117 - i * i * .72; 
      return ( 
        <path key={i} d={["M", x - 12, y, "Q", x + 3, tip - 43, x - 11, tip, 
          "Q", x - 22, tip + 8, x - 29, tip - 4, "Q", x - 15, tip - 38, x - 27, y + 4, "Z"].join(" ")} 
          fill={["#81514e", "#1d3447", "#d29a60", "#37545b"][i % 4]} stroke="#e3a46a" strokeWidth="1.4" /> 
      ); 
    })} 
    <path d="M 28 11 C 81 -19 179 -14 300 -76 M 35 25 C 108 0 180 -1 263 -41" 
      stroke={cream} opacity=".54" strokeWidth="2" fill="none" /> 
  </g> 
); 
 
export const FalconRelief = () => { 
  const { t } = useShot(); 
  const lift = 29 * ramp(t, 0, 3); 
  return ( 
    <Art wash={["#182c40", "#372b3b", "#9e5d4e"]}> 
      <Stars t={t} opacity={.56} /> 
      <path d="M 35 0 V 1280 M 685 0 V 1280" stroke={gold} strokeWidth="2" opacity=".3" /> 
      <path d="M 47 0 V 1280 M 673 0 V 1280" stroke={gold} opacity=".2" /> 
      <Sun x={360} y={437 - lift} radius={129} /> 
      <g fill="none" stroke={gold} opacity=".3"> 
        <circle cx="360" cy={437 - lift} r="194" strokeDasharray="2 9" strokeWidth="3" /> 
        <path d="M 360 132 V 795 M 103 437 H 617" strokeDasharray="3 12" /> 
      </g> 
      <g transform={["translate(360", 579 - lift, ")"].join(" ")}> 
        <FalconWing side={-1} /> 
        <FalconWing side={1} /> 
        <path d="M -26 56 L -47 204 L 45 204 L 28 55 Z" fill="#856251" stroke={gold} strokeWidth="2" /> 
        <path d="M -11 83 L -20 204 M 11 83 L 20 204 M -41 179 H 41" fill="none" stroke={gold} strokeWidth="2" /> 
        <path d="M -39 34 Q -55 -10 -26 -61 Q 1 -96 39 -58 
          L 64 -38 Q 68 -25 51 -17 L 25 -29 Q 34 8 35 49 Q 22 104 0 115 Q -21 104 -39 34 Z" 
          fill="#b9694d" stroke={cream} strokeWidth="2.5" />
        <path d="M -34 -14 Q -13 -49 46 -47 L 30 -32 19 -27 19 -5 5 13 -10 -11 Z" fill="#252e41" /> 
        <path d="M -2 -35 Q 8 -43 21 -38 Q 12 -27 -2 -35 Z" fill={cream} /> 
        <path d="M -37 23 Q -4 48 33 18 M -33 37 Q -6 65 34 32 M -25 58 Q -2 78 30 49" 
          stroke={gold} strokeWidth="2" opacity=".8" fill="none" /> 
      </g> 
      <path d="M -12 948 Q 208 906 360 924 T 742 932 M -12 955 Q 208 913 360 931 T 742 939" 
        stroke={gold} strokeWidth="2" opacity=".4" fill="none" /> 
    </Art> 
  ); 
}; 
 
const Traveler = ({ x, y, size, pace }: { x: number; y: number; size: number; pace: number }) => { 
  const stride = Math.sin(pace) * 13; 
  return ( 
    <g transform={["translate(", x, y + Math.abs(Math.sin(pace)) * 3, ") scale(", size, ")"].join(" ")}> 
      <path d={["M -6 -40 L", -5 - stride, -21, -10 - stride, -2, 
        "M 5 -40 L", 6 + stride, -20, 13 + stride, -3].join(" ")} 
        fill="none" stroke="#2c2534" strokeWidth="7" strokeLinecap="round" /> 
      <path d="M -13 -78 Q 0 -92 13 -78 L 10 -53 20 -38 Q 0 -31 -18 -39 L -9 -56 Z" 
        fill="#e5c18d" stroke="#684c43" strokeWidth="2" /> 
      <path d={["M -10 -74 L", -16 + stride * .42, -58, -12 + stride * .6, -47, 
        "M 11 -74 L", 16 - stride * .42, -60, 10 - stride * .6, -48].join(" ")} 
        stroke="#9c6652" strokeWidth="5" strokeLinecap="round" fill="none" /> 
      <path d="M -11 -77 L 9 -76 11 -69 -9 -68 Z" fill="#4d6b6b" /> 
      <circle cy="-92" r="11" fill="#b67c56" /> 
      <path d="M -13 -91 Q -15 -109 1 -107 Q 15 -106 13 -88 L 6 -90 2 -98 -10 -88 Z" fill="#2d2733" /> 
    </g> 
  ); 
}; 
 
export const Stairway = () => { 
  const { t, length } = useShot(); 
  const journey = ramp(t, .1, length); 
  const lift = 152 * journey; 
  return ( 
    <Art wash={["#101b35", "#304663", "#8e605f"]}> 
      <Stars t={t} /> 
      <Sun x={361} y={268 + lift * .44} radius={53} /> 
      <path d="M -71 1216 L 344 376 669 1189 Z" fill="#77514b" opacity=".7" /> 
      <path d="M 344 376 L 420 1205 H 811 Z" fill="#272c44" opacity=".81" /> 
      <path d="M 360 302 L 671 1169 39 1169 Z" fill="url(#shaft)" opacity=".36" /> 
      <g transform={"translate(0 " + lift + ")"}> 
        {Array.from({ length: 22 }, (_, i) => { 
          const depth = (i + 1) / 22; 
          const y = 377 + 900 * depth ** 2; 
          const x = 10 + 307 * depth ** 1.44; 
          const riser = 3 + depth * 24; 
          return ( 
            <g key={i}> 
              <path d={["M", 363 - x, y, "l", 2 * x, 0, -x * .12, -riser, -1.76 * x, 0, "Z"].join(" ")} 
                fill={i % 3 === 0 ? "#eabb78" : "#b78560"} /> 
              <path d={["M", 363 - x, y, "h", 2 * x, "v", riser * .53, 
                "h", -2 * x, "Z"].join(" ")} fill={i % 2 === 0 ? "#513d49" : "#64494a"} /> 
              <path d={["M", 363 - x, y, "h", 2 * x].join(" ")} stroke={gold} opacity=".74" /> 
            </g> 
          ); 
        })} 
      </g> 
      <Traveler x={363 + Math.sin(t * 1.2) * 5} y={859 - journey * 212} 
        size={1.26 - journey * .56} pace={t * 8.2} /> 
      <path d="M 36 1170 L 361 295 686 1170" fill="none" stroke={gold} opacity=".58" strokeWidth="2" />
      <path d="M 361 283 V 313 M 347 298 H 375" stroke={cream} strokeWidth="2" /> 
    </Art> 
  ); 
}; 
 
export const StoneChamber = () => { 
  const { t, length } = useShot(); 
  const travel = ramp(t, 0, length); 
  const gleam = ramp(t, .8, 5.4); 
  return ( 
    <Art wash={["#151e36", "#273b53", "#422e3e"]}> 
      <Stars t={t} opacity={.69} /> 
      <g transform={"translate(0 " + (-travel * 22) + ")"}> 
        <path d="M 360 194 L 0 938 360 1029 720 938 Z" fill="#9a684f" /> 
        <path d="M 360 194 L 360 1029 720 938 Z" fill="#523d48" /> 
        <path d="M 360 194 L 0 938 360 1029 720 938 Z" fill="url(#ink-grain)" opacity=".46" /> 
        {Array.from({ length: 16 }, (_, i) => { 
          const depth = (i + 2) / 18; 
          return <path key={i} d={["M", 360 - 360 * depth, 194 + 744 * depth, 
            "l", 360 * depth, 91 * depth, 360 * depth, -91 * depth].join(" ")} 
            fill="none" stroke="#f6c58c" opacity=".3" />; 
        })} 
        <path d="M 164 903 L 289 748 V 661 L 317 636 V 547 L 360 503 
          L 401 546 V 633 L 440 661 V 811 L 492 851 V 901 L 341 936 164 949 Z" 
          stroke="#e4a86e" strokeWidth="3" fill="#202339" /> 
        <path d="M 164 903 L 289 748 V 661 L 317 636 V 547 L 360 503 
          M 492 851 V 901 L 341 936 164 949" stroke="#f2b87d" strokeWidth="5" fill="none" /> 
        <path d="M 185 914 L 312 762 V 680 L 342 651 V 560 L 360 541 
          L 375 558 V 651 L 408 679 V 825 L 464 865 V 889 L 335 914 Z" 
          fill="#171d32" stroke="#735248" strokeWidth="2" /> 
        <path d="M 360 196 L 352 542 265 913 461 889 368 542 Z" fill="url(#shaft)" opacity={gleam * .8} /> 
        <path d="M 360 205 V 705 L 239 892" fill="none" stroke={cream} 
          strokeDasharray="4 7" opacity={gleam * .76} /> 
        <circle cx="360" cy="194" r="32" fill="url(#aureole)" opacity={gleam} /> 
      </g> 
      <g fill="none" stroke="#d3aa8e" strokeLinecap="round"> 
        {Array.from({ length: 12 }, (_, i) => { 
          const right = i % 2 === 1; 
          const motion = (t * (18 + i) + i * 28) % 160; 
          const x = right ? 741 - motion : -21 + motion; 
          const y = 407 + i * 42; 
          const direction = right ? -1 : 1; 
          return <path key={i} d={["M", x, y, "q", direction * 29, -11, direction * 57, -3].join(" ")} 
            opacity={Math.sin(motion / 160 * Math.PI) * .61} 
            strokeWidth={i % 3 === 0 ? 2 : 1} />; 
        })} 
      </g> 
      <path d="M 0 1010 Q 232 950 406 1014 T 720 975 V 1280 H 0 Z" fill="#1b2036" /> 
    </Art> 
  ); 
}; 
 
export const NileHorizon = () => { 
  const { t, length } = useShot(); 
  const dusk = ramp(t, 0, length); 
  const setting = ramp(t, .1, length - .12); 
  const nightfall = ramp(t, length * .42, length); 
  return ( 
    <Art wash={[night, "#4a3b54", "#b47d62"]}> 
      <Stars t={t} opacity={.45 + dusk * .55} /> 
      <Sun x={484} y={441 + 337 * setting} radius={103 - dusk * 15} /> 
      <path d="M 0 719 Q 175 642 299 706 T 575 690 Q 659 672 720 711 V 1280 H 0 Z" fill="#544757" /> 
      <path d="M 0 777 Q 175 676 328 760 Q 497 808 720 734 V 1280 H 0 Z" fill="#696071" />
      <path d="M 421 733 C 545 775 169 829 284 893 C 391 957 737 974 530 1107 
        Q 444 1160 226 1280 H 658 C 748 1184 838 1092 739 1018 C 657 937 390 925 329 887 
        C 240 833 568 770 440 736 Z" fill="#426775" /> 
      <path d="M 431 735 C 553 779 198 831 309 890 C 399 943 719 976 583 1098 Q 495 1172 302 1280" 
        fill="none" stroke="#d9ac87" strokeWidth="4" opacity={.5 - nightfall * .28} /> 
      <path d="M -24 1070 L 35 1017 87 1023 156 953 246 925 301 910 374 921 
        451 977 532 988 590 1060 741 1115 741 1280 H -24 Z" fill="#25293f" /> 
      <Pyramid x={482} y={855} size={.56} silhouetted /> 
      <Pyramid x={601} y={873} size={.31} silhouetted /> 
      <path d="M -24 1084 L 112 1027 246 926 374 921 450 979 579 1040" 
        fill="none" stroke="#ad796c" strokeWidth="2" opacity=".57" /> 
      <path d="M 0 0 H 720 V 1280 H 0 Z" fill={night} opacity={nightfall * .35} /> 
      <g opacity={ramp(t, length * .52, length * .9)} transform="translate(483 484)"> 
        <circle r="41" fill="url(#aureole)" /> 
        <path d="M 0 -15 Q 2 -2 14 0 Q 2 2 0 15 Q -2 2 -14 0 Q -2 -2 0 -15 Z" fill="#ffe4ab" /> 
      </g> 
    </Art> 
  ); 
};
