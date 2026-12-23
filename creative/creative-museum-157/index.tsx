import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  registerRoot,
  Sequence,
  staticFile,
} from "remotion";
import { MuseumCaptions } from "../../src/style/museum";
import captions from "./captions.json";
import { SHOTS } from "./shots";

const Video: React.FC = () => (
  <AbsoluteFill>
    {SHOTS.map(({ from, to, view: View }) => (
      <Sequence key={from} from={from} durationInFrames={to - from}>
        <View />
      </Sequence>
    ))}
    <MuseumCaptions lines={captions} />
    <Audio src={staticFile("creative-museum-157/narration.wav")} volume={1} />
    <Audio src={staticFile("creative-museum-157/music.wav")} volume={0.16} />
  </AbsoluteFill>
);

registerRoot(() => (
  <Composition
    id="creative-museum-157"
    component={Video}
    width={720}
    height={1280}
    fps={30}
    durationInFrames={2996}
  />
));
