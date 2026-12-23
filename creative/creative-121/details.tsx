import { useCurrentFrame, useVideoConfig } from "remotion";
import { Frond, Plate } from "./plates";

const variation = (index: number) => ((index * 9301 + 49297) % 233280) / 233280;
const roots = [
  "M-82 66C104 80 199 204 229 339S225 559 378 690S476 889 420 1073",
  "M227 332C278 389 392 375 436 517S418 651 533 755S623 875 708 928",
  "M245 449C219 545 140 537 137 661S114 812 32 905",
  "M371 684C315 717 299 767 294 830S314 955 264 1032",
  "M449 565C487 563 527 541 560 591S600 671 694 670",
  "M462 828C479 864 544 858 565 915S580 1035 651 1084",
  "M145 629C95 617 79 658 31 658S-2 646-39 668",
];
const widths = [46,24,19,11,9,8,6];

export function Roots() {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const advance = frame / durationInFrames;
  return <Plate>
    <defs>
      <linearGradient id="mortar" x2=".65" y2="1"><stop stopColor="#37483c"/><stop offset=".54" stopColor="#88816b"/><stop offset="1" stopColor="#484f41"/></linearGradient>
      <radialGradient id="wallLight"><stop stopColor="#e3cda0" stopOpacity=".25"/><stop offset="1" stopColor="#131f1c" stopOpacity=".5"/></radialGradient>
    </defs>
    <rect width="720" height="1280" fill="#3a4236"/>
    <g transform={`translate(${-27*advance} ${-40*advance}) scale(${1+advance*.07})`}>
      {Array.from({length: 65}, (_, i) => {
        const row = Math.floor(i/5);
        const x = (i%5)*168 - (row%2)*84 - 28;
        const y = row*105-39+variation(i*4)*12;
        return <path key={i} d={`M${x+4} ${y+6}l155 -2l7 14l-4 75l-18 6l-143 -7l-7-17Z`}
          fill={i%4===0 ? "#85755f" : "url(#mortar)"} stroke="#414a3e" strokeWidth="2"/>;
      })}
      {Array.from({length: 130}, (_,i) => {
        const x = variation(i*13+4)*720;
        const y = variation(i*43+17)*1260;
        return <path key={i} d="M0 2q9-13 33-5l-5 4l-14 2l-13 4Z"
          transform={`translate(${x} ${y}) scale(${.35+variation(i*9)*1.6}) rotate(${variation(i*11)*24-12})`}
          fill={i%3===0 ? "#ad9c77" : "#313e36"} opacity=".30"/>;
      })}
      <path d="M684 240 616 295 626 380 579 405 570 482 598 526 536 589M105 696 83 711 97 747 61 768 65 819 12 862" stroke="#26352f" strokeWidth="4" fill="none"/>
      {roots.map((d,i) => <path key={d} d={d} fill="none" stroke="#2c2a23" strokeWidth={widths[i]+8} strokeLinecap="round"/>)}
      {roots.map((d,i) => <path key={d} d={d} fill="none" stroke={i%2===0?"#69543a":"#544b33"} strokeWidth={widths[i]} strokeLinecap="round"/>)}
      {roots.map((d,i) => <path key={d} d={d} transform="translate(-4 -2)" fill="none" stroke="#a28c5f" strokeWidth={widths[i]*.14} strokeLinecap="round" opacity=".64"/>)}
      {Array.from({length: 97}, (_,i) => {
        const y = 240+variation(i*42+126)*738;
        const center = y<520 ? 222 : 222+(y-520)*.51;
        const x = center+(variation(i*89+24)-.5)*206;
        return <ellipse key={i} cx={x} cy={y} rx={2+variation(i*49)*17} ry={2+variation(i*23)*8}
          fill={["#a7a46a","#78834d","#5e7146","#3b583e"][i%4]} opacity=".69"/>
      })}
      <Frond x={227} y={414} angle={-43} scale={1.14}/><Frond x={391} y={704} angle={34} scale={1.34} color="#b0af6d"/>
      <Frond x={558} y={767} angle={55} scale={.89}/><Frond x={110} y={695} angle={-21} scale={.75}/>
    </g>
    <rect width="720" height="1280" fill="url(#wallLight)"/>
  </Plate>;
}

export function House() {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const drift = frame / durationInFrames;
  const memory = Math.sin(Math.PI * drift)**2;
  return <Plate>
    <defs>
      <linearGradient id="plaster" x2=".2" y2="1"><stop stopColor="#ac9b7c"/><stop offset="1" stopColor="#5e6a5c"/></linearGradient>
      <linearGradient id="room" x2=".72" y2="1"><stop stopColor="#75918a"/><stop offset="1" stopColor="#253b36"/></linearGradient>
      <clipPath id="houseRoom"><path d="M205 950V538C205 320 518 320 518 538V950Z"/></clipPath>
    </defs>
    <rect width="720" height="1280" fill="#3d4e43"/>
    <g transform={`translate(${24-57*drift} ${-20*drift}) scale(1.08)`}>
      <path d="M-32 203 564 261 739 199V1020L-32 1107Z" fill="url(#plaster)"/>
      <path d="M-25 151 566 219 755 154 748 214 565 278 -12 204Z" fill="#765b47"/>
      <path d="M0 219 565 278 740 212M0 294 566 336 731 266" fill="none" stroke="#d5b38b" strokeWidth="6" opacity=".52"/>
      <path d="M181 979V548C181 291 544 291 544 548V979Z" fill="#c5b494"/>
      <path d="M205 950V538C205 320 518 320 518 538V950Z" fill="url(#room)"/>
      <g clipPath="url(#houseRoom)">
        <path d="M192 933 342 744 530 779 554 955Z" fill="#576553"/>
        <path d="M282 806V523Q334 474 388 522V800Z" fill="#61745f"/>
        <path d="M297 794V539Q332 503 374 539V794Z" fill="#b4b18a"/>
        <path d="M300 793V667Q323 619 350 669L374 654V796Z" fill="#6d8557"/>
        <path d="M367 561 522 688 522 895 374 782Z" fill="#e4ba78" opacity={memory*.19}/>
        <path d="M181 935 349 805M237 963 377 810M414 966 407 814M503 950 444 808" stroke="#8b8669" strokeWidth="2" fill="none"/>
        <path d="M203 485l117-24v453l-117 27ZM513 486l-82-22v368l84 75Z" fill="#30483c"/>
        <path d="M211 512l94-24v163l-94 39ZM211 715l94-37v214l-94 35ZM442 503l61 29v139l-61-26Z" fill="#596e57" stroke="#223830" strokeWidth="3"/>
        <path d="M223 564l62-21m-62 39 62-24m-62 43 62-24m-62 45 62-24m-62 45 62-24M457 548l39 17m-39 2 39 17m-39 3 39 18m-39 1 39 18" stroke="#253e33" strokeWidth="5"/>
        <path d="M437 678l27 18 4 68 36 19 6 130-75-72z" fill="#5a6350"/>
      </g>
      <path d="M206 950h309l48 25H153ZM153 976h408l46 25H107Z" fill="#7e7c66" stroke="#4b5849" strokeWidth="3"/>
      <path d="M69 333 92 379 77 421 117 467 105 529M597 293 609 358 584 392 614 438 596 522 636 576 623 640 661 707 649 818" stroke="#4d5347" strokeWidth="3" fill="none"/>
      {Array.from({length: 65},(_,i)=>{
        const side = i%2===0;
        const x = side ? variation(i*19)*148 : 546+variation(i*19)*192;
        const y = 314+variation(i*38+101)*651;
        return <path key={i} transform={`translate(${x} ${y})`} d="M0 1q8-8 36-7l4 7-8 8-21-3Z" fill={i%3===0?"#b58a67":"#55664d"} opacity=".32"/>;
      })}
      <path d="M658 123Q570 410 659 485T610 708Q584 807 699 1015" stroke="#334b39" strokeWidth="6" fill="none"/>
      {Array.from({length: 11},(_,i)=><Frond key={i} x={i%2===0?655:620} y={365+i*59} angle={(i%2===0?56:-58)+Math.sin(frame/fps+i)*4} scale={.70+i*.025} color={i%3===0?"#9b9f60":"#6d8555"}/>)}
      <Frond x={117} y={1027} angle={21} scale={2.22} color="#899a61"/><Frond x={88} y={1038} angle={-31} scale={2.01}/>
      <path d="M-30 1105Q109 1046 199 1065T462 1054T751 1030V1280H-30Z" fill="#243c33"/>
    </g>
  </Plate>;
}

export function Canopy() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;
  const drop = Math.max(0, time-2.14);
  return <Plate>
    <defs>
      <radialGradient id="canopySky" cx=".58" cy=".43" r=".64"><stop stopColor="#dad9a4"/><stop offset=".51" stopColor="#8c9d67"/><stop offset="1" stopColor="#203c31"/></radialGradient>
      <linearGradient id="leaf" x2=".38" y2="1"><stop stopColor="#afad63"/><stop offset=".43" stopColor="#698747"/><stop offset="1" stopColor="#314f3a"/></linearGradient>
      <radialGradient id="dew" cx=".68" cy=".42" r=".7"><stop stopColor="#bfd8a3" stopOpacity=".4"/><stop offset=".67" stopColor="#44675a" stopOpacity=".87"/><stop offset=".94" stopColor="#d2e0b4"/></radialGradient>
    </defs>
    <rect width="720" height="1280" fill="url(#canopySky)"/>
    {Array.from({length: 82}, (_,i) => {
      const x = variation(i*43+21)*770-25;
      const y = variation(i*71+29)*1315-10;
      return <ellipse key={i} cx={x+Math.sin(time+i)*3} cy={y} rx={12+variation(i*17)*71} ry={9+variation(i*27)*40}
        fill={["#274339","#49634a","#c3c78c","#79925c"][i%4]} opacity={.12+variation(i*33)*.23}/>;
    })}
    <path d="M-38 1319Q142 955 151 511T71 -63L123 -63Q256 266 244 578T226 1069L117 1319Z" fill="#314b3c" opacity=".8"/>
    <path d="M219 795Q275 427 441 174M199 527Q94 318 1 256M319 329Q353 232 347 90" stroke="#42583d" strokeWidth="15" fill="none" opacity=".71"/>
    <g transform={`translate(${Math.sin(time*.92)*11} ${Math.cos(time*.85)*8})`}>
      <path d="M760 326Q627 464 505 533Q456 532 423 516" stroke="#293e30" strokeWidth="21" fill="none"/>
      <path d="M574 495Q466 384 277 487Q145 538 94 721Q219 757 358 718Q521 655 574 495Z" fill="url(#leaf)" stroke="#546d3d" strokeWidth="3"/>
      <path d="M573 493Q437 603 94 721M502 546Q421 510 312 493M465 569Q391 548 234 548M416 597Q334 577 174 606M340 633Q248 624 132 669M510 540Q480 620 420 685M447 578Q408 665 351 719M377 615Q318 691 269 737M303 649Q236 717 209 736" fill="none" stroke="#c5c37a" strokeWidth="2" opacity=".6"/>
      <path d="M99 717Q181 696 218 680" stroke="#e0d59d" strokeWidth="2" fill="none" opacity=".7"/>
      <g transform={`translate(${124-drop*8} ${715+drop*drop*420}) scale(${1-Math.min(.23,drop*.1)})`} opacity={Math.max(0,1-Math.max(0,drop-.72)*2)}>
        <path d="M0 -2Q12 17 14 27Q15 40 2 44Q-13 42-14 28Q-10 13 0 -2Z" fill="url(#dew)" stroke="#e2e1b3" strokeWidth="1"/>
        <path d="M5 17q8 6 5 13" fill="none" stroke="#fff2cb" strokeWidth="2.8" strokeLinecap="round"/>
      </g>
    </g>
    {[0,1,2].map(i=><path key={i} d="M-18 0Q-7-9 0-1Q11-10 18-2"
      transform={`translate(${209+time*49+i*45} ${334-i*39-time*7}) scale(.78 ${.55+Math.sin(time*12+i)*.27})`}
      fill="none" stroke="#425d49" strokeWidth="2.5" strokeLinecap="round" opacity=".74"/>)}
    <Frond x={669} y={1092} angle={-26} scale={3.05} color="#668650"/>
    <Frond x={682} y={1058} angle={-48} scale={1.92} color="#a0a86a"/>
  </Plate>;
}
