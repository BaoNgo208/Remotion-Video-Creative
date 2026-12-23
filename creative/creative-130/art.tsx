import type {ReactNode} from "react";
import {Easing, interpolate, random, useCurrentFrame, useVideoConfig} from "remotion";

const eased = {easing: Easing.bezier(0.28, 0.68, 0.34, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
export const tween = (x: number, a: number, b: number, c: number, d: number) =>
  interpolate(x, [a, b], [c, d], eased);
const noise = (i: number, salt: string) => random(salt + i);
const many = (n: number) => Array.from({length:n}, (_,i)=>i);
const useSeconds = () => useCurrentFrame() / useVideoConfig().fps;
const paint = ["#b15e43", "#cc8963", "#a95542", "#e0af7b", "#895743", "#c58452"];
const tessera = ["#d8a268", "#b77851", "#822f2e", "#5e6860", "#c99761", "#ead2a4"];

const Stage = ({top, bottom, children}: {top: string; bottom: string; children: ReactNode}) => (
  <svg viewBox="0 0 720 1280" width="100%" height="100%" style={{display:"block"}}>
    <defs>
      <linearGradient id="sky" x2="0" y2="1" gradientUnits="objectBoundingBox">
        <stop stopColor={top}/><stop offset="1" stopColor={bottom}/>
      </linearGradient>
      <pattern id="stone" width="57" height="37" patternUnits="userSpaceOnUse">
        <path d="M0 0H57M0 18H57M16 0V18M40 18V37" fill="none" stroke="#2b2623" strokeOpacity=".28" strokeWidth="1.2"/>
        <path d="M3 4H14m16 7h14m-4 14h11M6 31h14" fill="none" stroke="#f9dfb2" strokeOpacity=".22"/>
      </pattern>
      <pattern id="etch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(34)">
        <path d="M1 0v9" stroke="#212019" opacity=".17"/>
      </pattern>
      <pattern id="paper" width="101" height="91" patternUnits="userSpaceOnUse">
        {many(50).map(i=><circle key={i} cx={noise(i,"grainx")*101} cy={noise(i,"grainy")*91} r={.23+noise(i,"grains")*.75} fill={i%3?"#1d211c":"#fff1ce"} opacity={.09+noise(i,"graino")*.13}/>)}
      </pattern>
      <linearGradient id="foot" x2="0" y2="1">
        <stop stopColor="#171917" stopOpacity="0"/><stop offset="1" stopColor="#171917" stopOpacity=".9"/>
      </linearGradient>
      <radialGradient id="sunlit"><stop stopColor="#ffecad"/><stop offset="1" stopColor="#f0b971" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="720" height="1280" fill="url(#sky)"/>
    {children}
    <rect width="720" height="1280" fill="url(#paper)" pointerEvents="none"/>
    <rect y="994" width="720" height="286" fill="url(#foot)" pointerEvents="none"/>
  </svg>
);

const Mountain=({x=0,y=0,scale=1,dark=false}: {x?:number;y?:number;scale?:number;dark?:boolean})=>(
  <g transform={"translate("+x+" "+y+") scale("+scale+")"}>
    <path d="M-110 655 32 574 109 510 167 464 210 408 264 379 295 345 336 361 357 350 401 400 439 419 543 498 613 531 758 600 835 651Z" fill={dark?"#534845":"#8b7e64"}/>
    <path d="M-44 629 101 560 215 480 292 371 335 389 356 365 407 446 485 499 612 577 755 624Z" fill={dark?"#3d3c3a":"#697268"}/>
    <path d="m294 359-28 91-97 86 106-55 67-90 69 69 72 38-78-93-48-49-23 12Z" fill={dark?"#6a5c56":"#a39876"} opacity=".76"/>
    <path d="m335 381-18 82-64 65 65-27 42-80 79 92 99 35-99-52-83-115Z" fill={dark?"#302f2f":"#545d55"}/>
    <path d="M22 605q163-43 255-125m-117 84 104-55m83-92 36 48 60 52m-59-32 19 30 100 55m-237-27-90 56m272-72q70 46 142 56" stroke={dark?"#9d7c6c":"#ded4a7"} strokeWidth="2" opacity=".36" fill="none"/>
    <path d="M-110 655 32 574 109 510 167 464 210 408 264 379 295 345 336 361 357 350 401 400 439 419 543 498 613 531 758 600 835 651Z" fill="url(#etch)"/>
  </g>
);

const House=({x,y,s=1,v=0,ruin=false}: {x:number;y:number;s?:number;v?:number;ruin?:boolean})=>{
  const wall=ruin?"#b09a7e":paint[v%paint.length];
  return <g transform={"translate("+x+" "+y+") scale("+s+")"}>
    <path d={ruin?"M0 0V-69l18 2 4-14 20 3 6-22 18 4 4 13 16-2 11 12V0Z":"M0 0v-100h97V0Z"} fill={wall} stroke="#563d32" strokeWidth="2"/>
    <path d={ruin?"M97 0v-75l11 4 5-13 26 12v65Z":"M97 0v-100l42 20v73Z"} fill={ruin?"#77695b":"#805541"}/>
    <path d="M0 0v-69h97V0Z" fill="url(#stone)"/>
    {!ruin && <g><path d="M-11-98 36-137l66 12 51 49-59-22Z" fill="#773d32"/><path d="m-11-98 47-39 63 10-40 28Z" fill="#c87856"/><path d="m36-137 66 12 51 49-59-22Z" fill="#98503c"/><path d="m-3-105 70 1m-59-10 69 1m-56-11 70 4m10-1 43 39m-55-36 36 31" fill="none" stroke="#f5bd83" strokeOpacity=".43" strokeWidth="2"/></g>}
    <path d="M51 0v-43q13-22 26 0V0Z" fill="#392d2a"/>
    <path d="M18-63h17v24H18Z" fill="#49352e"/><path d="M17-39h20" stroke="#f4c28e" strokeWidth="3"/>
    <path d="M53-3v-38q11-16 22 0" fill="none" stroke="#e5b68a" strokeOpacity=".55" strokeWidth="2"/>
  </g>;
};

const Buildings=({wide=false,ruin=false}: {wide?:boolean;ruin?:boolean})=>wide?(
  <>
    {many(18).map(i=><House key={i} x={-51+i*45} y={646+noise(i,"row")*34} s={.32+noise(i,"scale")*.16} v={i} ruin={ruin}/>)}
    {many(13).map(i=><House key={i} x={-67+i*68} y={731+noise(i,"rowb")*50} s={.54+noise(i,"scaleb")*.21} v={i+3} ruin={ruin}/>)}
    <path d="M0 797q178-58 331-84l30 2Q234 774 195 830l-45 123H0Z" fill="#a18a64"/>
    {many(9).map(i=><House key={i} x={-105+i*112} y={851+noise(i,"rowc")*59} s={.94+noise(i,"scalec")*.20} v={i+1} ruin={ruin}/>)}
  </>
):(
  <>
    <path d="M279 619h164l374 469H-85Z" fill={ruin?"#827663":"#c9946d"}/>
    <path d="M279 619h164l374 469H-85Z" fill="url(#stone)" opacity=".58"/>
    {many(8).map(i=><path key={i} d={"M"+(291+i*21)+" 629L"+(-48+i*112)+" 1080"} fill="none" stroke="#5b483f" opacity=".32" strokeWidth="2"/>)}
    {many(5).map(i=><House key={"l"+i} x={265-i*i*15-33} y={683+i*i*11} s={.38+i*.32} v={i+2} ruin={ruin}/>)}
    {many(5).map(i=><g key={"r"+i} transform="translate(720 0) scale(-1 1)"><House x={255-i*i*15-25} y={679+i*i*12} s={.4+i*.31} v={i+4} ruin={ruin}/></g>)}
    <path d="M0 923q100-19 155-56l-91 148H0Zm720-30q-102-12-139-47l111 194h28Z" fill="#292722" opacity=".34"/>
  </>
);

const Column=({x,y,h=440,w=46,broken=false}: {x:number;y:number;h?:number;w?:number;broken?:boolean})=>(
  <g transform={"translate("+x+" "+y+")"}>
    <path d={broken?"M0 0V"+(-h+21)+"l12-13 13 7 13-19 8 7V0Z":"M0 0V"+(-h)+"h"+w+"V0Z"} fill="#b7a087" stroke="#6f594b" strokeWidth="2"/>
    <path d={"M"+(w*.77)+" 0V"+(-h+18)} stroke="#715b50" strokeWidth={w*.4} opacity=".62"/>
    {many(4).map(i=><path key={i} d={"M"+(5+i*w*.15)+" -4V"+(-h+24)} stroke="#f3d8a6" strokeWidth="1.4" opacity=".37"/>)}
    <path d={"M-12 1h"+(w+24)+"v13h-"+(w+24)+"Z"} fill="#675349"/>
    {!broken&&<path d={"M-12 "+(-h)+"h"+(w+24)+"v-14h-"+(w+24)+"Z"} fill="#d2bda0" stroke="#695147" strokeWidth="2"/>}
  </g>
);

const Vase=({x,y,s=1,fill="#a9553a"}: {x:number;y:number;s?:number;fill?:string})=>(
 <g transform={"translate("+x+" "+y+") scale("+s+")"}>
   <path d="M-32-90Q-86-105-60-44M32-90q50-15 25 46" fill="none" stroke={fill} strokeWidth="9"/>
   <path d="M-26-118h52v9h-8l4 21q48 20 31 57Q41-8 21 0l-4 13h-34l-4-13Q-41-8-53-31q-17-37 31-57l4-21h-8Z" fill={fill} stroke="#624034" strokeWidth="3"/>
   <path d="M-52-50Q0-63 52-50m-49 63V3m-32-80q-33 20-13 50" fill="none" stroke="#f4bf85" opacity=".7" strokeWidth="3"/>
   <path d="M-49-45Q0-56 51-45l-4 14q-47-7-93 0Z" fill="#733f36"/>
   {many(7).map(i=><path key={i} d={"M"+(-36+i*12)+" -42l5 5-5 5-5-5Z"} fill="#dd9d68"/>)}
 </g>
);

export const City = ({street=false}: {street?:boolean}) => {
 const t=useSeconds();const drift=tween(t,0,8,0,street?-22:15);
 return <Stage top="#e5a86b" bottom="#f5dcaa">
   <circle cx="531" cy="337" r="206" fill="url(#sunlit)"/>
   <circle cx="531" cy="337" r="64" fill="#fbe7b5"/>
   <g transform={"translate("+(-drift*.42)+" "+(street?6:12)+")"}><Mountain x={-16} y={0} scale={1.07}/></g>
   <path d="M0 614q206-65 400-35T720 590v260H0Z" fill="#8a8c6d"/>
   <g opacity=".32" stroke="#efce97" fill="none" strokeWidth="3">
    {many(11).map(i=><path key={i} d={"M"+(i*74-34)+" 599q51-20 91-9"}/>)}
   </g>
   <g transform={"translate("+drift+" 0)"}><Buildings wide={!street}/></g>
   {!street&&<g transform={"translate("+(-drift*.55)+" 0)"}>
     <path d="M-20 1027h765v267H-20Z" fill="#705140"/>
     <path d="M0 950 150 907l148 25-41 20Z" fill="#dbab80"/><path d="M0 950h257v119H0Z" fill="#ab6c4e"/><path d="M0 950h257v119H0Z" fill="url(#stone)"/>
     <Column x={597} y={1008} h={359} w={56}/><Column x={678} y={1031} h={414} w={62}/>
   </g>}
   {street&&<g transform={"translate("+(drift*.35)+" 0)"}><Vase x={138} y={985} s={.8}/><Vase x={74} y={1006} s={1.07} fill="#b07552"/><Vase x={566} y={930} s={.69}/></g>}
 </Stage>;
};

export const Fresco = () => {
 const t=useSeconds();const scan=tween(t,0,8,268,694);
 return <Stage top="#9b4b37" bottom="#492d29">
  <path d="M43 298h634v660H43Z" fill="#b56448" stroke="#e2a56f" strokeWidth="4"/>
  <path d="M62 317h596v623H62Z" fill="#9d4a39" stroke="#532c2a" strokeWidth="10"/>
  <path d="M128 379h464v466H128Z" fill="#e1a46e" stroke="#e4bd8d" strokeWidth="3"/>
  <path d="M145 396h430v433H145Z" fill="#b8a575"/>
  <path d="M145 709q85-72 197-87t233 48v159H145Z" fill="#7a8271"/>
  <path d="M153 778Q264 694 359 722t210 83" fill="none" stroke="#f1cb90" strokeWidth="8"/>
  <path d="M317 696v-89l48-26 53 28v85m-87-94v-39h16v30m-54 26 72-46 73 47" fill="#ccb182" stroke="#7e533d" strokeWidth="6"/>
  <path d="M341 694v-35q18-27 36 0v35m16-58h11v17h-11Z" fill="#77513f"/>
  <g fill="#5e6d55" stroke="#54604d" strokeWidth="2">
   {many(13).map(i=><path key={i} d={"M"+(163+i*32)+" "+(748+(i%3)*8)+"q-12-39 0-72 13 37 0 72Z"}/>)}
  </g>
  <path d="M86 347h548v38H86Zm0 494h548v63H86Z" fill="#662e2c" opacity=".75"/>
  <path d="M86 370h548M86 858h548M86 888h548" fill="none" stroke="#e5bc86" opacity=".52" strokeWidth="2"/>
  {many(27).map(i=><path key={i} d={"M"+(100+20*i)+" 872l7 6-7 6-7-6Z"} fill={tessera[i%6]}/>)}
  <path d="m401 298-19 65 27 24-9 104 44 64-18 59 32 65-28 64 32 77-10 130" fill="none" stroke="#543931" strokeWidth="3" opacity=".46"/>
  <path d={"M"+(scan-154)+" 297h124l-223 657h-116Z"} fill="#ffe7b8" opacity=".11"/>
  <path d="M43 298h634v660H43Z" fill="url(#paper)"/>
 </Stage>;
};

const Ship=({x,y,s=1}: {x:number;y:number;s?:number})=>(
 <g transform={"translate("+x+" "+y+") scale("+s+")"}>
  <path d="M-96-6Q-50 15 105-17L80 20H-49Z" fill="#683d34" stroke="#3a3230" strokeWidth="4"/>
  <path d="M-68 5q81 6 158-12" fill="none" stroke="#d89864" strokeWidth="3"/>
  <path d="M0 3v-166m-63 29 131-11" stroke="#5a4534" strokeWidth="5"/>
  <path d="M-59-132q19 69 5 93 48-16 117-6-16-46 0-94Z" fill="#e2ca9e" stroke="#7c604b" strokeWidth="3"/>
  <path d="M-36-132q14 59 5 81m27-84q16 66 8 82m20-84q15 61 12 84" fill="none" stroke="#ad8b66" strokeWidth="2"/>
 </g>
);

export const Harbor=()=>{
 const t=useSeconds();const x=tween(t,0,8,-43,82);
 return <Stage top="#d6ae78" bottom="#576d66">
  <path d="M0 434q166 41 307-9t413 13v435H0Z" fill="#758c82"/>
  <path d="M0 507q153 26 322-9t398 11v351H0Z" fill="#597d77"/>
  {many(38).map(i=>{
   const y=486+noise(i,"bayy")*453;
   const px=noise(i,"bayx")*715 + Math.sin(t*.47+i)*12;
   return <path key={i} d={"M"+px+" "+y+"q23-7 "+(37+noise(i,"baylen")*61)+" 0"} stroke={i%3?"#d5c5a2":"#304f50"} strokeWidth={i%4?2:3} fill="none" opacity=".4"/>;
  })}
  <path d="M0 476q141 42 298-45l32 16Q163 531 0 506Z" fill="#b7a37b"/>
  {many(9).map(i=><House key={i} x={-20+i*34} y={471+Math.sin(i*.43)*13-i*2} s={.27+i*.007} v={i}/>)}
  <Ship x={318+x} y={700+Math.sin(t*1.25)*2} s={1.22}/>
  <Ship x={583+x*.38} y={554+Math.sin(t+2.9)*1.5} s={.49}/>
  <path d="M0 906q228-21 367 28l-105 189H0Z" fill="#a48669"/><path d="M0 906q228-21 367 28l-105 189H0Z" fill="url(#stone)"/>
  <Vase x={102} y={960} s={1.22}/><Vase x={191} y={936} s={.81} fill="#946849"/>
 </Stage>;
};

export const Dormant=()=>{
 const t=useSeconds();const quake=tween(t,3.5,4.65,0,3.5);const x=Math.sin(t*34)*quake;
 return <Stage top="#958675" bottom="#433e3b">
  <circle cx="540" cy="331" r="115" fill="none" stroke="#e4bd8c" opacity=".4" strokeWidth="2"/>
  <path d="M-20 494q168-50 320 3t450-8v330H-20Z" fill="#695b53"/>
  <g transform={"translate("+(-138+x)+" 64) scale(1.49)"}><Mountain dark/></g>
  <path d="M0 948q200-94 362-68t358-33v433H0Z" fill="#343535"/>
  <path d="M-10 983h93l23-33 17 39 21-7 10 12 11-16 11 8 15-41 14 62 14-29 31 5 15-13 32 13 21-79 14 96 14-57 14 36 20-5 19 13h347" stroke="#e9aa79" opacity={tween(t,1.1,3.8,.08,.72)} fill="none" strokeWidth="2.6" strokeDasharray="833" strokeDashoffset={tween(t,0,4,833,0)}/>
 </Stage>;
};

const smokeColors=["#383638","#514644","#60504a","#786254","#8c6d5e","#463e3e"];
const Plume=({t, diagram=false}: {t:number;diagram?:boolean})=>{
 const grow=tween(t,0,3.9,0,1);
 return <g opacity={tween(t,0,.35,.21,1)}>
   <path d="M345 713C305 655 359 605 307 539S299 424 269 365l138-37c-33 78 45 68 14 147-18 47 29 85-35 146l-26 92Z" fill="#554745" opacity={grow}/>
   {many(46).map(i=>{
    const rise=(i/46+t*(diagram ? .028:.078))%1;
    const cy=705-rise*(diagram?355:570)*grow;
    const cx=347+(rise**1.85)*96+(noise(i,"cldx")-.54)*(36+230*rise)+Math.sin(t*.71+i)*rise*12;
    const radius=(23+76*rise)*(0.49+noise(i,"clds")*.78)*(0.38+grow*.62);
    const opacity=Math.min(1,rise*8,(1-rise)*9)*(diagram?.53:.93);
    return <ellipse key={i} cx={cx} cy={cy} rx={radius} ry={radius*(.56+noise(i,"cldy")*.35)} fill={smokeColors[i%6]} opacity={opacity}/>;
   })}
   <path d="m344 716 12-43 7 20 8-9 4 34Z" fill="#e59961" opacity={tween(t,0,.6,.22,.86)}/>
 </g>;
};
const FallingAsh=({t,heavy=false}: {t:number;heavy?:boolean})=>(
 <g>{many(heavy?75:44).map(i=>{
  const speed=heavy?165+noise(i,"spd")*180:38+noise(i,"spd")*86;
  const dt=t*speed+noise(i,"cy")*1180;
  const x=(noise(i,"cx")*780+dt*.14)%780-30;
  const y=dt%1180+59;
  const r=1+noise(i,"big")*(heavy?5:3);
  return <path key={i} d={"M"+x+" "+y+"l"+(r*.54)+" "+(-r*2.8)} stroke={i%5?"#e6c7a7":"#bd7d58"} opacity={.16+noise(i,"co")*.52} strokeWidth={r} strokeLinecap="round"/>;
 })}</g>
);

export const Eruption=()=>{
 const t=useSeconds();
 return <Stage top="#302d32" bottom="#936551">
  <circle cx="560" cy="351" r="102" fill="#c89473" opacity=".29"/>
  <g transform="translate(0 376)"><Mountain dark/></g>
  <Plume t={t}/>
  <path d="M0 931q176-43 299-15t421-5v369H0Z" fill="#383736"/>
  <g transform="translate(0 219)" opacity=".84"><Buildings wide/></g>
  <FallingAsh t={t}/>
 </Stage>;
};

export const Diagram=()=>{
 const t=useSeconds();const draw=tween(t,1.2,5.5,920,0);
 return <Stage top="#413838" bottom="#746050">
  <path d="M50 255H670V1004H50Z" fill="#302e30" stroke="#b3937c" strokeWidth="2"/>
  <path d="M70 275H650V984H70Z" fill="none" stroke="#b3937c" opacity=".43"/>
  <g opacity=".27" stroke="#b3937c" strokeWidth="1" strokeDasharray="3 8">
   {many(5).map(i=><path key={i} d={"M78 "+(337+i*125)+"h558"}/>)}
   {many(7).map(i=><path key={i} d={"M"+(95+i*88)+" 296v670"}/>)}
  </g>
  <Plume t={t+3.8} diagram/>
  <path d="M70 866 123 836 199 824 258 787 314 749 341 730 363 730 407 763 458 784 530 820 651 850v134H70Z" fill="#99725c" stroke="#d2a381" strokeWidth="2"/>
  <path d="M70 920q210-10 262-132 9-14 21-57l17 2q-3 49 17 77l47 47q61 20 217 42v85H70Z" fill="#73594e"/>
  <path d="M70 895q199-15 257-99m-257 137q206-10 259-107m61-21q39 65 260 82m-264-42q65 62 264 77" fill="none" stroke="#c39172" strokeWidth="2" opacity=".5"/>
  <path d="M340 983q3-92 19-138 8-25 1-50l-4-58" fill="none" stroke="#d78356" strokeWidth="8" opacity=".78"/>
  <path d="M353 708Q365 619 325 501t15-221m56 139q105 5 153 61l56 157m-345-125q-75 46-110 146" fill="none" stroke="#f8d6a1" strokeWidth="2.6" strokeDasharray="920" strokeDashoffset={draw}/>
  <path d="m599 622 7 16 5-17m-467 22 5 17 12-12m172-347 8-21 10 21" fill="none" stroke="#f8d6a1" strokeWidth="2" opacity={tween(t,4.4,5.5,0,1)}/>
 </Stage>;
};

export const AshStreet=()=>{
 const t=useSeconds();const dark=tween(t,0,6,0,.65);const drift=tween(t,0,9,0,-23);
 return <Stage top="#5e504d" bottom="#a58871">
  <g transform={"translate("+drift+" 0)"}><Mountain dark/><Buildings/></g>
  <path d="M0 344q181 57 328 45t392-18v304q-155-62-362-31T0 621Z" fill="#7e6d66" opacity=".61"/>
  <path d="M579 347 556 408l17-2-25 49 8-37-17 6 27-81Z" fill="#ead5b4" opacity={tween(t,5,5.6,0,.52)*tween(t,5.7,6.6,1,0)}/>
  <rect width="720" height="1130" fill="#393435" opacity={dark}/>
  <FallingAsh t={t} heavy/>
  <path d="M302 820q58-15 124 0m-154 60q86-17 166 0m-185 67q124-19 211 5" stroke="#e2c8ab" strokeWidth="3" opacity=".38" strokeDasharray="17 12 4 10" fill="none"/>
 </Stage>;
};

export const Collapse=()=>{
 const t=useSeconds();const cover=tween(t,0,6,686,-135);
 return <Stage top="#3d3433" bottom="#958477">
   <Mountain x={-30} y={26} dark/>
   <g transform="translate(0 96)"><Buildings wide/></g>
   <g transform={"translate("+cover+" 0)"}>
    <path d="M0 745q-26-48 33-82-7-44 47-66-1-54 54-73 23-46 87-40 43-34 107-13 45-37 111-11 30-37 114-16h358v766H-80q-27-55 17-102-38-51 9-90-25-60 39-97-36-43 15-80Z" fill="#746962"/>
    {many(27).map(i=><ellipse key={i} cx={88+noise(i,"flowx")*858} cy={542+noise(i,"flowy")*444+Math.sin(t*.65+i)*7} rx={48+noise(i,"flows")*90} ry={21+noise(i,"flowh")*49} fill={smokeColors[i%6]} opacity={.16+noise(i,"flowo")*.30}/>)}
    <path d="M-60 1006q114-131 311-127 42-38 122-37 132-27 356-52M-84 1093q104-105 300-92t521-99M-47 1184q108-94 292-76t494-84" stroke="#d6b397" strokeOpacity=".27" strokeWidth="5" fill="none"/>
   </g>
   <FallingAsh t={t} heavy/>
 </Stage>;
};

const fish="M-10-44Q91-143 200-65l92-62-11 100 11 100-93-59Q87 96-10 9l-27-25Z";
export const Mosaic=()=>{
 const t=useSeconds();const shift=tween(t,0,14,-38,46);
 return <Stage top="#bf9975" bottom="#77523e">
  <defs><clipPath id="mosaic"><path d="M52 342 627 290 670 893 125 954Z"/></clipPath><clipPath id="fish"><path d={fish}/></clipPath></defs>
  <path d="M40 339 642 279 684 905 119 973Z" fill="#382f2b"/>
  <g clipPath="url(#mosaic)">
   <path d="M38 320h667v660H38Z" fill="#997c5a"/>
   {many(540).map(i=>{
     const x=43+(i%24)*28;const y=301+Math.floor(i/24)*29;
     return <rect key={i} x={x} y={y} width={22+noise(i,"tilew")*3} height={24} rx="2" fill={tessera[(i+Math.floor(noise(i,"tile")*5))%6]} opacity={.63+noise(i,"tileo")*.32} transform={"rotate("+(noise(i,"tilt")*8-4)+" "+x+" "+y+")"}/>;
   })}
   <g transform="translate(216 645) rotate(-9)">
    <path d={fish} fill="#3c514c" stroke="#ebd2a0" strokeWidth="12"/>
    <g clipPath="url(#fish)">
      {many(156).map(i=>{
        const x=-50+i%18*20;const y=-123+Math.floor(i/18)*26;
        return <path key={i} d={"M"+x+" "+y+"l9-9 9 9-9 9Z"} fill={["#919176","#c28052","#506c62","#d2a574"][i%4]} opacity=".76"/>;
      })}
      <path d="M5-38q118-34 193 29m-182-10q80 55 173 24m20-35 62-62m-62 68 62 62" fill="none" stroke="#e6b97a" opacity=".55" strokeWidth="5"/>
    </g>
    <circle cx="13" cy="-30" r="15" fill="#e5be80"/><circle cx="11" cy="-30" r="7" fill="#312d28"/>
   </g>
   <path d={"M"+(447+shift)+" 238q-156 133-80 308t-69 417l431 68V212Z"} fill="#c6b298" opacity={tween(t,0,10,.22,.68)}/>
   <path d={"M"+(444+shift)+" 238q-156 133-80 308t-69 417"} fill="none" stroke="#ead7b9" strokeWidth="6" opacity=".6"/>
  </g>
  <path d="m53 343 575-52 42 602-545 62Z" fill="none" stroke="#e6c59b" strokeWidth="4"/>
  <path d="m115 375 483-45 31 527-470 51Z" fill="none" stroke="#e9c79a" strokeWidth="3" strokeDasharray="8 10" opacity=".64"/>
 </Stage>;
};

export const Layers=()=>{
 const t=useSeconds();const mask=tween(t,0,13,-118,625);
 const layers=["#b19177","#876c5b","#69594e","#ab8d72","#766452"];
 return <Stage top="#a59281" bottom="#64564b">
  <defs><clipPath id="cutaway"><path d="M44 323h632v663H44Z"/></clipPath></defs>
  <g clipPath="url(#cutaway)">
    <path d="M44 323h632v663H44Z" fill="#8d7c6b"/>
    {layers.map((fill,i)=><path key={fill} d={"M44 "+(324+69*i)+"q180 "+(55-i*6)+" 344 5t288 14v"+(136-i*9)+"q-138-48-290-15t-342-12Z"} fill={fill} stroke="#d0ad8a" strokeOpacity=".48" strokeWidth="2"/>)}
    <path d="M45 820q158-83 297-53t335 66v154H45Z" fill="#51483f"/>
    <g transform="translate(66 884)">
      <House x={55} y={25} s={1.44} v={3} ruin/><House x={244} y={29} s={1.66} v={1} ruin/><House x={447} y={16} s={1.25} v={0} ruin/>
      <Vase x={411} y={39} s={.41} fill="#a5775d"/>
    </g>
    <path d="M40 899q224 45 407 19t247-7v87H40Z" fill="#65564a" opacity=".79"/>
    {many(82).map(i=><path key={i} d={"M"+(46+noise(i,"stx")*630)+" "+(328+noise(i,"sty")*655)+"l"+(3+noise(i,"stw")*16)+" -3"} stroke={i%3?"#604b40":"#ebcba7"} opacity=".31" strokeWidth="2"/>)}
    <path d={"M"+(mask-128)+" 315h169l161 690h-199Z"} fill="#f5d5a1" opacity=".16"/>
    <path d={"M"+(mask+36)+" 326l164 659"} stroke="#ffe7bb" strokeWidth="2" strokeDasharray="5 9" opacity=".78"/>
  </g>
  <path d="M44 323h632v663H44Z" fill="none" stroke="#e5c49b" strokeWidth="3"/>
  <path d="M58 337h604v635H58Z" fill="none" stroke="#e5c49b" opacity=".4"/>
  <path d="M63 643h57m-57 12h31m-31 12h46m-46 12h31m-31 12h57m-57 12h31m-31 12h46m-46 12h31m-31 12h57" stroke="#f5ddbb" opacity=".77" strokeWidth="2"/>
 </Stage>;
};

export const Buried=()=>{
 const t=useSeconds();const high=tween(t,0,6.2,687,486);
 return <Stage top="#60534c" bottom="#776659">
  <g transform="translate(0 162)" opacity=".67"><Buildings wide/></g>
  <path d={"M0 "+(high+13)+"q160-60 346-11T720 "+(high+5)+"V1280H0Z"} fill="#8b7460"/>
  <path d={"M0 "+(high+38)+"q160-63 346-12T720 "+(high+23)+"V1280H0Z"} fill="#766251"/>
  <path d={"M0 "+(high+94)+"q160-63 346-12T720 "+(high+79)+"V1280H0Z"} fill="#5e5148"/>
  <path d={"M0 "+(high+144)+"q160-63 346-12T720 "+(high+129)+"V1280H0Z"} fill="#453d39"/>
  {many(45).map(i=><path key={i} d={"M"+(noise(i,"burx")*720)+" "+(high+75+noise(i,"bury")*440)+"l"+(10+noise(i,"burl")*20)+" 2"} stroke="#c39d7e" strokeWidth="2" opacity=".22"/>)}
  <path d={"M0 "+(high+144)+"q160-63 346-12T720 "+(high+129)+"V1280H0Z"} fill="url(#etch)"/>
  <path d="M61 866h598" fill="none" stroke="#d8ac88" strokeWidth="2" strokeDasharray="2 13" opacity=".52"/>
 </Stage>;
};

export const Ruins=({closing=false}: {closing?:boolean})=>{
 const t=useSeconds();const beam=tween(t,0,closing?14:7,134,598);const pan=tween(t,0,closing?16:7,-12,19);
 return <Stage top={closing?"#242c2a":"#403d38"} bottom={closing?"#786951":"#8b7761"}>
  <g transform={"translate("+(-pan*.4)+" 87)"}><Mountain dark/></g>
  <path d="M0 666q164-59 347-34t373-36v451H0Z" fill="#666758"/>
  <g transform={"translate("+pan+" 8)"}><Buildings ruin/></g>
  <path d="M0 861 100 845l74 35 177-23 107 17 113-17 149 48v171H0Z" fill="#726657"/>
  <path d="M0 861 100 845l74 35 177-23 107 17 113-17 149 48v171H0Z" fill="url(#stone)"/>
  <g transform={"translate("+pan+" 0)"}>
    <Column x={98} y={941} h={483} w={47} broken/><Column x={185} y={899} h={357} w={39} broken/>
    <Column x={568} y={932} h={557} w={51} broken/><Column x={489} y={877} h={371} w={35} broken/>
    <path d="M0 956h228v41H0Zm442-6h278v43H442Z" fill="#796352"/>
    <path d="M0 992h250v39H0Zm427-1h293v41H427Z" fill="#564a41"/>
  </g>
  <path d={"M"+(beam-143)+" 297h123l174 753h-317Z"} fill="#f6d2a1" opacity={closing ? .09:.18}/>
  <path d="m330 883 78 19-10 36-99 7-13-32Z" fill="#bc9d7e" stroke="#6c584b" strokeWidth="2"/>
  <path d="m302 913 89-4m-72 15 58-4" stroke="#5f564e" opacity=".53" strokeWidth="2"/>
 </Stage>;
};

export const Record=()=>{
 const t=useSeconds();const present=tween(t,0,3,35,0);const note=tween(t,2.6,7.5,0,1);
 return <Stage top="#3f3530" bottom="#7f634b">
  <path d="M2 296 720 253v803L0 1110Z" fill="#5c493c"/>
  <path d="M0 387q225-53 720-63M0 607q225-53 720-63M0 846q225-53 720-63" fill="none" stroke="#ab835d" strokeWidth="2" opacity=".25"/>
  <g transform={"translate("+present+" 0) rotate(-9 327 604)"}>
    <path d="m99 353 463-13 12 548-465 10Z" fill="#332a25" opacity=".49"/>
    <path d="m88 341 463-13 12 548-465 10Z" fill="#be956b" stroke="#e2bc8b" strokeWidth="2"/>
    <path d="m105 355 431-10 10 515-432 8Z" fill="#d8b68b"/>
    <path d="M136 417q89-9 192-4m-192 9q101-7 162-5" fill="none" stroke="#624437" strokeWidth="3"/>
    {many(13).map(i=><path key={i} d={"M139 "+(464+23*i)+"q24-8 43-2t49-2q31-6 57 0t46-4q28-5 "+(33+noise(i,"script")*118)+"-3"} fill="none" stroke="#78563e" strokeWidth="2" opacity={.43+noise(i,"scriptop")*.29} strokeDasharray={i%3?"13 4 19 5 7 6":"23 5 17 4"}/>)}
    <path d="M139 597q165-16 375-7" stroke="#8c432f" strokeWidth="13" opacity={note*.27} pathLength="1" strokeDasharray="1" strokeDashoffset={1-note}/>
    <path d="M426 780q-32 31 15 34 65-1 48-48-21-18-47 14 2 26 35 0" stroke="#79523b" opacity=".63" fill="none" strokeWidth="2"/>
    <path d="M105 355h430v515H105Z" fill="url(#paper)"/>
  </g>
  <g transform="translate(498 833) rotate(14)">
   <path d="M-9-4 112-61 123-54 123-40 2 23Z" fill="#9a684a" stroke="#492e28" strokeWidth="3"/>
   <circle cx="-9" cy="8" r="56" fill="#9c513c" stroke="#613b30" strokeWidth="4"/>
   <circle cx="-9" cy="8" r="39" fill="none" stroke="#e9b98e" opacity=".49" strokeWidth="3"/>
   <path d="M-30 18q7-4 10-20 6 12 11 8 11-8 15-17 4 19 17 25Z" fill="none" stroke="#e9b98e" strokeWidth="2"/>
  </g>
 </Stage>;
};

export const Markers=()=>{
 const t=useSeconds();
 return <Stage top="#454038" bottom="#776855">
  <g transform="translate(-184 295) scale(1.46)"><Mountain dark/></g>
  <path d="M0 821q164-22 343 11t377 15v281H0Z" fill="#4c473e"/>
  {many(9).map(i=>{
   const x=115+i*69; const y=813+Math.sin(i*.8)*79;
   const alpha=tween(t,.3+i*.29,1.55+i*.35,0,.75);
   return <g key={i} opacity={alpha}>
    <path d={"M"+x+" "+y+"v-45l24-12v32l-24 13"} fill="none" stroke="#d5b88c" strokeWidth="2"/>
    <path d={"M"+(x+1)+" "+(y-44)+"l22-11v29l-22 12Z"} fill="#b49066" opacity=".58"/>
   </g>;
  })}
  <path d="M0 927q96-24 177-10t164-16q99-24 223 5t156 9v221H0Z" fill="#3e3b34"/>
  <path d="M0 927q96-24 177-10t164-16q99-24 223 5t156 9v221H0Z" fill="url(#etch)"/>
 </Stage>;
};

export const Monitor=()=>{
 const t=useSeconds();const scan=tween(t,0,8,0,1);
 const routes=["M96 788q82-195 224-194t299 86","M132 902q56-85 169-127t160-181q32-73 106-126","M73 667q68-116 166-151t283-64"];
 return <Stage top="#293b36" bottom="#57685a">
   <path d="M42 305h636v676H42Z" fill="#344740" stroke="#97a184" strokeWidth="2"/>
   {many(10).map(i=>{
    const y=360+i*60;const a=i*14;
    return <path key={i} d={"M60 "+y+"q168 "+(-153+a)+" 346 "+(-85+a/4)+"t258 "+(37-a/9)} fill="none" stroke="#a9b894" strokeWidth="1.5" opacity=".44"/>;
   })}
   {many(26).map(i=>{
    const x=81+noise(i,"planx")*550,y=605+noise(i,"plany")*323;
    return <path key={i} d={"M"+x+" "+y+"l22-7 13 15-25 9Z"} fill="#78917e" stroke="#b0ba97" opacity=".68"/>;
   })}
   {routes.map((path,i)=><path key={path} d={path} fill="none" pathLength="1" stroke="#f0cf98" strokeWidth={i===0?4:2} strokeDasharray="1" strokeDashoffset={1-tween(scan,i*.16,.55+i*.16,0,1)} opacity={i===0 ? .88:.52}/>)}
   {[[96,788],[320,594],[619,680]].map(([x,y],i)=><g key={x} opacity={tween(scan,i*.14,.22+i*.23,0,1)}>
    <circle cx={x} cy={y} r="15" fill="#435d52" stroke="#edce98" strokeWidth="2"/><circle cx={x} cy={y} r="5" fill="#edce98"/>
   </g>)}
   <path d="m352 455 14-43 15 43-15-8Z" fill="none" stroke="#ddc896" strokeWidth="2"/>
   <path d="M55 327h50m-50 0v50m610-50h-50m50 0v50M55 959h50m-50 0v-50m610 50h-50m50 0v-50" stroke="#d9c78f" strokeWidth="2" opacity=".65"/>
 </Stage>;
};

export const Threshold=()=>{
 const t=useSeconds();const retreat=tween(t,0,8,.99,.9);
 return <Stage top="#5e584b" bottom="#383b34">
  <g transform={"translate("+(360*(1-retreat))+" "+(642*(1-retreat))+") scale("+retreat+")"}>
   <path d="M0 277h720v799H0Z" fill="#87735c"/>
   <path d="M0 277h720v799H0Z" fill="url(#stone)"/>
   <path d="M170 1022V574a190 190 0 0 1 380 0v448Z" fill="#322d29" stroke="#c6a682" strokeWidth="30"/>
   <path d="M198 1022V584a162 162 0 0 1 324 0v438Z" fill="#9a9173"/>
   <svg x="202" y="507" width="316" height="514" viewBox="100 274 540 778" preserveAspectRatio="xMidYMid slice">
    <rect x="100" y="274" width="540" height="778" fill="#d2b78b"/><Mountain y={-1}/><path d="M100 653q239-75 540-13v439H100Z" fill="#777b64"/>
    <g opacity=".83"><Buildings ruin/></g>
   </svg>
   <path d="M0 1025h720v113H0Z" fill="#645647"/>
   <path d="M85 1014h546l47 46H34Z" fill="#927e63"/><path d="M34 1060h644v21H34Z" fill="#4a4338"/>
   <path d="M170 596h-56m56 113h-63m63 112h-56m56 111h-68m448-338h61m-61 116h60m-60 107h65m-65 115h67" stroke="#594d42" strokeWidth="4" opacity=".51"/>
  </g>
 </Stage>;
};

export const Cargo=()=>{
 const t=useSeconds();
 const glide=tween(t,0,8,-17,34);
 return <Stage top="#c6a782" bottom="#456961">
  <path d="M0 306 720 365V1050L0 1029Z" fill="#577871"/>
  {many(38).map(i=>{
    const x=noise(i,"dockx")*745-15;const y=364+noise(i,"docky")*661;
    return <path key={i} d={"M"+(x+Math.sin(t*.5+i)*10)+" "+y+"q30-13 77-1"} fill="none" stroke={i%3?"#9ca887":"#345a57"} strokeWidth="2.8" opacity=".43"/>;
  })}
  <path d="M0 696q184 12 311 86L720 933v195H0Z" fill="#b19571"/>
  <path d="M0 696q184 12 311 86L720 933v195H0Z" fill="url(#stone)"/>
  <path d="M0 700q184 9 319 86l401 152" fill="none" stroke="#e0b787" strokeWidth="10"/>
  <g transform={"translate("+glide+" 0) rotate(13 365 626)"}>
    <path d="M83 626q65-90 170-104h263q69 18 109 91-50 76-114 81H249Q151 685 83 626Z" fill="#4c4d3b" opacity=".53" transform="translate(11 15)"/>
    <path d="M80 619q65-90 170-104h263q69 18 109 91-50 76-114 81H246Q148 678 80 619Z" fill="#7c4a38" stroke="#50362d" strokeWidth="5"/>
    <path d="M107 617q62-63 150-83h240q52 10 89 72-34 51-89 61H257q-87-11-150-50Z" fill="#c2895f" stroke="#e1ac77" strokeWidth="5"/>
    <path d="M150 601q126-47 401-32m-406 47q131-23 416-31m-397 49q132-9 394-26m-349 39q163 7 318-18m-265-96v134m221-133v133" fill="none" stroke="#715342" strokeWidth="3" opacity=".69"/>
    {[[257,581],[301,582],[347,583],[390,582],[431,582],[277,628],[324,627],[372,626],[414,627]].map(([x,y],i)=><g key={x} transform={"translate("+x+" "+y+")"}>
      <ellipse rx="23" ry="19" fill={paint[i%6]} stroke="#714438" strokeWidth="2"/>
      <ellipse rx="13" ry="11" fill="#b88459" stroke="#deb081" strokeWidth="2"/>
      <ellipse rx="6" ry="5" fill="#573b33"/>
    </g>)}
    <path d="M121 619 0 742m569-129 97 287" fill="none" stroke="#e0bc8c" strokeWidth="3" strokeDasharray="5 2"/>
  </g>
  <Vase x={137} y={963} s={1.5}/><Vase x={254} y={930} s={1.13} fill="#ac7855"/>
  <path d="M505 849h46v54h-46Zm18 43h57v42h-57Z" fill="#806447" stroke="#5c4939" strokeWidth="4"/>
 </Stage>;
};
