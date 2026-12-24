import React from "react";
import {
  act,
  Arm,
  dinhHuong,
  Figure,
  ramp,
  WashShot,
} from "../../../../style/angway/pen-wash";
import { cast, glassTilt, LOOK, TICK, tick, words } from "./cast";
import {
  Awning,
  BoardText,
  Counter,
  CounterThings,
  Glass,
  Notebook,
  Pencil,
  Street,
} from "./stall";

export const DURATION = 240;

const draw = (t: number) => {
  const owner = act(cast.owner, t);
  return (
    <>
      <Street />
      <Awning />
      <Figure rig={owner} look={LOOK} />
      <Counter />
      <BoardText />
      <CounterThings />
      <Notebook words={words(t)} tick={tick(t)} />
      <Pencil at={owner.arms.left.contact} />
      <Arm rig={owner} side="left" outfit={LOOK.outfit} />
      <Arm
        rig={owner}
        side="right"
        outfit={LOOK.outfit}
        held={<Glass at={owner.arms.right.contact} tilt={glassTilt(t)} />}
      />
    </>
  );
};

/** He has colour from the start; the stall gets it when the page is ticked. */
const PAGE = [430, 850];
const OWNER =
  "M290 420C300 330 480 320 510 410C530 500 560 580 600 680C620 760 600 860 560 900C480 930 320 930 260 890C230 800 240 700 270 620C300 560 290 480 290 420Z";

/** Định hướng: the step he is trying has colour, the job he keeps stays ink. */
export const AngwayWeekendStall: React.FC = () => (
  <WashShot
    variant={dinhHuong}
    draw={draw}
    wash={(t) => {
      const k = 0.3 + 0.7 * ramp(t, TICK + 0.2, TICK + 3.8);
      return (
        <>
          <path d={OWNER} />
          <path
            d={dinhHuong.reached}
            transform={`translate(${PAGE[0] * (1 - k)} ${PAGE[1] * (1 - k)}) scale(${k})`}
          />
        </>
      );
    }}
    lines={[
      { from: 0.1, text: "“Bán thử cuối tuần đã," },
      { from: 3.4, text: "rồi tính chuyện nghỉ việc.”" },
    ]}
  />
);
