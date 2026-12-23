import { Interactive, useCurrentFrame } from "remotion";
import type { Scene } from "../storyboard/schema";

export function SceneSubtitles({
  cues,
}: {
  cues: NonNullable<Scene["subtitles"]>;
}) {
  const frame = useCurrentFrame();
  const cue = cues.find(({ from, to }) => frame >= from && frame < to);
  if (!cue) return null;

  return (
    <Interactive.Div
      name="Subtitle"
      style={{
        position: "absolute",
        bottom: 72,
        left: 64,
        right: 64,
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
        fontSize: 29,
        lineHeight: 1.24,
        color: "#fff",
        backgroundColor: "rgba(15,19,21,.94)",
        borderRadius: 18,
        padding: "14px 22px",
        textWrap: "balance",
        overflowWrap: "anywhere",
      }}
    >
      {cue.text}
    </Interactive.Div>
  );
}
