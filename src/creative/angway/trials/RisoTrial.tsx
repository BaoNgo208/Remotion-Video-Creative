import React from "react";
import { AbsoluteFill } from "remotion";
import { halftone } from "./draw";

// Risograph: three inks on uncoated paper. Every other colour is an overprint
// or a dot tint, and the pink plate sits a little out of register.
const PAPER = "#f6efdf";
const PINK = "#ff5a6e";
const BLUE = "#2b4fa8";
const YELLOW = "#ffd23f";
const SLIP = "translate(4 -3)";

const clamp = (v: number) => Math.max(0, Math.min(1, v));

const sky = halftone([0, 0, 720, 900], 14, (_, y) => 6.4 * clamp(1 - y / 820));
const floor = halftone(
  [0, 940, 720, 340],
  14,
  (_, y) => 7.4 * clamp((y - 900) / 260),
);
const skin = halftone([200, 280, 320, 560], 9, () => 1.9);
const shirt = halftone(
  [120, 520, 480, 460],
  11,
  (x, y) => 5.4 * clamp((x - 330) / 260 + (y - 640) / 700),
);
const scales = halftone(
  [80, 640, 560, 180],
  12,
  (_, y) => 5.6 * clamp((790 - y) / 120),
);
const rays = halftone(
  [120, 170, 480, 480],
  13,
  (x, y) => 5 * clamp((Math.hypot(x - 360, y - 400) - 60) / 130),
);

const BODY =
  "M360 540C300 540 262 552 226 574C160 612 128 720 122 960H598C592 720 560 612 494 574C458 552 420 540 360 540Z";
const FISH =
  "M96 742C150 664 300 636 430 672C486 688 528 706 556 724C584 694 616 672 648 668C634 706 634 742 652 784C616 780 582 764 554 744C520 776 460 806 380 812C260 820 150 796 96 742Z";
const FACE =
  "M286 372C286 330 434 330 434 372V436C434 492 398 520 360 520C322 520 286 492 286 436Z";

/** Four fingers wrapped up over the fish from below. */
const Hand: React.FC<{ x: number; y: number; flip?: boolean }> = ({
  x,
  y,
  flip,
}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    {["#f6efdf", "url(#skin)"].map((fill) => (
      <path
        key={fill}
        d="M-46 44C-50 14 -46 -22 -42 -34A11 11 0 0 1 -20 -32L-19 -42A11 11 0 0 1 3 -42L4 -38A11 11 0 0 1 26 -36L27 -26A10 10 0 0 1 47 -22C48 6 44 28 36 48Z"
        fill={fill}
      />
    ))}
    {[-20, 3.5, 26.5].map((v, i) => (
      <path
        key={v}
        d={`M${v} ${[-30, -36, -24][i]}V${[4, 4, 6][i]}`}
        stroke={PINK}
        strokeWidth={3}
        strokeLinecap="round"
      />
    ))}
  </g>
);

export const RisoTrial: React.FC = () => (
  <AbsoluteFill style={{ background: PAPER }}>
    <svg viewBox="0 0 720 1280">
      <defs>
        <pattern id="skin" width={9} height={9} patternUnits="userSpaceOnUse">
          <circle cx={2.2} cy={2.2} r={1.9} fill={PINK} opacity={0.75} />
          <circle cx={6.7} cy={6.7} r={1.9} fill={PINK} opacity={0.75} />
        </pattern>
        <clipPath id="r-body">
          <path d={BODY} />
        </clipPath>
        <clipPath id="r-fish">
          <path d={FISH} />
        </clipPath>
        <clipPath id="r-face">
          <path d={`${FACE}M328 490H392V570H328Z`} />
        </clipPath>
        <clipPath id="r-hat">
          <circle cx={360} cy={400} r={186} />
        </clipPath>
      </defs>

      <path d={sky} fill={BLUE} />

      {/* Stalls */}
      <g style={{ mixBlendMode: "multiply" }}>
        <path d="M0 470H176V940H0ZM548 430H720V940H548Z" fill={BLUE} />
        <path
          d="M0 420H196V470A24 24 0 0 1 147 470A24 24 0 0 1 98 470A24 24 0 0 1 49 470A24 24 0 0 1 0 470Z"
          fill={PINK}
          transform={SLIP}
        />
        <path
          d="M528 380H724V430A24 24 0 0 1 675 430A24 24 0 0 1 626 430A24 24 0 0 1 577 430A24 24 0 0 1 528 430Z"
          fill={PINK}
          transform={SLIP}
        />
      </g>
      {[
        [40, 560],
        [120, 560],
        [610, 530],
        [680, 530],
      ].map(([x, y]) => (
        <g key={`${x}`}>
          <path d={`M${x} 470V${y}`} stroke={PAPER} strokeWidth={3} />
          <circle cx={x} cy={y} r={20} fill={YELLOW} />
        </g>
      ))}
      <path
        d="M0 96Q360 190 720 80"
        fill="none"
        stroke={BLUE}
        strokeWidth={4}
      />
      {[80, 220, 360, 500, 640].map((x, i) => {
        const y = [115, 138, 141, 126, 98][i];
        return (
          <g key={x}>
            <circle cx={x} cy={y + 34} r={28} fill={YELLOW} />
            <path d={`M${x - 11} ${y}h22v14h-22z`} fill={BLUE} />
          </g>
        );
      })}

      {/* Conical hat hanging on her back, seen as a disc */}
      <circle cx={360} cy={400} r={186} fill={YELLOW} />
      <g clipPath="url(#r-hat)" style={{ mixBlendMode: "multiply" }}>
        <path d={rays} fill={PINK} transform={SLIP} />
      </g>
      {[186, 158, 130].map((r) => (
        <circle
          key={r}
          cx={360}
          cy={400}
          r={r}
          fill="none"
          stroke={BLUE}
          strokeWidth={3}
        />
      ))}

      {/* Hair behind, neck, body */}
      <path
        d="M254 400C250 280 470 280 466 400V500C466 530 440 536 420 530H300C280 536 254 530 254 500Z"
        fill={BLUE}
      />
      <path d={BODY} fill={PAPER} />
      <path d={BODY} fill={BLUE} />
      <path
        d="M304 546C316 598 404 598 416 546C400 540 320 540 304 546Z"
        fill={YELLOW}
      />
      <g clipPath="url(#r-face)">
        <path d={`${FACE}M328 490H392V570H328Z`} fill={PAPER} />
        <path d={skin} fill={PINK} opacity={0.75} />
        <path d="M328 512Q360 530 392 512V534Q360 548 328 530Z" fill={PINK} />
      </g>
      <path
        d="M276 414C272 318 330 308 366 312C424 310 450 346 444 414C432 388 420 372 404 360C372 382 318 386 292 380C284 390 280 400 276 414Z"
        fill={BLUE}
      />
      <g fill="none" stroke={BLUE} strokeWidth={5} strokeLinecap="round">
        <path d="M312 430Q325 416 338 430M382 430Q395 416 408 430" />
        <path d="M342 470Q360 486 378 470" stroke={PINK} />
        <path d="M358 440L354 453H361" strokeWidth={3} />
      </g>
      <g style={{ mixBlendMode: "multiply" }}>
        <circle cx={310} cy={455} r={14} fill={PINK} />
        <circle cx={410} cy={455} r={14} fill={PINK} />
      </g>

      {/* Sleeves run unbroken from the shoulder to the cuff */}
      <path
        d="M176 634C146 680 132 780 142 846C150 896 200 900 238 876L286 838L250 792L214 816C222 770 226 740 230 716Z"
        fill={BLUE}
      />
      <path
        d="M544 634C574 680 588 780 578 846C570 896 520 900 482 876L434 838L470 792L506 816C498 770 494 740 490 716Z"
        fill={BLUE}
      />

      {/* Apron and shading on the shirt */}
      <path d="M262 640H458L480 960H240Z" fill={YELLOW} />
      <path
        d="M270 640L300 556M450 640L420 556"
        stroke={YELLOW}
        strokeWidth={14}
      />
      <g clipPath="url(#r-body)" style={{ mixBlendMode: "multiply" }}>
        <path d={shirt} fill={PINK} transform={SLIP} />
      </g>

      {/* The catch, held across the chest */}
      <path d={FISH} fill={PAPER} />
      <g clipPath="url(#r-fish)">
        <path d={scales} fill={BLUE} />
        <path
          d="M556 724C584 694 616 672 660 660V790C616 780 582 764 554 744Z"
          fill={PINK}
        />
        <path d="M200 650Q240 740 196 820H60V640Z" fill={PINK} />
      </g>
      <path
        d="M300 654C340 612 410 616 446 672C400 660 350 652 300 654Z"
        fill={PINK}
      />
      <path
        d="M206 664Q244 740 204 806"
        fill="none"
        stroke={BLUE}
        strokeWidth={5}
      />
      <circle cx={158} cy={724} r={15} fill={PAPER} />
      <circle cx={158} cy={724} r={8} fill={BLUE} />
      <path
        d="M100 746Q124 756 142 752"
        fill="none"
        stroke={BLUE}
        strokeWidth={4}
        strokeLinecap="round"
      />

      <Hand x={276} y={790} />
      <Hand x={444} y={794} flip />
      <path d="M226 836L262 800L300 838L254 880Z" fill={YELLOW} />
      <path d="M494 836L458 800L420 838L466 880Z" fill={YELLOW} />

      {/* Counter */}
      <path d="M0 940H720V1280H0Z" fill={PINK} />
      <path d="M0 940H720V962H0Z" fill={YELLOW} />
      <path d={floor} fill={BLUE} style={{ mixBlendMode: "multiply" }} />
      {[30, 98, 556, 628].map((x, i) => (
        <g
          key={x}
          transform={`translate(${x} ${906 - (i % 2) * 8}) rotate(${i * 13 - 14} 28 20)`}
        >
          <path d="M0 0H56V46H0Z" fill={PAPER} />
          <path
            d="M56 0L70 -12H16L0 0Z"
            fill={PAPER}
            stroke={BLUE}
            strokeWidth={3}
          />
          <path d="M0 0H56V46H0Z" fill="none" stroke={BLUE} strokeWidth={3} />
        </g>
      ))}

      <g transform="rotate(-2 360 1100)">
        <path d="M66 1046H654V1158H66Z" fill={YELLOW} />
        <text
          x={360}
          y={1118}
          textAnchor="middle"
          fontFamily="'Segoe UI Black', 'Segoe UI', sans-serif"
          fontWeight={900}
          fontSize={44}
          fill={BLUE}
        >
          4 giờ sáng ở chợ cá.
        </text>
      </g>
    </svg>
  </AbsoluteFill>
);
