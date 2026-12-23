import {useEffect, useState} from 'react';
import {AbsoluteFill, Composition, Img, registerRoot, staticFile, Track, useCurrentFrame, useDelayRender, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import narration from '../../public/creative-124/narration.json';
import captions from './captions.json';
import {Atlas, Caravan, Desert, Exchange, Ideas, Sea} from './scenes';

const Captions = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const milliseconds = (frame * 1000) / fps;
  const cue = captions.find(({startMs, endMs}) => startMs <= milliseconds && milliseconds < endMs);
  if (!cue) return null;

  return (
    <div style={{position: 'absolute', bottom: 184, left: 40, right: 68, textAlign: 'center'}}>
      <div style={{
        display: 'inline-block', backgroundColor: '#14171a', border: '1px solid #e6cfa454',
        borderRadius: 7, color: '#fff5e3', padding: '9px 19px 11px',
        fontFamily: 'Arial, sans-serif', fontSize: 31, fontWeight: 700,
        lineHeight: 1.23, whiteSpace: 'pre-line',
      }}>{cue.text}</div>
    </div>
  );
};

const Film = () => {
  const {durationInFrames} = useVideoConfig();
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  const [fontHandle] = useState(() => delayRender('Loading locally installed Vietnamese fonts'));

  useEffect(() => {
    const probe = 'Tơ lụa • Đường • nghìn • Thương mại toàn cầu • Kết nối';
    Promise.all([
      document.fonts.load('700 31px Arial', probe),
      document.fonts.load('italic 70px "Times New Roman"', probe),
    ]).then(() => document.fonts.ready).then(() => continueRender(fontHandle)).catch(cancelRender);
  }, [fontHandle, continueRender, cancelRender]);

  return (
    <AbsoluteFill lang="vi" style={{backgroundColor: '#141a21', overflow: 'hidden'}}>
      <Track name="Minh họa">
        <Desert name="Sa mạc" from={0} durationInFrames={274} />
        <Sea name="Biển động" from={274} durationInFrames={152} />
        <Caravan name="Qua nội địa" from={426} durationInFrames={177} />
        <Exchange name="Hàng hóa và ánh sáng" from={603} durationInFrames={283} />
        <Ideas name="Ý tưởng lan xa" from={886} durationInFrames={242} />
        <Atlas name="Thế giới kết nối" from={1128} durationInFrames={durationInFrames - 1128} />
      </Track>
      <Img src={staticFile('creative-124/film-grain.png')} style={{
        position: 'absolute', width: '100%', height: '100%', opacity: 0.24,
        mixBlendMode: 'soft-light', pointerEvents: 'none',
      }} />
      <Captions />
      <Audio name="Lời kể VieNeu" src={staticFile("creative-124/narration.wav")} from={0} volume={1.0} />
      <Audio name="Nhạc nền Dòng tơ" src={staticFile('creative-124/dong-to.wav')} from={0} volume={0.14} />
    </AbsoluteFill>
  );
};

const Standalone = () => (
  <Composition
    id="creative-124"
    component={Film}
    durationInFrames={narration.duration_frames}
    fps={narration.fps}
    width={720}
    height={1280}
  />
);

registerRoot(Standalone);
