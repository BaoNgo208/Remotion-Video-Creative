import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import {
  bakePerformance,
  CharacterStage,
  CURATOR,
  projector,
  VISITOR,
} from "../../characters/human";
import { MuseumBackdrop, MuseumForeground } from "./Museum";
import { cameraAt, curator, visitor } from "./performance";

export const MuseumVisit: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  // The full performance is solved once and then only looked up.
  const cast = useMemo(
    () => ({
      visitor: bakePerformance(visitor),
      curator: bakePerformance(curator),
    }),
    [],
  );
  const now = Math.min(frame, durationInFrames - 1);
  const camera = cameraAt(now);
  const p = projector(camera, width, height);
  return (
    <AbsoluteFill style={{ backgroundColor: "#4a2f3b" }}>
      <MuseumBackdrop p={p} />
      <CharacterStage
        camera={camera}
        characters={[
          {
            look: VISITOR,
            proportions: visitor.proportions,
            pose: cast.visitor[now],
          },
          {
            look: CURATOR,
            proportions: curator.proportions,
            pose: cast.curator[now],
          },
        ]}
      />
      <MuseumForeground p={p} frame={now} />
    </AbsoluteFill>
  );
};
