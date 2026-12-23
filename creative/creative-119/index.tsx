import { useEffect, useState } from "react"; 
import { 
  AbsoluteFill, Audio, Composition, Sequence, registerRoot, staticFile, 
  useCurrentFrame, useDelayRender, 
} from "remotion"; 
import narration from "../../public/creative-119/narration.json"; 
import { FalconRelief, NileHorizon, ramp, Stairway, StoneChamber, Village } from "./art"; 
import captions from "./captions.json"; 
 
const titleFirst = "Kim T\u1ef1 Th\u00e1p"; 
const titleSecond = "Kh\u00f4ng Ph\u1ea3i \u0110\u1ec3 Ch\u00f4n Ng\u01b0\u1eddi"; 
const vietnameseFont = "Creative119 Arial"; 
 
let fontsReady: Promise<void> | undefined; 
const loadFonts = () => { 
  fontsReady ??= new FontFace(vietnameseFont, 'local("Arial Bold"), local("Arial-BoldMT")', { weight: "700" }) 
    .load() 
    .then((face) => { document.fonts.add(face); }); 
  return fontsReady; 
}; 
 
const OpeningTitle = () => { 
  const frame = useCurrentFrame(); 
  const fade = 1 - ramp(frame, 92, 125); 
  const arrival = ramp(frame, 0, 28); 
 
  return ( 
    <div lang="vi" style={{ 
      position: "absolute", top: 166, left: 57, right: 64, 
      fontFamily: vietnameseFont, fontWeight: 700, color: "#fff0ce", 
      opacity: fade, translate: "0 " + (1 - arrival) * 18 + "px", 
      textShadow: "0 3px 14px #442635", 
    }}> 
      <div style={{ width: 78 * arrival, height: 3, background: "#f7be76", marginBottom: 21 }} /> 
      <div style={{ fontSize: 69, lineHeight: 1.16 }}>{titleFirst}</div> 
      <div style={{ fontSize: 39, lineHeight: 1.36, color: "#ffda99" }}>{titleSecond}</div> 
    </div> 
  ); 
}; 
 
// Phrase timing is estimated from PCM pauses and the cadence of the supplied script. 
const Subtitles = () => { 
  const frame = useCurrentFrame(); 
  const cue = captions.find(({ startFrame, endFrame }) => frame >= startFrame && frame < endFrame); 
  if (!cue) return null; 
 
  return ( 
    <div lang="vi" style={{ 
      position: "absolute", bottom: 184, left: 54, right: 85, 
      display: "flex", justifyContent: "center", alignItems: "flex-end", 
      fontFamily: vietnameseFont, fontSize: 34, fontWeight: 700, lineHeight: 1.29, 
      textAlign: "center", color: "#fff2d7", 
    }}> 
      <span style={{ 
        padding: "9px 19px 11px", background: "rgba(18, 20, 35, 0.92)", 
        borderBottom: "2px solid #dca36b", borderRadius: 5, textWrap: "balance", 
      }}> 
        {cue.text} 
      </span> 
    </div> 
  ); 
}; 
 
const PyramidStory = () => { 
  const { delayRender, continueRender, cancelRender } = useDelayRender(); 
  const [fontHandle] = useState(() => delayRender("Load local Vietnamese font")); 
  useEffect(() => { 
    loadFonts().then(() => continueRender(fontHandle)).catch(cancelRender); 
  }, [cancelRender, continueRender, fontHandle]); 
 
  return ( 
    <AbsoluteFill style={{ background: "#111d35" }}> 
      <Audio src={staticFile("creative-119/narration.wav")} volume={1.0} /> 
      <Sequence from={0} durationInFrames={190} name="Nile village"> 
        <Village /> 
        <OpeningTitle /> 
      </Sequence> 
      <Sequence from={190} durationInFrames={247} name="Falcon relief"> 
        <FalconRelief />
      </Sequence> 
      <Sequence from={437} durationInFrames={170} name="Stairway of light"> 
        <Stairway /> 
      </Sequence> 
      <Sequence from={607} durationInFrames={450} name="Stone cutaway"> 
        <StoneChamber /> 
      </Sequence> 
      <Sequence from={1057} durationInFrames={narration.duration_frames - 1057} name="Nile at dusk"> 
        <NileHorizon /> 
      </Sequence> 
      <Subtitles /> 
    </AbsoluteFill> 
  ); 
}; 
 
const Root = () => ( 
  <Composition 
    id="creative-119" 
    component={PyramidStory} 
    width={720} 
    height={1280} 
    fps={narration.fps} 
    durationInFrames={narration.duration_frames} 
  /> 
); 
 
registerRoot(Root);
