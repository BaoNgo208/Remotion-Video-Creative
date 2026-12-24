import React from "react";
import {
  act,
  Arm,
  Bloom,
  doiSong,
  Figure,
  Glaze,
  Ink,
  ramp,
  Shape,
  Table,
  WashShot,
  type Rig,
} from "../../../../style/angway/pen-wash";
import { call, cast, LOOKS, press, TAP } from "./cast";
import { Phone, Room, TableThings } from "./home";

export const DURATION = 240;

const FINGERS = [
  "M170 607C175 600 183 603 182 611L175 636C173 642 164 640 165 633Z",
  "M182 599C188 593 195 597 195 605L190 637C188 643 179 642 179 635Z",
  "M196 593C202 588 209 592 209 600L205 634C204 641 194 640 194 633Z",
  "M210 588C217 584 223 588 223 596L220 624C219 631 210 630 210 623Z",
];

/** The daughter's fingers over her mother's shoulder; they ride on it. */
const ShoulderHand: React.FC<{ rig: Rig }> = ({ rig }) => {
  const [x, y] = rig.arms.left.shoulder;
  return (
    <g transform={`translate(${x - 194} ${y - 622})`}>
      <Glaze d="M164 634C178 652 208 650 226 624L222 610L170 616Z" o={0.4} />
      {FINGERS.map((d) => (
        <Shape key={d} d={d} wash="#fbdcc3" w={1.9} off={0.8} smooth />
      ))}
      <Ink
        d="M167 634Q170 631 174 634M181 636Q185 632 189 636M196 634Q200 630 204 634M212 624Q215 621 219 624"
        w={0.9}
        o={0.6}
      />
    </g>
  );
};

const draw = (t: number) => {
  const mother = act(cast.mother, t);
  const daughter = act(cast.daughter, t);
  return (
    <>
      <Room />
      <Figure rig={daughter} look={LOOKS.daughter} />
      <Arm
        rig={daughter}
        side="left"
        outfit={{ ...LOOKS.daughter.outfit, sleeve: 1.15 }}
      />
      <Figure rig={mother} look={LOOKS.mother} />
      <Table />
      <Phone press={press(t)} call={call(t)} />
      <Arm rig={mother} side="right" outfit={LOOKS.mother.outfit} />
      <TableThings />
      <Arm rig={daughter} side="right" outfit={LOOKS.daughter.outfit} />
      <Arm rig={mother} side="left" outfit={LOOKS.mother.outfit} />
      <ShoulderHand rig={mother} />
    </>
  );
};

/** Đời sống: the two of them have colour; the call fills the room with it. */
export const AngwayVideoCall: React.FC = () => (
  <WashShot
    variant={doiSong}
    draw={draw}
    wash={(t) => (
      <>
        <path d="M150 420C170 330 300 330 370 350C440 280 560 300 570 420C580 520 600 640 570 760C500 830 200 840 130 780C110 660 130 520 150 420Z" />
        <Bloom at={[442, 880]} r={600} progress={ramp(t, TAP, TAP + 3.4)} />
      </>
    )}
    lines={[
      { from: 0.1, text: "“Con chỉ mẹ lần nữa" },
      { from: 0.8, text: "được không?”" },
    ]}
  />
);
