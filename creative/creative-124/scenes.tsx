import type {ReactNode} from 'react';
import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {World, links} from './world';

const ivory = '#fff0ce';
const brass = '#f8c879';
const blue = '#86c8bf';

const ramp = (value: number, from: number, to: number) => interpolate(value, [from, to], [0, 1], {
  easing: Easing.bezier(0.32, 0, 0.24, 1), extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
});

const transform = (x: number, y: number, scale = 1) => 'translate(' + x + ' ' + y + ') scale(' + scale + ')';
const ticks = (count: number) => Array.from({length: count}, (_, index) => index);
const noise = (index: number) => {
  const value = Math.sin(index * 183.17 + 24.61) * 41723.47;
  return value - Math.floor(value);
};

const Art = ({children}: {children: ReactNode}) => (
  <svg aria-hidden="true" width="720" height="1280" viewBox="0 0 720 1280" style={{position: 'absolute', inset: 0}}>
    {children}
  </svg>
);

const Header = ({kicker, children, tint = ivory, top = 139, size = 72, opacity = 1}: {
  kicker?: string; children: ReactNode; tint?: string; top?: number; size?: number; opacity?: number;
}) => (
  <div style={{position: 'absolute', left: 61, right: 76, top, color: tint, opacity}}>
    {kicker && <div style={{
      display: 'flex', alignItems: 'center', gap: 13, marginBottom: 15, fontFamily: 'Arial, sans-serif',
      fontSize: 17, fontWeight: 700, letterSpacing: 3.4, textTransform: 'uppercase',
    }}><span style={{display: 'inline-block', height: 1, width: 31, background: tint}} />{kicker}</div>}
    <div style={{fontFamily: '"Times New Roman", serif', fontStyle: 'italic', fontSize: size,
      lineHeight: 1, letterSpacing: -1.8, textWrap: 'balance'}}>{children}</div>
  </div>
);

const Trace = ({d, amount, phase, color = brass, width = 2}: {
  d: string; amount: number; phase: number; color?: string; width?: number;
}) => (
  <g fill="none" stroke={color} strokeLinecap="round">
    <path d={d} strokeWidth={width * 5} opacity=".16" />
    <path d={d} strokeWidth={width} pathLength={100} strokeDasharray={amount * 100 + ' 101'} />
    <path d={d} stroke="#fff2c0" strokeWidth={width + 2} pathLength={100}
      strokeDasharray=".28 12.8" strokeDashoffset={-phase} opacity={amount * 0.85} />
  </g>
);

const Camel = ({x, y, size, step, color}: {x: number; y: number; size: number; step: number; color: string}) => (
  <g transform={transform(x, y + Math.sin(step * 2) * size * 1.3, size)}>
    <ellipse cx="3" cy="2" rx="31" ry="3.6" fill="#171423" opacity=".25"/>
    <g fill="none" stroke={color} strokeWidth="3.2" strokeLinecap="round">
      {[-22, -13, 12, 20].map((leg, index) => {
        const swing = Math.sin(step + index * Math.PI * 0.83) * 10;
        return <path key={leg} d={'M ' + leg + ' -28 q ' + swing * .22 + ' 17 ' + swing + ' 28 l 4 0'}/>;
      })}
      <path d="M-28 -39 Q-38 -30 -33 -22" />
    </g>
    <path d="M-31-35 Q-34-42-23-45 Q-20-58-11-57 Q-5-56 1-46 Q11-48 17-41 Q27-41 29-60 L31-71 Q36-78 44-73 L51-70 L47-64 L39-65 Q37-43 29-35 Q22-25 1-28 L-23-29 Z" fill={color}/>
    <path d="M-19-49 Q-7-52 9-43 L6-31 L-16-33 Z" fill="#c56e4b"/>
    <path d="M-20 -45 L8 -39 M-18 -41 L7 -35" stroke="#ffdda1" opacity=".65" />
  </g>
);

const DesertScene = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;

  return (
    <>
      <Art>
        <defs>
          <linearGradient id="dusk-sky" x2=".3" y2="1" gradientUnits="objectBoundingBox">
            <stop stopColor="#232239"/><stop offset=".48" stopColor="#7c494c"/><stop offset=".73" stopColor="#eb9861"/>
          </linearGradient>
          <linearGradient id="sand" x1="0" y1="0" x2=".8" y2="1" gradientUnits="objectBoundingBox">
            <stop stopColor="#f99f63"/><stop offset=".55" stopColor="#9b4739"/><stop offset="1" stopColor="#361f30"/>
          </linearGradient>
          <radialGradient id="sun-haze">
            <stop stopColor="#ffd594" stopOpacity=".7"/><stop offset="1" stopColor="#f6a963" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <rect width="720" height="1280" fill="url(#dusk-sky)"/>
        <ellipse cx="526" cy="567" rx="217" ry="210" fill="url(#sun-haze)"/>
        <circle cx="525" cy="572" r="77" fill="#ffd89c"/>
        <g stroke="#c5684a" opacity=".45">
          {ticks(13).map(i => <path key={i} d={'M448 ' + (589 + 4*i) + ' h156'} opacity={i / 15}/>)}
        </g>
        <path d="M0 746 L0 627 37 608 79 630 139 585 195 620 233 611 278 641 330 607 364 613 420 567 471 600 510 625 555 610 597 638 664 593 720 607 V746Z" fill="#925153"/>
        <path d="M0 760 V690 Q115 621 212 669 T378 691 Q491 667 563 675 T720 641 V760Z" fill="#ad5c4a"/>
        <path d="M0 719 Q160 647 313 701 T720 665 V1280 H0Z" fill="url(#sand)"/>
        <path d="M524 691 C475 724 328 729 418 783 S467 856 304 921 C177 971 134 1070 173 1280 H519 C368 1112 364 1014 445 952 C606 827 576 787 500 761 C446 741 493 729 545 686Z" fill="#f3ae6e" opacity=".7"/>
        <path d="M525 697 C479 730 385 736 456 775 S536 835 396 924 C337 962 287 1015 287 1091" stroke="#ffe0a1" strokeWidth="2.3" fill="none" opacity=".74"/>
        <path d="M0 891 C133 770 217 826 343 867 C231 915 160 1021 131 1280 H0 Z" fill="#753a3b"/>
        <path d="M720 782 Q650 791 561 876 C456 988 494 1065 720 1121Z" fill="#7d3839"/>
        <g fill="none" stroke="#fac58b" strokeWidth="1.15">
          {ticks(18).map(i => (
            <path key={i} d={'M -45 ' + (831+i*16) + ' Q 107 ' + (730+i*22) + ' ' + (314-i*6) + ' ' + (841+i*13)} opacity={.29-i*.009}/>
          ))}
          {ticks(13).map(i => (
            <path key={i} d={'M 730 ' + (788+i*24) + ' Q 632 ' + (784+i*24) + ' ' + (542-i*2) + ' ' + (906+i*13)} opacity={.27-i*.013}/>
          ))}
        </g>
        {ticks(5).map(i => <Camel key={i} x={311+i*37+t*6.3} y={909-i*25-t*3.8}
          size={.56-i*.061} step={t*5+i} color="#33202b"/>)}
        <g fill="#ffe0a2">
          {ticks(54).map(i => <ellipse key={i} cx={((noise(i)*810+t*(7+noise(i+89)*19))%810)-44}
            cy={664+noise(i+62)*339} rx={.7+noise(i+6)*3.4} ry={.7} opacity={noise(i+113)*.43}/>)}
        </g>
        <rect y="1000" width="720" height="280" fill="#201925" opacity={.5*ramp(frame, durationInFrames-15, durationInFrames)}/>
      </Art>
      <Header kicker="Con đường Tơ lụa" size={73} opacity={ramp(frame, -10, 24)}>
        Sự Trỗi Dậy Của<br/>Thương Mại<br/>Toàn Cầu
      </Header>
    </>
  );
};

const SeaScene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const flash = .17 * (ramp(t, 2.51, 2.58) - ramp(t, 2.62, 2.91));
  return (
    <Art>
      <defs>
        <linearGradient id="sea-sky" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#101d2c"/><stop offset=".52" stopColor="#43626d"/><stop offset="1" stopColor="#172335"/>
        </linearGradient>
      </defs>
      <rect width="720" height="1280" fill="url(#sea-sky)"/>
      <path d="M0 332 Q114 242 249 304 T511 276 Q635 238 720 254 V348 Q622 321 547 373 T303 378 Q109 330 0 423Z" fill="#1b2b3a" opacity=".72"/>
      <path d="M-20 491 Q117 392 243 431 T472 421 Q629 349 763 398" fill="none" stroke="#90aaa8" opacity=".29"/>
      <circle cx="520" cy="386" r="128" fill="none" stroke="#b3cbc5" opacity=".26"/>
      <circle cx="520" cy="386" r="146" fill="none" stroke="#b3cbc5" opacity=".15" strokeDasharray="1 7"/>
      <g stroke="#a7c4c6" strokeWidth="1">
        {ticks(62).map(i => {
          const x = (noise(i+204)*860+780-t*(30+i%12))%860-40;
          const y = (noise(i+612)*1100+t*(110+i%26))%1100;
          return <path key={i} d={'M'+x+' '+y+' l -15 36'} opacity={.12+noise(i+43)*.22}/>;
        })}
      </g>
      <g transform={'translate(357 '+(680+Math.sin(t*2.8)*24)+') rotate('+(Math.sin(t*2.8)*8-7)+')'}>
        <path d="M-128 45 Q-4 74 118 30 L82 92 Q-11 126-90 88Z" fill="#181d2a" stroke="#8da198" strokeWidth="1.6"/>
        <path d="M-108 59 Q-5 84 105 45 M-79 87 Q-1 104 88 70" fill="none" stroke="#d19b72" opacity=".71"/>
        <path d="M7 48 V-214 M-76 45 V-124 M9-198 L105 33 M-75-114 L-125 40" fill="none" stroke="#19242e" strokeWidth="3"/>
        <path d="M2-190 Q55-151 92-112 Q58-48 82 13 Q40-12 6-4 Q29-75 2-190Z" fill="#e1b995"/>
        <path d="M-81-121 Q-38-99-11-66 Q-44-22-24 17 L-81 10 Q-66-50-81-121Z" fill="#ad897a"/>
        <path d="M7-167 Q56-130 82-112 M11-131 Q49-98 72-89 M15-88 Q50-66 72-65 M16-52 Q49-41 71-40" fill="none" stroke="#765354" strokeWidth="1.2"/>
      </g>
      {ticks(17).map(i => {
        const lift = Math.sin(t*2.1+i*.67)*22;
        const y = 731+i*25+lift;
        const line = 'M-80 '+(y+31)+' Q64 '+(y-45)+' 172 '+y+' T406 '+(y-11)+' T801 '+(y-47);
        return <g key={i}>
          <path d={line+' V1285 H-80Z'} fill={i%2===0 ? '#223b4a' : '#2a4552'}/>
          <path d={line} fill="none" stroke={i%3===0 ? '#c5ded3' : '#6b9d9e'} strokeWidth={i%3===0 ? 2.1 : 1.2} opacity={.54}/>
        </g>;
      })}
      <path d="M-30 915 Q96 860 207 896 T467 874 Q606 822 748 850" fill="none" stroke="#bfe2d9" strokeWidth="2" opacity=".58"/>
      <rect width="720" height="1280" fill="#d0ecdf" opacity={flash}/>
    </Art>
  );
};

const City = ({x,y,size}: {x:number;y:number;size:number}) => (
  <g transform={transform(x,y,size)} stroke="#3c504a" strokeWidth="2" strokeLinejoin="round">
    <path d="M-77 13 V-33 H-59 V-73 H-42 V-32 H-20 V-57 H-9 Q-9-87 14-96 Q37-87 37-57 H43 V-34 H56 V-61 H69 V-33 H79 V13Z" fill="#d4a06d"/>
    <path d="M-69-29V-8 M-52-66V-18 M-36-23V-6 M-14-23V-1 M9-55V-37 M22-55V-37 M40-23V-7 M63-51V-14" fill="none" stroke="#745248"/>
    <path d="M3 14 V-11 Q15-29 27-11 V14 M-77 4H79" fill="none"/>
    <path d="M-95 17 Q-32 8 84 13" fill="none" stroke="#926b58" />
  </g>
);

const CaravanScene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const road = 'M-31 904 C90 943 123 785 217 792 C323 804 313 615 402 623 S490 622 523 519 S627 473 747 404';
  return (
    <>
      <Art>
        <defs>
          <linearGradient id="land" x2=".25" y2="1"><stop stopColor="#153c40"/><stop offset=".57" stopColor="#386859"/><stop offset="1" stopColor="#253c39"/></linearGradient>
          <radialGradient id="land-light"><stop stopColor="#e4b987" stopOpacity=".37"/><stop offset="1" stopColor="#e4b987" stopOpacity="0"/></radialGradient>
        </defs>
        <rect width="720" height="1280" fill="url(#land)"/>
        <ellipse cx="369" cy="657" rx="451" ry="419" fill="url(#land-light)"/>
        <g stroke="#d1c89b" fill="none">
          {ticks(30).map(i => {
            const spread = i*13;
            return <path key={i} d={'M-55 '+(381+spread)+' C '+(54+i*5)+' '+(260+spread)+' '+(201+i*3)+' '+(388+spread)+' '+(312+i*2)+' '+(346+spread)+' S '+(521+i*2)+' '+(181+spread)+' 768 '+(269+spread)} opacity={.11+noise(i)*.14}/>;
          })}
        </g>
        <path d="M-15 875 Q140 822 209 775 T455 614 Q568 475 736 454" stroke="#172f34" strokeWidth="44" fill="none" opacity=".18"/>
        <Trace d={road} amount={ramp(t, -.3, 4.7)} phase={t*17} width={2.9}/>
        <City x={190} y={785} size={.88}/>
        <City x={397} y={614} size={1.1}/>
        <City x={568} y={458} size={.66}/>
        {[{x:217,y:792},{x:402,y:623},{x:558,y:466}].map(({x,y},i) => (
          <g key={x} opacity={ramp(t, i*1.1, i*1.1+1.25)}>
            <circle cx={x} cy={y} r={10+Math.sin(t*3+i)*4} fill="none" stroke="#ffe1a1" opacity=".7"/>
            <circle cx={x} cy={y} r="3.6" fill="#ffe3a6"/>
          </g>
        ))}
        {ticks(4).map(i => <Camel key={i} x={38+i*31+t*9} y={936-i*12-t*9} size={.43-i*.025} step={i+t*6} color="#203333"/>)}
      </Art>
      <Header tint="#f6e8c6">Qua đất liền</Header>
    </>
  );
};

const ExchangeScene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const fade = ramp(t, 5.03, 7.15);
  return (
    <>
      <Art>
        <defs>
          <linearGradient id="trade-back" x2=".65" y2="1"><stop stopColor="#39213e"/><stop offset=".55" stopColor="#6d3752"/><stop offset="1" stopColor="#252139"/></linearGradient>
          <linearGradient id="silk" x2=".8" y2="1"><stop stopColor="#e4876e"/><stop offset=".42" stopColor="#903a57"/><stop offset=".72" stopColor="#c56473"/><stop offset="1" stopColor="#592b4f"/></linearGradient>
          <linearGradient id="porcelain" x2="1" y2=".7"><stop stopColor="#d6dfc4"/><stop offset=".47" stopColor="#fff0ca"/><stop offset="1" stopColor="#7ca6a4"/></linearGradient>
          <clipPath id="vase-body"><path d="M-42-143 Q-17-117-36-86 C-41-65-104-45-109 30 C-116 99-68 124-48 131 H48 C80 113 115 96 109 30 C104-45 41-65 36-86 Q17-117 42-143Z"/></clipPath>
        </defs>
        <rect width="720" height="1280" fill="url(#trade-back)"/>
        <ellipse cx="362" cy="690" rx="325" ry="291" fill="none" stroke="#e9b99d" opacity=".35" strokeDasharray="2 7"/>
        <ellipse cx="362" cy="690" rx="298" ry="261" fill="none" stroke="#e9b99d" opacity=".28"/>
        <g transform={transform(-t*5, Math.sin(t*.9)*16)}>
          <path d="M-35 568 C170 485 196 651 323 776 S545 904 759 692 L766 840 C600 1056 416 996 288 886 S151 677-35 735Z" fill="url(#silk)"/>
          <g fill="none" stroke="#ffc4a0">
            {ticks(19).map(i => <path key={i} d={'M-35 '+(568+i*8)+' C170 '+(485+i*10)+' 196 '+(651+i*4)+' 323 '+(776+i*7)+' S545 '+(904+i*8)+' 759 '+(692+i*8)} opacity={i%4===0 ? .69 : .23} strokeWidth={i%4===0 ? 2 : 1}/>)}
          </g>
        </g>
        <g transform={transform(360,664+Math.sin(t*1.6)*13,1.43)} opacity={1-fade*.77}>
          <ellipse cy="147" rx="103" ry="12" fill="#281a33" opacity=".43"/>
          <path d="M-42-143 Q-17-117-36-86 C-41-65-104-45-109 30 C-116 99-68 124-48 131 H48 C80 113 115 96 109 30 C104-45 41-65 36-86 Q17-117 42-143Z" fill="url(#porcelain)" stroke="#c7d4b9" strokeWidth="2"/>
          <g clipPath="url(#vase-body)" fill="none" stroke="#365879">
            <path d="M-60-104 H58 M-62-95H62 M-123-30H126 M-123-24H126 M-123 85H126 M-123 93H126 M-71 116H71" strokeWidth="3"/>
            {ticks(7).map(i => <g key={i} transform={transform(i*37-110,27)}>
              <path d="M-18 26 Q24 1 0-18 Q-26-2 18 22 M0-18 Q25-41 35-11 Q18 4 0-18 M0-18 Q-18-49-34-15 Q-20 2 0-18" strokeWidth="1.5"/>
              <circle cy="-17" r="2.4" fill="#365879"/>
            </g>)}
            <path d="M-98 66 Q-70 49-50 66 T0 65 T50 65 T105 63" strokeWidth="2"/>
          </g>
          <ellipse cy="-144" rx="43" ry="7" fill="#67838a" stroke="#f6edd0" strokeWidth="3"/>
          <path d="M-48 131 Q0 139 48 131 L50 138 Q0 149-50 138Z" fill="#9cb5a7" stroke="#d7dfc0"/>
        </g>
        {[[129,752,33],[538,685,40],[591,762,25],[192,851,26]].map(([x,y,r],i) => (
          <g key={x} transform={'translate('+x+' '+(y+Math.sin(t*1.6+i)*15)+') rotate('+(i*27-18+t*9)+')'} opacity={1-fade*.65}>
            <ellipse rx={r} ry={r*.67} fill="#9b603d" stroke="#ffd58a" strokeWidth="3"/>
            <ellipse rx={r*.76} ry={r*.48} fill="none" stroke="#e6aa61" strokeWidth="1.4" strokeDasharray="2 2"/>
            <path d="M-8 0 L0-7 L8 0 L0 7Z" fill="#f7c77f"/>
          </g>
        ))}
        {ticks(36).map(i => {
          const x = noise(i+78)*754-17;
          const phase = (noise(i+95)+t*(.05+i%3*.014))%1;
          return <circle key={i} cx={x} cy={882-phase*424} r={1.2+noise(i+25)*2.9} fill={i%3 ? brass : blue}
            opacity={(0.17+fade*.78)*Math.sin(phase*Math.PI)}/>;
        })}
        <g opacity={fade}>
          <Trace d="M-25 804 C164 999 259 437 430 649 S579 852 754 490" amount={ramp(t,5.3,8.4)} phase={t*28} width={2.6}/>
        </g>
      </Art>
      <Header tint={ivory} opacity={1-fade} size={69}>Tơ lụa và<br/>châu báu</Header>
      <Header tint={ivory} opacity={fade} size={69}>Dòng chảy<br/>của văn minh</Header>
    </>
  );
};

const IdeaGlyph = ({kind}: {kind:number}) => {
  if (kind === 0) return <g fill="none"><circle r="47"/><ellipse rx="20" ry="47" transform="rotate(43)"/><ellipse rx="20" ry="47" transform="rotate(-43)"/><path d="M-61 0H61 M0-61V61"/><circle r="5" fill={ivory}/><circle cx="33" cy="-31" r="5" fill={ivory}/></g>;
  if (kind === 1) return <g fill="none"><path d="M0 32 Q-35 34-53 1 Q-12-4 0 32 Q31 33 52 1 Q17-6 0 32 M0 27 Q-28 11-25-24 Q-5-11 0 2 Q8-13 26-24 Q31 10 0 27 M0 4 Q-20-19 0-45 Q20-19 0 4 M-43 46 H43"/><path d="M0-66V-57 M-32-56l6 8 M32-56l-6 8"/></g>;
  return <g fill="none"><path d="M-44-43 H31 L47-27 V46 H-44Z M31-43 V-27 H47 M-33 29H35 M-33 37H20 M-28-21H21 V15 H-28Z M-44-37 L-54-31 V55 H35"/><path d="M-21 10 L-10-14 L-2-1 L7-9 L16 10Z"/></g>;
};

const IdeasScene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const points = [
    {x:208,y:474,label:'Khoa học',tone:brass},
    {x:498,y:647,label:'Tôn giáo',tone:'#edab9e'},
    {x:218,y:835,label:'Kỹ thuật',tone:blue},
  ];
  return (
    <>
      <Art>
        <defs>
          <radialGradient id="idea-field"><stop stopColor="#413251"/><stop offset="1" stopColor="#182637"/></radialGradient>
        </defs>
        <rect width="720" height="1280" fill="url(#idea-field)"/>
        <g fill="none" stroke="#e1ac90" opacity=".16">
          {ticks(15).map(i => <path key={i}
            d={'M-40 '+(528+i*22)+' C144 '+(161+i*29)+' 507 '+(976-i*9)+' 755 '+(310+i*24)}/>)}
        </g>
        <Trace d="M-30 661 Q97 707 208 474 Q343 289 498 647 Q461 848 218 835 Q353 1060 760 716" amount={ramp(t,-.2,4.4)} phase={t*31} width={2.2}/>
        <Trace d="M-24 566 C106 433 197 504 208 474 C281 379 413 558 498 647 C591 766 649 441 748 479" amount={ramp(t,.4,5.2)} phase={t*27} color="#db8e85" width={1.35}/>
        <Trace d="M-18 949 Q104 945 218 835 Q270 696 498 647 Q628 638 750 803" amount={ramp(t,1.3,5.8)} phase={t*34} color={blue} width={1.4}/>
        {points.map(({x,y,label,tone},i) => (
          <g key={label} transform={transform(x,y, .91+.09*ramp(t,i*.76,1.1+i*.76))}
            opacity={ramp(t,i*.53,.85+i*.75)} stroke={tone} strokeWidth="2">
            <circle r="94" fill="#262638" strokeOpacity=".55"/>
            <circle r="83" fill="none" strokeOpacity=".56" strokeDasharray="1 5"/>
            <circle r={103+Math.sin(t*2.9+i)*5} fill="none" strokeOpacity=".2"/>
            <IdeaGlyph kind={i}/>
            <text x="0" y="131" stroke="none" fill={ivory} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="27">{label}</text>
          </g>
        ))}
      </Art>
      <Header size={70}>Ý tưởng<br/>vượt biên giới</Header>
    </>
  );
};

const AtlasScene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  return (
    <>
      <Art>
        <defs>
          <radialGradient id="night"><stop stopColor="#27464e"/><stop offset="1" stopColor="#151f30"/></radialGradient>
        </defs>
        <rect width="720" height="1280" fill="url(#night)"/>
        <g transform={transform(41,413,1.03)}>
          <ellipse cx="310" cy="191" rx="304" ry="205" fill="none" stroke="#96bdaf" opacity=".25"/>
          <ellipse cx="310" cy="191" rx="313" ry="215" fill="none" stroke="#96bdaf" opacity=".26" strokeDasharray="1 7"/>
          {ticks(7).map(i => <path key={i} d={'M20 '+(61+i*45)+' Q310 '+(90+i*35)+' 600 '+(61+i*45)} fill="none" stroke="#81aaa5" opacity=".17"/>)}
          <World time={t}/>
          {links.map((d,i) => <g key={d} opacity={ramp(t,.65+i*.14,1.35+i*.18)}>
            <Trace d={d} amount={ramp(t, .9+i*.08, 3+i*.11)} phase={t*(14+i%3*4)+i} color={i%3===0?blue:brass} width={1.4}/>
          </g>)}
        </g>
        <path d="M59 871 H657" stroke="#95bab2" opacity=".22"/>
        <path d="M61 871 H208" stroke={brass} opacity={ramp(t,1.6,3.2)*.8}/>
      </Art>
      <Header size={70}>Một thế giới<br/>kết nối</Header>
      <div style={{position:'absolute', top:894, left:61, right:70, color:ivory, opacity:ramp(t,3.13,3.63),
        fontFamily:'"Times New Roman", serif', fontStyle:'italic', fontSize:37, lineHeight:1.11}}>
        Internet sẽ đưa ta tới đâu?
      </div>
    </>
  );
};

export const Desert = Interactive.create({Component: DesertScene, layout: 'absolute-fill'});
export const Sea = Interactive.create({Component: SeaScene, layout: 'absolute-fill'});
export const Caravan = Interactive.create({Component: CaravanScene, layout: 'absolute-fill'});
export const Exchange = Interactive.create({Component: ExchangeScene, layout: 'absolute-fill'});
export const Ideas = Interactive.create({Component: IdeasScene, layout: 'absolute-fill'});
export const Atlas = Interactive.create({Component: AtlasScene, layout: 'absolute-fill'});
