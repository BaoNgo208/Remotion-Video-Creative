import React from "react";
import { interpolate } from "remotion";
import { type Art, Doll, Plate, Prop, WoolCaptions, WoolShot } from "..";

// A job gets this list, with its own pictures, as ART in ./art.
const ART = {
  street: {
    src: "illustrations/wool/street.webp",
    width: 941,
    height: 1672,
    box: { x: 0, y: 0, w: 941, h: 1672 },
  },
  seller: {
    src: "illustrations/wool/seller.webp",
    width: 1055,
    height: 1491,
    box: { x: 121, y: 50, w: 846, h: 1410 },
    blink: "illustrations/wool/seller-blink.webp",
  },
  flowers: {
    src: "illustrations/wool/flowers.webp",
    width: 1672,
    height: 941,
    box: { x: 7, y: 416, w: 1663, h: 525 },
  },
} satisfies Record<string, Art>;

export const DURATION = 150;

/** The place blurred behind, the doll cut by flowers in front, a slow push in. */
export const WoolFlowers: React.FC = () => (
  <>
    <WoolShot
      camera={(f) => ({
        x: interpolate(f, [0, DURATION], [-26, 22]),
        y: 0,
        zoom: interpolate(f, [0, DURATION], [1, 1.07]),
      })}
    >
      <Plate art={ART.street} blur={2} />
      <Doll
        poses={[[0, ART.seller]]}
        x={330}
        y={1190}
        height={1000}
        turn={(f) => interpolate(f, [0, 60, 110, 150], [-1, 0.8, 0.8, -0.4])}
      />
      <Prop
        art={ART.flowers}
        x={360}
        y={1330}
        height={300}
        depth={1.7}
        sway={0.5}
      />
    </WoolShot>
    <WoolCaptions
      lines={[{ text: "Hôm nay, cô để dành một bông", from: 12, to: 140 }]}
    />
  </>
);
