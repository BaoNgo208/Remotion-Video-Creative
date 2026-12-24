import React from "react";
import { DARK } from "../Shadow";

const SCALLOPS = Array.from(
  { length: 12 },
  (_, i) => `Q${i * 60 + 30} 214 ${i * 60 + 60} 170`,
).join("");

/** Receding layers, each closer to the shadow colour. */
export const FarTown: React.FC = () => (
  <>
    <path
      d="M0 640L90 590L170 640V600L260 550L350 610V640L440 584L530 636V596L620 540L720 600V1020H0Z"
      fill="#e8645f"
    />
    <path
      d="M0 700L60 660L150 706H230V676L300 640L370 690V720H470V680L560 636L650 690H720V1020H0Z"
      fill="#a8386a"
      opacity={0.85}
    />
    {[
      [330, 800, 0.5],
      [372, 806, 0.46],
      [500, 800, 0.5],
      [312, 812, 0.4],
    ].map(([x, y, s]) => (
      <path
        key={x}
        transform={`translate(${x} ${y}) scale(${s})`}
        d="M0 -60L56 -10H22C60 10 60 90 66 420H-66C-60 90 -60 10 -22 -10H-56Z"
        fill="#6a2462"
      />
    ))}
  </>
);

/** Awning, posts and the lamp with its glow. */
export const Stall: React.FC = () => (
  <>
    <defs>
      <radialGradient id="backlit-lamp">
        <stop offset="0" stopColor="#fff3c4" />
        <stop offset="0.12" stopColor="#ffdf8c" stopOpacity={0.85} />
        <stop offset="0.45" stopColor="#ffb25a" stopOpacity={0.35} />
        <stop offset="1" stopColor="#ff9a4d" stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={392} cy={330} r={430} fill="url(#backlit-lamp)" />
    <path d={`M0 0V170${SCALLOPS}V0Z`} fill={DARK} />
    <path
      d={`M0 170${SCALLOPS}`}
      fill="none"
      stroke="#ffb765"
      strokeWidth={3}
    />
    <path d="M22 170H40V1014H22ZM704 170H720V1014H704Z" fill={DARK} />
    <path d="M392 190V286" stroke={DARK} strokeWidth={5} />
    <path d="M392 276L440 318H344Z" fill={DARK} />
    <path d="M368 318a24 24 0 0 0 48 0z" fill="#fff6d6" />
  </>
);

/** Tub of ice. Wrap it in <Shadow>. */
export const IceTub: React.FC = () => (
  <path
    strokeWidth={0}
    d="M292 916L312 890L328 908L346 884L364 912L372 916L360 1014H296L284 916Z"
  />
);

/** Two fish on a string; the string is held at (391, 636). */
export const CATCH = {
  string: "M391 636L380 676M391 636L402 680",
  fish: [
    "M380 672C398 692 398 722 384 744L394 764Q380 760 378 758Q374 762 362 764L373 744C360 720 362 692 380 672Z",
    "M404 676C420 694 420 718 408 736L418 752Q406 750 404 748Q400 752 390 752L399 736C390 716 390 694 404 676Z",
  ],
} as const;
