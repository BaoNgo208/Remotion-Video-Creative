import { useEffect, useState } from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Composition,
  Interactive,
  interpolate,
  registerRoot,
  Sequence,
  staticFile,
  useCurrentFrame,
  useDelayRender,
  useVideoConfig,
} from "remotion";
import type { Caption } from "@remotion/captions";
import narration from "../../public/creative-121/narration.json";
import cueData from "./captions.json";
import musicGain from "./music-gain.json";
import { Canopy, House, Roots } from "./details";
import { Lake, Street } from "./plates";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const captions: Caption[] = cueData.map(({lines, startMs}, index) => ({
  text: lines.join("\n").normalize("NFC"),
  startMs,
  endMs: cueData[index+1]?.startMs ?? narration.duration_seconds * 1000,
  timestampMs: null,
  confidence: null,
}));

if (captions.map(({text}) => text.replace(/\s+/g, " ")).join(" ") !== narration.narration.normalize("NFC")) {
  throw new Error("Subtitle text must match the VieNeu script.");
}

function useVietnameseFonts() {
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  const [handle] = useState(() => delayRender("Load local Vietnamese type"));
  useEffect(() => {
    const regular = new FontFace("Hanoi Segoe", 'local("Segoe UI")', {weight: "400"});
    const bold = new FontFace("Hanoi Segoe", 'local("Segoe UI Bold")', {weight: "700"});
    Promise.all([regular.load(), bold.load()]).then(
      (fonts) => {
        fonts.forEach((font) => document.fonts.add(font));
        continueRender(handle);
      },
      (error: unknown) => cancelRender(error instanceof Error ? error : new Error(String(error))),
    );
  }, [cancelRender, continueRender, handle]);
}

function Intro() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <div style={{
    position: "absolute", top: 154, left: 57, right: 60, color: "#f6e5bd",
    opacity: interpolate(frame,[0,.43*fps,4.33*fps,5.13*fps],[0,1,1,0],clamp),
    translate: `0 ${interpolate(frame,[0,.8*fps],[17,0],clamp)}px`,
    textShadow: "0 3px 20px #182923",
  }}>
    <Interactive.Div name="Fiction label" style={{
      fontSize: 19, letterSpacing: 3.5, textTransform: "uppercase", fontWeight: 700,
      marginBottom: 19, color: "#f4d596",
    }}>Hồ Gươm · Giả tưởng</Interactive.Div>
    <Interactive.Div name="Main title" style={{
      fontSize: 74, letterSpacing: -2.9, fontWeight: 700, lineHeight: 1.03,
      marginLeft: -4,
    }}>Thung lũng<br/>thời gian</Interactive.Div>
    <Interactive.Div name="Title subtitle" style={{fontSize: 28, lineHeight: 1.35, marginTop: 15}}>
      Khi Hà Nội mất đi 100 năm
    </Interactive.Div>
  </div>;
}

function Subtitles() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame * 1000 / fps;
  const cue = captions.find(({startMs,endMs}) => startMs <= time && time < endMs);
  if (!cue) return null;
  return <div style={{
    position: "absolute", left: 42, right: 77, bottom: 218,
    display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
    color: "#fff8e7", fontSize: 34, fontWeight: 700, lineHeight: 1.21,
  }}>
    {cue.text.split("\n").map((line) => <span key={line} style={{
      display: "block", textAlign: "center", padding: "3px 14px 6px",
      backgroundColor: "rgba(15, 25, 22, 0.87)", borderRadius: 4,
      whiteSpace: "nowrap",
    }}>{line}</span>)}
  </div>;
}

function Veil() {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return <AbsoluteFill style={{
    background: "#d1bc8e",
    opacity: interpolate(frame,[0,6,durationInFrames-6,durationInFrames-1],[.23,0,0,.15],clamp),
    pointerEvents: "none",
  }}/>;
}

function FilmFinish() {
  return <AbsoluteFill style={{pointerEvents: "none"}}>
    <AbsoluteFill style={{
      backgroundImage: `url("${staticFile("creative-121/paper-grain.png")}")`,
      backgroundSize: "192px 192px", mixBlendMode: "soft-light", opacity: .38,
    }}/>
    <AbsoluteFill style={{
      background: "radial-gradient(ellipse at 48% 47%, transparent 39%, rgba(8,20,19,.25) 100%), linear-gradient(to bottom, rgba(15,26,23,.16), transparent 38%, transparent 74%, rgba(9,17,17,.30))",
    }}/>
  </AbsoluteFill>;
}

export function TimeValley() {
  useVietnameseFonts();
  const {fps,durationInFrames} = useVideoConfig();
  const firstLake = Math.round(9.62*fps);
  const wall = Math.round(13.48*fps);
  const house = Math.round(19.2*fps);
  const canopy = Math.round(27.72*fps);
  const night = Math.round(32.49*fps);
  return <AbsoluteFill lang="vi" style={{background: "#182924", fontFamily: '"Hanoi Segoe", "Segoe UI", sans-serif', overflow: "hidden"}}>
    <Sequence name="Empty street" durationInFrames={firstLake}>
      <Street/>
    </Sequence>
    <Sequence name="Lake in daylight" from={firstLake} durationInFrames={wall-firstLake}>
      <Lake/><Veil/>
    </Sequence>
    <Sequence name="Roots on the wall" from={wall} durationInFrames={house-wall}>
      <Roots/><Veil/>
    </Sequence>
    <Sequence name="The unkept house" from={house} durationInFrames={canopy-house}>
      <House/><Veil/>
    </Sequence>
    <Sequence name="Birds and a drop of water" from={canopy} durationInFrames={night-canopy}>
      <Canopy/><Veil/>
    </Sequence>
    <Sequence name="Hồ Gươm after dark" from={night} durationInFrames={durationInFrames-night}>
      <Lake night/>
    </Sequence>
    <FilmFinish/>
    <Sequence name="Opening titles" durationInFrames={Math.round(5.13*fps)}>
      <Intro/>
    </Sequence>
    <Sequence name="Vietnamese subtitles">
      <Subtitles/>
    </Sequence>
    <Audio name="VieNeu narration" src={staticFile("creative-121/narration.wav")} volume={1}/>
    <Audio name="Piano after the city" src={staticFile("creative-121/piano-after-the-city.wav")}
      volume={(frame) => musicGain[frame] ?? 0}/>
  </AbsoluteFill>;
}

const Root = () => <Composition id="creative-121" component={TimeValley}
  width={720} height={1280} fps={narration.fps} durationInFrames={narration.duration_frames}/>;

registerRoot(Root);
