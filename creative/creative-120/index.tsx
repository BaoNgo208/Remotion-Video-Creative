import {useEffect, useState} from "react";
import {
  AbsoluteFill, Audio, Composition, Interactive, Sequence, Track,
  registerRoot, staticFile, useCurrentFrame, useDelayRender, useVideoConfig,
} from "remotion";
import narration from "../../public/creative-120/narration.json";
import captions from "./captions.json";
import {Dawn, Surf, Heat} from "./scenes";
import {Eye, Falling, Lantern, Earth} from "./night";

const CaptionLayer = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  const [fontGate] = useState(() => delayRender("Loading Vietnamese Arial"));

  useEffect(() => {
    document.fonts.load('700 31px "Creative Arial"', narration.narration.normalize("NFC"))
      .then((faces) => {
        if (faces.length !== 1) {
          throw new Error("Arial Bold is required for the Vietnamese subtitles.");
        }
        continueRender(fontGate);
      })
      .catch(cancelRender);
  }, [fontGate, continueRender, cancelRender]);

  const caption = captions.find(({at, end}) =>
    frame >= Math.round(at * fps) && frame < Math.round(end * fps));

  return (
    <>
      <style>{`@font-face {
        font-family: "Creative Arial";
        src: local("Arial Bold"), local("Arial-BoldMT");
        font-weight: 700;
        font-display: block;
      }`}</style>
      {frame < 73 ? (
        <Interactive.Div name="Fiction label" style={{
          position: "absolute", top: 117, left: 65, color: "#e7f3e9",
          font: '700 20px "Creative Arial", Arial, sans-serif',
          letterSpacing: "0.22em", borderLeft: "2px solid #dca77c", paddingLeft: 14,
        }}>GIẢ TƯỞNG</Interactive.Div>
      ) : null}
      {caption ? (
        <div lang="vi" style={{
          position: "absolute", left: 54, right: 86, bottom: 202,
          textAlign: "center", whiteSpace: "pre-line",
          font: '700 31px / 1.25 "Creative Arial", Arial, sans-serif',
          color: "#fffff0", letterSpacing: "0.005em",
        }}>
          <span style={{
            background: "#080d14ed", boxShadow: "0 0 0 1px #cad9d426",
            padding: "5px 12px", borderRadius: 4, boxDecorationBreak: "clone",
          }}>{caption.text.normalize("NFC")}</span>
        </div>
      ) : null}
    </>
  );
};

const Film = () => (
  <AbsoluteFill style={{backgroundColor: "#070e17"}}>
    <Track name="Illustrated shots">
      <Sequence name="The empty dawn" from={0} durationInFrames={171}><Dawn /></Sequence>
      <Sequence name="The shoreline" from={171} durationInFrames={100}><Surf /></Sequence>
      <Sequence name="The burnt horizon" from={271} durationInFrames={150}><Heat /></Sequence>
      <Sequence name="The witness" from={421} durationInFrames={143}><Eye /></Sequence>
      <Sequence name="The fall" from={564} durationInFrames={148}><Falling /></Sequence>
      <Sequence name="The swinging lantern" from={712} durationInFrames={190}><Lantern /></Sequence>
      <Sequence name="The lone Earth" from={902}><Earth /></Sequence>
    </Track>
    <CaptionLayer />
    <Audio name="VieNeu narration" src={staticFile("creative-120/narration.wav")} volume={1.0} />
    <Audio name="Shore, pulse and vacuum" src={staticFile("creative-120/soundscape.wav")} volume={0.15} />
  </AbsoluteFill>
);

const Root = () => (
  <Composition
    id="creative-120"
    component={Film}
    width={720}
    height={1280}
    fps={narration.fps}
    durationInFrames={narration.duration_frames}
  />
);

registerRoot(Root);
