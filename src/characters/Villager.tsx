import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { idlePose, progress, walkPose } from "../animation/motion";
import type { Scene } from "../storyboard/schema";

export function Villager({
  scene,
}: {
  scene: Extract<Scene, { type: "character" }>;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { motion, fromX, toX = fromX, outfit = "#A05034" } = scene.character;
  const walking = motion === "walk";
  const { bob, stride } = walking
    ? walkPose(frame / fps)
    : idlePose(frame / fps);
  const x = walking
    ? fromX + (toX - fromX) * progress(frame, scene.durationInFrames)
    : fromX;

  return (
    <Interactive.Svg
      name="Villager"
      width={144}
      height={184}
      viewBox="0 0 144 184"
      style={{
        position: "absolute",
        left: `${x * 100}%`,
        top: 748,
        translate: "-50% 0",
        scale: toX < fromX && walking ? "-1 1" : undefined,
      }}
    >
      <ellipse cx="72" cy="174" rx="43" ry="8" fill="#2D3428" opacity=".38" />
      <g transform={`translate(0 ${bob})`}>
        <g transform={`rotate(${stride} 63 121)`}>
          <path
            d="M59 119L59 161L69 165"
            fill="none"
            stroke="#2F3832"
            strokeWidth="13"
            strokeLinecap="round"
          />
        </g>
        <g transform={`rotate(${-stride} 80 121)`}>
          <path
            d="M80 119L81 162L91 166"
            fill="none"
            stroke="#41483C"
            strokeWidth="14"
            strokeLinecap="round"
          />
        </g>
        <path d="M49 75Q68 65 94 79L104 132Q71 144 40 130Z" fill={outfit} />
        <path
          d="M70 77L79 135M47 114L94 112"
          fill="none"
          stroke="#F2D194"
          strokeWidth="4"
          opacity=".72"
        />
        <g transform={`rotate(${stride * 0.65} 85 86)`}>
          <path
            d="M85 86Q99 98 101 120"
            fill="none"
            stroke={outfit}
            strokeWidth="15"
            strokeLinecap="round"
          />
          <circle cx="101" cy="123" r="7" fill="#C79062" />
        </g>
        <path
          d="M56 47Q74 33 94 50L94 65Q84 81 69 75Q55 69 56 47Z"
          fill="#D5A171"
        />
        <path d="M43 53L73 18Q83 15 91 26L112 53Q77 65 43 53Z" fill="#E5BF80" />
        <path
          d="M43 53Q76 58 110 53M72 22L57 52M82 22L98 53"
          fill="none"
          stroke="#A57C4F"
          strokeWidth="2"
        />
        <circle cx="90" cy="61" r="2" fill="#403629" />
      </g>
    </Interactive.Svg>
  );
}
