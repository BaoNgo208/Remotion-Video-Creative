import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import {
  bakePerformance,
  CharacterStage,
  type Look,
  type Performance,
  type Projector,
  projector,
  type StageCamera,
  type StageCharacter,
} from "../../characters/human";
import { Air } from "./Atmosphere";

/** Same lens as museum-visit: tighten by moving closer, never by zooming. */
export const lens = (
  x: number,
  field: number,
  floor: number,
  y = 1.34,
): StageCamera => ({ x, y, field, floor, distance: field / 0.375 });

export type Actor = {
  performance: Performance;
  look: Look;
} & Pick<StageCharacter, "held" | "worn">;
type Layer = (p: Projector, frame: number) => React.ReactNode;

/**
 * One shot in the museum-visit style. Mount it inside a <Sequence>: frames are
 * local to the shot. The cast is fixed for as long as the shot is mounted.
 */
export const MuseumShot: React.FC<{
  camera: StageCamera | ((frame: number) => StageCamera);
  cast?: readonly Actor[];
  /** SVG behind the characters. */
  backdrop: Layer;
  /** SVG in front of the characters, under the vignette. */
  foreground?: Layer;
  base?: string;
  air?: Omit<React.ComponentProps<typeof Air>, "p" | "frame">;
  shadowOpacity?: number;
  reflectionOpacity?: number;
}> = ({
  camera,
  cast = [],
  backdrop,
  foreground,
  base = "#4a2f3b",
  air,
  shadowOpacity,
  reflectionOpacity,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const baked = useMemo(
    () => cast.map((actor) => bakePerformance(actor.performance)),
    // The stage builds its figures once, so the cast cannot change either.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  const view = typeof camera === "function" ? camera(frame) : camera;
  const p = projector(view, width, height);
  const box = {
    viewBox: `0 0 ${width} ${height}`,
    width: "100%",
    height: "100%",
  };
  return (
    <AbsoluteFill style={{ backgroundColor: base }}>
      <AbsoluteFill>
        <svg {...box}>{backdrop(p, frame)}</svg>
      </AbsoluteFill>
      {cast.length > 0 && (
        <CharacterStage
          camera={view}
          shadowOpacity={shadowOpacity}
          reflectionOpacity={reflectionOpacity}
          characters={cast.map((actor, i) => ({
            look: actor.look,
            held: actor.held,
            worn: actor.worn,
            proportions: actor.performance.proportions,
            pose: baked[i][Math.max(0, Math.min(frame, baked[i].length - 1))],
          }))}
        />
      )}
      <AbsoluteFill>
        <svg {...box}>
          {foreground?.(p, frame)}
          <Air p={p} frame={frame} {...air} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
