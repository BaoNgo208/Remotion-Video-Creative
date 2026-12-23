import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  Arrow,
  blend,
  Chain,
  clamp,
  CUT,
  Cutaway,
  CutawayCaptions,
  CutawayShot,
  drift,
  Drop,
  Gauge,
  Label,
  Lens,
  lerp,
  Pores,
  type Pt,
  ramp,
  scatter,
  SoftShadow,
  Surface,
  tangle,
  wave,
} from ".";

/** Three shots: cut the loaf open, look inside it, compare warm with cold. */
const FACE =
  "M92 912C70 912 62 890 66 860C68 838 72 826 62 806C44 770 66 716 130 696C190 676 268 676 322 698C382 722 398 772 380 808C370 828 374 842 376 862C380 892 370 912 348 912Z";
const SPOT: Pt = [240, 806];
const pores = scatter({
  seed: 7,
  count: 175,
  box: [84, 704, 360, 896],
  min: 2.4,
  max: 15,
  inside: (x, y) =>
    ((x - 222) / 150) ** 2 + ((y - 772) / 72) ** 2 < 1 ||
    (x > 88 && x < 354 && y > 770),
});

const Loaf: React.FC<{ open?: number }> = ({ open }) => (
  <g>
    <SoftShadow d="M70 900L340 926L650 850L690 838L640 800L300 860z" />
    <Cutaway
      face={FACE}
      center={[222, 798]}
      ground={890}
      depth={[252, -58]}
      skin={["#e39a45", "#c4702c", "#9a4d24", "#6d3420"]}
      rim="#b5632b"
      inside={["#fff3cf", "#ecc988"]}
      open={open}
      marks={[1, 2].map((i) => (
        <g key={i} transform={`translate(${i * 72} ${-i * 17})`}>
          <path
            d="M252 690Q306 676 372 738Q346 738 318 724Q276 700 252 690z"
            fill="#f3c987"
          />
          <path
            d="M252 690Q306 676 372 738Q316 694 252 690z"
            fill="#7d3c20"
            opacity=".75"
          />
        </g>
      ))}
    >
      <Pores spots={pores} dark="#c98f4c" light="#e2b46e" />
    </Cutaway>
  </g>
);

/** The inside of a fridge: ribbed wall, glass shelf, vegetable drawer. */
const Fridge: React.FC<{ food?: boolean }> = ({ food = true }) => (
  <g>
    {[-240, -80, 80, 240, 400, 560, 720, 880].map((x) => (
      <rect
        key={x}
        x={x}
        y="-400"
        width="80"
        height="1300"
        fill="#fff"
        opacity=".13"
      />
    ))}
    <Surface back={792} front={958} />
    <rect
      x="28"
      y="1010"
      width="664"
      height="330"
      rx="22"
      fill="#a9d0cd"
      stroke="#e9f7f3"
      strokeWidth="5"
    />
    <g opacity={food ? 0.5 : 0}>
      <circle cx="140" cy="1280" r="58" fill="#d9583a" />
      <circle cx="252" cy="1284" r="54" fill="#e98b3c" />
      <path
        d="M430 1338C400 1220 440 1180 480 1196C500 1160 560 1166 566 1204C616 1200 630 1250 600 1338z"
        fill="#5d9a5b"
      />
    </g>
  </g>
);

const CutOpen: React.FC = () => (
  <CutawayShot
    camera={(f) => ({
      x: lerp(322, 350, ramp(f, 0, 90)),
      y: lerp(850, 800, ramp(f, 0, 90)),
      zoom: lerp(0.94, 1.12, ramp(f, 0, 90)),
    })}
    overlay={(f) => (
      <g>
        <Arrow
          from={[300, 342]}
          to={[262, 575]}
          bend={26}
          draw={ramp(f, 66, 84)}
        />
        <Label at={[318, 316]} text="Ruột bánh" show={ramp(f, 60, 72)} />
      </g>
    )}
  >
    {(f) => (
      <g>
        <Fridge food={false} />
        <Loaf open={ramp(f, 18, 62)} />
      </g>
    )}
  </CutawayShot>
);

const CHAINS = Array.from({ length: 8 }, (_, i) => ({
  loose: tangle(i + 3, [130, 100 + i * 34, 590, 330 + i * 34], 84, 6.4),
  tidy: wave([172 + i * 54, 60], [172 + i * 54, 616], 84),
}));
const WATER: readonly Pt[] = [
  [226, 196],
  [452, 168],
  [334, 288],
  [506, 330],
  [214, 402],
  [398, 440],
  [300, 520],
  [486, 500],
];

const Hardening: React.FC = () => (
  <CutawayShot>
    {(f) => {
      const tidy = ramp(f, 34, 80);
      return (
        <g>
          <Fridge />
          <Loaf />
          <Gauge
            at={[664, 694]}
            level={lerp(0.8, 0.15, ramp(f, 24, 70))}
            text={`${Math.round(lerp(25, 4, ramp(f, 24, 70)))}°C`}
            color={f < 46 ? CUT.gold : CUT.cold}
          />
          <Lens from={SPOT} grow={ramp(f, 0, 22)}>
            {CHAINS.map((c, i) => (
              <Chain
                key={i}
                line={blend(c.loose, c.tidy, (f - 30 - i * 2) / 38)}
              />
            ))}
            {WATER.map(([x, y], i) => {
              // Water drifts while the chains are loose, then leaves.
              const away = 1 + tidy * 1.1;
              return (
                <Drop
                  key={i}
                  at={[
                    360 + (x - 360) * away + drift(f * 2, i) * 6,
                    338 + (y - 338) * away + drift(f * 2, i + 9) * 6,
                  ]}
                />
              );
            })}
          </Lens>
          <Label
            at={[360, 640]}
            text="Tinh bột xếp hàng"
            plate="red"
            show={ramp(f, 80, 92)}
          />
        </g>
      );
    }}
  </CutawayShot>
);

const LOOSE = Array.from({ length: 6 }, (_, i) =>
  tangle(i + 21, [112, 84 + i * 62, 336, 250 + i * 62]),
);
const sway = (line: readonly Pt[], f: number, seed: number) =>
  line.map(
    ([x, y], i): Pt => [
      x + drift(f * 1.6 + i * 3, seed) * 3,
      y + drift(f * 1.6 + i * 3, seed + 5) * 3,
    ],
  );

const Compare: React.FC = () => (
  <CutawayShot>
    {(f) => (
      <g>
        <Fridge />
        <Loaf />
        <Gauge at={[664, 694]} level={0.15} text="4°C" />
        <Lens from={SPOT} split>
          {LOOSE.map((line, i) => (
            <Chain key={i} line={sway(line, f, i)} />
          ))}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Chain
              key={i}
              line={wave([424 + i * 30, 50], [424 + i * 30, 630], 90)}
              color={CUT.cream}
              dark="#b07a3a"
            />
          ))}
          {WATER.slice(0, 6).map(([x, y], i) => (
            <Drop
              key={i}
              at={[132 + (x - 200) * 0.56, y + drift(f * 2, i) * 5]}
            />
          ))}
          {[178, 270, 362, 454, 534].map((y, i) => (
            <Drop key={y} at={[390, y + clamp(f / 90) * 14 + i]} />
          ))}
          <Drop at={[606, 334]} />
          <Drop at={[603, 408]} />
        </Lens>
        <Label at={[205, 92]} text="Mới nướng" plate="gold" />
        <Label at={[515, 92]} text="Trong tủ lạnh" plate="ink" />
        <Arrow
          from={[612, 408]}
          to={[640, 594]}
          bend={22}
          draw={ramp(f, 16, 36)}
        />
        <Label
          at={[596, 622]}
          text="Nước bị đẩy ra"
          plate="red"
          show={ramp(f, 32, 44)}
        />
      </g>
    )}
  </CutawayShot>
);

export const BREAD_EXAMPLE_FRAMES = 300;
export const BreadExample: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={100}>
      <CutOpen />
    </Sequence>
    <Sequence from={100} durationInFrames={110}>
      <Hardening />
    </Sequence>
    <Sequence from={210} durationInFrames={90}>
      <Compare />
    </Sequence>
    <CutawayCaptions
      lines={[
        { text: "Cắt ổ bánh ra, ruột bánh vẫn mềm.", from: 6, to: 98 },
        { text: "Gặp lạnh, tinh bột xếp thành hàng,", from: 104, to: 206 },
        { text: "và ruột bánh cứng lại.", from: 212, to: 296 },
      ]}
    />
  </AbsoluteFill>
);
