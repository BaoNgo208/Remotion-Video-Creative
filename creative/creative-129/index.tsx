import { useEffect, type ReactNode } from "react";
import {
  AbsoluteFill,
  Composition,
  Html5Audio,
  registerRoot,
  Sequence,
  staticFile,
  useCurrentFrame,
  useDelayRender,
  useVideoConfig,
} from "remotion";
import narration from "../../public/creative-129/narration.json";
import captions from "./captions.json";
import { clamp, Excavation, Fall, Flight, Plume, Remains, Section, Street, Table } from "./art";

const serif = '"Pompeii Display", "Times New Roman", serif';
const sans = '"Pompeii Caption", Arial, sans-serif';
const fonts = [
  ["Pompeii Display", 'local("Times New Roman Bold"), local("TimesNewRomanPS-BoldMT")'],
  ["Pompeii Caption", 'local("Arial Bold"), local("Arial-BoldMT")'],
] as const;
let fontRequest: Promise<unknown> | undefined;
const loadFonts = () => {
  fontRequest ??= Promise.all(fonts.map(async ([family, source]) => {
    const face = await new FontFace(family, source, { weight: "700" }).load();
    document.fonts.add(face);
  })).then(() => document.fonts.ready);
  return fontRequest;
};

const TypographyGate = () => {
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  useEffect(() => {
    const handle = delayRender("Vietnamese title and subtitle fonts");
    loadFonts().then(() => continueRender(handle)).catch(cancelRender);
  }, [delayRender, continueRender, cancelRender]);
  return null;
};

const Headlines = ({ eyebrow, lines, question, color = "#ffdeb5" }: {
  eyebrow?: string; lines: string[]; question?: boolean; color?: string;
}) => {
  const frame = useCurrentFrame();
  const reveal = clamp((frame + 3) / 19);
  return (
    <div style={{
      position: "absolute", top: question ? 166 : 112, left: 61, width: 546,
      color, opacity: reveal, translate: "0 " + (1 - reveal) * 13 + "px",
    }}>
      {eyebrow && (
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 23, letterSpacing: 3.15, paddingBottom: 17 }}>
          {eyebrow}
        </div>
      )}
      {lines.map((line) => (
        <div key={line} style={{
          fontFamily: serif, fontWeight: 700, fontSize: question ? 64 : 76,
          lineHeight: 1, letterSpacing: -1.8,
          textShadow: "0 3px 20px #221a21aa",
        }}>{line}</div>
      ))}
    </div>
  );
};

type Shot = {
  name: string;
  start: number;
  dissolve?: number;
  draw: (time: number) => ReactNode;
};

const shots: Shot[] = [
  { name: "Phố chợ Pompeii", start: 0, draw: (t) => <Street t={t} /> },
  { name: "Bữa ăn", start: 5.41, draw: (t) => <Table t={t} /> },
  { name: "Phố chợ tắt tiếng", start: 11.09, dissolve: .7, draw: (t) => <Street t={t} dusk /> },
  { name: "Cột phun Vesuvius", start: 20.82, draw: (t) => <Plume t={t} /> },
  { name: "Đường thoát", start: 27, draw: (t) => <Flight t={t} /> },
  { name: "Mặt đất rung chuyển", start: 32.63, draw: (t) => <Flight t={t} dark /> },
  { name: "Tro tràn vào phố", start: 41.06, dissolve: .8, draw: (t) => <Fall t={t} /> },
  { name: "Thành phố bị vùi lấp", start: 48.98, dissolve: 1.25, draw: (t) => <Fall t={t} bury /> },
  { name: "Bình gốm dưới lòng đất", start: 56.74, dissolve: 1.25, draw: (t) => <Section t={t} /> },
  { name: "Thành phố chìm khỏi tầm mắt", start: 66.72, dissolve: 1.15, draw: (t) => <Section t={t} surface /> },
  { name: "Hố khai quật", start: 78.15, dissolve: .95, draw: (t) => <Excavation t={t} /> },
  { name: "Ánh sáng trên tường", start: 88.23, dissolve: .65, draw: (t) => <Excavation t={t} reveal /> },
  { name: "Di vật và bích họa", start: 94.58, draw: (t) => <Remains t={t} close /> },
  { name: "Con phố còn lại", start: 105.18, dissolve: 1.2, draw: (t) => <Remains t={t} /> },
];

const ShotLayer = ({ shot }: { shot: Shot }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const opacity = shot.dissolve ? clamp(time / shot.dissolve) : 1;
  return <AbsoluteFill style={{ opacity }}>{shot.draw(time)}</AbsoluteFill>;
};

const Titles = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = (seconds: number) => Math.round(seconds * fps);
  return (
    <>
      <Sequence name="Tựa phim" durationInFrames={at(5.41)} layout="none">
        <Headlines eyebrow="POMPEII" lines={["Thành phố", "bị chôn vùi", "dưới biển đá"]} />
      </Sequence>
      <Sequence name="Dấu mốc Vesuvius" from={at(21.62)} durationInFrames={at(4.75)} layout="none">
        <Headlines eyebrow="NĂM 79 SAU CÔNG NGUYÊN" lines={["Vesuvius"]} />
      </Sequence>
      <Sequence name="Dưới lớp tro" from={at(67.72)} durationInFrames={at(5.3)} layout="none">
        <Headlines lines={["Dưới lớp tro"]} />
      </Sequence>
      <Sequence name="Câu hỏi cho khán giả" from={at(117.57)} durationInFrames={narration.duration_frames - at(117.57)} layout="none">
        <Headlines question lines={["Ta có thể", "bảo vệ thành phố", "của mình ra sao?"]} />
      </Sequence>
      <div aria-hidden="true" style={{
        position: "absolute", top: 73, left: 62, width: 75, height: 3, backgroundColor: "#efad83",
        opacity: frame < at(5.41) || frame >= at(117.57) ? .9 : 0,
      }} />
    </>
  );
};

const Subtitles = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = frame * 1000 / fps;
  const cue = captions.find(({ startMs, endMs }) => ms >= startMs && ms < endMs);
  if (!cue) return null;
  return (
    <div style={{
      position: "absolute", left: 62, bottom: 189, width: 518, minHeight: 111,
      display: "flex", alignItems: "center", padding: "10px 20px 10px 26px", boxSizing: "border-box",
      background: "#201a20f0", borderLeft: "4px solid #e9a77f",
      color: "#fff6e6", fontFamily: sans, fontSize: 34, fontWeight: 700, lineHeight: 1.16,
      whiteSpace: "pre-line", textWrap: "nowrap",
    }}>
      {cue.text}
    </div>
  );
};

export const MUSIC_VOLUME = .165;

export const Pompeii = () => {
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#28242b" }}>
      <TypographyGate />
      {shots.map((shot, index) => {
        const from = Math.round(shot.start * fps);
        const next = shots[index + 1];
        const until = next ? Math.round((next.start + (next.dissolve ?? 0)) * fps) : durationInFrames;
        return (
          <Sequence key={shot.name} name={shot.name} from={from} durationInFrames={until - from}>
            <ShotLayer shot={shot} />
          </Sequence>
        );
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #211a22bd 0%, #221a2238 28%, transparent 54%, #211a228f 100%)" }} />
      <Titles />
      <Subtitles />
      <Html5Audio name="Lời đọc VieNeu" src={staticFile("creative-129/narration.wav")} volume={1.0} />
      <Html5Audio name="Nhạc nền gốc" src={staticFile("creative-129/under-the-ash.wav")} volume={MUSIC_VOLUME} />
    </AbsoluteFill>
  );
};

const Root = () => (
  <Composition id="creative-129" component={Pompeii}
    durationInFrames={narration.duration_frames} fps={30} width={720} height={1280} />
);

registerRoot(Root);
