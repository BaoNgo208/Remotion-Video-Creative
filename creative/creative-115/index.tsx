import {
  Composition,
  registerRoot,
  staticFile,
  type CalculateMetadataFunction,
} from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { PyramidFilm } from "./PyramidFilm";
import { assetFolder, getTimeline, previewMs, type VideoProps } from "./timing";

const calculateMetadata: CalculateMetadataFunction<VideoProps> = async ({
  props,
}) => {
  if (!props.narration) {
    return { props: { ...props, audioMs: previewMs } };
  }

  const { file } = props.narration;
  if (typeof file !== "string" || !/^[a-zA-Z0-9_-]+\.(wav|mp3|m4a)$/i.test(file)) {
    throw new Error("Use an audio filename inside public/creative-115.");
  }

  const seconds = await getAudioDurationInSeconds(staticFile(`${assetFolder}/${file}`));
  if (!Number.isFinite(seconds) || seconds <= 0) {
    throw new Error("The narration must have a finite, positive duration.");
  }

  const resolvedProps = { ...props, audioMs: seconds * 1000 };
  const fps = 30;
  const { cutsMs } = getTimeline(resolvedProps);
  const durationInFrames = Math.ceil(seconds * fps);
  const cutFrames = cutsMs.map((ms) => Math.round((ms * fps) / 1000));
  if (cutFrames.some((cut, index) => cut >= (cutFrames[index + 1] ?? durationInFrames))) {
    throw new Error("Each scene needs at least one frame of narration.");
  }

  return { durationInFrames, props: resolvedProps };
};

function CreativeRoot() {
  return (
    <Composition
      id="creative-115"
      component={PyramidFilm}
      width={720}
      height={1280}
      fps={30}
      durationInFrames={1350}
      defaultProps={{ narration: null, showCaptions: true }}
      calculateMetadata={calculateMetadata}
    />
  );
}

registerRoot(CreativeRoot);
