import {AbsoluteFill, Audio, Composition, Img, Sequence, interpolate, registerRoot, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import plan from "./visual-plan.json";
import captions from "./captions.json";
import motion from "./motion.json";

type Layer = (typeof motion)[number]["layers"][number];

// Samples are four frames apart, with a shortened final interval.
const Plate = ({layer, frame, last}: {layer: Layer; frame: number; last: number}) => {
  const {keys, name, width, height} = layer;
  const i = Math.min(Math.floor(frame / 4), keys.length - 1);
  const a = keys[i];
  const b = keys[i + 1] ?? a;
  const t = (frame - i * 4) / Math.max(1, Math.min(4, last - i * 4));
  const [x, y, scale, angle, opacity] = a.map((v, j) => v + (b[j] - v) * t);
  return <Img src={staticFile(`creative-131/${name}.png`)} style={{
    position: "absolute", width, height, left: x - width / 2, top: y - height / 2,
    transform: `rotate(${angle}deg) scale(${scale})`, opacity,
  }} />;
};

const Chapter = ({index}: {index: number}) => {
  const local = useCurrentFrame();
  const {start_frame, end_frame} = plan.scenes[index];
  const last = end_frame - start_frame - 1;
  const f = Math.min(last, local);
  const {title, layers} = motion[index];
  const reveal = index === 0 ? 1 : interpolate(f, [0, 10], [0, 1], {extrapolateRight: "clamp"});
  const heading = index === 9 ? (f < last * 0.45 ? "Địa tâm" : "Nhật tâm") : title;
  const titleOpacity = Math.min(1, index === 0 ? 1 : Math.max(0,(f-4)/6), index === motion.length-1 ? 1 : (last-f)/7);
  return <AbsoluteFill style={{opacity: reveal}}>
    {layers.map((layer, k) => <Plate key={k} layer={layer} frame={f} last={last} />)}
    <AbsoluteFill style={{background: "linear-gradient(#061226dc, #06122666 19%, transparent 30%, transparent 65%, #041024 90%)"}} />
    <div style={{position:"absolute", opacity:titleOpacity, top: 112, width:"100%", textAlign:"center", color:"#ffefce",
      fontFamily:'"Times New Roman", serif', fontSize: heading.length > 17 ? 58 : 65,
      lineHeight:1.11, fontWeight:700, textShadow:"0 2px 9px #081122"}}>
      {heading.split("|").map(line => <div key={line}>{line}</div>)}
    </div>
  </AbsoluteFill>;
};

const Subtitles = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = frame * 1000 / fps;
  const caption = captions.find(c => ms >= c.startMs && ms < c.endMs);
  return <div style={{position:"absolute", top:951, height:124, left:44, right:64,
    display:"flex", justifyContent:"center", alignItems:"center", background:"#041020ed",
    borderRadius:18, textAlign:"center", whiteSpace:"pre", fontFamily:"Arial, sans-serif",
    fontSize:34, lineHeight:"46px", fontWeight:700, color:"#fffaf0"}}>{caption?.text}</div>;
};

export const Meridian = () => <AbsoluteFill style={{background:"#07142b"}}>
  <Audio src={staticFile("creative-131/narration.wav")} volume={1.0} />
  <Audio src={staticFile("creative-131/meridian.wav")} volume={0.115} />
  {plan.scenes.map(({id, start_frame, end_frame}, index) =>
    <Sequence key={id} name={id} from={start_frame}
      durationInFrames={Math.min(plan.duration_frames, end_frame + 10) - start_frame}>
      <Chapter index={index} />
    </Sequence>)}
  <Subtitles />
</AbsoluteFill>;

const Root = () => <Composition id="creative-131" component={Meridian}
  durationInFrames={plan.duration_frames} fps={30} width={720} height={1280} />;

registerRoot(Root);
