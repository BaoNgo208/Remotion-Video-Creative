import type { ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  Html5Audio,
  Interactive,
  Sequence,
  staticFile,
  Track,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Brain,
  BusRide,
  Cake,
  Hearing,
  Listener,
  Note,
  Photo,
  RainyRoom,
  Spark,
  Wave,
  ink,
  lavender,
  mint,
  orange,
  paper,
  yellow,
} from "./Illustrations";

const navy = "#14243e";
const purple = "#382d57";
const font = '"Segoe UI", Arial, sans-serif';
const display = '"Arial", "Segoe UI", sans-serif';
const chapters = [
  "Giai điệu quen",
  "Nhận ra âm thanh",
  "Gắn với trải nghiệm",
  "Âm nhạc trong não",
  "Nghe lại, nhớ lại",
  "Giai điệu của bạn",
];
const cuts = [9, 18, 29, 39, 50];

const reveal = (time: number, start = 0.1, duration = 0.65) =>
  interpolate(time, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

const useSeconds = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

const Stage = ({
  children,
  top = 440,
  height = 1120,
}: {
  children: ReactNode;
  top?: number;
  height?: number;
}) => (
  <svg
    viewBox="0 0 1080 1120"
    width={1080}
    height={height}
    style={{ position: "absolute", top, left: 0 }}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const Scene = ({
  index,
  background,
  foreground = ink,
  accent,
  title,
  caption,
  children,
  titleSize = 101,
}: {
  index: number;
  background: string;
  foreground?: string;
  accent: string;
  title: ReactNode;
  caption: ReactNode;
  children: ReactNode;
  titleSize?: number;
}) => {
  const time = useSeconds();
  const heading = reveal(time, index === 0 ? -0.6 : 0.06);
  const copy = reveal(time, 0.42);
  return (
    <AbsoluteFill
      lang="vi"
      style={{
        backgroundColor: background,
        color: foreground,
        fontFamily: font,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 84,
          top: 108,
          right: 84,
          display: "flex",
          alignItems: "center",
          gap: 21,
        }}
      >
        <span
          style={{
            color: accent,
            fontSize: 32,
            fontWeight: 850,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          style={{ width: 42, height: 3, background: accent, borderRadius: 3 }}
        />
        <span
          style={{
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 2.4,
            textTransform: "uppercase",
          }}
        >
          {chapters[index]}
        </span>
      </div>
      <Interactive.Div
        name="Tiêu đề"
        style={{
          position: "absolute",
          top: 204,
          left: 80,
          right: 76,
          zIndex: 1,
          opacity: heading,
          translate: `0px ${(1 - heading) * 38}px`,
          fontFamily: display,
          fontSize: titleSize,
          fontWeight: 800,
          lineHeight: 1.06,
          letterSpacing: -3.6,
        }}
      >
        {title}
      </Interactive.Div>
      {children}
      <Interactive.Div
        name="Lời giải thích"
        style={{
          position: "absolute",
          top: 1574,
          left: 84,
          right: 84,
          borderTop: `3px solid ${accent}`,
          paddingTop: 29,
          opacity: copy,
          translate: `0px ${(1 - copy) * 23}px`,
          fontSize: 47,
          lineHeight: 1.23,
          fontWeight: 520,
        }}
      >
        {caption}
      </Interactive.Div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 84,
          right: 84,
          bottom: 100,
          display: "flex",
          gap: 11,
        }}
      >
        {chapters.map((chapter, segment) => (
          <div
            key={chapter}
            style={{
              height: 6,
              flex: 1,
              borderRadius: 6,
              backgroundColor: segment === index ? accent : foreground,
              opacity: segment === index ? 1 : 0.2,
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Opening = () => {
  const time = useSeconds();
  return (
    <Scene
      index={0}
      background={paper}
      accent="#a83a24"
      titleSize={96}
      title={
        <>
          Vì sao âm nhạc
          <br />
          gợi lại <span style={{ color: "#a83a24" }}>ký ức?</span>
        </>
      }
      caption={
        <>
          Chỉ vài nốt quen, bạn đã có thể nhớ đến một khoảnh khắc từ nhiều năm
          trước.
        </>
      }
    >
      <Stage top={441}>
        <ellipse cx="540" cy="561" rx="406" ry="443" fill="#f7dfb2" />
        {[329, 367, 405].map((radius) => (
          <ellipse
            key={radius}
            cx="540"
            cy="561"
            rx={radius}
            ry={radius + 38}
            fill="none"
            stroke="#a36751"
            strokeOpacity=".38"
            strokeWidth="3"
          />
        ))}
        <Wave time={time} y={598} color="#a83a24" amplitude={83} />
        <Listener time={time} />
        <Note
          x={176}
          y={397 + Math.sin(time * 2) * 23}
          size={1.65}
          color="#a83a24"
        />
        <Note x={878} y={496 + Math.sin(time * 2 + 2) * 29} size={1.95} />
        <Spark x={841} y={287} size={1.5} color="#a83a24" />
        <Spark x={160} y={781} size={1.1} color="#a83a24" />
        <Spark x={926} y={778} size={0.75} color={ink} />
        <path
          d="M98 1010H982"
          stroke={ink}
          strokeWidth="5"
          strokeLinecap="round"
        />
      </Stage>
    </Scene>
  );
};

const Recognition = () => {
  const time = useSeconds();
  return (
    <Scene
      index={1}
      background={navy}
      foreground={paper}
      accent={mint}
      title={
        <>
          Não nhận ra
          <br />
          <span style={{ color: mint }}>giai điệu</span>
        </>
      }
      caption={
        <>
          Não xử lý cao độ, nhịp và những nốt nối tiếp nhau. Nhờ vậy, bạn có thể
          nhận ra bài hát quen.
        </>
      }
    >
      <Stage top={415}>
        <rect
          x="84"
          y="202"
          width="912"
          height="743"
          rx="54"
          fill="#1d3552"
          stroke="#537789"
          strokeWidth="3"
        />
        {[300, 420, 540, 660, 780].map((y) => (
          <path
            key={y}
            d={`M110 ${y}H970`}
            stroke="#668696"
            strokeOpacity=".38"
            strokeWidth="2"
          />
        ))}
        <Hearing time={time} />
        <path d="M145 900H935" stroke="#658491" strokeWidth="3" />
        <circle cx={145 + ((time * 185) % 790)} cy="900" r="9" fill={yellow} />
        <text
          x="540"
          y="1048"
          fill={mint}
          textAnchor="middle"
          fontSize="34"
          fontWeight="750"
          letterSpacing="5"
        >
          CAO ĐỘ · NHỊP · GIAI ĐIỆU
        </text>
      </Stage>
    </Scene>
  );
};

const Association = () => {
  const time = useSeconds();
  const entrance = reveal(time, 0.18, 1);
  return (
    <Scene
      index={2}
      background={orange}
      accent={ink}
      titleSize={95}
      title={
        <>
          Bài hát gắn với
          <br />
          một khoảnh khắc
        </>
      }
      caption={
        <>
          Khi nghe đi nghe lại bài hát ấy trên đường về, bạn có thể nhớ nó cùng
          khung cảnh và cảm xúc lúc đó.
        </>
      }
    >
      <Stage top={474}>
        <path
          d="M101 89C329 7 744 23 971 184S1004 754 810 936 292 1085 133 920"
          fill="none"
          stroke={ink}
          strokeOpacity=".33"
          strokeDasharray="8 15"
          strokeWidth="4"
        />
        <g
          transform={`translate(99 ${124 + (1 - entrance) * 82}) rotate(-2 441 373)`}
        >
          <rect x="15" y="24" width="882" height="715" rx="34" fill="#aa4e49" />
          <rect
            width="882"
            height="715"
            rx="34"
            fill={paper}
            stroke={ink}
            strokeWidth="5"
          />
          <g transform="translate(16 16)">
            <BusRide time={time} />
          </g>
          <text
            x="441"
            y="670"
            textAnchor="middle"
            fill={ink}
            fontSize="40"
            fontWeight="800"
          >
            Chuyến xe buýt sau giờ học
          </text>
        </g>
        <path
          d="M160 978Q464 895 909 981"
          fill="none"
          stroke={ink}
          strokeWidth="5"
          strokeDasharray="9 15"
        />
        <Note x={205} y={970 + Math.sin(time * 3) * 15} size={1.3} />
        <Spark x={890} y={963} size={1.5} color={paper} />
        <circle
          cx={231 + ((time * 104) % 598)}
          cy={955}
          r="10"
          fill={paper}
          stroke={ink}
          strokeWidth="4"
        />
      </Stage>
    </Scene>
  );
};

const Networks = () => {
  const time = useSeconds();
  return (
    <Scene
      index={3}
      background={mint}
      accent="#275746"
      titleSize={96}
      title={
        <>
          Khi não kết nối
          <br />
          nhạc và ký ức
        </>
      }
      caption={
        <>
          Khi nhạc gợi nhớ, nhiều vùng não tham gia xử lý âm thanh, cảm xúc và
          ký ức cá nhân.
        </>
      }
    >
      <Stage top={418}>
        <Brain time={time} />
        {[
          { x: 96, color: mint, label: "Âm thanh" },
          { x: 407, color: orange, label: "Cảm xúc" },
          { x: 718, color: yellow, label: "Ký ức" },
        ].map(({ x, color, label }, index) => (
          <g
            key={label}
            transform={`translate(${x} ${958 - 14 * reveal(time, 0.5 + index * 0.24)})`}
          >
            <rect
              width="265"
              height="74"
              rx="37"
              fill={paper}
              stroke={ink}
              strokeWidth="4"
            />
            <circle
              cx="40"
              cy="37"
              r="13"
              fill={color}
              stroke={ink}
              strokeWidth="4"
            />
            <text x="65" y="48" fontSize="32" fontWeight="750" fill={ink}>
              {label}
            </text>
          </g>
        ))}
      </Stage>
    </Scene>
  );
};

const Recall = () => {
  const time = useSeconds();
  const bus = reveal(time, 0.75, 0.95);
  const party = reveal(time, 2.35, 0.85);
  const rainy = reveal(time, 3.05, 0.85);
  return (
    <Scene
      index={4}
      background={purple}
      foreground={paper}
      accent={yellow}
      title={
        <>
          Nghe lại bài hát,
          <br />
          <span style={{ color: yellow }}>nhớ lại ngày ấy</span>
        </>
      }
      caption={
        <>
          Giai điệu quen là một tín hiệu gợi nhớ. Bạn có thể nhớ lại khung cảnh,
          con người và cả cảm xúc.
        </>
      }
    >
      <Stage top={438}>
        <path
          d="M-30 426C254 15 801 80 866 377S145 880 1029 1039"
          stroke={lavender}
          strokeWidth="5"
          strokeDasharray="13 17"
          strokeDashoffset={-time * 39}
          fill="none"
        />
        <Wave
          time={time}
          y={136}
          color={lavender}
          amplitude={54}
          left={170}
          width={753}
        />
        <g opacity={bus}>
          <Photo
            x={235}
            y={205 + (1 - bus) * 128}
            angle={-5 + (1 - bus) * 12}
            width={620}
            label="Chuyến xe hôm ấy"
          >
            <svg
              width="320"
              height="232"
              viewBox="0 0 850 605"
              preserveAspectRatio="none"
            >
              <BusRide time={time + 4} />
            </svg>
          </Photo>
        </g>
        <g opacity={party}>
          <Photo
            x={105}
            y={782 + (1 - party) * 90}
            angle={-9}
            width={363}
            label="Tiệc sinh nhật"
          >
            <Cake time={time} />
          </Photo>
        </g>
        <g opacity={rainy}>
          <Photo
            x={585}
            y={726 + (1 - rainy) * 100}
            angle={9}
            width={359}
            label="Một chiều mưa"
          >
            <RainyRoom time={time} />
          </Photo>
        </g>
        <Spark x={908} y={484} size={1.45} />
        <Note
          x={151}
          y={585 + 16 * Math.sin(time * 2)}
          size={1.55}
          color={mint}
        />
        <Spark x={514} y={961} size={1.25} color={lavender} />
      </Stage>
    </Scene>
  );
};

const Closing = ({ closingQuestion }: { closingQuestion: string }) => {
  const time = useSeconds();
  return (
    <Scene
      index={5}
      background={paper}
      accent="#a83a24"
      titleSize={89}
      title={
        <>
          Một bài hát,
          <br />
          <span style={{ color: "#a83a24" }}>nhiều ký ức</span>
        </>
      }
      caption={<span style={{ fontWeight: 750 }}>{closingQuestion}</span>}
    >
      <Stage top={427}>
        <circle cx="540" cy="565" r="390" fill="#f5dfb5" />
        <g transform={`rotate(${time * 17} 540 565)`}>
          <circle cx="540" cy="565" r="333" fill={ink} />
          {[132, 157, 181, 207, 231, 256, 280, 305].map((radius) => (
            <circle
              key={radius}
              cx="540"
              cy="565"
              r={radius}
              fill="none"
              stroke="#4b6577"
              strokeWidth="3"
            />
          ))}
          <path
            d="M297 370A313 313 0 0 1 503 254M777 766A313 313 0 0 1 571 877"
            fill="none"
            stroke={mint}
            strokeWidth="12"
            strokeLinecap="round"
          />
          <circle
            cx="540"
            cy="565"
            r="111"
            fill={orange}
            stroke={paper}
            strokeWidth="5"
          />
          <circle cx="540" cy="565" r="15" fill={ink} />
        </g>
        <path
          d="M873 225H946L936 489 832 603"
          fill="none"
          stroke={paper}
          strokeWidth="30"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M873 225H946L936 489 832 603"
          fill="none"
          stroke={ink}
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M853 574l-43 49"
          stroke={orange}
          strokeWidth="32"
          strokeLinecap="round"
        />
        <circle
          cx="946"
          cy="225"
          r="34"
          fill={mint}
          stroke={ink}
          strokeWidth="7"
        />
        <Note
          x={155}
          y={376 + 18 * Math.sin(time * 2)}
          size={1.8}
          color="#a83a24"
        />
        <Spark x={904} y={819} size={1.8} color="#a83a24" />
        <Spark x={194} y={846} size={1.2} color="#a83a24" />
        <Wave
          time={time}
          y={1056}
          color="#a83a24"
          amplitude={47}
          left={130}
          width={820}
        />
      </Stage>
    </Scene>
  );
};

const Wipes = () => {
  const time = useSeconds();
  const cut = cuts.find((point) => Math.abs(time - point) < 0.38);
  if (cut === undefined) return null;
  const travel = interpolate(time - cut, [-0.38, 0, 0.38], [-1440, 0, 1440], {
    easing: Easing.inOut(Easing.cubic),
  });
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <g transform={`translate(${travel} 0)`}>
        <path d="M-224 0H1140L1312 1920H-52Z" fill={ink} />
        <path
          d="M-173 0L-1 1920M1089 0L1261 1920"
          stroke={mint}
          strokeWidth="20"
        />
        <Wave
          time={time}
          y={960}
          color={yellow}
          amplitude={152}
          left={142}
          width={796}
        />
      </g>
    </svg>
  );
};

export const MusicAndMemory = ({
  closingQuestion,
}: {
  closingQuestion: string;
}) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: paper }}>
      <Track name="Cảnh minh họa">
        <Sequence name="Giai điệu quen" durationInFrames={9 * fps}>
          <Opening />
        </Sequence>
        <Sequence
          name="Nhận ra âm thanh"
          from={9 * fps}
          durationInFrames={9 * fps}
        >
          <Recognition />
        </Sequence>
        <Sequence
          name="Gắn với trải nghiệm"
          from={18 * fps}
          durationInFrames={11 * fps}
        >
          <Association />
        </Sequence>
        <Sequence
          name="Âm nhạc trong não"
          from={29 * fps}
          durationInFrames={10 * fps}
        >
          <Networks />
        </Sequence>
        <Sequence
          name="Nghe lại, nhớ lại"
          from={39 * fps}
          durationInFrames={11 * fps}
        >
          <Recall />
        </Sequence>
        <Sequence
          name="Giai điệu của bạn"
          from={50 * fps}
          durationInFrames={10 * fps}
        >
          <Closing closingQuestion={closingQuestion} />
        </Sequence>
      </Track>
      <Wipes />
      <Html5Audio src={staticFile("music-and-memory/familiar-motif.mp3")} />
    </AbsoluteFill>
  );
};
