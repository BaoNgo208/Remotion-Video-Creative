import { useMemo, type ReactNode } from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  type CalculateMetadataFunction,
} from "remotion";
import { dipOpacity } from "../animation/motion";
import { createAssetResolver } from "../assets/resolver";
import { SceneAudio } from "../audio/SceneAudio";
import { SceneRenderer } from "../scenes/registry";
import { parseStoryboard } from "../storyboard/schema";
import { buildTimeline } from "../storyboard/timeline";
import { SceneSubtitles } from "../subtitles/SceneSubtitles";
import { resolveTheme } from "../visuals/themes";

export type StoryboardVideoProps = { storyboard: unknown };

export const storyboardMetadata: CalculateMetadataFunction<
  StoryboardVideoProps
> = ({ props }) => {
  const storyboard = parseStoryboard(props.storyboard);
  return { durationInFrames: buildTimeline(storyboard).durationInFrames };
};

function SceneDip({
  duration,
  dipIn,
  dipOut,
  children,
}: {
  duration: number;
  dipIn: number;
  dipOut: number;
  children: ReactNode;
}) {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{ opacity: dipOpacity(frame, duration, dipIn, dipOut) }}
    >
      {children}
    </AbsoluteFill>
  );
}

export function StoryboardVideo({ storyboard: input }: StoryboardVideoProps) {
  const storyboard = useMemo(() => parseStoryboard(input), [input]);
  const { entries } = useMemo(() => buildTimeline(storyboard), [storyboard]);
  const resolveAsset = useMemo(
    () => createAssetResolver(storyboard.assets),
    [storyboard.assets],
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#101517", overflow: "hidden" }}>
      {entries.map(({ scene, from, dipIn, dipOut }) => (
        <Sequence
          key={scene.id}
          name={scene.title}
          from={from}
          durationInFrames={scene.durationInFrames}
        >
          <SceneDip
            duration={scene.durationInFrames}
            dipIn={dipIn}
            dipOut={dipOut}
          >
            <SceneRenderer
              scene={scene}
              theme={resolveTheme(storyboard.theme, scene.colors)}
              locale={storyboard.locale}
              resolveAsset={resolveAsset}
            />
            {scene.subtitles?.length ? (
              <SceneSubtitles cues={scene.subtitles} />
            ) : null}
          </SceneDip>
          <SceneAudio
            narration={scene.narration}
            duration={scene.durationInFrames}
            resolveAsset={resolveAsset}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}
