import type {ReactNode} from "react";
import {Easing, interpolate, random, useCurrentFrame, useVideoConfig} from "remotion";

export const ink = "#091019";
export const mint = "#a9d7ca";
export const paper = "#f0e4c2";
export const amber = "#f7ab69";
export const sine = Math.sin;
export const tau = 2 * Math.PI;

export const move = (t: number, end: number, from: number, to: number) =>
  interpolate(t, [0, end], [from, to], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

export function useSeconds() {
  return useCurrentFrame() / useVideoConfig().fps;
}

const points = Array.from({length: 145}, (_, id) => ({
  id,
  x: random(`sky-x-${id}`) * 720,
  y: random(`sky-y-${id}`) * 960,
  r: 0.45 + random(`sky-r-${id}`) ** 3 * 2.5,
  a: 0.17 + random(`sky-a-${id}`) * 0.62,
}));

const Grain = () => (
  <rect width="720" height="1280" fill="url(#grain)" opacity=".34" />
);

export const Plate = ({children}: {children: ReactNode}) => (
  <svg width="720" height="1280" viewBox="0 0 720 1280" style={{display: "block"}}>
    <defs>
      <pattern id="grain" width="47" height="53" patternUnits="userSpaceOnUse">
        {Array.from({length: 58}, (_, id) => (
          <circle key={id}
            cx={random(`grain-x-${id}`) * 47} cy={random(`grain-y-${id}`) * 53}
            r={0.2 + random(`grain-r-${id}`) * 0.78}
            fill={id % 3 === 0 ? paper : ink} opacity=".66" />
        ))}
      </pattern>
      <radialGradient id="vignette" cx=".47" cy=".46" r=".71">
        <stop offset=".49" stopColor={ink} stopOpacity="0" />
        <stop offset="1" stopColor="#04050a" stopOpacity=".80" />
      </radialGradient>
    </defs>
    {children}
    <Grain />
    <rect width="720" height="1280" fill="url(#vignette)" pointerEvents="none" />
  </svg>
);

export const Stars = ({light = mint, opacity = 1}: {light?: string; opacity?: number}) => (
  <g opacity={opacity} fill={light}>
    {points.map(({id, x, y, r, a}) => <circle key={id} cx={x} cy={y} r={r} opacity={a} />)}
  </g>
);

export const Dawn = () => {
  const t = useSeconds();
  const dissolve = move(t - 0.45, 2.45, 1, 0);
  return (
    <Plate>
      <defs>
        <linearGradient id="dawn-sky" x2="0" y2="1">
          <stop stopColor="#101d2d" /><stop offset=".46" stopColor="#356e70" />
          <stop offset=".68" stopColor="#8ebfac" /><stop offset="1" stopColor="#dbb189" />
        </linearGradient>
        <linearGradient id="dawn-sea" x2="0" y2="1">
          <stop stopColor="#19424c" /><stop offset="1" stopColor="#080f19" />
        </linearGradient>
        <radialGradient id="lunar-halo">
          <stop stopColor="#cee9d2" stopOpacity=".45" />
          <stop offset="1" stopColor="#cee9d2" stopOpacity="0" />
        </radialGradient>
        <clipPath id="moon-disc"><circle cx="468" cy="378" r="102" /></clipPath>
      </defs>
      <rect width="720" height="810" fill="url(#dawn-sky)" />
      <Stars opacity={.44} />
      <g fill="none" stroke={mint} opacity=".20">
        <path d="M-40 559 Q130 512 286 542 T780 523 M-50 598 Q145 569 296 579 T820 561" />
        <path d="M-20 214 C136 178 300 218 422 190 S670 178 780 147" />
      </g>
      <circle cx="468" cy="378" r="235" fill="url(#lunar-halo)" opacity={dissolve} />
      <g opacity={dissolve} clipPath="url(#moon-disc)">
        <circle cx="468" cy="378" r="102" fill="#c9ddd0" />
        <path d="M371 389 Q413 348 441 363 T492 343 Q519 357 528 315 L574 347 580 407 Q540 453 487 436 T401 463Z" fill="#a1bdaf" />
        <path d="M406 304 Q466 299 480 328 L433 360 404 353 M505 402 Q536 378 563 384 L551 445 517 452Z" fill="#7e9e98" opacity=".68" />
        {Array.from({length: 31}, (_, i) => (
          <ellipse key={i} cx={370 + random(`crater-x${i}`) * 194}
            cy={278 + random(`crater-y${i}`) * 196} rx={2 + random(`crater-size${i}`) * 15}
            ry={1 + random(`crater-size${i}`) * 10} fill="none" stroke="#5a8583" opacity=".33" />
        ))}
        <circle cx="468" cy="378" r="102" fill="url(#grain)" />
      </g>
      <circle cx="468" cy="378" r={102 + (1 - dissolve) * 18}
        fill="none" stroke="#dbf1dc" strokeWidth="1.5" strokeDasharray="2 6"
        opacity={dissolve * (1 - dissolve) * 2} />
      <path d="M0 707 L65 691 108 670 179 686 237 676 281 704 341 707 398 723 540 733 720 718 V805 H0Z" fill="#296064" />
      <path d="M0 729 L70 721 121 731 186 710 214 717 254 706 310 732 392 751 H720 V810 H0Z" fill="#16343e" />
      <rect y="754" width="720" height="526" fill="url(#dawn-sea)" />
      {Array.from({length: 31}, (_, i) => {
        const y = 760 + i * i * .49;
        const x = 460 + sine(i * 7 + t * 1.4) * (20 + i * 4);
        return <path key={i} d={`M${x - 50 - i * 2} ${y} q65 -5 ${114 + i * 4} 0`}
          stroke={i % 3 ? mint : paper} strokeWidth={1 + i / 16}
          opacity={(.22 + dissolve * .49) * (1 - i / 38)} fill="none" />;
      })}
      <path d="M0 1121 L70 1101 116 1067 181 1075 212 1112 296 1157 425 1184 510 1212 720 1250 V1280 H0Z" fill="#0a141d" />
    </Plate>
  );
};

export const Surf = () => {
  const t = useSeconds();
  const retreat = move(t - .32, 2.65, 0, 224);
  const wave = (row: number) => {
    const y = 502 + row * 22 - retreat;
    return `M-40 ${y + 150} C110 ${y + 122 + 16 * sine(t * 3 + row)} 159 ${y + 24}
      308 ${y + 32} S516 ${y - 57 + 9 * sine(t * 2 - row)} 770 ${y - 198}`;
  };
  return (
    <Plate>
      <defs>
        <linearGradient id="tidal-sand" x1="0" x2="1" y1="0" y2=".78">
          <stop stopColor="#142b33" /><stop offset=".64" stopColor="#5a7769" />
          <stop offset="1" stopColor="#ad8b6c" />
        </linearGradient>
        <linearGradient id="tidal-water" x1=".1" y1="0" x2=".65" y2="1">
          <stop stopColor="#0a2330" /><stop offset=".63" stopColor="#17717a" />
          <stop offset="1" stopColor="#83b7a4" />
        </linearGradient>
      </defs>
      <rect width="720" height="1280" fill="url(#tidal-sand)" />
      {Array.from({length: 31}, (_, i) => (
        <path key={i} d={`M${i * 32 - 140} 1160 q130 -98 168 -233 t340 -250`}
          stroke={i % 4 ? "#344e47" : "#b5a388"} strokeWidth={i % 4 ? 1 : 2} opacity=".58" fill="none" />
      ))}
      <path d={wave(12) + " V-100 H-40Z"} fill="url(#tidal-water)" />
      {Array.from({length: 13}, (_, i) => (
        <path key={i} d={wave(i)} fill="none" stroke={i > 9 ? "#def0cf" : "#66a9a5"}
          strokeWidth={i === 12 ? 7 : i === 10 ? 3 : 1.6}
          strokeDasharray={i % 3 === 1 ? "53 4 10 3 29 4" : undefined}
          strokeDashoffset={-t * 39 - i * 17} opacity={i > 8 ? .90 : .46} />
      ))}
      {points.slice(0, 100).map(({id, x, r, a}) => (
        <ellipse key={id} cx={x + 14 * sine(id + t * 2)}
          cy={768 - x * .44 + random(`foam-${id}`) * 116 - retreat * .75}
          rx={r * 2.3} ry={r} fill="#e1eacc" opacity={a * move(t, 3.1, 1, .24)} />
      ))}
      <path d="M720 873 L662 908 623 960 546 988 489 1058 421 1087 379 1150 278 1191 224 1280H720Z" fill="#172727" />
      <path d="M720 910 L666 951 622 966 594 1015 537 1044 511 1089 430 1120 389 1190 343 1233" stroke="#799283" strokeWidth="2" fill="none" />
      <path d="M720 948 L668 981 653 1007 614 1028 571 1084 495 1134 473 1177 410 1228 404 1280" stroke="#52635a" fill="none" />
    </Plate>
  );
};

export const Heat = () => {
  const t = useSeconds();
  const sunY = move(t, 5, 440, 643);
  return (
    <Plate>
      <defs>
        <linearGradient id="heat-sky" x2="0" y2="1">
          <stop stopColor="#461c30" /><stop offset=".42" stopColor="#af453b" />
          <stop offset=".72" stopColor="#f09057" /><stop offset="1" stopColor="#f6c080" />
        </linearGradient>
        <linearGradient id="heat-sun" x2="0" y2="1">
          <stop stopColor="#fff0b5" /><stop offset="1" stopColor="#f37c45" />
        </linearGradient>
        <clipPath id="heat-disc"><circle cx="358" cy={sunY} r="182" /></clipPath>
      </defs>
      <rect width="720" height="902" fill="url(#heat-sky)" />
      {[205, 235, 287].map((r, i) => <circle key={r} cx="358" cy={sunY} r={r}
        stroke="#f5bb80" strokeWidth={i === 0 ? 2 : 1} opacity={.48 - i * .12} fill="none"
        strokeDasharray={i === 2 ? "2 7" : undefined} />)}
      <circle cx="358" cy={sunY} r="182" fill="url(#heat-sun)" />
      <g clipPath="url(#heat-disc)" stroke="#952940" opacity=".35">
        {Array.from({length: 30}, (_, i) => (
          <path key={i} d={`M148 ${sunY + i * i * .31 - 70} Q370 ${sunY + i * i * .31 - 80 + sine(i + t * 3) * 8} 593 ${sunY + i * i * .31 - 66}`} />
        ))}
      </g>
      <path d="M0 826 Q58 788 118 794 L198 749 233 764 267 735 302 796 354 794 402 768 477 777 562 728 608 750 675 715 720 730 V1280 H0Z" fill="#6c3343" />
      <path d="M0 875 L62 855 104 824 159 855 287 861 351 808 376 816 425 791 469 844 539 834 599 861 720 813 V1280 H0Z" fill="#382337" />
      <path d="M0 915 Q122 878 257 923 T523 899 Q615 849 720 868 V1280H0Z" fill="#211829" />
      {Array.from({length: 18}, (_, i) => (
        <path key={i} d={`M-20 ${915 + i * i * 1.2} Q150 ${877 + i * i * 1.1} 286 ${925 + i * i} T740 ${876 + i * i * .92}`}
          fill="none" stroke={i % 5 ? "#633740" : "#d18060"} opacity={.75 - i * .026} />
      ))}
      <path d="M141 1280 L229 1174 328 1148 392 1075 458 1050 517 977 M328 1148 L264 1106 177 1113 M392 1075 L349 1038 369 1019"
        fill="none" stroke="#a45c4a" strokeWidth="2" opacity=".72" />
      <path d="M600 1022 V853 M485 971 V885 M600 871 l-26 32 -27 -18 M600 891 l24 -40 M485 917 l-17 -15 -10 2"
        fill="none" stroke="#160f1a" strokeWidth="7" strokeLinecap="round" />
    </Plate>
  );
};
