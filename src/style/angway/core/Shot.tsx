import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import {
  bakePerformance,
  CharacterStage,
  projector,
  type Projector,
  type StageCamera,
} from "../../../characters/human";
import type { Actor } from "../../museum";

export type Layer = (p: Projector, frame: number) => React.ReactNode;

/** What a shot needs whatever its style looks like. */
export type ShotProps = {
  camera: StageCamera | ((frame: number) => StageCamera);
  /** Fixed while the shot is mounted. Leave out for a shot of objects. */
  cast?: readonly Actor[];
  /** SVG behind the characters. */
  backdrop: Layer;
  /** SVG in front of the characters, under the captions. */
  foreground?: Layer;
};

/**
 * Third-person shot: backdrop, engine characters, foreground. A style wraps
 * this and supplies its own colours, finish and captions.
 */
export const Shot: React.FC<
  ShotProps & {
    base: string;
    /** CSS for the character layer, e.g. a drop shadow. */
    stageStyle?: React.CSSProperties;
  }
> = ({ camera, cast = [], backdrop, foreground, base, stageStyle }) => {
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
      <svg {...box} style={{ position: "absolute" }}>
        {backdrop(p, frame)}
      </svg>
      {cast.length > 0 && (
        <AbsoluteFill style={stageStyle}>
          <CharacterStage
            camera={view}
            characters={cast.map((actor, i) => ({
              look: actor.look,
              held: actor.held,
              worn: actor.worn,
              proportions: actor.performance.proportions,
              pose: baked[i][Math.max(0, Math.min(frame, baked[i].length - 1))],
            }))}
            reflectionOpacity={0}
            shadowOpacity={0.3}
          />
        </AbsoluteFill>
      )}
      <svg {...box} style={{ position: "absolute" }}>
        {foreground?.(p, frame)}
      </svg>
    </AbsoluteFill>
  );
};
