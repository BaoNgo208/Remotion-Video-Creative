import React from "react";
import { AbsoluteFill, random } from "remotion";
import { shell } from "./draw";

// Vietnamese lacquer: black and cinnabar ground, eggshell inlay for whatever
// is white, silver leaf for fish, and an even gold line drawn last.
const BLACK = "#120b0a";
const LAKE = "#5e130f";
const RED = "#a8200f";
const GOLD = "#dba94a";
const SHELL = "#f1e4c8";
const AMBER = "#c27b35";
const SILVER = "#b9bcae";

const line = {
  fill: "none",
  stroke: GOLD,
  strokeWidth: 2.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const Inlay: React.FC<{
  id: string;
  d: string;
  box: readonly [number, number, number, number];
  step: number;
  fill?: string;
  ground?: string;
}> = ({ id, d, box, step, fill = SHELL, ground = "#3a1a10" }) => (
  <g>
    <clipPath id={`l-${id}`}>
      <path d={d} />
    </clipPath>
    <path d={d} fill={ground} />
    <path d={shell(box, step, id)} fill={fill} clipPath={`url(#l-${id})`} />
    <path d={d} {...line} />
  </g>
);

const Basket: React.FC<{ x: number; top: number; id: string }> = ({
  x,
  top,
  id,
}) => (
  <g transform={`translate(${x} 0)`}>
    <path d={`M0 ${top}L-66 800M0 ${top}L66 800M0 ${top}V812`} {...line} />
    {[-32, 26].map((v, i) => (
      <Inlay
        key={v}
        id={`${id}${i}`}
        d={`M${v - 12} 820C${v - 24} 780 ${v - 14} 750 ${v} 736L${v - 18} 706Q${v} 716 ${v + 6} 712Q${v + 14} 714 ${v + 26} 702L${v + 12} 738C${v + 24} 760 ${v + 24} 790 ${v + 14} 820Z`}
        box={[v - 34, 696, 76, 130]}
        step={9}
        fill={SILVER}
        ground="#4b4a44"
      />
    ))}
    <path
      d="M-74 802H74C70 858 48 900 32 910H-32C-48 900 -70 858 -74 802Z"
      fill={AMBER}
    />
    <path
      d="M-74 802H74C70 858 48 900 32 910H-32C-48 900 -70 858 -74 802Z"
      {...line}
    />
    <path
      d="M-72 822H72M-66 846H66M-57 870H57M-46 892H46"
      {...line}
      strokeWidth={1.8}
    />
    <path
      d="M-44 802Q-40 860 -20 910M-14 802V910M14 802V910M44 802Q40 860 20 910"
      {...line}
      strokeWidth={1.8}
    />
  </g>
);

export const LacquerTrial: React.FC = () => (
  <AbsoluteFill style={{ background: BLACK }}>
    <svg viewBox="0 0 720 1280">
      <defs>
        <linearGradient id="l-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d0807" />
          <stop offset="0.45" stopColor="#3d0f0c" />
          <stop offset="0.75" stopColor={LAKE} />
          <stop offset="1" stopColor="#1a0a08" />
        </linearGradient>
        <linearGradient id="l-shine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.2" stopColor="#ffe9c0" stopOpacity={0} />
          <stop offset="0.36" stopColor="#ffe9c0" stopOpacity={0.09} />
          <stop offset="0.5" stopColor="#ffe9c0" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect width={720} height={1280} fill="url(#l-ground)" />

      {/* Gold leaf laid in squares, worn at the edges */}
      {Array.from({ length: 126 }, (_, i) => {
        const x = (i % 14) * 52 - 4;
        const y = Math.floor(i / 14) * 52 + 150;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={51}
            height={51}
            fill={GOLD}
            opacity={0.03 + 0.17 * random(`leaf${i}`) ** 2}
          />
        );
      })}

      <Inlay
        id="moon"
        d="M566 130a84 84 0 1 0 0.1 0Z"
        box={[476, 124, 184, 184]}
        step={13}
      />

      {/* Stalls */}
      <path d="M-10 420L110 330L250 420ZM470 440L610 350L740 440Z" fill={RED} />
      <path
        d="M10 420H226V760H10ZM492 440H720V760H492Z"
        fill={BLACK}
        opacity={0.75}
      />
      <path d="M-10 420L110 330L250 420ZM470 440L610 350L740 440Z" {...line} />
      <path
        d="M110 330L60 420M110 330L160 420M110 330V420M610 350L560 440M610 350L660 440M610 350V440"
        {...line}
        strokeWidth={1.8}
      />
      <path
        d="M10 420V760M226 420V760M492 440V760M10 520H226M492 540H720"
        {...line}
        strokeWidth={1.8}
      />
      {[
        [60, 470],
        [176, 470],
        [548, 490],
        [668, 490],
      ].map(([x, y]) => (
        <g key={x}>
          <ellipse cx={x} cy={y} rx={19} ry={23} fill="#e0701f" />
          <ellipse cx={x} cy={y} rx={19} ry={23} {...line} />
          <path
            d={`M${x - 9} ${y - 20}V${y + 20}M${x} ${y - 23}V${y + 23}M${x + 9} ${y - 20}V${y + 20}`}
            {...line}
            strokeWidth={1.4}
          />
        </g>
      ))}

      {/* Wet ground */}
      <path d="M0 960Q360 930 720 960V1280H0Z" fill="#1a0a08" />
      {Array.from({ length: 9 }, (_, i) => {
        const x = 20 + ((i * 197) % 640);
        const y = 985 + (i % 5) * 14;
        return (
          <path
            key={i}
            d={`M${x} ${y}q26 -8 52 0t52 0`}
            {...line}
            strokeWidth={1.6}
            opacity={0.6}
          />
        );
      })}

      <Basket x={112} top={582} id="fa" />
      <Basket x={622} top={590} id="fb" />

      {/* Back arm */}
      <path
        d="M478 758C484 780 482 802 488 818C492 826 499 822 499 814C503 824 511 820 509 810C515 816 521 810 517 800C514 784 510 768 508 744Z"
        fill={AMBER}
      />
      <path
        d="M478 758C484 780 482 802 488 818C492 826 499 822 499 814C503 824 511 820 509 810C515 816 521 810 517 800C514 784 510 768 508 744M499 814L496 796M509 810L505 793"
        {...line}
        strokeWidth={2}
      />

      {/* Feet, then wide trousers */}
      <path
        d="M232 984L216 1002Q204 1014 188 1016Q184 1026 198 1027H276L286 992Z"
        fill={AMBER}
      />
      <path
        d="M232 984L216 1002Q204 1014 188 1016Q184 1026 198 1027H276L286 992"
        {...line}
        strokeWidth={2}
      />
      <path
        d="M452 980L450 1012Q446 1024 432 1026Q430 1034 442 1034L476 1028L512 1000L506 970Z"
        fill={AMBER}
      />
      <path
        d="M452 980L450 1012Q446 1024 432 1026Q430 1034 442 1034L476 1028L512 1000L506 970"
        {...line}
        strokeWidth={2}
      />
      <path
        d="M286 812C280 880 252 940 214 988Q256 1010 306 1004C340 950 362 910 374 872C390 920 412 964 440 1006Q490 1004 528 974C490 920 462 870 452 812Z"
        fill="#2a0d0b"
      />
      <path
        d="M286 812C280 880 252 940 214 988Q256 1010 306 1004C340 950 362 910 374 872C390 920 412 964 440 1006Q490 1004 528 974C490 920 462 870 452 812"
        {...line}
      />
      <path
        d="M314 850C304 910 284 956 262 1000M412 850C430 910 454 954 484 994"
        {...line}
        strokeWidth={1.6}
      />

      {/* Tunic with the back sleeve in the same shape */}
      <path
        d="M328 554C300 566 290 600 292 640C296 710 292 770 276 826Q364 852 458 826C444 780 440 730 442 690C450 716 462 740 474 764L514 742C486 690 474 640 460 598C450 570 430 560 410 552Q370 572 328 554Z"
        fill={RED}
      />
      <path
        d="M328 554C300 566 290 600 292 640C296 710 292 770 276 826Q364 852 458 826C444 780 440 730 442 690C450 716 462 740 474 764L514 742C486 690 474 640 460 598C450 570 430 560 410 552"
        {...line}
      />
      <path
        d="M442 690Q438 664 432 646M400 700Q396 770 408 834M346 720Q342 780 332 836"
        {...line}
        strokeWidth={1.6}
      />
      {[
        [330, 760],
        [372, 700],
        [420, 770],
        [376, 800],
        [424, 610],
        [478, 700],
        [400, 640],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`} fill={GOLD}>
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse
              key={r}
              cx={x}
              cy={y - 7}
              rx={3}
              ry={5}
              transform={`rotate(${r} ${x} ${y})`}
            />
          ))}
        </g>
      ))}

      {/* Head */}
      <path d="M340 512L342 556Q374 586 404 556L400 490Z" fill="#a8622a" />
      <path d="M342 520V556Q374 586 404 556V520" {...line} strokeWidth={2} />
      <path
        d="M306 420C304 436 304 446 300 454L286 474Q284 480 296 481L294 490L298 495L296 501C294 516 302 526 318 526C342 526 366 518 380 500L404 420Z"
        fill={AMBER}
      />
      <path
        d="M306 420C304 436 304 446 300 454L286 474Q284 480 296 481L294 490L298 495L296 501C294 516 302 526 318 526C342 526 366 518 380 500"
        {...line}
        strokeWidth={2}
      />
      <path
        d="M311 456Q322 449 333 457Q322 461 311 456M309 443Q322 435 336 442M298 495L311 493"
        stroke={BLACK}
        strokeWidth={2.6}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M360 416C356 450 366 470 364 490C366 506 384 516 404 512A28 28 0 1 0 436 470C444 450 446 430 444 416Z"
        fill={BLACK}
      />
      <path
        d="M360 416C356 450 366 470 364 490C366 506 384 516 404 512A28 28 0 1 0 436 470C444 450 446 430 444 416"
        {...line}
        strokeWidth={2}
      />
      <path
        d="M376 430C374 462 388 482 412 490M396 430C396 456 408 470 426 476M416 430C418 446 424 456 432 464"
        {...line}
        strokeWidth={1.5}
      />
      <Inlay
        id="hat"
        d="M376 316L506 418Q378 450 250 428Z"
        box={[244, 310, 268, 132]}
        step={12}
      />
      <path
        d="M356 334Q376 344 398 334M326 360Q378 380 430 358M294 390Q378 414 468 388"
        {...line}
        strokeWidth={1.8}
      />

      {/* Pole across the shoulder; the near sleeve and hand close over it */}
      <path
        d="M82 592Q370 520 652 602"
        fill="none"
        stroke="#6d3416"
        strokeWidth={15}
        strokeLinecap="round"
      />
      <path
        d="M82 585Q370 513 652 595M82 599Q370 527 652 609"
        {...line}
        strokeWidth={2}
      />
      <path
        d="M318 584C352 580 362 610 350 642C334 690 306 720 272 726C240 730 228 708 224 682L212 610L254 600L266 652C286 636 298 604 318 584Z"
        fill={RED}
      />
      <path
        d="M350 642C334 690 306 720 272 726C240 730 228 708 224 682L212 610L254 600L266 652C286 636 298 604 318 584"
        {...line}
      />
      <path
        d="M214 622Q236 626 257 612M274 706Q298 696 312 676"
        {...line}
        strokeWidth={1.8}
      />
      <path
        d="M212 608C206 590 206 566 212 552Q216 542 224 548Q228 538 236 545Q242 536 248 546Q257 542 258 554C262 574 260 590 254 602Q234 612 212 608Z"
        fill={AMBER}
      />
      <path
        d="M212 608C206 590 206 566 212 552Q216 542 224 548Q228 538 236 545Q242 536 248 546Q257 542 258 554C262 574 260 590 254 602M224 548V574M236 545V572M248 547V572"
        {...line}
        strokeWidth={2}
      />

      {/* Gold dust */}
      {Array.from({ length: 150 }, (_, i) => (
        <circle
          key={i}
          cx={random(`dx${i}`) * 720}
          cy={random(`dy${i}`) * 420}
          r={0.7 + random(`dr${i}`) * 1.5}
          fill={GOLD}
          opacity={0.75}
        />
      ))}
      <rect width={720} height={1280} fill="url(#l-shine)" />

      <path d="M40 1078H680V1180H40Z" fill={BLACK} />
      <path
        d="M40 1078H680V1180H40ZM49 1087H671V1171H49Z"
        {...line}
        strokeWidth={2}
      />
      <text
        x={360}
        y={1145}
        textAnchor="middle"
        fontFamily="Cambria, Georgia, serif"
        fontWeight={700}
        fontSize={44}
        fill={GOLD}
      >
        4 giờ sáng ở chợ cá.
      </text>
    </svg>
  </AbsoluteFill>
);
