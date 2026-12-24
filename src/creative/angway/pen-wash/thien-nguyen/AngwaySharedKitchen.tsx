import React from "react";
import {
  act,
  Arm,
  Bloom,
  Figure,
  ramp,
  Table,
  thienNguyen,
  WashShot,
} from "../../../../style/angway/pen-wash";
import { BAG, cast, cinch, ends, lid, LOOKS, scoops, TIGHT } from "./cast";
import { Bag, Kitchen, LidBox, MealBox, RicePot, Scoop } from "./kitchen";

export const DURATION = 225;

const draw = (t: number) => {
  const cook = act(cast.cook, t);
  const packer = act(cast.packer, t);
  const girl = act(cast.girl, t);
  const scoop = scoops(t);
  return (
    <>
      <Kitchen />
      <Figure rig={girl} look={LOOKS.girl} />
      <Figure rig={cook} look={LOOKS.cook} />
      <Figure rig={packer} look={LOOKS.packer} />
      <Table />
      <Arm rig={cook} side="right" outfit={LOOKS.cook.outfit} />
      <MealBox x={286} y={908} rice={scoop.rice} />
      <LidBox x={366} y={862} {...lid(t)} />
      <RicePot />
      <Scoop at={cook.arms.left.contact} tilt={scoop.tilt} full={scoop.full} />
      <Arm rig={cook} side="left" outfit={LOOKS.cook.outfit} />
      <Arm rig={packer} side="left" outfit={LOOKS.packer.outfit} />
      <Arm rig={packer} side="right" outfit={LOOKS.packer.outfit} />
      <Bag
        at={BAG}
        cinch={cinch(t)}
        ends={ends(t, girl.arms.left.contact, girl.arms.right.contact)}
      />
      <Arm rig={girl} side="right" outfit={LOOKS.girl.outfit} />
      <Arm rig={girl} side="left" outfit={LOOKS.girl.outfit} />
    </>
  );
};

/** Thiện nguyện: she is a line drawing until the knot she ties pulls tight. */
export const AngwaySharedKitchen: React.FC = () => (
  <WashShot
    variant={thienNguyen}
    draw={draw}
    wash={(t) => (
      <>
        <path d={thienNguyen.reached} />
        <Bloom
          at={[BAG[0], BAG[1] - 27]}
          r={690}
          progress={ramp(t, TIGHT - 0.05, TIGHT + 4.4)}
        />
      </>
    )}
    lines={[
      { from: 0.05, text: "“Thiếu người buộc túi ạ?" },
      { from: 0.6, text: "Để con!”" },
    ]}
  />
);
