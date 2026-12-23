import {
  AbsoluteFill,
  Composition,
  Img,
  registerRoot,
  Sequence,
  staticFile,
  Track,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import meta from "../../public/creative-139/narration.json";
import edit from "./visual-plan.json";
import pages from "./captions.json";
import { Coast } from "./coast";
import { Theatre } from "./theatre";
import { Projection } from "./projection";
import { Layers } from "./layers";
import { Letter } from "./letter";
import { defs, ink, cream } from "./prints";

const captions: Caption[] = pages;
const sans = 'Arial, "Microsoft YaHei", sans-serif';
const Subtitles = () => {
  const { fps } = useVideoConfig();
  const now = Math.round((useCurrentFrame() * 1000) / fps);
  const page = captions.find((c) => c.startMs <= now && now < c.endMs);
  return (
    <div
      lang="vi"
      style={{
        position: "absolute",
        top: 925,
        left: 44,
        width: 608,
        height: 130,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {page && (
        <div
          style={{
            fontFamily: sans,
            fontSize: 35,
            lineHeight: "48px",
            fontWeight: 700,
            whiteSpace: "pre",
            textAlign: "center",
            color: "#fffaf0",
            backgroundColor: "rgba(9,20,35,0.94)",
            padding: "11px 19px",
            borderRadius: 14,
          }}
        >
          {page.text.trim()}
        </div>
      )}
    </div>
  );
};

const notes: Record<string, string> = {
  name: "Nguồn gốc tên gọi chưa được kiểm chứng",
  age: "Giới hạn độ tuổi chưa được kiểm chứng",
  sands: "Giả thuyết chưa được kiểm chứng",
  book: "Câu chuyện chưa được kiểm chứng",
  cameo: "Chân dung nhân vật tưởng tượng",
  loom: "Minh họa ẩn dụ về ký ức",
  film: "So sánh mang tính minh họa",
  chairs: "Thí nghiệm chưa được kiểm chứng",
  marks: "Thí nghiệm chưa được kiểm chứng",
  quill: "Cơ chế chưa được kiểm chứng",
  union: "Giới hạn độ tuổi chưa được kiểm chứng",
  home: "Lời kể không thay thế tư vấn y khoa",
  tea: "Lời kể không thay thế tư vấn y khoa",
  cord: "Lời kể không thay thế tư vấn y khoa",
};
const artists = [
  Coast,
  Coast,
  Coast,
  Theatre,
  Theatre,
  Projection,
  Projection,
  Projection,
  Layers,
  Layers,
  Letter,
  Letter,
];
const Print = ({ id, scene, length }: { id: string; scene: number; length: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const Art = artists[scene];
  return (
    <>
      <svg viewBox="0 0 720 1280" width="720" height="1280" xmlns="http://www.w3.org/2000/svg">
        {defs}
        <Art id={id} p={frame / (length - 1)} t={frame / fps} />
      </svg>
      {notes[id] && (
        <div
          lang="vi"
          style={{
            position: "absolute",
            left: 54,
            top: 105,
            padding: "9px 14px",
            borderLeft: "4px solid #f3bb62",
            fontFamily: sans,
            fontSize: 23,
            lineHeight: "32px",
            color: cream,
            background: "#0c192ce8",
          }}
        >
          {notes[id]}
        </div>
      )}
    </>
  );
};
const Postcard = () => (
  <AbsoluteFill style={{ backgroundColor: ink }}>
    <Track name="Bưu ảnh">
      {edit.scenes.flatMap((scene, index) =>
        scene.shots.map((shot) => {
          const length = shot.end_frame - shot.start_frame;
          return (
            <Sequence
              key={shot.id}
              name={scene.id + " · " + shot.focal_subject}
              from={shot.start_frame}
              durationInFrames={length}
            >
              <Print id={shot.id} scene={index} length={length} />
            </Sequence>
          );
        }),
      )}
    </Track>
    <Img
      src={staticFile("creative-139/ink.png")}
      style={{ position: "absolute", width: "100%", height: "100%", opacity: 0.55 }}
    />
    <Subtitles />
    <Audio name="VieNeu" src={staticFile("creative-139/narration.wav")} volume={1.0} />
    <Audio name="Tide Waltz" src={staticFile("creative-139/tide-waltz.wav")} volume={0.115} />
  </AbsoluteFill>
);
const Root = () => (
  <Composition
    id="creative-139"
    component={Postcard}
    width={720}
    height={1280}
    fps={meta.fps}
    durationInFrames={meta.duration_frames}
  />
);
registerRoot(Root);
