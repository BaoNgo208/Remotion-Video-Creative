import type { ReactNode } from "react";

const roll = (index: number, salt = 0) => {
  const value = Math.sin((index + 1) * 127.1 + salt * 311.7) * 43758.5453;
  return value - Math.floor(value);
};
const marks = Array.from({ length: 150 }, (_, i) => i);
export const clamp = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (x: number) => clamp(x) ** 2 * (3 - 2 * clamp(x));

const Paper = ({ dark = false }: { dark?: boolean }) => (
  <g opacity={dark ? .31 : .35}>
    {marks.map((i) => {
      const x = roll(i, 1) * 720;
      const y = roll(i, 2) * 1280;
      return <path key={i} d={`M${x} ${y}l${2 + roll(i, 3) * 10} -1`}
        stroke={i % 3 ? "#e6b08c" : "#1b1514"} strokeWidth={.5 + roll(i, 4) * 2} />;
    })}
  </g>
);

const Canvas = ({ children, dark }: { children: ReactNode; dark?: boolean }) => (
  <svg width={720} height={1280} viewBox="0 0 720 1280" aria-hidden="true"
    style={{ position: "absolute", inset: 0, display: "block" }}>
    {children}
    <Paper dark={dark} />
  </svg>
);

const Mountain = ({ fill = "#9e6852" }: { fill?: string }) => (
  <g>
    <path d="M-80 612 104 554 184 502 252 440 311 393 339 405 373 391 407 429 493 525 582 569 801 615V800H-80Z" fill={fill} />
    <path d="m311 393 28 12 34-14 34 38 86 96 89 44-118-25-71-52-35-48-29 17-44 63-119 61 86-91z"
      fill="#221d22" opacity=".25" />
    <path d="m277 476 51-44m-97 84 26-25m147-33 45 54m-65-70 29 39m-206 64 37-17"
      fill="none" stroke="#f5c28b" strokeWidth="2" opacity=".42" />
  </g>
);

const Person = ({ x, y, size, time, cloth, run = false, flip = false }: {
  x: number; y: number; size: number; time: number; cloth: string; run?: boolean; flip?: boolean;
}) => {
  const stride = Math.sin(time * (run ? 11 : 7)) * (run ? 36 : 19);
  const lift = Math.abs(Math.cos(time * (run ? 11 : 7))) * (run ? 7 : 3);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -size : size} ${size})`}>
      <ellipse cy="3" rx="39" ry="7" fill="#241c1b" opacity=".35" />
      <g transform={`translate(0 ${-lift}) rotate(${run ? 11 : 0} 0 -55)`}>
        <path d={`M-11-51 -13-24 ${-12 + stride} -2m25-49 2 24 ${13 - stride} -2`}
          fill="none" stroke="#362323" strokeWidth="10" strokeLinecap="round" />
        <path d="M-17-104Q1-116 16-103L30-49Q3-39-27-51Z" fill={cloth} stroke="#342121" strokeWidth="2" />
        <path d="M-9-96 -13-52m27-43 7 41M-21-55q24 10 46-2"
          fill="none" stroke="#f0c39b" strokeWidth="2" opacity=".62" />
        <path d={`M-17-98 -30-76 ${-30 - stride * .5} -64 M17-96 28-78 ${33 + stride * .45} -69`}
          fill="none" stroke="#a86b50" strokeWidth="7" strokeLinecap="round" />
        <ellipse cy="-117" rx="13" ry="16" fill="#c88461" />
        <path d="M-13-116Q-20-140 3-137 15-136 14-122L6-124 2-132-2-123Z" fill="#332323" />
      </g>
    </g>
  );
};

const Vessel = ({ x, y, size = 1, tone = "#bf6549" }: { x: number; y: number; size?: number; tone?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path d="M-13-132H13L11-104Q19-97 34-86 65-56 25-15L10-3H-10L-25-15Q-65-56-34-86-19-97-11-104Z"
      fill={tone} stroke="#3a2626" strokeWidth="3" />
    <path d="M-13-103Q-44-115-39-77M13-103Q44-115 39-77" fill="none" stroke={tone} strokeWidth="6" />
    <ellipse cy="-132" rx="16" ry="4" fill="#2c2222" stroke={tone} strokeWidth="3" />
    <path d="M-28-83Q-46-57-22-31m-16-34q40 14 77 0m-78 10q37 15 77 0m-31 36 10-14"
      fill="none" stroke="#f4b587" strokeWidth="3" opacity=".6" />
  </g>
);

const Arcade = ({ warm = true }: { warm?: boolean }) => (
  <g>
    <path d="M-25 303 311 503V760L-25 1090Z" fill={warm ? "#b75e47" : "#5e524d"} />
    <path d="M-25 356 311 530v28L-25 420z" fill={warm ? "#ea9763" : "#897769"} />
    <path d="M-25 651Q111 411 221 624V868L-25 1089Z" fill={warm ? "#5b332e" : "#343030"} />
    <path d="M-25 661Q118 438 221 627M-22 684Q112 470 198 638v230"
      fill="none" stroke={warm ? "#ebb17b" : "#8b7970"} strokeWidth="13" />
    <path d="M745 333 420 522v229l325 252Z" fill={warm ? "#e19a68" : "#827365"} />
    <path d="M745 345 423 527l-12-22 333-205zM745 430 411 558l2 9 331-105Z" fill="#312426" opacity=".59" />
    {[0, 1, 2, 3].map((i) => {
      const x = [453, 498, 560, 644][i];
      const y = [547, 529, 501, 466][i];
      return <path key={i} d={`M${x} ${y}h${19 + i * 6}v${220 + i * 63}l${-19 - i * 6} -21z`}
        fill={warm ? "#f2bf88" : "#a08c7d"} stroke="#6c4c43" strokeWidth="2" />;
    })}
    <path d="M-52 392 322 538 309 552-52 439Z" fill="#572c2a" />
    <path d="M-52 389 322 536 214 600-40 541Z" fill={warm ? "#a54639" : "#62524e"} />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i}
      d={`M${-49 + i * 61} ${390 + i * 24}l24 10-66 115-19-5Z`}
      fill={warm ? "#dd9470" : "#928076"} opacity=".75" />)}
  </g>
);

export const Street = ({ t, dusk = false }: { t: number; dusk?: boolean }) => (
  <Canvas dark={dusk}>
    <defs>
      <linearGradient id="streetSky" x2="0" y2="1">
        <stop stopColor={dusk ? "#23222b" : "#925044"} />
        <stop offset="1" stopColor={dusk ? "#9c8071" : "#f6c38c"} />
      </linearGradient>
    </defs>
    <rect width="720" height="1280" fill="url(#streetSky)" />
    <circle cx="389" cy="483" r="100" fill={dusk ? "#ae9c85" : "#ffd398"} opacity=".58" />
    <g transform={`translate(${Math.sin(t * .45) * (dusk ? 8 : 3)} 0)`}>
      <Mountain fill={dusk ? "#6f6560" : "#ab785b"} />
      <path d="M0 950 303 716 423 714 720 934v350H0Z" fill={dusk ? "#6c605b" : "#bc8867"} />
      <path d="M-30 1152 313 719m69-1 202 584m-248-571-99 555m160-551 324 369"
        fill="none" stroke="#5f433e" strokeWidth="3" opacity=".7" />
      {Array.from({ length: 11 }, (_, i) => <path key={i}
        d={`M-40 ${775 + i * i * 5}q396 ${-75 + i * 6} 800 17`}
        fill="none" stroke="#745247" strokeWidth="2" opacity=".46" />)}
      <Arcade warm={!dusk} />
      {dusk ? (
        <>
          <Person x={530 + t * 20} y={971} size={2.08} time={t} cloth="#8e5d51" run />
          <Person x={284 - t * 13} y={849} size={1.16} time={t + 1} cloth="#9d8873" run flip />
          <Person x={370 + t * 6} y={785} size={.54} time={t + 9} cloth="#5e5358" run />
        </>
      ) : (
        <>
          <Person x={368 + Math.sin(t * .43) * 42} y={799} size={.61} time={t} cloth="#9c5746" />
          <Person x={223 + Math.sin(t * .55) * 126} y={922} size={1.12} time={t + 1} cloth="#e6ac73" run />
          <Person x={500 - Math.sin(t * .44) * 56} y={968} size={1.6} time={t + 2} cloth="#934d3b" flip />
          <Person x={111} y={882} size={1.69} time={t * .4} cloth="#c28b55" />
        </>
      )}
      <path d="M-20 865 164 837 234 886 229 941-20 985Z" fill="#5b3930" />
      <path d="M-20 865 164 837 234 886 14 921Z" fill="#d99766" />
      <Vessel x={66} y={877} size={1.08} tone={dusk ? "#827570" : "#b65f43"} />
      <Vessel x={143} y={885} size={.68} tone="#c28359" />
    </g>
  </Canvas>
);

export const Table = ({ t }: { t: number }) => (
  <Canvas>
    <rect width="720" height="1280" fill="#59312e" />
    <path d="M0 0h720v880H0Z" fill="#9d5040" />
    <path d="M0 75h720M0 146h720M36 105v610m647-610v610" stroke="#e8aa77" strokeWidth="6" fill="none" />
    <path d="M142 586V262q221-211 439 0v324Z" fill="#d0855b" stroke="#5f392f" strokeWidth="22" />
    <path d="M179 552V284q186-185 365 0v268Z" fill="#efb982" />
    <path d="M179 472q122-40 227-116l138 80v117H179Z" fill="#a16b59" />
    <path d="M-30 692 605 634l143 238v290l-748 93z" fill="#562d29" />
    <path d="M-30 665 605 617l143 192-748 282z" fill="#b87151" />
    <path d="M-30 702 629 654M-30 843 694 729M-30 963 738 790" stroke="#794735" strokeWidth="5" />
    <g transform={`translate(${Math.sin(t * 1.1) * 12} 0)`}>
      <ellipse cx="362" cy="799" rx="174" ry="68" fill="#54302a" opacity=".52" />
      <ellipse cx="352" cy="780" rx="157" ry="63" fill="#e6ad79" stroke="#ead0a2" strokeWidth="4" />
      <ellipse cx="352" cy="780" rx="145" ry="53" fill="none" stroke="#a36549" strokeWidth="3" />
      <path d="M233 762q53-79 123-60l61 66-89 43z" fill="#eccc7f" stroke="#8d5939" strokeWidth="4" />
      <path d="m233 762 95 49 89-43-6 33-81 36-97-50z" fill="#ba8a4a" />
      <path d="M414 744q15-26 40-19t25 46q-25 22-57 4z" fill="#723e36" />
    </g>
    <Vessel x={110} y={817} size={1.57} />
    <Vessel x={584} y={748} size={1.07} tone="#d29464" />
    <path d="M720 577 665 618l-98 100q-17 20-41 15l-54-13q-22-11-14-19l66 3 28-15-23-21 4-12 52 13 83-112Z"
      fill="#ca8967" stroke="#663d37" strokeWidth="4"
      transform={`translate(${16 * Math.sin(t * .8)} ${12 * Math.cos(t * .8)})`} />
    <path d="M0 858q78-47 147-12l31 36-45 3-43-10L0 928Z" fill="#875a49" stroke="#4d302d" strokeWidth="4" />
  </Canvas>
);

const Ash = ({ t, count = 76, speed = 74 }: { t: number; count?: number; speed?: number }) => (
  <g>
    {marks.slice(0, count).map((i) => {
      const y = (roll(i, 8) * 1450 + t * (speed + roll(i, 10) * speed)) % 1450 - 100;
      const x = ((roll(i, 11) * 840 + t * 34) % 840) - 70;
      return <path key={i} d={`M${x} ${y}l${-2 - roll(i, 9) * 9} ${3 + roll(i, 12) * 14}`}
        stroke={i % 5 ? "#e0bf9f" : "#f2a272"} strokeWidth={.6 + roll(i, 9) * 3} opacity={.16 + roll(i, 4) * .56} />;
    })}
  </g>
);

export const Plume = ({ t }: { t: number }) => {
  const rise = smooth(t / 5.9);
  return (
    <Canvas dark>
      <defs>
        <linearGradient id="plumeSky" x2="0" y2="1">
          <stop stopColor="#24232b" /><stop offset=".64" stopColor="#b06f55" /><stop offset="1" stopColor="#342b30" />
        </linearGradient>
      </defs>
      <rect width="720" height="1280" fill="url(#plumeSky)" />
      <circle cx="554" cy="450" r="117" fill="#d78a60" opacity=".36" />
      <g opacity={.37} fill="none" stroke="#e8a374" strokeWidth="1">
        {[0, 1, 2, 3].map((i) => <circle key={i} cx="554" cy="450" r={126 + i * 11} />)}
      </g>
      <g transform="translate(0 162)"><Mountain fill="#6d514b" /></g>
      <g transform={`translate(346 564) scale(${.64 + .46 * rise} ${.23 + .94 * rise})`}>
        <path d="M-19 10Q-71-46-48-95-130-138-81-220-189-231-192-308-270-343-243-406-196-471-103-448-78-521 4-514 63-545 116-483 212-511 252-436 325-416 331-359 298-255 159-274 114-192 62-211 84-129 44-90 59-39 20 17Z" fill="#24232a" />
        <path d="M-11-2Q-52-74-26-103-98-151-42-215-137-253-117-300-211-325-187-367-139-423-57-369-33-459 18-457 81-463 104-397 193-449 244-408 257-356 207-329 149-307 95-337 59-294 34-249 52-196 16-151 40-111 14-74Z" fill="#49383b" />
        {Array.from({length: 27}, (_, i) => {
          const y = -39 - i * 16.3;
          const spread = 14 + i * 4.8;
          return <path key={i} d={`M${-spread} ${y}q${spread} ${-20 - roll(i) * 19} ${spread * 2} -2`}
            stroke={i % 4 ? "#ad6f5a" : "#ef9b68"} strokeWidth={i % 4 ? 2 : 3} opacity={.14 + .1 * Math.sin(t * 1.9 + i)}
            fill="none" transform={`translate(${Math.sin(t + i * .7) * 8} 0)`} />;
        })}
        <path d="m-29-136 29 29 17 73m-27-155-36-33m56 91 27-23" fill="none" stroke="#f9a56e" strokeWidth="4" opacity=".78" />
      </g>
      <path d="M0 795 81 757 113 776 207 744 257 755 288 724 329 745 392 734 447 755 511 722 603 756 680 728 720 760v520H0Z" fill="#2c2529" />
      <path d="M-12 914 68 875 131 897 187 849 239 866 293 819 369 855 418 840 478 875 569 828 720 881v399H0Z" fill="#1e1b21" />
      <Ash t={t} count={47} />
    </Canvas>
  );
};

export const Flight = ({ t, dark = false }: { t: number; dark?: boolean }) => {
  const shake = dark ? Math.sin(t * 17) * 5 + Math.sin(t * 29) * 2 : 0;
  return (
    <Canvas dark>
      <rect width="720" height="1280" fill={dark ? "#302d35" : "#60514f"} />
      <g transform={`translate(${shake} 0)`}>
        <path d="M-70 345 256 404 371 518 790 453v827H-70Z" fill={dark ? "#49424a" : "#796358"} />
        <path d="M-82 608Q215 592 324 653t-122 109Q12 841 277 858t498 103v319H-82Z" fill={dark ? "#333944" : "#494f58"} />
        <path d="M-82 603Q215 587 324 648t-122 109Q12 836 277 853t498 103" fill="none" stroke="#c6a691" strokeWidth="4" opacity=".6" />
        {Array.from({length: 34}, (_, i) => <path key={i}
          d={`M${roll(i, 4) * 740 - 10} ${448 + i * 16}q93-13 150 5`}
          fill="none" stroke={i % 3 ? "#b49683" : "#c4a896"} strokeWidth="2" opacity=".24" />)}
        <path d="M-40 1015Q158 895 353 958t425-54v377H-40Z" fill="#221e23" />
        {Array.from({length: 5}, (_, i) => <Person key={i}
          x={52 + i * 124 + Math.sin(t * .65 + i) * 38} y={1005 - i % 3 * 35}
          size={1.34 - i * .13} time={t + i * 1.4} cloth={["#905c4e","#ac8e75","#766566"][i % 3]} run />)}
        {dark && <path d={`M730 747 622 791 567 759 441 810 393 790 316 837 233 807 107 874-10 851`}
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - smooth(t / 5)} fill="none" stroke="#261e21" strokeWidth="7" />}
      </g>
      <Ash t={t} count={dark ? 96 : 45} speed={dark ? 86 : 45} />
    </Canvas>
  );
};

export const Fall = ({ t, bury = false }: { t: number; bury?: boolean }) => {
  const curtain = smooth((t - 1) / (bury ? 5.7 : 7.5));
  return (
    <Canvas dark>
      <defs>
        <linearGradient id="fallShadow" x2="0" y2="1"><stop stopColor="#24232d" /><stop offset="1" stopColor="#655c5b" /></linearGradient>
      </defs>
      <rect width="720" height="1280" fill="url(#fallShadow)" />
      <g transform={`translate(${Math.sin(t * 12) * (1 - curtain) * 5} 0)`}>
        <Arcade warm={false} />
        <path d="M-60 1135 317 770 417 775 786 1040v240H-60Z" fill="#504644" />
        <path d="M305 808-31 1178m370-361-111 457m180-472 253 480" stroke="#847365" strokeWidth="3" />
        <Vessel x={345} y={924} size={2.12} tone="#996c5b" />
      </g>
      <path d={`M-30 0H760V${355 + curtain * 917}Q580 ${414 + curtain * 952} 395 ${349 + curtain * 966}T-30 ${446 + curtain * 830}Z`}
        fill="#302c36" opacity={.44 + curtain * .54} />
      <Ash t={t} count={128} speed={132} />
      {bury && <rect width="720" height="1280" fill="#29272e" opacity={smooth((t - 4) / 3.5) * .9} />}
    </Canvas>
  );
};

const Layers = ({ offset = 0 }: { offset?: number }) => (
  <g transform={`translate(0 ${offset})`}>
    {["#958177","#7d6b65","#635653","#53484a","#453d41","#39333b"].map((color, i) => (
      <path key={color} d={`M-30 ${280 + i * 96}Q150 ${235 + i * 91} 334 ${275 + i * 96}T750 ${269 + i * 91}V1400H-30Z`}
        stroke="#2a252b" strokeWidth="3" fill={color} />
    ))}
    {Array.from({ length: 22 }, (_, i) => <path key={i}
      d={`M${-80 + roll(i, 6) * 196} ${340 + 25 * i}q133-17 300 3t382-6`} fill="none"
      stroke={i % 4 ? "#c3a495" : "#e3b193"} opacity={i % 4 ? .19 : .36} strokeWidth={i % 4 ? 1 : 3} />)}
  </g>
);

export const Section = ({ t, surface = false }: { t: number; surface?: boolean }) => (
  <Canvas dark>
    <rect width="720" height="1280" fill={surface ? "#ada090" : "#33303a"} />
    {surface && <path d="M0 293 161 238 279 258 381 223 494 237 606 211 720 223v181H0Z" fill="#625655" />}
    <Layers offset={surface ? 12 : -37 - 32 * smooth(t / 8)} />
    {surface ? (
      <g opacity={.72 - smooth(t / 7) * .41}>
        <path d="M53 841q151-33 285-11t290-8M57 873q151-33 285-11t290-8" stroke="#bda38d" strokeWidth="2" fill="none" strokeDasharray="7 9" />
        <path d="M114 817v-82l54-39 54 39v82m24-3v-98h102v105m30 0v-62h119v67m19 0V717h99v116"
          fill="#2d292d" stroke="#a38879" strokeWidth="2" />
        <path d="M142 813v-57h29v57m109 0v-72h35v75m229 12v-87h32v89"
          stroke="#6f5f59" strokeWidth="7" />
      </g>
    ) : (
      <g transform={`translate(345 ${830 - 24 * smooth(t / 8)}) rotate(-13)`}>
        <ellipse rx="170" ry="42" fill="#29252a" opacity=".64" />
        <Vessel x={0} y={14} size={2.11} tone="#987768" />
        <path d="m-155-119 53-31 11 41-51 34zm239 44 55-70 35 17-45 67z"
          fill="#ac8773" stroke="#48383a" strokeWidth="4" />
      </g>
    )}
  </Canvas>
);

const Fresco = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path d="M-27 44 112 0 279 22 405 0 504 89 450 489 344 462 211 508 101 477 0 516Z"
      fill="#c37058" stroke="#643e37" strokeWidth="5" />
    <path d="M29 112H451V412H29Z" fill="#d78e67" stroke="#814839" strokeWidth="8" />
    <path d="M66 138H413V389H66Z" fill="#a2594c" stroke="#f2b08a" strokeWidth="4" />
    <path d="M96 359q83-70 173-32t116-21l7 59-298 7z" fill="#79473f" />
    <path d="M108 342q53-47 76-102t57-27q20 13 19 58t62 57m-142-72q24-15 39-47t-3-35"
      fill="none" stroke="#e8b493" strokeWidth="5" />
    <path d="M104 342q26-3 40-46m124 58q16-42 49-68t47-58m-44 117q25-24 41-53"
      fill="none" stroke="#d39876" strokeWidth="3" />
    <path d="M53 91h371m-381 342h384m-396 13h402m-314-328-19 112 39 42-11 88m221-335-35 132 17 34-26 87 18 122"
      fill="none" stroke="#7f4a3d" strokeWidth="2" />
    <path d="M-18 208 34 217 14 253-18 269m472 43-51 28 36 31-88 39 58 59 47 16 11-101"
      fill="#9d5c4d" />
  </g>
);

export const Excavation = ({ t, reveal = false }: { t: number; reveal?: boolean }) => {
  const sweep = smooth((t - .12) / (reveal ? 5.1 : 7.4));
  const trench = reveal ? "reveal-trench" : "dig-trench";
  return (
    <Canvas>
      <defs>
        <clipPath id={trench}>
          <path d={`M${171 - 150 * sweep} ${432 - 93 * sweep}L${573 + 80 * sweep} ${391 - 38 * sweep} ${557 + 114 * sweep} ${755 + 218 * sweep} ${153 - 173 * sweep} ${853 + 123 * sweep}Z`} />
        </clipPath>
        <linearGradient id="daylight"><stop stopColor="#ffe0a1" stopOpacity="0" /><stop offset=".55" stopColor="#ffe0a1" stopOpacity=".53" /><stop offset="1" stopColor="#ffe0a1" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width="720" height="1280" fill="#81706b" />
      <Layers offset={74} />
      <path d="M-30 1013 720 969v311H0Z" fill="#3d353a" />
      <g clipPath={"url(#" + trench + ")"}>
        <path d="M0 332 731 310v705H0Z" fill="#593c3c" />
        <Fresco x={95} y={391} size={1.12} />
        <path d="m-30 963 170-139 364 29 247 82v76L0 1071Z" fill="#ae795e" />
        <Vessel x={483} y={897} size={1.35} tone="#b27a62" />
        <Vessel x={248} y={953} size={1.13} />
        <path d="M520 350 719 369 486 993 292 970Z" fill="url(#daylight)"
          opacity={reveal ? .7 : .3} transform={`translate(${(1 - sweep) * 125} 0)`} />
      </g>
      {Array.from({length: 32}, (_, i) => {
        const x = roll(i, 10) * 720;
        const y = 451 + roll(i, 3) * 390;
        return <path key={i} d={`M${x} ${y}l${4 + roll(i) * 8} -2 -2 5z`}
          transform={`translate(${sweep * (x - 360) * .59} ${sweep * 157})`} fill="#e2b99b" opacity={.48 - .37 * sweep} />;
      })}
      {!reveal && (
        <g transform={`translate(${275 + sweep * 135} ${579 - 49 * sweep + Math.sin(t * 3) * 10}) rotate(29)`}>
          <path d="M0 88V-94" stroke="#462e2c" strokeWidth="15" strokeLinecap="round" />
          <path d="M-71 73Q5 56 49 99L-5 89-54 94Z" fill="#cfaa8a" stroke="#4d3937" strokeWidth="5" />
        </g>
      )}
    </Canvas>
  );
};

export const Remains = ({ t, close = false }: { t: number; close?: boolean }) => (
  <Canvas>
    <defs>
      <linearGradient id="ruinsSky" x2="0" y2="1"><stop stopColor="#453238" /><stop offset="1" stopColor="#e8a777" /></linearGradient>
    </defs>
    <rect width="720" height="1280" fill="url(#ruinsSky)" />
    <circle cx="540" cy="495" r="120" fill="#f5bd84" opacity=".64" />
    <g transform="translate(50 156) scale(.9)"><Mountain fill="#9d6c61" /></g>
    <path d="M-30 728 270 678 585 718 770 674v606H-30Z" fill="#9b6555" />
    {close ? (
      <g transform={`translate(${15 + smooth(t / 9) * 13} 48)`}>
        <Fresco x={-23} y={401} size={1.22} />
        <path d="M-25 902 341 874l339 48v126H-25Z" fill="#cc8965" />
        <Vessel x={222} y={955} size={1.38} />
        <Vessel x={494} y={928} size={.98} tone="#9b695b" />
      </g>
    ) : (
      <g transform={`translate(${-smooth(t / 9) * 13} 0)`}>
        <path d="M-45 472 55 484 69 514 126 517 159 575 200 559 228 614 275 626 294 977-45 1112Z" fill="#b76b58" stroke="#734237" strokeWidth="4" />
        <path d="M-20 623Q85 501 197 665L216 958-20 1098Z" fill="#5b3936" />
        <path d="M-20 625Q82 510 197 665m-214 18q101-114 190-2l16 302" fill="none" stroke="#d28265" strokeWidth="12" />
        <path d="M720 494 633 523 608 565 550 583 494 647 458 642 420 692 431 860 720 1029Z" fill="#d18a6b" />
        <path d="M710 541 633 557 620 589 548 612 502 666 459 678m253-72-171 76-46 77 222 151" stroke="#e9a585" strokeWidth="7" fill="none" />
        <path d="M279 773 427 797 720 1030v250H0v-174Z" fill="#a26c59" />
        <path d="M297 781 116 1176m244-385 88 489m-47-470 305 381" stroke="#774c44" strokeWidth="3" />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${130 - i * 21} ${955 + i * 39}q245-56 450 25`}
          stroke="#d08d73" strokeWidth="2" fill="none" opacity=".59" />)}
      </g>
    )}
  </Canvas>
);
