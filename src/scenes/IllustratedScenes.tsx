import { AbsoluteFill, CanvasImage } from "remotion";
import { CameraLayer } from "../camera/CameraLayer";
import { Villager } from "../characters/Villager";
import { Village } from "../environments/Village";
import { SceneCopy, SceneFrame } from "../visuals/SceneFrame";
import type { SceneProps } from "./types";

export function EnvironmentScene({ scene, theme }: SceneProps<"environment">) {
  return (
    <SceneFrame scene={scene} theme={theme} art={<Village scene={scene} />}>
      <SceneCopy
        scene={scene}
        theme={theme}
        size={65}
        centered={scene.layout === "center"}
      />
    </SceneFrame>
  );
}

export function CharacterScene({ scene, theme }: SceneProps<"character">) {
  return (
    <SceneFrame
      scene={scene}
      theme={theme}
      art={
        <Village scene={scene}>
          <Villager scene={scene} />
        </Village>
      }
    >
      <SceneCopy
        scene={scene}
        theme={theme}
        size={62}
        centered={scene.layout === "center"}
      />
    </SceneFrame>
  );
}

export function ImageCinematicScene({
  scene,
  theme,
  resolveAsset,
}: SceneProps<"image-cinematic">) {
  return (
    <SceneFrame
      scene={scene}
      theme={theme}
      art={
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <CameraLayer
            camera={scene.camera}
            duration={scene.durationInFrames}
            bleed={scene.fit !== "contain"}
          >
            <CanvasImage
              name="Cinematic image"
              role="img"
              aria-label={scene.alt}
              src={resolveAsset(scene.assetId)}
              width={720}
              height={1280}
              fit={scene.fit ?? "cover"}
            />
          </CameraLayer>
        </AbsoluteFill>
      }
    >
      <SceneCopy
        scene={scene}
        theme={theme}
        centered={scene.layout === "center"}
      />
    </SceneFrame>
  );
}
