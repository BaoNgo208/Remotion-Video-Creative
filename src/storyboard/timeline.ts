import type { Storyboard } from "./schema";

export function buildTimeline({ scenes }: Storyboard) {
  let from = 0;
  const dipAfter = scenes.map((scene, index) => {
    const next = scenes[index + 1];
    if (!next || next.transition?.kind !== "dip") return 0;
    return Math.min(
      next.transition.frames ?? 10,
      Math.floor(scene.durationInFrames / 2),
      Math.floor(next.durationInFrames / 2),
    );
  });
  const entries = scenes.map((scene, index) => {
    const entry = {
      scene,
      from,
      dipIn: dipAfter[index - 1] ?? 0,
      dipOut: dipAfter[index],
    };
    from += scene.durationInFrames;
    return entry;
  });
  return { entries, durationInFrames: from };
}
