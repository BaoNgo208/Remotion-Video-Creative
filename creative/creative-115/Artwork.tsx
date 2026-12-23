import { useId, type ReactNode } from "react";
import { Easing, Interactive, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";

const stars = Array.from({ length: 115 }, (_, i) => ({
  x: 720 * random(`sky-x-${i}`),
  y: 840 * random(`sky-y-${i}`),
  r: 0.5 + 1.6 * random(`sky-r-${i}`),
  alpha: 0.1 + 0.5 * random(`sky-a-${i}`),
}));

const stone = Array.from({ length: 450 }, (_, i) => ({
  x: -8 + 16 * random(`grain-x-${i}`),
  y: -8 + 16 * random(`grain-y-${i}`),
  width: 0.03 + 0.17 * random(`grain-w-${i}`),
  alpha: 0.05 + 0.14 * random(`grain-a-${i}`),
}));

function useProgress() {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return frame / Math.max(1, durationInFrames - 1);
}

function ramp(time: number, start: number, end: number) {
  return interpolate(time, [start, end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
}

function Canvas({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 720 1280" width={720} height={1280} aria-hidden="true"
      style={{ position: "absolute", inset: 0 }}>
      {children}
    </svg>
  );
}

function Sky({ fade = 1 }: { fade?: number }) {
  return (
    <g fill="#e2e9e5" opacity={fade}>
      {stars.map(({ x, y, r, alpha }) => (
        <circle key={x} cx={x} cy={y} r={r} opacity={alpha} />
      ))}
    </g>
  );
}

const leftFace = "-1,0 0,-0.91 0.28,0.18";
const rightFace = "0,-0.91 1,-0.13 0.28,0.18";

function Monument({ x, y, size, warm }: {
  x: number; y: number; size: number; warm: boolean;
}) {
  const id = useId();
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <defs>
        <linearGradient id={`${id}-left`} x1="0" y1="0" x2="0.85" y2="1">
          <stop stopColor={warm ? "#e8b77e" : "#87949b"} />
          <stop offset={1} stopColor={warm ? "#794235" : "#2a313b"} />
        </linearGradient>
        <linearGradient id={`${id}-right`} x1="0" y1="0" x2="1" y2="0.8">
          <stop stopColor={warm ? "#7f4d42" : "#4a5363"} />
          <stop offset={1} stopColor={warm ? "#30181c" : "#101723"} />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <polygon points={leftFace} /><polygon points={rightFace} />
        </clipPath>
      </defs>
      <polygon points={leftFace} fill={`url(#${id}-left)`} />
      <polygon points={rightFace} fill={`url(#${id}-right)`} />
      <g clipPath={`url(#${id}-clip)`}>
        {Array.from({ length: 40 }, (_, row) => {
          const y = -0.91 + row * 0.027;
          const ridgeY = y + (y + 0.91) * 0.19;
          return (
            <g key={row}>
              <path d={`M -1.2 ${y - 0.08} L 0.27 ${ridgeY} L 1.2 ${y - 0.025}`}
                stroke="#080b13" opacity={row % 3 === 0 ? 0.46 : 0.23}
                strokeWidth={row % 3 === 0 ? 0.005 : 0.0028} fill="none" />
              <path d={`M -1.2 ${y - 0.075} L 0.27 ${ridgeY + 0.006} L 1.2 ${y - 0.02}`}
                stroke="#fff5d3" opacity="0.17" strokeWidth="0.0026" fill="none" />
            </g>
          );
        })}
      </g>
      <path d="M -1 0 L 0 -0.91 L 0.28 0.18" fill="none"
        stroke={warm ? "#ffd39a" : "#adb7bf"} strokeWidth="0.003" opacity="0.64" />
    </g>
  );
}

function Desert({ closing = false }: { closing?: boolean }) {
  const t = useProgress();
  const id = useId();
  const lift = ramp(t, 0.04, 0.88);
  const light = closing ? ramp(t, 0.06, 0.59) : 0;
  return (
    <Canvas>
      <defs>
        <linearGradient id={`${id}-sky`} x2="0" y2="1">
          <stop stopColor={closing ? "#211820" : "#0a101c"} />
          <stop offset=".65" stopColor={closing ? "#a55443" : "#333d49"} />
          <stop offset="1" stopColor="#17151e" />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop stopColor={closing ? "#ffc68a" : "#c5dbdf"} stopOpacity=".53" />
          <stop offset="1" stopColor={closing ? "#d67240" : "#a4bcc3"} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-sand`} x2="0" y2="1">
          <stop stopColor={closing ? "#b36c52" : "#59616a"} />
          <stop offset="1" stopColor="#0c111c" />
        </linearGradient>
        <linearGradient id={`${id}-ray`} x2="0" y2="1">
          <stop stopColor="#f9ce91" stopOpacity="0" />
          <stop offset=".69" stopColor="#ffe4ad" stopOpacity=".7" />
          <stop offset="1" stopColor="#ffe4ad" stopOpacity=".09" />
        </linearGradient>
      </defs>
      <rect width="720" height="1280" fill={`url(#${id}-sky)`} />
      <Sky fade={closing ? 0.32 : 0.8} />
      <ellipse cx={closing ? 415 : 483} cy={closing ? 520 : 440} rx="405" ry="380"
        fill={`url(#${id}-glow)`} />
      <g transform={`translate(${-9 * lift} ${-14 * lift})`}>
        <circle cx={closing ? 392 : 511} cy={closing ? 520 : 418} r={closing ? 99 : 58}
          fill={closing ? "#ffd39b" : "#ccd2ce"} opacity={closing ? ".76" : ".66"} />
        <path d="M -40 810 Q 90 770 190 788 T 430 798 T 760 761 L 780 975 L -50 960 Z"
          fill={closing ? "#60363b" : "#303942"} />
        <Monument x={115} y={833} size={135} warm={closing} />
        <Monument x={614} y={870} size={158} warm={closing} />
        <Monument x={362} y={855} size={296} warm={closing} />
        <path d="M -30 915 Q 133 868 273 901 T 758 888 L 760 1300 L -40 1300 Z"
          fill={`url(#${id}-sand)`} />
        <path d="M -30 972 Q 190 909 355 982 T 767 1016 L 768 1300 L -32 1300 Z"
          fill={closing ? "#392630" : "#1c2532"} />
        <path d="M -30 1080 Q 194 982 380 1065 T 768 1110 L 768 1300 L -32 1300 Z"
          fill="#101521" />
        {closing ? (
          <g opacity={light}>
            <path d="M 344 330 L 378 330 L 362 585 L 397 919 L 329 919 L 362 585 Z"
              fill={`url(#${id}-ray)`} />
            <path d="M 362 344 V 901" stroke="#ffe3ac" strokeWidth="1.6" opacity=".56" />
            <circle cx="362" cy="585" r="7" fill="#fff0be" />
            <ellipse cx="362" cy="904" rx="80" ry="22" fill={`url(#${id}-glow)`} />
          </g>
        ) : null}
      </g>
      <path d={`M -60 ${835 + 20 * t} Q 160 782 394 841 T 790 830`} stroke="#acbbc3"
        strokeWidth="16" opacity={closing ? ".05" : ".12"} fill="none" />
    </Canvas>
  );
}

export function Opening() {
  const t = useProgress();
  return (
    <>
      <Desert />
      <Interactive.Div name="Opening title"
        style={{
          position: "absolute", top: 157, left: 58, right: 56, color: "#f9efd9",
          fontFamily: "Georgia, serif", fontSize: 75, lineHeight: 0.99,
          letterSpacing: -2, opacity: 0.85 + 0.15 * ramp(t, 0, 0.14),
        }}>
        Kim tự tháp<br /><span style={{ color: "#e6c191" }}>Ai Cập</span>
      </Interactive.Div>
    </>
  );
}

export function Tomb() {
  const t = useProgress();
  const retreat = ramp(t, 0, 1);
  const aperture = ramp(t, 0.04, 0.54);
  const id = useId();
  return (
    <>
      <Canvas>
        <defs>
          <radialGradient id={`${id}-stone`}>
            <stop stopColor="#ae6951" />
            <stop offset=".56" stopColor="#4a2c30" />
            <stop offset="1" stopColor="#13121c" />
          </radialGradient>
          <radialGradient id={`${id}-amber`}>
            <stop stopColor="#ffc886" stopOpacity=".56" />
            <stop offset="1" stopColor="#e18443" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="720" height="1280" fill="#13121c" />
        <g transform={`translate(360 742) scale(${1 + 0.22 * retreat})`}>
          <path d="M -365 -287 L -8 -448 L 366 -284 V 337 H -365 Z"
            fill={`url(#${id}-stone)`} />
          {Array.from({ length: 13 }, (_, row) => {
            const y = -255 + row * 46;
            return (
              <g key={row} opacity=".52">
                <path d={`M -370 ${y - 53} L -124 ${y} H 124 L 370 ${y - 53}`}
                  stroke="#1f1721" strokeWidth="3" fill="none" />
                <path d={`M ${row % 2 === 0 ? -232 : -309} ${y - 35} v 46 M ${row % 2 === 0 ? 237 : 305} ${y - 35} v 46`}
                  stroke="#211720" strokeWidth="3" fill="none" />
              </g>
            );
          })}
          <g transform="scale(44)">
            {stone.map(({ x, y, width, alpha }) => (
              <path key={x} d={`M ${x} ${y} h ${width}`}
                stroke="#ffb082" opacity={alpha} strokeWidth=".022" />
            ))}
          </g>
          <path d="M -132 181 V -170 H 132 V 181 L 286 341 H -286 Z"
            fill="#100e17" stroke="#c58663" strokeWidth="2" />
          <path d="M -110 173 V -144 H 110 V 173 L 246 341 H -246 Z"
            fill="#1c1520" stroke="#623833" strokeWidth="3" />
          <path d="M -72 61 V -78 H 72 V 61 L 112 153 H -112 Z"
            fill="#0d0e19" stroke="#7a4c41" strokeWidth="2" />
          <ellipse rx="155" ry="148" cy="32" fill={`url(#${id}-amber)`} opacity={aperture} />
          <path d="M 0 -68 v 107" stroke="#ffbd82" strokeWidth="2" opacity={0.65 * aperture} />
          <path d="M -53 89 L -28 70 H 49 L 69 90 L 65 128 H -51 Z" fill="#33232b" />
          <path d="M -53 89 L -28 70 H 49 L 69 90 Z" fill="#b17a5c" />
          <path d="M -50 91 H 64" stroke="#f4bc82" strokeWidth="2" opacity={aperture} />
        </g>
      </Canvas>
      <Interactive.Div name="Tomb title"
        style={{ position: "absolute", top: 165, left: 57, color: "#ffe4bd",
          fontFamily: "Georgia, serif", fontSize: 63, letterSpacing: -2, lineHeight: 1 }}>
        Lăng mộ<br />của pharaoh
      </Interactive.Div>
    </>
  );
}

export function Survey() {
  const t = useProgress();
  const build = ramp(t, 0.03, 0.58);
  const pen = ramp(t, 0.14, 0.86);
  const id = useId();
  return (
    <>
      <Canvas>
        <defs>
          <pattern id={`${id}-grid`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 0 28 V 0 H 28" fill="none" stroke="#9fd2d3" strokeWidth="1" opacity=".13" />
          </pattern>
          <radialGradient id={`${id}-ink`}>
            <stop stopColor="#25464e" /><stop offset="1" stopColor="#101a26" />
          </radialGradient>
        </defs>
        <rect width="720" height="1280" fill={`url(#${id}-ink)`} />
        <rect x="44" y="321" width="632" height="630" fill={`url(#${id}-grid)`} />
        <rect x="44" y="321" width="632" height="630" fill="none" stroke="#8cb9bc" opacity=".28" />
        <g transform="translate(360 638)">
          <circle r="238" fill="none" stroke="#a1c7c8" strokeOpacity=".36" />
          <circle r="218" fill="none" stroke="#a1c7c8" strokeOpacity=".2" />
          {Array.from({ length: 72 }, (_, tick) => (
            <line key={tick} x1="0" x2="0" y1="-238" y2={tick % 6 === 0 ? -224 : -232}
              transform={`rotate(${tick * 5})`} stroke="#d9e5d9" opacity={tick % 6 === 0 ? ".7" : ".31"} />
          ))}
          <path d="M -264 0 H 264 M 0 -263 V 263" fill="none" stroke="#d3e0da"
            strokeWidth="1.6" strokeDasharray="6 8" opacity=".45" />
          <g opacity={build}>
            <path d="M -135 -135 H 135 V 135 H -135 Z" fill="#142430"
              stroke="#e7d3a5" strokeWidth="3.5" pathLength={1} strokeDasharray={1}
              strokeDashoffset={1 - build} />
            <path d="M -135 -135 L 0 0 L 135 -135 Z" fill="#7fa6a5" opacity=".51" />
            <path d="M 135 -135 L 0 0 L 135 135 Z" fill="#497d85" />
            <path d="M 135 135 L 0 0 L -135 135 Z" fill="#294955" />
            <path d="M -135 135 L 0 0 L -135 -135 Z" fill="#142a35" />
            <path d="M -135 -135 L 135 135 M 135 -135 L -135 135"
              stroke="#e7d3a5" strokeOpacity=".68" fill="none" />
            <circle r="6" fill="#ffe6ab" />
          </g>
          <g transform={`rotate(${-116 + 116 * pen})`} opacity={1 - 0.35 * pen}>
            <path d="M 0 0 V -196" stroke="#f3c487" strokeWidth="2" />
            <circle cy="-196" r="5" fill="#ffe6ab" />
          </g>
          <circle cy="-135" r="11" fill="none" stroke="#ffe6ab" opacity={ramp(t, 0.67, 0.95)} />
          <g fill="#e5ebd9" fontFamily="Arial, sans-serif" fontSize="20" textAnchor="middle">
            <text y="-276">BẮC</text><text y="286">NAM</text>
            <text x="-272" y="7">TÂY</text><text x="273" y="7">ĐÔNG</text>
          </g>
        </g>
      </Canvas>
      <Interactive.Div name="Survey title"
        style={{ position: "absolute", top: 168, left: 57, color: "#e5eee6",
          fontFamily: "Georgia, serif", fontSize: 63, letterSpacing: -2 }}>
        Bốn hướng chính
      </Interactive.Div>
    </>
  );
}

const constellation = [[-189, -119], [-117, -160], [-47, -94], [36, -129], [114, -185], [186, -168]];

export function Hypothesis() {
  const t = useProgress();
  const open = ramp(t, 0, 0.42);
  const beam = ramp(t, 0.17, 0.54) * (1 - 0.65 * ramp(t, 0.68, 0.96));
  const settle = ramp(t, 0.74, 0.95);
  const id = useId();
  const sunX = 160 + 352 * open;
  const sunY = 550 - 177 * Math.sin(Math.PI * open);
  return (
    <>
      <Canvas>
        <defs>
          <radialGradient id={`${id}-room`}>
            <stop stopColor="#29444c" />
            <stop offset="1" stopColor="#121623" />
          </radialGradient>
          <linearGradient id={`${id}-sunbeam`} x2="0.8" y2="1">
            <stop stopColor="#ffce84" stopOpacity=".12" />
            <stop offset="1" stopColor="#ffd18e" stopOpacity=".88" />
          </linearGradient>
        </defs>
        <rect width="720" height="1280" fill={`url(#${id}-room)`} />
        <Sky fade={0.6} />
        <g transform="translate(358 633)" fill="none">
          <path d="M -247 -63 A 248 248 0 0 1 245 -68" stroke="#9ebfc2" strokeDasharray="2 8" opacity=".6" />
          <path d="M -273 231 H 274 M 0 -27 V 234" stroke="#9ebfc2" strokeDasharray="4 8" opacity=".55" />
          <path d="M -251 216 L 0 -79 L 251 216 Z" fill="#16212d" stroke="#b2c6c5" strokeWidth="2.5" />
          {Array.from({ length: 9 }, (_, step) => {
            const y = -46 + step * 29;
            const half = 26 + step * 24.6;
            return <line key={step} x1={-half} y1={y} x2={half} y2={y} stroke="#809b9d" opacity=".33" />;
          })}
          <path d="M -41 214 L -13 142 H 14 L 42 214 Z" fill="#0c131f" stroke="#889e9d" strokeWidth="1.7" />
          <g opacity={settle} stroke="#d7d9c4">
            <polyline points={constellation.map(([x, y]) => `${x},${y}`).join(" ")}
              opacity=".54" strokeWidth="1.4" />
            {constellation.map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#f7dfab" />)}
          </g>
        </g>
        <g opacity={beam}>
          <path d={`M ${sunX - 12} ${sunY} L ${sunX + 16} ${sunY} L 358 808 Z`}
            fill={`url(#${id}-sunbeam)`} />
          <path d={`M ${sunX} ${sunY} L 358 808`}
            stroke="#ffdf9e" strokeWidth="2.2" strokeDasharray="6 6" />
          {[0, 1, 2, 3].map((point) => {
            const distance = (t * 2.4 + point / 4) % 1;
            return <circle key={point} cx={sunX + (358 - sunX) * distance}
              cy={sunY + (808 - sunY) * distance} r="3.5" fill="#fff2c5" />;
          })}
          <circle cx="358" cy="808" r="11" fill="none" stroke="#f6dda9" strokeWidth="2" />
        </g>
        <circle cx={sunX} cy={sunY} r="22" fill="#ffd48d" opacity={0.33 + 0.61 * beam} />
        <circle cx={sunX} cy={sunY} r="30" fill="none" stroke="#e4b980" opacity=".55" />
      </Canvas>
      <Interactive.Div name="Hypothesis title"
        style={{ position: "absolute", top: 155, left: 57, right: 56, color: "#f4e9ca",
          fontFamily: "Georgia, serif", fontSize: 59, lineHeight: 1, letterSpacing: -1.6 }}>
        «Máy tính»<br />thiên văn?
      </Interactive.Div>
      <Interactive.Div name="Illustration label"
        style={{ position: "absolute", top: 878, left: 112, right: 112, textAlign: "center",
          color: "#efc997", fontFamily: "Arial, sans-serif", fontSize: 21, letterSpacing: 2 }}>
        MINH HỌA GIẢ THUYẾT
      </Interactive.Div>
    </>
  );
}

export function Dawn() {
  const t = useProgress();
  return (
    <>
      <Desert closing />
      <Interactive.Div name="Closing title"
        style={{ position: "absolute", top: 208, left: 58, color: "#fff0d3",
          fontFamily: "Georgia, serif", fontSize: 67, letterSpacing: -1.8, lineHeight: 1,
          opacity: ramp(t, 0.17, 0.49) }}>
        Dư âm<br />của đá
      </Interactive.Div>
    </>
  );
}
