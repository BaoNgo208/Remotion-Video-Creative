import type { Caption } from "@remotion/captions";
import previewCaptions from "./captions.json";

export const previewMs = 45_000;
export const assetFolder = "creative-115";

export type Narration = {
  file: string;
  cueTimes?: [startMs: number, endMs: number][];
};

export type VideoProps = {
  narration: Narration | null;
  showCaptions: boolean;
  audioMs?: number;
};

export function getTimeline({ narration, audioMs }: VideoProps) {
  const durationMs = audioMs ?? previewMs;
  const measurements = narration?.cueTimes;
  if (
    measurements &&
    (measurements.length !== previewCaptions.length ||
      measurements.some(([start, end], index) => {
        const previous = measurements[index - 1];
        return (
          !Number.isFinite(start) ||
          !Number.isFinite(end) ||
          start < (previous?.[1] ?? 0) ||
          end <= start ||
          end > durationMs
        );
      }))
  ) {
    throw new Error("Narration cues must cover all caption lines in order within the audio.");
  }

  const captions: Caption[] = previewCaptions.map((caption, index) => ({
    ...caption,
    startMs: measurements?.[index][0] ?? (caption.startMs * durationMs) / previewMs,
    endMs: measurements?.[index][1] ?? (caption.endMs * durationMs) / previewMs,
  }));

  return {
    captions,
    cutsMs: [0, ...[2, 4, 6, 9].map((index) => captions[index].startMs)],
  };
}
