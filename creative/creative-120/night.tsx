import {interpolate} from "remotion";
import {Plate, Stars, useSeconds, move, ink, mint, paper, amber, sine, tau} from "./scenes";

const eyelid = "M66 583 Q189 476 335 492 Q492 505 661 604 Q502 689 322 663 Q176 643 66 583Z";

export const Eye = () => {
  const t = useSeconds();
  const x = move(t, 2.8, 380, 327) + sine(t * 3) * 2;
  const pulse = Math.max(0, sine(t * tau * 1.22)) ** 7;
  return (
    <Plate>
      <defs>
        <radialGradient id="skin" cx=".39" cy=".43" r=".57">
          <stop stopColor="#c68762" /><stop offset=".40" stopColor="#874e54" />
          <stop offset="1" stopColor="#1a1c2e" />
        </radialGradient>
        <radialGradient id="iris">
          <stop stopColor="#211724" /><stop offset=".54" stopColor="#9a502e" />
          <stop offset=".80" stopColor="#dc9c66" /><stop offset="1" stopColor="#6d3a33" />
        </radialGradient>
        <clipPath id="eye-open"><path d={eyelid} /></clipPath>
      </defs>
      <rect width="720" height="1280" fill="#151927" />
      <g transform={`translate(360 570) scale(${1 + move(t, 4.8, 0, .15)}) translate(-360 -570)`}>
        <path d="M-96 516 Q3 185 217 171 Q506 157 797 411 L798 802 Q576 929 266 907 Q29 885 -82 761Z" fill="url(#skin)" />
        <path d="M-31 508 Q63 409 204 384 Q394 354 573 481 Q452 422 334 424 Q143 416 -31 544Z" fill="#352536" />
        {Array.from({length: 19}, (_, i) => (
          <path key={i} d={`M-43 ${434 + i * 19} Q255 ${190 + i * 27} 736 ${448 + i * 24}`}
            fill="none" stroke="#e2a17a" strokeWidth="1.2" opacity={i % 3 === 0 ? .32 : .15} />
        ))}
        <path d={eyelid} fill="#dbcab4" />
        <g clipPath="url(#eye-open)">
          <circle cx={x} cy="579" r="102" fill="url(#iris)" />
          <g transform={`translate(${x} 579)`}>
            {Array.from({length: 52}, (_, i) => (
              <path key={i} transform={`rotate(${i * 360 / 52})`}
                d={`M${55 + i % 9} 2 q21 -7 ${36 - i % 6} -1`}
                fill="none" stroke={i % 3 ? "#f4b473" : "#572c2b"} opacity=".48" />
            ))}
            <circle r={46 + pulse * 3} fill="#110f1c" />
            <circle cx="16" cy="-29" r="17" fill="#fbd7ac" opacity=".91" />
            <circle cx="25" cy="-34" r="5" fill="#fff4d5" />
          </g>
        </g>
        <path d={eyelid} fill="none" stroke="#231727" strokeWidth="13" />
        <path d="M47 573 Q190 449 373 479 Q494 499 664 602 M89 619 Q194 682 348 687 Q491 690 617 629" fill="none" stroke="#542f40" strokeWidth="6" />
        {Array.from({length: 17}, (_, i) => (
          <path key={i} d={`M${82 + i * 13} ${569 - 3.6 * i + .08 * i * i} q-16 -13 -19 -27`}
            fill="none" stroke="#231727" strokeWidth={i % 3 === 0 ? 3 : 2} />
        ))}
      </g>
    </Plate>
  );
};

export const Falling = () => {
  const t = useSeconds();
  const lift = move(t, 4.93, 740, 378);
  const tilt = move(t, 4.93, -28, 38);
  const size = move(t, 4.93, 1.51, .81);
  return (
    <Plate>
      <defs>
        <radialGradient id="fall-sky" cx=".72" cy=".80" r=".8">
          <stop stopColor="#7c3e46" /><stop offset=".57" stopColor="#302238" />
          <stop offset="1" stopColor="#0c1221" />
        </radialGradient>
        <linearGradient id="fall-coat" x2="1" y2=".55">
          <stop stopColor="#e5875c" /><stop offset=".53" stopColor="#8b4d51" />
          <stop offset="1" stopColor="#3d2b42" />
        </linearGradient>
        <radialGradient id="fall-rim" cx=".5" cy="0" r=".82">
          <stop stopColor="#5e8c87" /><stop offset=".50" stopColor="#243846" />
          <stop offset="1" stopColor="#0c1321" />
        </radialGradient>
      </defs>
      <rect width="720" height="1280" fill="url(#fall-sky)" />
      <Stars light="#e7b78c" opacity={.73} />
      <g transform={`translate(0 ${move(t, 4.93, 0, 156)})`}>
        <ellipse cx="410" cy="1344" rx="650" ry="450" fill="url(#fall-rim)" stroke="#c1bda1" strokeWidth="3" />
        <ellipse cx="410" cy="1344" rx="661" ry="464" fill="none" stroke="#e8a989" opacity=".26" />
        <path d="M-75 1090 Q138 953 352 999 T752 1012 M-20 1126 Q221 1003 443 1060 T762 1059" fill="none" stroke="#87a99f" opacity=".39" />
      </g>
      <g transform={`translate(${369 + sine(t * .8) * 39} ${lift}) rotate(${tilt}) scale(${size})`}
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M-39 49 L31 59 Q43 112 24 152 L6 210 -23 204 -18 150 -42 118 -61 151 -90 184 -119 169 -96 128 -71 74Z"
          fill="#282638" stroke="#e8a078" strokeWidth="2" />
        <path d="M-116 162 L-94 171 -102 190 -143 198 Q-156 194 -146 187Z M-15 196 L7 202 9 226 22 245 Q16 256 -.5 249 L-33 226Z"
          fill="#1a1b2b" stroke="#c38672" strokeWidth="2" />
        <path d="M-116 -51 Q-178 -52 -197 -74 L-212 -91 -216 -108 -210 -111 -203 -98 -202 -119 -196 -123 -191 -111 -190 -97 -180 -104 -176 -97 -180 -83 Q-157 -74 -111 -66Z"
          fill="#c5846f" stroke="#ffca9c" strokeWidth="2" />
        <path d="M89 -126 Q101 -163 111 -178 L116 -197 123 -199 124 -189 134 -205 140 -201 135 -186 147 -194 152 -187 132 -164 122 -159 111 -116Z"
          fill="#c38673" stroke="#ffca9c" strokeWidth="2" />
        <path d="M-39 -67 Q-79 -68 -123 -77 L-131 -47 -70 -25 -48 13 -53 72
          Q-26 89 34 72 L39 3 67 -29 116 -112 89 -132 48 -78 22 -67Z"
          fill="url(#fall-coat)" stroke="#ffd0a0" strokeWidth="2.6" />
        <path d="M-27 -68 Q-16 -41 11 -44 L25 -66 M-12 -45 L-9 61 M-42 25 Q-24 38 -10 39 M14 51 Q26 38 32 23 M48 -73 L62 -49 M-106 -66 L-109 -48"
          fill="none" stroke="#e2a382" opacity=".63" strokeWidth="2" />
        <path d="M-28 -94 Q-30 -132 -3 -140 Q25 -148 44 -125 L48 -107
          57 -98 44 -92 Q40 -76 18 -77 L15 -60 Q-5 -47 -24 -67 L-16 -86Z"
          fill="#b87569" stroke="#f4b68f" strokeWidth="2" />
        <path d="M17 -129 Q-2 -115 -13 -118 Q-11 -99 -30 -90 Q-48 -105 -34 -131 Q-16 -164 16 -150 Q41 -146 44 -125 Q24 -127 17 -129Z" fill="#252034" />
        <path d="M31 -109 l8 -1 M-18 -126 Q-4 -145 18 -144" fill="none" stroke="#efb296" strokeWidth="1.5" />
        <path d={`M-11 -49 Q-38 -32 -72 ${-54 + sine(t * 8) * 9} T-155 ${-29 + sine(t * 6) * 15}`}
          stroke="#e86b52" strokeWidth="8" fill="none" />
      </g>
    </Plate>
  );
};

export const Lantern = () => {
  const t = useSeconds();
  const angle = sine(t * 3.8) * move(t, 6.33, 11, 23);
  const flame = sine(t * 21) * 7 + sine(t * 33) * 3;
  const dim = move(t - 4.4, 1.55, 1, .12);
  return (
    <Plate>
      <defs>
        <radialGradient id="lamp-glow">
          <stop stopColor="#eb854b" stopOpacity=".39" />
          <stop offset=".44" stopColor="#a04a39" stopOpacity=".16" />
          <stop offset="1" stopColor="#5e293d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lamp-glass" x2="1" y2="1">
          <stop stopColor="#4b453c" /><stop offset=".53" stopColor="#1e242f" />
          <stop offset="1" stopColor="#6a4a41" />
        </linearGradient>
      </defs>
      <rect width="720" height="1280" fill="#111a26" />
      {Array.from({length: 24}, (_, i) => (
        <path key={i} d={`M-90 ${342 + i * 23} Q187 ${173 + i * 30} 440 ${430 + i * 22} Q567 ${536 + i * 17} 790 ${346 + i * 24}`}
          fill="none" stroke={i % 4 ? "#42615e" : "#74a194"} opacity=".41"
          strokeDasharray="55 7 118 14 27 8" strokeDashoffset={-t * (32 + i * 1.5)} />
      ))}
      <g transform={`rotate(${angle} 355 127)`}>
        <circle cx="355" cy="631" r="320" fill="url(#lamp-glow)" opacity={dim} />
        <path d="M355 -32 V358 M351 109 h8 M351 129 h8 M351 149 h8 M351 169 h8 M351 189 h8 M351 209 h8 M351 229 h8 M351 249 h8 M351 269 h8"
          fill="none" stroke="#a98a72" strokeWidth="3" />
        <path d="M270 507 Q262 383 355 373 Q446 383 441 507" fill="none" stroke="#c19678" strokeWidth="6" />
        <path d="M307 530 L277 565 301 726 H408 L434 565 399 530Z"
          fill="url(#lamp-glass)" stroke="#bd9276" strokeWidth="3" />
        <path d="M332 532 V504 H377 V532 M299 538 H411 L431 560 H280Z M291 721 H420 L439 752 H273Z M283 753 H426 L414 779 H295Z"
          fill="#594239" stroke="#d4a17c" strokeWidth="2" />
        <path d="M255 551 Q250 646 298 728 M457 551 Q457 650 412 728 M301 575 L319 702 M409 577 L386 704"
          fill="none" stroke="#c19072" strokeWidth="5" />
        <path d={`M355 704 Q316 677 333 647 Q${361 + flame} 620 ${355 + flame} ${588 + (1 - dim) * 82}
          Q${401 + flame} 647 373 691Z`} fill={amber} opacity={dim} />
        <path d={`M353 704 Q339 687 354 663 Q${371 + flame * .4} 677 363 699Z`} fill={paper} opacity={dim} />
      </g>
    </Plate>
  );
};

export const Earth = () => {
  const t = useSeconds();
  return (
    <Plate>
      <defs>
        <radialGradient id="space" cx=".44" cy=".43" r=".66">
          <stop stopColor="#15283b" /><stop offset=".57" stopColor="#0b1424" /><stop offset="1" stopColor="#060911" />
        </radialGradient>
        <radialGradient id="earth-water" cx=".34" cy=".23" r=".82">
          <stop stopColor="#669b99" /><stop offset=".51" stopColor="#2d666b" /><stop offset="1" stopColor="#101b30" />
        </radialGradient>
        <linearGradient id="terminator" x1=".30" y1=".12" x2=".87" y2=".77">
          <stop offset=".22" stopColor={ink} stopOpacity="0" />
          <stop offset="1" stopColor="#070d1c" stopOpacity=".96" />
        </linearGradient>
        <clipPath id="earth-disc"><circle r="153" /></clipPath>
      </defs>
      <rect width="720" height="1280" fill="url(#space)" />
      <Stars opacity={.8} />
      <g transform={`translate(345 ${move(t, 3.73, 594, 552)}) scale(${move(t, 3.73, 1.27, .82)}) rotate(-12)`}>
        <circle r="153" fill="url(#earth-water)" stroke={mint} strokeWidth="1.7" />
        <g clipPath="url(#earth-disc)">
          <g transform={`translate(${interpolate(t, [0, 3.73], [0, 13])} 0)`}>
            <path d="M-134 -141 L-103 -115 -123 -92 -110 -67 -82 -51 -60 -51 -48 -24 -21 -13
              -20 -5 -47 -6 -66 -27 -89 -39 -110 -34 -129 -51 -147 -55 -161 -87Z
              M-30 -9 L-7 -6 17 12 41 21 47 39 31 53 24 72 -1 92 -7 107 -26 132 -33 121 -31 101 -40 68 -46 49 -49 25 -45 9Z
              M-27 -123 L-4 -142 19 -140 25 -119 9 -101 -8 -101 -24 -111Z
              M151 -132 L105 -103 86 -91 92 -71 62 -57 57 -41 42 -37 51 -17 64 -14 63 2
              76 19 77 46 96 59 117 30 120 8 151 -25 167 -33 169 -91Z"
              fill="#a6b395" />
            <path d="M-172 -74 Q-100 -132 -23 -81 T153 -62 M-161 -17 Q-100 -29 -58 -9 T79 -2
              Q124 -14 158 -25 M-163 37 Q-101 4 -17 49 T168 48 M-127 99 Q-46 64 8 85 T139 79"
              stroke="#deecce" strokeWidth="4" strokeLinecap="round" strokeDasharray="21 4 54 12 17 8" opacity=".49" fill="none" />
            <path d="M-146 -65 Q-60 -95 1 -64 M-85 55 Q-33 33 1 56 T116 67 M-63 118 Q-16 116 15 106"
              stroke="#ecf5da" strokeWidth="1.5" opacity=".63" fill="none" />
          </g>
          <circle r="153" fill="url(#terminator)" />
          <circle r="153" fill="url(#grain)" opacity=".67" />
        </g>
      </g>
    </Plate>
  );
};
