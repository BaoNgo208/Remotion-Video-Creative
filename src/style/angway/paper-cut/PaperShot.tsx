import React from "react";
import { useCurrentFrame } from "remotion";
import { Shot, type ShotProps } from "../core";
import { Caption, type Line } from "./Caption";
import { Grain } from "./paper";
import type { Variant } from "./variants/types";

/**
 * One paper-cut shot: cut-paper setting, museum-drawn people, paper caption.
 * Laid out for 720 x 1280.
 */
export const PaperShot: React.FC<
  ShotProps & { variant: Variant; lines?: readonly Line[] }
> = ({ variant, backdrop, foreground, lines = [], ...shot }) => {
  const frame = useCurrentFrame();
  return (
    <Shot
      {...shot}
      base={variant.base}
      stageStyle={{ filter: "drop-shadow(5px 7px 6px rgba(20,12,30,0.35))" }}
      backdrop={(p, f) => (
        <>
          <Grain />
          {backdrop(p, f)}
        </>
      )}
      foreground={(p, f) => (
        <>
          {foreground?.(p, f)}
          <Caption frame={frame} lines={lines} variant={variant} />
        </>
      )}
    />
  );
};
