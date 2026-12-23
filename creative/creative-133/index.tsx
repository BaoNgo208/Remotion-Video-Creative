import {AbsoluteFill, Html5Audio, Composition, registerRoot, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import plan from './visual-plan.json';
import captions from './captions.json';
import meta from '../../public/creative-133/narration.json';

const ink='#100f26', cream='#fff6d4', ice='#9cfbff', gold='#ffd074';
const many=(n:number)=>Array.from({length:n},(_,i)=>i);
const ease=(t:number,a=0,b=1)=>{const x=Math.min(1,Math.max(0,(t-a)/(b-a)));return x*x*(3-2*x)};
const {sin,cos,PI}=Math;
const move=(x:number,y:number,s=1,r=0)=>`translate(${x} ${y}) scale(${s}) rotate(${r})`;
const paint=(id:string)=>'url(#'+id+')';
const gradients={
 night:[ink,'#39387c','#998ce2','#403b86',ink],
 dusk:['#252255','#74569b','#ef968a','#ffdc94'],
 dawn:['#ef896e','#ffcd86','#fff5c3','#f49b67'],
 sea:['#918bdf','#43448f','#202457',ink],
 skin:['#423474','#ad80ad','#ed9c9d','#775080'],
 iris:['#151635','#3a438e','#80faef'],
 amber:['#481f41','#c6533b',gold],
 wood:['#e08a55','#904044','#421d36',ink],
 frost:['#fff','#bcffff','#569be5','#503e99'],
 shade:['#131129','#493265','#a56882']
};
const Defs=()=> <defs>
 {Object.entries(gradients).map(([key,colors])=><linearGradient id={key} key={key} x1="0" x2={key==='skin'?.55:0} y1="0" y2="1">
 {colors.map((c,i)=><stop key={i} offset={i/(colors.length-1)} stopColor={c}/>)}</linearGradient>)}
 {[[gold,'honey'],[ice,'mist'],['#fb8081','rose']].map(([c,id])=><radialGradient key={id} id={id}><stop stopColor={c}/><stop offset="1" stopColor={c} stopOpacity="0"/></radialGradient>)}
 <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse"><path stroke="#ffc4ae" strokeOpacity=".16" d="M0 7L7 0"/></pattern>
 </defs>;
const Back=({id}:{id:string})=><rect width="720" height="1280" fill={paint(id)}/>;
const Dust=({t,warm=false}:{t:number;warm?:boolean})=><g fill={warm?cream:ice}>
 {many(44).map(i=><circle key={i} cx={(i*277)%760-20+14*sin(i+t*2)} cy={((i*191)%1380)-t*(45+i%7*15)} r={1+(i%6)*.52} opacity={.34+.3*sin(i*74+t*6)}/>)}
 </g>;
const Drop=({y,s=1}:{y:number;s?:number})=><g transform={move(360,y,s)}>
 <circle fill={paint('mist')} r="98" opacity=".45"/>
 <path d="M0 -80C-8 -43 -47 -9 -47 20A47 47 0 0 0 47 20C47 -9 8 -43 0 -80" fill={paint('frost')} stroke={cream} strokeWidth="3"/>
 <path d="M-32 13Q-41 44 -6 54M22 -4L29 9" stroke="white" strokeWidth="8" strokeLinecap="round" fill="none"/>
 </g>;
const Boat=({x,y,s=1,r=0}:{x:number;y:number;s?:number;r?:number})=><g transform={move(x,y,s,r)}>
 <path fill="#ab5470" d="M-144 -78L-3 -50L143 -78L62 -3H-70Z"/>
 <path fill={cream} d="M-84 -22L-5 -130L84 -22Z"/>
 <path fill="#ffaa64" d="M-5 -130L11 -19L84 -22Z"/>
 <path fill="#ffcf87" d="M-144 -78L76 -3L-76 -3Z"/>
 <path fill={cream} d="M-76 -3L143 -78L76 -3Z"/>
 <path fill="none" stroke="white" strokeWidth="3" d="M-144 -78L0 -29L143 -78"/>
 <path fill={paint('hatch')} d="M-144 -78L76 -3L-76 -3Z"/>
 </g>;

function Eye({t,warm=false,second=false}:{t:number;warm?:boolean;second?:boolean}){
 const blink=1-.97*ease(t,.12,.19)*(1-ease(t,.19,.29));
 const look=second?-46:18+30*ease(t,.3,.68);
 const lid='M82 516Q298 299 621 498Q375 670 82 516Z';
 const color=warm?gold:ice;
 const drop=ease(t,.36,1);
 return <g>
 <Back id={warm?'dawn':'skin'}/>
 <path fill={warm?'#dd7359':'#644581'} opacity=".62" d="M-10 0H720V454Q514 363 345 369Q130 351 34 551L-10 760Z"/>
 <ellipse cx="416" cy="681" rx="318" ry="178" fill={paint('rose')}/>
 <path fill={ink} d="M48 351Q158 278 216 255Q413 282 639 367Q399 310 224 312Q146 311 48 351"/>
 <path d="M81 464Q271 257 604 451M123 578Q323 681 535 584" stroke="#703853" strokeWidth="5" fill="none"/>
 <g transform={`translate(0 534) scale(1 ${blink}) translate(0 -534)`}>
 <clipPath id={second?'other':'first'}><path d={lid}/></clipPath>
 <path d={lid} fill={warm?cream:'#e9cced'}/>
 <g clipPath={paint(second?'other':'first')}>
 <g transform={move(308+look,470)}>
 <circle r="137" fill={ink}/><circle r="122" fill={paint(warm?'amber':'iris')}/>
 {many(58).map(i=><path key={i} transform={`rotate(${i*360/58})`} d={`M0 77L3 ${102+14*sin(i*4)}`} stroke={color} strokeWidth="3" opacity=".5"/>)}
 <circle r="84" fill={ink}/><circle cy="83" r="67" fill={paint(warm?'honey':'mist')}/>
 <rect x="-60" y="-31" width="103" height="53" fill={color} opacity=".53" transform="rotate(-6)"/>
 <circle cx="-62" cy="-29" r="21" fill="white"/><circle cx="62" cy="34" r="8" fill={cream}/>
 </g></g></g>
 <path d={`M78 ${534-15*blink}Q298 ${534-235*blink} 615 ${534-36*blink}L683 ${505-53*blink}L632 ${550-31*blink}Q298 ${550-216*blink} 78 ${534-15*blink}`} fill={ink}/>
 {many(8).map(i=><path key={i} fill={ink} d={`M${470+i*20} ${536+(-99+i*8)*blink}q41 0 62 -43q-20 61 -62 43`}/>)}
 <path d={`M114 531Q375 ${536+125*blink} 589 ${534-15*blink}`} stroke={color} strokeWidth="8" fill="none"/>
 <path d="M10 0H223Q93 183 0 613M720 0H473Q712 252 675 896Q756 709 720 0" fill={ink}/>
 <path d="M170 0Q84 352 0 402M526 0Q746 460 641 689" fill="none" stroke={ink} strokeWidth="12"/>
 {many(8).map(i=><path key={i} d={`M${416+i*20} 625l-32 62`} stroke="#ad4264" opacity=".42" strokeWidth="4"/>)}
 {!second&&<g transform="translate(-65 0)"><path d={`M360 589q-19 ${drop*181} 0 ${drop*365}`} stroke={color} opacity=".56" strokeWidth="12" fill="none"/><Drop y={589+drop*365} s={.16+.32*ease(t,.18,.48)}/></g>}
 </g>
}

const Rings=({t,y}:{t:number;y:number})=><g fill="none" stroke={cream}>{many(5).map(i=>{const a=ease(t,i*.11,1.1+i*.08);return <ellipse key={i} cx="360" cy={y} rx={a*490} ry={a*98} opacity={(1-a)*.8} strokeWidth={5-3*a}/>})}</g>;
const Currents=({t}:{t:number})=><g fill="none">
 {many(21).map(i=><path key={i} d={`M-60 ${410+i*24} C145 ${810+i*12-230*t} 427 ${240+i*13+235*t} 795 ${490+i*19}`} stroke={i%4?ice:'#ffa7de'} strokeWidth={i%6?2:12} opacity={.14+i*.019}/>)}
 </g>;
function Water({id,t}:{id:string;t:number}){
 const fall=id==='fall',fold=id==='fold',under=id==='under',lift=id==='lift';
 const h=ease(t);
 return <>
 <Back id={under?'sea':'night'}/>
 <Currents t={t}/><Dust t={t}/>
 {fall||fold?<><rect y="710" width="720" height="570" fill={paint('sea')}/>
 <Rings y={710} t={fall?Math.max(0,t-.66):.34+t*.68}/>
 {fall?<Drop y={157+553*Math.min(1,t/.66)**2} s={1.2*(1-ease(t,.62,.7))}/>:<g><ellipse cx="360" cy="663" rx="285" ry="223" fill={paint('mist')}/><Boat x={360} y={885-h*180} s={1.3} r={14*(1-h)}/><rect y="710" width="720" height="570" fill={paint('sea')}/><Rings y={710} t={.34+t*.68}/></g>}
 </>:under||lift?<g>
 {under?<path fill={ink} d="M-60 157L805 101L530 347L234 372Z"/>:<Boat x={360} y={725-h*242} s={1.69} r={-9+7*h}/>}
 {many(16).map(i=><path key={i} d={under?`M${i*62-100} 1280Q${690-i*42} 682 360 351`:`M-25 ${386+i*16-202*h}Q360 ${1080+i*6-280*h} 745 ${380+i*16-202*h}`} fill="none" stroke={i%3?ice:cream} strokeWidth={i%4?3:8} opacity={.9-i*.045} pathLength="1" strokeDasharray="1" strokeDashoffset={under?1-h:0}/>)}
 <circle cx="360" cy={under?351:725-h*242} r={320*h} fill={paint('honey')}/>
 </g>:<>
 {[-1,1].map(d=><g key={d} transform={move(343+d*(217-125*h),668-h*115+d*42,.65,d*(22-18*h))}>
 {many(7).map(i=><path key={i} d={`M0 0Q${i*36-106} 260 ${d*120+i*87-264} 966`} fill="none" stroke={ice} opacity=".5" strokeWidth="5"/>)}
 <Boat x={0} y={0}/></g>)}
 <circle cx="343" cy="531" r={314*h} fill={paint('honey')} opacity=".77"/>
 </>}
 </>
}
function Ocean({id,t}:{id:string;t:number}){
 const sunrise=id==='sun',crest=id==='crest',storm=id==='storm', warm=crest||sunrise;
 const h=ease(t);
 const horizon=sunrise?635:595;
 const x=crest?108+488*t:storm?242+154*t:355;
 const phase=crest?PI*(1.4-1.86*t):3.7-4*t;
 const height=crest?141:storm?91:31;
 const wave=(u:number)=>horizon+sin((u-x)/153+phase)*height;
 return <>
 <Back id={warm?'dusk':'night'}/>
 {warm&&<g transform={move(456,sunrise?617-162*h:595-36*h,sunrise?1.86:1)}>
 <circle r="283" fill={paint('honey')}/><circle r="106" fill={cream}/>
 {many(4).map(i=><circle key={i} r={126+i*18+t*9} fill="none" stroke={cream} opacity=".32"/>)}</g>}
 {many(8).map(i=><path key={i} transform={move((i*293)%870-180-t*85,160+48*i,.55+i*.09)} d="M-130 10Q-81 -6 -40 -6Q18 -51 78 -20Q114 -17 177 9Z" fill={warm?cream:'#c6cdff'} opacity=".23"/>)}
 {sunrise?<><rect y={horizon} width="720" height="660" fill={paint('wood')}/>
 {many(72).map(i=><ellipse key={i} cx={454+sin(i*46)*(64+i*2)} cy={horizon+6+i*8} rx={28+24*sin(t*7+i*6.6)} ry={2+i%3} fill={i%3?gold:cream} opacity={.65+.31*sin(i*58+t*9)}/>)}
 <Boat x={-64+t*298} y={765+6*sin(5*t)} s={.48} r={3*cos(t*5)}/>
 <Dust t={t} warm/></>:<>
 {many(3).map(i=><path key={i} fill={['#7775b4','#494885','#343260'][i]} d={`M-80 ${horizon-118+i*48}q180 ${180*sin(t*4+i)} 420 0t500 0v800H-80Z`}/>)}
 <Boat x={x} y={wave(x)+6} s={storm?1.58:crest?.83:1.18} r={Math.atan(cos(phase)*height/153)*180/PI}/>
 {many(5).map(i=>{
 const line=many(45).map(j=>{const u=j*18-36;return (j?'L':'M')+u+' '+(i===0?wave(u):horizon+138+i*65+sin(u/119+i*2-t*3)*(height*.52))}).join(' ');
 return <g key={i}><path d={line+'V1280H-36Z'} fill={i===0?paint('sea'):['', '#3c387b','#282a62','#1d204d',ink][i]}/>
 {many(4).map(j=><path key={j} d={line} transform={move(0,j*10)} stroke={warm?gold:ice} strokeWidth={j?1:4} fill="none" opacity={.9-j*.2} strokeDasharray={j?'54 31 9 5':undefined} strokeDashoffset={-t*64}/>)}</g>
 })}
 {storm&&many(104).map(i=><path key={i} d="M0 0l-24 74" transform={move((i*323)%1097-302*t,((i*97+t*1460)%1460)-110)} stroke={ice} strokeWidth={1+i%3} opacity=".43"/>)}
 {crest&&<circle cx="460" cy="535" r={465*h} fill={paint('honey')} opacity=".64"/>}
 </>}
 </>
}
function Cinema({t}:{t:number}){
 return <>
 <Back id="shade"/>
 <path fill="#bbbaff" opacity={.08+t*.15} d="M-35 153L754 136L591 995H128Z"/>
 <g transform={move(27-26*t,185-15*t,.92+.072*t)}>
 <rect width="720" height="620" fill={ink}/>
 <svg x="12" y="12" width="696" height="596" viewBox="0 226 720 617" overflow="hidden"><Ocean id="screen" t={t}/></svg>
 </g>
 <Dust t={t}/>
 {many(4).map(row=><g key={row} transform={move(row%2?0:77,824+row*117,1+row*.1)}>
 {many(7).map(j=><path key={j} transform={move(j*149-185,0)} d="M0 175L3 31C7 -8 138 -8 142 31L145 175" stroke="#a76497" strokeWidth="4" fill={paint('shade')}/>)}
 </g>)}
 <g transform={move(386,784+5*sin(t*PI),1,3-5*t)}>
 <path fill={ink} stroke="#9894ee" strokeWidth="5" d="M-193 312Q-188 161 -47 144L-44 91C-149 15 -98 -152 20 -119Q139 -98 81 57L53 101L57 145Q171 166 202 317Z"/>
 <circle cx="-81" cy="-29" r="48" fill={ink}/>
 <path d="M-115 -45Q-106 -91 -65 -73M-151 204Q-115 162 -48 161" stroke="#8279c0" fill="none" strokeWidth="6"/>
 </g>
 <rect x="157" y="1015" width="433" height="433" rx="85" fill={paint('shade')} stroke="#965178" strokeWidth="5"/>
 </>
}
function Cup({x,y,s,t}:{x:number;y:number;s:number;t:number}){
 return <g transform={move(x,y,s)}>
 <ellipse cy="101" rx="194" ry="38" fill={ink} opacity=".4"/>
 <ellipse cy="87" rx="169" ry="34" fill="#ffc279"/>
 <path d="M95 -47C226 -76 172 46 92 36" fill="none" stroke={cream} strokeWidth="24"/>
 <path fill={cream} d="M-129 -57Q-115 101 0 91Q108 99 129 -57Z"/>
 <path fill="#ef845a" d="M-123 -33Q-87 64 71 68Q-61 143 -123 -33"/>
 <ellipse cy="-57" rx="129" ry="40" fill="#ffd48e" stroke={cream} strokeWidth="8"/>
 <ellipse cy="-50" rx="115" ry="29" fill={paint('wood')}/>
 <g transform="translate(-122 -292) scale(.34)"><Rings t={t} y={710}/></g>
 {many(3).map(i=><path key={i} d={`M${-45+i*42} -110q${75*sin(i+t*3)} -50 0 -119t14 -130`} fill="none" stroke={cream} opacity=".5" strokeWidth="7" strokeLinecap="round" pathLength="1" strokeDasharray=".52 .48" strokeDashoffset={-.48*t+i*.28}/>)}
 </g>
}
function Room({id,t}:{id:string;t:number}){
 const home=id==='home',tea=id==='tea',h=ease(t);
 if(tea)return <>
 <Back id="dawn"/><path fill="#d56952" d="M0 482L720 350V1280H0Z"/>
 {many(9).map(i=><path key={i} d={`M0 ${482+i*102}l720 -132`} stroke="#9b4443" strokeWidth="4"/>)}
 <path d="M-30 691L720 378V804L0 1215Z" fill="#ffbe6b"/>
 <Boat x={520} y={511} s={1.02} r={-9}/>
 <Cup x={272} y={728} s={1.75} t={t}/><Dust warm t={t}/>
 </>;
 return <>
 <Back id={home?'wood':'shade'}/>
 {home?<g>
 <rect x="71" y="86" width="578" height="603" fill="#803442"/>
 <rect x="85" y="103" width="550" height="569" fill={paint('dawn')}/>
 <circle cx="484" cy="506" r="116" fill={cream}/>
 {many(12).map(i=><rect key={i} x={85+46*i} y={581+32*sin(i*2)} width="46" height={91-32*sin(i*2)} fill="#ed9161"/>)}
 <path d="M85 402H635M215 103V672M526 103V672" stroke="#a94a39" strokeWidth="13"/>
 <path d="M0 0H186Q196 285 58 594L126 813H0ZM720 0H566Q521 246 695 585L592 814H720Z" fill={paint('wood')}/>
 <path d="M0 0H720V575H0Z" fill={ink} opacity=".57"/>
 </g>:<g>
 <path d="M358 0V291" stroke={ink} strokeWidth="9"/>
 <circle cx="358" cy="329" r="44" fill={cream}/>
 <path d="M226 322Q358 117 490 322Z" fill="#e88a66"/>
 <path d={`M244 323L${127-221*h} 960H${601+221*h}L475 323Z`} fill={gold} opacity={.12+.16*h}/>
 </g>}
 <rect y="861" width="720" height="419" fill={paint('wood')}/>
 <ellipse cx="360" cy="912" rx={156+321*h} ry="98" fill={gold} opacity=".64"/>
 {[-1,1].map(d=><g key={d} transform={`translate(${360+d*248} 883) scale(${-d} 1)`}>
 <path d="M-64 -67L-96 44M79 -67L105 44" stroke={ink} strokeWidth="16"/>
 <path d="M-99 -22Q-147 -214 -92 -246Q-16 -288 10 -145L75 -132Q135 -133 111 -46Q72 -11 -99 -22" fill={paint(home?'shade':'wood')} stroke="#ffb780" strokeWidth="5"/>
 <rect x="-60" y="-125" width="177" height="54" rx="27" fill={home?'#975572':'#cf6553'}/>
 <path d="M-113 -59V-154Q-96 -201 -59 -149L-28 -78Q-7 -19 -93 -32Z" fill={home?'#402043':'#73304b'}/>
 </g>)}
 <path d="M303 813L282 948M417 813L438 948" stroke={ink} strokeWidth="14"/>
 <ellipse cx="360" cy="815" rx="136" ry="23" fill="#4f2034"/>
 <ellipse cx="360" cy="804" rx="136" ry="22" fill="#ffa669"/>
 {home?<><Cup x={302} y={777} s={.31} t={t}/><Cup x={415} y={774} s={.29} t={t+.2}/><Boat x={357} y={820} s={.22}/></>:<Boat x={360} y={799} s={.49}/>}
 <circle cx={home?498:358} cy={home?566:388} r={185+225*h} fill={paint('honey')} opacity=".54"/>
 <Dust t={t} warm/>
 {home&&<g fill={cream} fontFamily="Arial, sans-serif" fontSize="37" fontWeight="bold" textAnchor="middle" opacity={ease(t,0,.16)}>
 {['Bạn nhớ lại bộ phim nào','đã khiến bạn khóc nhưng','lại cảm thấy ấm áp nhất?'].map((line,i)=><text key={i} x="354" y={217+i*54}>{line}</text>)}
 </g>}
 </>
}
function Picture({id,t}:{id:string;t:number}){
 switch(id){
 case 'eye':case 'return':return <Eye t={t} warm={id==='return'}/>;
 case 'echo':return <>
 <rect width="720" height="1280" fill={ink}/>
 {[false,true].map((second,i)=><svg key={i} x="36" y={93+i*424} width="648" height="405" viewBox="0 257 720 450" overflow="hidden">
 <Eye second={second} warm={second} t={second?t*.72:t+.27}/>
 </svg>)}
 {many(16).map(i=><g key={i} fill="#e1bfbe"><rect x="8" y={112+i*51} rx="4" width="19" height="29"/><rect x="692" y={112+i*51} rx="4" width="19" height="29"/></g>)}
 <circle cx="331" cy={310+424*ease(t,.19,.8)} r="112" fill={paint('mist')}/>
 </>;
 case 'cinema':return <Cinema t={t}/>;
 case 'storm':case 'crest':case 'sun':return <Ocean id={id} t={t}/>;
 case 'chairs':case 'tea':case 'home':return <Room id={id} t={t}/>;
 default:return <Water id={id} t={t}/>;
 }
}

function Shot({id,length}:{id:string;length:number}){
 const f=useCurrentFrame();
 const t=f/(length-1);
 return <svg width="720" height="1280" viewBox="0 0 720 1280">
 <Defs/><Picture id={id} t={t}/>
 {id==='lift'&&<rect width="720" height="1280" fill={cream} opacity={.82*ease(t,.83,1)}/>}
 {id==='chairs'&&<rect width="720" height="1280" fill={cream} opacity={.82*(1-ease(t,0,.15))}/>}
 </svg>
}

function Film(){
 const f=useCurrentFrame();
 const {fps}=useVideoConfig();
 const caption=captions.find(c=>f>=Math.round(c.startMs*fps/1000)&&f<Math.round(c.endMs*fps/1000));
 return <AbsoluteFill style={{backgroundColor:ink}}>
 <Html5Audio src={staticFile("creative-133/narration.wav")} volume={1.0}/>
 <Html5Audio src={staticFile("creative-133/tide.wav")} volume={0.14}/>
 {plan.scenes.flatMap(scene=>scene.shots.map(shot=>{
 const length=shot.end_frame-shot.start_frame;
 return <Sequence key={shot.id} name={shot.id} from={shot.start_frame} durationInFrames={length}>
 <Shot id={shot.id} length={length}/>
 </Sequence>
 }))}
 <div style={{position:'absolute',left:0,right:0,bottom:0,height:400,background:'linear-gradient(transparent,rgba(13,10,31,.84) 32%,#0d0a1f 98%)'}}/>
 <div style={{position:'absolute',left:48,width:588,top:963,height:112,display:'grid',alignItems:'center',fontFamily:'Arial, sans-serif',fontSize:35,lineHeight:'48px',fontWeight:700,color:'white',textAlign:'center',textWrap:'balance',textShadow:'0 2px 5px #110c22'}}>{caption?.text}</div>
 </AbsoluteFill>
}

const Root=()=> <Composition id="creative-133" component={Film} width={720} height={1280} fps={meta.fps} durationInFrames={meta.duration_frames}/>;
registerRoot(Root);
