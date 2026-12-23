import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const rand = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export function Plate({children}: {children: ReactNode}) {
  return <svg width="720" height="1280" viewBox="0 0 720 1280" aria-hidden>{children}</svg>;
}

function Crown({x, y, w, h, seed, colors, count = 40}: {
  x: number; y: number; w: number; h: number; seed: number; colors: string[]; count?: number;
}) {
  return <g transform={`translate(${x} ${y})`}>
    <ellipse rx={w * .68} ry={h * .70} fill={colors[0]} />
    {Array.from({length: count}, (_, i) => {
      const id = seed + i * 7;
      const a = rand(id) * Math.PI * 2;
      const r = Math.sqrt(rand(id + 1));
      const px = Math.cos(a) * w * r;
      const py = Math.sin(a) * h * r;
      return <ellipse key={i} cx={px} cy={py} rx={w * (.05 + rand(id + 2) * .22)}
        ry={h * (.05 + rand(id + 3) * .24)} fill={colors[Math.floor(rand(id + 4) * colors.length)]}
        transform={`rotate(${rand(id + 5) * 55 - 27} ${px} ${py})`} />;
    })}
  </g>;
}

export function Frond({x,y,angle,scale=1,color="#8a9a55"}: {
  x:number; y:number; angle:number; scale?:number; color?:string;
}) {
  return <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
    <path d="M0 0 Q14 -31 4 -95" fill="none" stroke={color} strokeWidth="2"/>
    {Array.from({length: 7}, (_, i) => {
      const y = -13 - i * 11;
      const w = 31 - i * 3.1;
      return <path key={i} transform={`translate(${Math.sin(i*.56)*7} ${y})`}
        fill={color} d={`M0 1 Q-${w*.52} -18 -${w} -14 Q-${w*.63} -2 0 1 M3 -3 Q${w*.55} -23 ${w} -20 Q${w*.72} -8 3 -3`}/>;
    })}
  </g>;
}

const green = ["#182b26","#203b31","#38553b","#607049","#84945a"];
const litGreen = ["#314537","#496340","#637e4d","#829554","#a4a76d"];
const darkGreen = ["#0d211e","#18332b","#284331","#3f5a39"];

function Shutters({x, y, width, height}: {x:number; y:number; width:number; height:number}) {
  return <g transform={`translate(${x} ${y}) scale(${width/100} ${height/170})`}>
    <path d="M0 170V48C0 -17 100 -17 100 48V170Z" fill="#c1a889" />
    <path d="M8 160V47C8 -8 92 -8 92 47V160Z" fill="#152722" />
    <path d="M14 151V47Q14 13 46 12V151ZM53 151V12Q85 13 85 47V151Z" fill="#476052"/>
    {Array.from({length: 12}, (_, index) => <path key={index} d={`M17 ${40+index*9}h25m15 0h25`} stroke="#263e34" strokeWidth="3"/>)}
    <path d="M-7 164h114v9H-7Z" fill="#685f4b"/>
  </g>;
}

function StreetFront({right = false}: { right?: boolean }) {
  return <g transform={right ? "translate(720 15) scale(-1 1)" : undefined}>
    <path d="M-62 222 194 388 324 625 346 753 291 766 -62 922Z" fill={right ? "#5b6354" : "#85785e"}/>
    <path d="M-55 189 201 363 329 617 317 628 186 392 -57 239Z" fill={right ? "#614d42" : "#8b5543"}/>
    <path d="M0 282 203 424 324 642M0 583 217 606 337 691M0 626 226 636 337 706" stroke="#403f33" strokeWidth="8" fill="none"/>
    <path d="M0 289 203 430 324 644M0 635 226 642 337 711" stroke="#bb9f78" strokeWidth="3" fill="none" opacity=".63"/>
    <g transform="matrix(1 .28 0 1 3 -5)">
      <Shutters x={18} y={353} width={74} height={147}/>
      <Shutters x={117} y={388} width={51} height={106}/>
      <Shutters x={191} y={422} width={35} height={73}/>
      <Shutters x={244} y={475} width={24} height={41}/>
    </g>
    <path d="M18 886V713Q52 653 116 710V841ZM144 832V706Q170 669 209 704V804ZM231 797V717Q249 697 271 719V782Z" fill="#26352d"/>
    <path d="M46 874V715M81 856V706M170 818V709M195 809V708" stroke="#5e6853" strokeWidth="7"/>
    <path d="M9 869 51 821M147 822 209 775M234 788 276 760" stroke="#9b8b6b" strokeWidth="5" opacity=".7"/>
    {Array.from({length: 54}, (_, i) => {
      const x = rand(i + 12) * 300;
      const y = 686 + rand(i + 314) * (830 - x * .24 - 686);
      return <path key={i} d={`M${x} ${y}l${8+rand(i)*28} -5l4 3l-19 8Z`} fill={i%3===0 ? "#9b9773" : "#576449"} opacity=".62"/>;
    })}
  </g>;
}

export function Street() {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const push = interpolate(frame, [0,durationInFrames], [0,1], clamp);
  const memory = interpolate(frame, [.4*fps,4.5*fps], [.8,0], clamp);
  return <Plate>
    <defs>
      <linearGradient id="streetSky" x2=".18" y2="1" gradientUnits="objectBoundingBox">
        <stop stopColor="#253d39"/><stop offset="1" stopColor="#d9bc86"/>
      </linearGradient>
      <linearGradient id="streetRoad" x2="0" y2="1">
        <stop stopColor="#a49270"/><stop offset="1" stopColor="#172822"/>
      </linearGradient>
    </defs>
    <rect width="720" height="1280" fill="url(#streetSky)"/>
    <g transform={`translate(${-19*push} ${-37*push}) scale(${1+.065*push})`}>
      <circle cx="378" cy="565" r="112" fill="#e7cb91" opacity=".42"/>
      <Crown x={389} y={688} w={150} h={104} seed={91} colors={litGreen} />
      <path d="M321 651h77v111h-77Z M319 649l29-31h24l33 31Z" fill="#625d47"/>
      <path d="M338 718h12v34h-12m36-42h12v39h-12" fill="#273a30"/>
      <path d="M0 897 327 754 410 753 720 868V1280H0Z" fill="url(#streetRoad)"/>
      <path d="M0 947 331 759M720 929 408 755M0 994 342 762M720 980 398 762" stroke="#9c9a75" opacity=".42" strokeWidth="3"/>
      <path d="M348 764 310 816 277 821 223 907 175 923 139 991 42 1034M420 776 469 804 472 825 507 832 558 899 607 899 689 952" fill="none" stroke="#2b3a2f" strokeWidth="3"/>
      <StreetFront/><StreetFront right/>
      <path d="M0 603Q205 633 295 688M720 546Q526 604 434 665" fill="none" stroke="#2c3c32" strokeWidth="3"/>
      <path d="M22 706 109 719 109 756 22 751ZM572 752 647 715 647 750 572 781Z" fill="#da9860" opacity={memory*.55}/>
      <g transform={`rotate(${Math.sin(frame/44)*1.6} 681 222)`}>
        <path d="M760 407Q700 298 618 275T365 270" stroke="#293a2b" strokeWidth="14" fill="none"/>
        <Crown x={647} y={199} w={174} h={137} seed={141} colors={darkGreen}/>
        <Crown x={550} y={250} w={142} h={70} seed={312} colors={green}/>
      </g>
      <Crown x={35} y={205} w={112} h={185} seed={110} colors={darkGreen}/>
      {Array.from({length: 155}, (_, i) => {
        const y = 775 + rand(i + 71)**.64 * 500;
        const x = 360 + (rand(i + 572) - .5) * (110 + (y - 775)*1.8);
        const s = .14 + (y - 775)/480;
        return <path key={i} d="M0 0Q8 -7 22 -2Q11 7 0 0Z" fill={["#a98552","#756d41","#c29b65","#536546"][i%4]}
          transform={`translate(${x} ${y}) rotate(${i*37}) scale(${s})`} opacity=".68" />;
      })}
    </g>
    <Frond x={42} y={1199} angle={34} scale={2.8}/><Frond x={682} y={1244} angle={-38} scale={3.6} color="#465f3d"/>
  </Plate>;
}

export function Tower({night=false}: {night?:boolean}) {
  return <g stroke={night ? "#222e36" : "#596353"} strokeWidth="2">
    <path d="M-122 16Q-98 -2 -66 1Q-38 -14 -10 -7Q34 -15 74 2Q104 2 126 17L93 36H-100Z" fill={night ? "#222e2c" : "#536548"} />
    <path d="M-66 8V-51H65V8ZM-50 -56V-96H49V-56ZM-32 -102V-130H29V-102Z" fill={night ? "#687277" : "#b0a686"}/>
    <path d="M-76-51Q-63-55-60-64H60Q63-55 75-51ZM-60-95Q-49-100-45-106H43Q48-100 59-95ZM-39-129Q-22-137 0-154Q20-137 38-129Z" fill={night ? "#354349" : "#6d6b56"}/>
    <path d="M0-153v-11M-56-19h112M-43-74h85M-61 7h121" fill="none"/>
    <path d="M-54 5V-20Q-44-43-34-20V5ZM-12 5V-21Q0-44 12-21V5ZM32 5V-20Q43-41 53-20V5ZM-32-58V-76Q-24-91-16-76V-58ZM-7-58V-76Q0-93 7-76V-58ZM16-58V-76Q23-91 31-76V-58ZM-6-104V-118Q0-126 6-118V-104Z" fill={night ? "#202b31" : "#364039"}/>
  </g>;
}

export function Lake({night = false}: {night?: boolean}) {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progress = frame / durationInFrames;
  const suffix = night ? "Dusk" : "Day";
  const shore = night ? 721 : 658;
  const palette = night ? ["#233638","#2d4140","#41574c","#576357"] : litGreen;
  return <Plate>
    <defs>
      <linearGradient id={`sky${suffix}`} x2="0" y2="1">
        <stop stopColor={night ? "#152334" : "#7a9484"}/><stop offset="1" stopColor={night ? "#b39177" : "#dfd3a3"}/>
      </linearGradient>
      <linearGradient id={`water${suffix}`} x2=".12" y2="1">
        <stop stopColor={night ? "#777776" : "#a0ab89"}/><stop offset=".44" stopColor={night ? "#344f58" : "#5e8a7c"}/><stop offset="1" stopColor={night ? "#152c36" : "#294a48"}/>
      </linearGradient>
      <clipPath id={`reflect${suffix}`}><rect x="0" y={shore} width="720" height="440"/></clipPath>
    </defs>
    <rect width="720" height="890" fill={`url(#sky${suffix})`}/>
    <circle cx={night ? 508 : 286} cy={night ? 471 : 456} r={night ? 39 : 93} fill={night ? "#eed5ab" : "#f2dfac"} opacity={night ? .89 : .45}/>
    <path d="M0 543Q171 529 315 548T720 526M0 582Q193 584 372 568T720 554" stroke="#fae1b3" strokeWidth="2" fill="none" opacity=".25"/>
    <rect y={shore} width="720" height={1280-shore} fill={`url(#water${suffix})`}/>
    <g opacity=".69">
      <path d={`M0 ${shore-63}Q134 ${shore-162} 240 ${shore-66}Q346 ${shore-118} 500 ${shore-61}Q630 ${shore-144} 720 ${shore-86}V${shore+2}H0Z`} fill={night ? "#57665c" : "#879575"}/>
      <Crown x={46} y={shore-45} w={131} h={74} seed={34} colors={palette}/>
      <Crown x={180} y={shore-39} w={108} h={50} seed={112} colors={palette}/>
      <Crown x={631} y={shore-46} w={152} h={70} seed={18} colors={palette}/>
      <path d={`M0 ${shore}q130-35 248-5t204-1t268 0v11H0Z`} fill={palette[0]}/>
    </g>
    <g clipPath={`url(#reflect${suffix})`}>
      <g opacity={night ? .35 : .38} transform={`translate(${(night?405:372)+Math.sin(frame/19)*2} ${shore+12}) scale(${night?.91:1.15} ${night?-.79:-.94}) skewX(${Math.sin(frame/13)*5})`}><Tower night={night}/></g>
      {Array.from({length: 37}, (_, i) => {
        const y = shore + i * (night ? 12 : 12.5);
        const x = 360 + Math.sin(i*.71+frame*.05)*(8+i*1.1) + (rand(i+11)-.5)*510;
        const w = 22 + rand(i+4)*(62+i*3);
        return <path key={i} d={`M${x-w} ${y}q${w} ${Math.sin(frame/31+i)*3} ${w*2} 0`}
          stroke={i%4===0 ? "#e6cbaa" : i%4===1 ? "#202f31" : "#b3baa1"} strokeWidth={i%3===0?2.7:1} fill="none" opacity={.19+rand(i+8)*.28}/>;
      })}
      <ellipse cx={night?511:331} cy={shore+196} rx={82+progress*55} ry={15+progress*18}
        fill="none" stroke="#d1cfaa" opacity={(1-progress)*.48} />
    </g>
    <g transform={`translate(${night?405:372} ${shore-9}) scale(${night?.91:1.15})`}><Tower night={night}/></g>
    <path d="M-35 0H720V171Q524 119 459 174Q359 224 296 186Q181 291 -35 368Z" fill={night ? "#111f29" : "#213a31"}/>
    <g transform={`rotate(${Math.sin(frame/50)*2} 30 39)`}>
      <path d="M-18 192Q122 130 371 163Q492 211 719 126M97 152Q232 248 391 262" fill="none" stroke={night ? "#12232a" : "#32463a"} strokeWidth="13"/>
      <Crown x={135} y={139} w={198} h={112} seed={177} colors={night ? darkGreen : green}/>
      <Crown x={346} y={154} w={141} h={87} seed={63} colors={night ? darkGreen : green}/>
    </g>
    <path d="M0 1100Q140 1053 252 1173T720 1128V1280H0Z" fill={night ? "#12252a" : "#152f2a"}/>
    <Frond x={53} y={1216} angle={31} scale={3.8} color={night ? "#52674f" : "#81925f"}/>
    <Frond x={694} y={1196} angle={-48} scale={2.8} color={night ? "#304e44" : "#5d7951"}/>
    {night && <rect width="720" height="1280" fill="#091420" opacity={interpolate(progress, [0,.65,1],[0,.28,.91],clamp)}/>}
  </Plate>;
}
