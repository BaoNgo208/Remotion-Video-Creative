import type {ReactNode} from "react";
import {useEffect} from "react";
import {
  AbsoluteFill, Composition, Html5Audio, Interactive, Sequence,
  registerRoot, staticFile, useCurrentFrame, useDelayRender, useVideoConfig,
} from "remotion";
import narration from "../../public/creative-130/narration.json";
import captions from "./captions.json";
import {
  AshStreet, Buried, Cargo, City, Collapse, Diagram, Dormant, Eruption, Fresco,
  Harbor, Layers, Markers, Monitor, Mosaic, Record, Ruins, Threshold, tween,
} from "./art";

const serif = "Constantia, 'Segoe UI', serif";
const sans = "'Segoe UI', sans-serif";
const cream = "#f8e3bc";
const fps = narration.fps;
const frameAt = (seconds: number) => Math.round(seconds * fps);

const FontGate = () => {
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  useEffect(() => {
    const handle = delayRender("Loading locally installed Vietnamese fonts");
    const glyphs = "Ầẩ ẵ ế ễ ệ ỡ ợ ử ự ỵ Đ Phun trào";
    Promise.all([
      document.fonts.load("700 60px Constantia", glyphs),
      document.fonts.load("600 32px Segoe UI", glyphs),
      document.fonts.ready,
    ]).then(() => continueRender(handle), cancelRender);
    return () => continueRender(handle);
  }, [cancelRender, continueRender, delayRender]);
  return null;
};

const CaptionLayer = () => {
  const frame = useCurrentFrame();
  const {fps: videoFps} = useVideoConfig();
  const time = frame * 1000 / videoFps;
  const cue = captions.find(({startMs, endMs}) => time >= startMs && time < endMs);
  if (!cue) return null;

  return (
    <div style={{position:"absolute", left:48, right:72, bottom:155, display:"flex", justifyContent:"center", pointerEvents:"none"}}>
      <div lang="vi" style={{
        borderRadius:9, background:"#171917f3", padding:"10px 23px 12px",
        color:"#fff5e6", fontFamily:sans, fontSize:30, fontWeight:600, lineHeight:1.26,
        whiteSpace:"pre-line", textAlign:"center", boxShadow:"0 4px 12px #14131045",
      }}>
        {cue.text}
      </div>
    </div>
  );
};

const Panel = ({
  from, to, name, children,
}: {from: number; to?: number; name: string; children: ReactNode}) => (
  <Sequence name={name} from={frameAt(from)} durationInFrames={(to === undefined ? narration.duration_frames : frameAt(to)) - frameAt(from)}>
    {children}
  </Sequence>
);

const Headline = ({
  label, children, darkText = false, compact = false,
}: {label?: string; children: ReactNode; darkText?: boolean; compact?: boolean}) => {
  const frame = useCurrentFrame();
  const color = darkText ? "#302821" : cream;
  return (
    <AbsoluteFill style={{pointerEvents:"none"}}>
      {!darkText && <div style={{position:"absolute", top:0, left:0, right:0, height:352, background:"linear-gradient(#1b1c1bc9, #1b1c1b58 64%, transparent)"}}/>}
      {darkText && <div style={{position:"absolute", top:0, left:0, right:0, height:320, background:"linear-gradient(#f0c99742, transparent)"}}/>}
      <div style={{position:"absolute", top:117, left:58, right:70, color, opacity:tween(frame,0,16,.72,1), translate:"0 "+tween(frame,0,20,12,0)+"px"}}>
        {label && <Interactive.Div name="Nhãn chương" style={{fontFamily:sans, fontWeight:700, fontSize:20, letterSpacing:3.6, textTransform:"uppercase", marginBottom:14, lineHeight:1.25}}>
          {label}
        </Interactive.Div>}
        <Interactive.Div name="Tiêu đề cảnh" style={{fontFamily:serif, fontWeight:700, fontSize:compact?49:61, lineHeight:1.12, letterSpacing:-1.6, whiteSpace:"pre-line"}}>
          {children}
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};

const FieldLabel = ({children, x, y}: {children: ReactNode; x:number; y:number}) => (
  <div style={{position:"absolute", left:x, top:y, maxWidth:260, padding:"8px 12px", borderLeft:"2px solid #e4bd8c", background:"#22211eed", color:cream, fontFamily:sans, fontWeight:600, fontSize:22, lineHeight:1.25}}>
    {children}
  </div>
);

const DiagramLabels = () => {
  const frame=useCurrentFrame();
  return <>
    <div style={{opacity:tween(frame,30,48,0,1)}}><FieldLabel x={366} y={382}>Cột khí và tro</FieldLabel></div>
    <div style={{opacity:tween(frame,88,105,0,1)}}><FieldLabel x={83} y={638}>Tro và đá bọt rơi</FieldLabel></div>
  </>;
};

const BurialTime = () => {
  const frame=useCurrentFrame();
  return (
    <div style={{position:"absolute", left:58, top:674, right:70, color:cream, opacity:tween(frame,43,66,0,1), translate:"0 "+tween(frame,43,73,9,0)+"px"}}>
      <div style={{fontFamily:sans, fontSize:21, fontWeight:700, letterSpacing:3, textTransform:"uppercase"}}>Dưới các lớp trầm tích</div>
      <div style={{fontFamily:serif, fontWeight:700, fontSize:76, lineHeight:1.16}}>Hơn 1.500 năm</div>
    </div>
  );
};

const ClosingQuestion = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <div style={{opacity:tween(frame,0,23,.42,1)*tween(frame,196,218,1,0)}}>
        <Headline label="Câu hỏi còn lại" compact>Thành phố nào đang đứng trước hiểm họa?</Headline>
      </div>
      <div style={{opacity:tween(frame,215,243,0,1)}}>
        <Headline label="Câu hỏi còn lại" compact>{"Ta có thể làm gì\nđể bảo vệ cộng đồng?"}</Headline>
      </div>
    </>
  );
};

const musicVolume = (frame: number) => {
  const seconds = frame / fps;
  const level = tween(seconds,40,45,.12,.105) + tween(seconds,87,91,0,.015);
  return level * tween(seconds,0,2.2,0,1) * tween(seconds,200.8,narration.duration_seconds,1,0);
};

const Pompeii = () => (
  <AbsoluteFill lang="vi" style={{background:"#252420"}}>
    <FontGate/>
    <Panel from={0} to={9.03} name="Mở đầu · Thành phố biến mất">
      <City/>
      <AbsoluteFill style={{pointerEvents:"none",background:"linear-gradient(#f5d2a057, transparent 31%)"}}/>
      <div style={{position:"absolute", top:122, left:55, right:63, color:"#382b24"}}>
        <Interactive.Div name="Thể loại" style={{fontFamily:sans, fontSize:21, fontWeight:700, letterSpacing:4, textTransform:"uppercase", lineHeight:1.3}}>Điều tra lịch sử</Interactive.Div>
        <Interactive.Div name="Pompeii" style={{fontFamily:serif, fontWeight:700, fontSize:102, lineHeight:1.03, letterSpacing:-4.5, marginTop:10}}>Pompeii</Interactive.Div>
        <Interactive.Div name="Câu hỏi mở đầu" style={{fontFamily:sans, fontWeight:700, fontSize:34, lineHeight:1.2, marginTop:12}}>Một thành phố biến mất thế nào?</Interactive.Div>
      </div>
    </Panel>
    <Panel from={9.03} to={16.91} name="Bức bích họa">
      <Fresco/><Headline label="Pompeii">Những bức tường biết kể chuyện</Headline>
    </Panel>
    <Panel from={16.91} to={25.76} name="Dưới chân Vesuvius">
      <City street/><Headline label="Năm 79 sau Công nguyên" darkText>{"Dưới chân\nVesuvius"}</Headline>
    </Panel>
    <Panel from={25.76} to={38.99} name="Cảng và đời sống">
      <Harbor/><Headline label="Vịnh Naples" darkText compact>Một ngày bên bờ Địa Trung Hải</Headline>
    </Panel>
    <Panel from={38.99} to={43.52} name="Dấu hiệu bất ổn">
      <Dormant/><Headline label="Manh mối địa chất">Ngọn núi thức giấc</Headline>
    </Panel>
    <Panel from={43.52} to={54.91} name="Cột phun trào">
      <Eruption/><Headline label="Vesuvius">Bầu trời đổi màu</Headline>
    </Panel>
    <Panel from={54.91} to={63.97} name="Mặt cắt vụ phun trào">
      <Diagram/><Headline label="Cơ chế phun trào">Phun trào Plinian</Headline><DiagramLabels/>
    </Panel>
    <Panel from={63.97} to={76.80} name="Tro trên đường phố">
      <AshStreet/><Headline label="Trên đường phố">Tro phủ mái nhà</Headline>
    </Panel>
    <Panel from={76.80} to={88.71} name="Cột phun sụp xuống">
      <Collapse/><Headline label="Cột phun sụp xuống" compact>Dòng khí và tro nóng</Headline>
    </Panel>
    <Panel from={88.71} to={103.79} name="Mảnh khảm dưới tro">
      <Mosaic/><Headline label="Những gì còn lại" darkText compact>Một khoảnh khắc bị chôn vùi</Headline>
    </Panel>
    <Panel from={103.79} to={119.99} name="Các lớp trầm tích">
      <Layers/><Headline label="Mặt cắt khảo cổ" darkText compact>Thành phố dưới các lớp tro</Headline>
    </Panel>
    <Panel from={119.99} to={128.31} name="Trở lại cảng">
      <Cargo/><Headline label="Trước khi phun trào" darkText>Những chuyến tàu</Headline>
    </Panel>
    <Panel from={128.31} to={134.49} name="Thành phố bị vùi lấp">
      <Buried/><BurialTime/>
    </Panel>
    <Panel from={134.49} to={141.70} name="Khai quật">
      <Ruins/><Headline label="Dấu vết được khai quật" compact>Pompeii trở lại ánh sáng</Headline>
    </Panel>
    <Panel from={141.70} to={156.53} name="Lời chứng">
      <Record/><Headline label="Ghi chép cổ" compact>Những lá thư của Pliny Trẻ</Headline>
    </Panel>
    <Panel from={156.53} to={165.11} name="Tưởng niệm">
      <Markers/><Headline label="Những người đã mất" compact>Con số vẫn chưa chắc chắn</Headline>
    </Panel>
    <Panel from={165.11} to={173.47} name="Chuẩn bị cho tương lai">
      <Monitor/><Headline label="Bài học hôm nay" compact>Theo dõi và chuẩn bị sơ tán</Headline>
    </Panel>
    <Panel from={173.47} to={189.96} name="Qua cánh cổng">
      <Threshold/><Headline label="Di tích Pompeii" compact>Thành phố sau thảm họa</Headline>
    </Panel>
    <Panel from={189.96} name="Kết · Câu hỏi cho khán giả">
      <Ruins closing/><ClosingQuestion/>
    </Panel>
    <CaptionLayer/>
    <Html5Audio name="Lời kể tiếng Việt · VieNeu" src={staticFile("creative-130/narration.wav")} volume={1}/>
    <Html5Audio name="Bên dưới lớp tro · Nhạc gốc" src={staticFile("creative-130/beneath-the-ash.wav")} volume={musicVolume}/>
  </AbsoluteFill>
);

const Root = () => (
  <Composition id="creative-130" component={Pompeii} width={720} height={1280} fps={fps} durationInFrames={narration.duration_frames}/>
);

registerRoot(Root);
