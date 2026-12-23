import { Html5Audio, Sequence } from "remotion";
import type { AssetResolver } from "../assets/resolver";
import type { Scene } from "../storyboard/schema";

export function SceneAudio({
  narration,
  duration,
  resolveAsset,
}: {
  narration: Scene["narration"];
  duration: number;
  resolveAsset: AssetResolver;
}) {
  if (!narration?.assetId) return null;
  const from = narration.from ?? 0;

  return (
    <Sequence
      name="Narration"
      from={from}
      durationInFrames={duration - from}
      layout="none"
    >
      <Html5Audio
        name="Voiceover"
        src={resolveAsset(narration.assetId)}
        volume={narration.volume ?? 1}
      />
    </Sequence>
  );
}
