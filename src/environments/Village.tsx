import { useId } from "react";
import { AbsoluteFill, Interactive } from "remotion";
import { CameraLayer } from "../camera/CameraLayer";
import type { Scene } from "../storyboard/schema";

type VillageScene = Extract<Scene, { type: "environment" | "character" }>;

const light = {
  dawn: {
    sky: "#A0AE9F",
    horizon: "#F6C38D",
    sun: "#FFE4AE",
    ridge: "#778D7D",
    field: "#6E7E57",
  },
  day: {
    sky: "#81A49F",
    horizon: "#E1D3A5",
    sun: "#FFF0C0",
    ridge: "#67877B",
    field: "#72895A",
  },
  dusk: {
    sky: "#676F78",
    horizon: "#E6A776",
    sun: "#FFD49A",
    ridge: "#64786D",
    field: "#546A52",
  },
};

function House({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-10 95H177L198 110H-27Z" fill="#746148" />
      <path d="M17 39H150V96H17Z" fill="#D9AC75" />
      <path d="M115 43H150V96H115Z" fill="#B6855E" />
      <path d="M59 61H88V96H59Z" fill="#584B39" />
      <path d="M28 58H47V74H28Z" fill="#806249" />
      <path d="M-8 47Q25 28 54 1Q91 20 145 10L176 48Z" fill="#874E38" />
      <path
        d="M-8 47Q25 28 54 1L70 8Q46 28 21 48ZM26 46Q51 27 76 10L91 13Q73 31 53 47ZM60 46Q78 32 96 14L112 15Q96 34 89 47ZM101 46Q116 26 118 15L132 13L131 47Z"
        fill="#AB6C44"
      />
      <path
        d="M-8 47H176"
        stroke="#593D30"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </g>
  );
}

function Bamboo({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M0 162Q-2 60 20 2M7 162Q38 50 63 20M-5 161Q-22 56-49 37"
        fill="none"
        stroke="#344F41"
        strokeWidth="5"
      />
      <path
        d="M10 45Q-8 23-33 25Q-16 52 10 45ZM14 38Q40 21 52 0Q27 5 14 38ZM29 78Q50 48 86 52Q66 77 29 78ZM-29 67Q-51 47-80 62Q-63 79-29 67ZM-13 108Q-41 81-66 86Q-49 110-13 108ZM22 113Q53 91 77 101Q49 124 22 113Z"
        fill="#41604A"
      />
    </g>
  );
}

const Artwork = ({
  name,
  children,
}: {
  name: string;
  children: React.ReactNode;
}) => (
  <Interactive.Svg name={name} width={720} height={1280} viewBox="0 0 720 1280">
    {children}
  </Interactive.Svg>
);

export function Village({
  scene,
  children,
}: {
  scene: VillageScene;
  children?: React.ReactNode;
}) {
  const gradient = useId();
  const palette = light[scene.setting];
  const { camera, durationInFrames: duration } = scene;
  return (
    <AbsoluteFill
      style={{ overflow: "hidden", backgroundColor: palette.field }}
    >
      <CameraLayer camera={camera} duration={duration} depth={0.12} bleed>
        <Artwork name="Sky and distant hills">
          <defs>
            <linearGradient id={gradient} x2="0" y2="1">
              <stop stopColor={palette.sky} />
              <stop offset="0.64" stopColor={palette.horizon} />
              <stop offset="1" stopColor={palette.field} />
            </linearGradient>
          </defs>
          <path d="M0 0H720V1280H0Z" fill={`url(#${gradient})`} />
          <circle cx="525" cy="488" r="84" fill={palette.sun} />
          <path
            d="M0 505Q90 469 202 517T384 531Q520 501 720 576V855H0Z"
            fill="#F7DBAA"
            opacity=".28"
          />
          <path
            d="M0 598Q95 495 179 597Q225 655 288 613Q349 567 409 615Q491 688 565 593Q632 531 720 606V1030H0Z"
            fill={palette.ridge}
          />
          <path
            d="M0 681Q91 609 182 660T370 679Q545 614 720 682V1080H0Z"
            fill="#789075"
          />
        </Artwork>
      </CameraLayer>
      <CameraLayer camera={camera} duration={duration} depth={0.56} bleed>
        <Artwork name="Fields and village">
          <path
            d="M0 789Q215 690 434 743T720 755V1280H0Z"
            fill={palette.field}
          />
          <path
            d="M0 869Q156 797 321 808T720 774M0 935Q160 853 321 856T720 810M0 1005Q178 903 326 911T720 860"
            fill="none"
            stroke="#C6B178"
            strokeWidth="3"
            opacity=".5"
          />
          <path
            d="M730 739Q546 803 388 824Q255 849 391 896Q531 954 183 1088L0 1155V1280H273Q606 1045 539 954Q514 909 423 876Q374 855 458 839Q634 800 730 751Z"
            fill="#BE9864"
          />
          <House x={105} y={719} scale={0.94} />
          <House x={255} y={702} scale={0.65} />
          <House x={465} y={722} scale={0.75} />
          <Bamboo x={66} y={667} scale={0.83} />
          <Bamboo x={643} y={652} scale={0.88} />
        </Artwork>
        {children}
      </CameraLayer>
      <CameraLayer camera={camera} duration={duration} bleed>
        <Artwork name="Foreground grasses">
          <path
            d="M0 1046Q115 984 196 1044Q97 1099 0 1146ZM720 965Q596 989 539 1113Q653 1051 720 1101V1280H498Q507 1120 558 1029Q633 948 720 938Z"
            fill="#46634D"
          />
          <path
            d="M0 1112Q134 1129 230 1280H0ZM720 1051Q595 1133 567 1280H720Z"
            fill="#344F43"
          />
          <Bamboo x={13} y={980} scale={1.15} />
          <Bamboo x={693} y={928} scale={1.4} />
        </Artwork>
      </CameraLayer>
      <AbsoluteFill
        style={{
          backgroundImage: "linear-gradient(transparent 57%, #17251d50)",
        }}
      />
    </AbsoluteFill>
  );
}
