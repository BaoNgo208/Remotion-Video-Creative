import React from "react";
import { Torso, type Outfit } from "./body";
import { Glaze, Ink, Shape } from "./kit";
import { clamp, lerp } from "./motion";
import { BLUSH, EYE, GREY, HAIR, LIP, SKIN, WARM } from "./palette";
import type { Rig } from "./rig";

/** Three-quarter face looking right: full cheeks, small chin, low features. */
const FACE =
  "M-50 -30C-55 4 -51 28 -37 46C-22 64 0 76 17 76C31 76 43 63 49 46C54 35 57 26 55 15C53 6 52 -2 54 -12C58 -50 30 -80 0 -80C-30 -80 -48 -60 -50 -30Z";
const JAW =
  "M-46 30C-38 52 -6 76 17 76C31 76 43 63 49 46C54 35 57 26 55 15C53 6 52 0 54 -10";

export type Hair = "bob" | "long" | "bun" | "short" | "scarf" | "cap";
export type Look = {
  outfit: Outfit;
  hair: Hair;
  /** Hair colour. */
  color?: string;
  /** Colour of the scarf or cap. */
  cover?: string;
  man?: boolean;
  old?: boolean;
  glasses?: boolean;
};
type Tint = { color: string; cover: string };

/** Loose hair behind the neck, hung from the crown so that it can swing. */
const BACK: Partial<Record<Hair, React.FC<Tint>>> = {
  bob: ({ color }) => (
    <Shape
      d="M-62 -40C-78 0 -80 40 -72 74C-50 86 20 88 56 68C64 44 62 20 60 -6Z"
      wash={color}
      w={1.9}
      smooth
    />
  ),
  long: ({ color }) => (
    <Shape
      d="M-58 -40C-80 0 -70 40 -78 80C-84 118 -78 150 -56 166C-10 176 30 160 52 132C64 104 54 70 58 34Z"
      wash={color}
      w={1.9}
      smooth
    />
  ),
  bun: ({ color }) => (
    <g>
      <Shape
        d="M-62 -18C-88 -30 -108 -12 -105 10C-102 32 -78 38 -58 24Z"
        wash={color}
        w={1.9}
        smooth
      />
      <Ink
        d="M-98 4C-90 -8 -78 -12 -66 -8M-99 14C-88 2 -76 0 -64 4M-92 24C-84 14 -74 12 -64 14"
        w={1.1}
        o={0.7}
      />
    </g>
  ),
};

const FRONT: Record<Hair, React.FC<Tint>> = {
  bob: ({ color }) => (
    <g>
      <Shape
        d="M20 -82C10 -58 -12 -40 -28 -26C-38 -14 -42 6 -42 26C-42 46 -44 62 -52 76C-62 80 -72 76 -78 70C-82 40 -78 10 -76 -16C-74 -66 -42 -99 4 -99C46 -99 68 -68 63 -22C63 0 64 20 60 44C54 34 56 4 48 -24C40 -42 28 -60 20 -82Z"
        wash={color}
        w={1.9}
        smooth
      />
      <Ink
        d="M12 -86C-18 -74 -48 -50 -56 -10C-60 16 -58 42 -62 70M2 -92C-36 -84 -64 -52 -68 -10C-70 14 -70 40 -72 62M14 -74C-4 -52 -32 -38 -44 -10M28 -80C42 -62 54 -40 57 -8"
        w={1.1}
        o={0.6}
      />
    </g>
  ),
  long: ({ color }) => (
    <g>
      <Shape
        d="M19 -80C8 -50 -16 -36 -32 -18C-42 -4 -43 18 -44 40C-45 70 -30 96 -34 128C-36 150 -46 164 -60 170C-84 160 -88 126 -80 90C-74 58 -78 20 -76 -16C-74 -66 -42 -99 4 -99C46 -99 68 -68 63 -22C62 -4 62 8 57 24C57 6 54 -10 48 -24C40 -42 26 -58 19 -80Z"
        wash={color}
        w={1.9}
        smooth
      />
      <Ink
        d="M12 -84C-18 -72 -50 -48 -58 -10C-62 20 -60 50 -62 80C-64 108 -70 130 -64 156M2 -92C-36 -84 -64 -52 -68 -10M14 -70C-4 -50 -34 -36 -46 -8C-52 14 -50 44 -52 70C-52 96 -46 116 -52 146M26 -78C40 -62 54 -40 57 -8M32 -88C48 -76 58 -56 59 -32"
        w={1.1}
        o={0.6}
      />
      <Shape
        d="M20 -84C10 -64 -4 -46 -26 -36C-36 -31 -44 -22 -48 -8C-54 -30 -46 -58 -24 -74C-10 -84 8 -88 20 -84Z"
        wash={color}
        ink="M20 -84C10 -64 -4 -46 -26 -36C-36 -31 -44 -22 -48 -8"
        w={1.7}
        off={0}
        smooth
      />
      <Shape
        d="M14 -84C22 -62 36 -48 46 -38C53 -31 57 -22 59 -8C66 -30 62 -58 46 -74C36 -84 24 -88 14 -84Z"
        wash={color}
        ink="M18 -82C24 -62 36 -48 46 -38C53 -31 57 -22 59 -8"
        w={1.7}
        off={0}
        smooth
      />
      <Ink
        d="M12 -82C0 -62 -20 -50 -38 -36M16 -76C12 -58 2 -44 -10 -36M24 -80C32 -66 46 -54 54 -40M20 -72C24 -58 30 -48 37 -42"
        w={1.2}
        o={0.65}
      />
    </g>
  ),
  bun: ({ color }) => (
    <g>
      <Shape
        d="M34 -74C20 -54 -8 -46 -28 -28C-38 -18 -42 -6 -43 8C-50 2 -58 6 -60 18C-70 8 -76 -10 -74 -30C-70 -72 -38 -98 4 -97C42 -96 64 -68 59 -24C58 -14 57 -6 55 0C55 -16 50 -32 44 -46C40 -56 36 -64 34 -74Z"
        wash={color}
        w={1.9}
        smooth
      />
      <Ink
        d="M26 -82C0 -74 -36 -58 -52 -26C-57 -16 -60 -4 -60 8M10 -90C-22 -84 -54 -60 -64 -20M30 -70C6 -58 -24 -46 -42 -16M42 -80C50 -66 55 -48 55 -28M-34 -20C-40 -10 -45 -2 -47 4"
        w={1.1}
        o={0.65}
      />
    </g>
  ),
  short: ({ color }) => (
    <g>
      <Shape
        d="M-51 14C-62 4 -70 -14 -70 -34C-72 -66 -48 -96 -10 -100C0 -108 22 -106 30 -98C54 -94 68 -70 62 -36C61 -24 58 -12 55 -2C55 -18 52 -28 46 -38C42 -30 36 -26 28 -24C30 -32 28 -40 24 -46C14 -34 -4 -26 -22 -26C-18 -32 -16 -36 -16 -42C-28 -34 -36 -22 -39 -6C-40 0 -41 4 -43 8C-46 4 -50 6 -51 14Z"
        wash={color}
        w={1.9}
        smooth
      />
      <Ink
        d="M16 -96C6 -76 -4 -58 -16 -42M22 -92C26 -74 26 -58 24 -46M34 -90C44 -74 48 -56 46 -38M-2 -96C-30 -84 -50 -58 -54 -20M-28 -90C-50 -74 -62 -50 -62 -20"
        w={1.1}
        o={0.6}
      />
    </g>
  ),
  scarf: ({ color, cover }) => (
    <g>
      <Shape
        d="M-51 18C-64 6 -68 -14 -64 -34L-40 -74L48 -70C60 -50 60 -18 55 0C54 -12 50 -22 44 -30C34 -36 24 -40 14 -44C-2 -32 -22 -26 -34 -14C-40 -6 -42 2 -43 9C-47 5 -51 9 -51 18Z"
        wash={color}
        w={1.8}
        smooth
      />
      <Shape
        d="M-66 -18C-88 -20 -104 -8 -110 8C-98 6 -88 4 -80 -2C-84 10 -84 22 -78 32C-66 22 -58 4 -58 -12Z"
        wash={cover}
        w={1.8}
        smooth
      />
      <Shape
        d="M-68 -12C-86 -62 -54 -106 2 -106C44 -106 66 -78 62 -42C42 -58 8 -62 -20 -50C-42 -42 -58 -28 -68 -12Z"
        wash={cover}
        w={1.9}
        smooth
      />
      <Ink
        d="M-58 -26C-48 -56 -18 -76 20 -76M-62 -44C-46 -78 -14 -94 20 -92M38 -88C48 -78 54 -66 54 -52"
        w={1.1}
        o={0.5}
      />
      <g fill="#fffaf0">
        {[
          [-44, -56],
          [-22, -80],
          [6, -68],
          [-6, -96],
          [30, -86],
          [44, -66],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r={3} />
        ))}
      </g>
    </g>
  ),
  cap: ({ color, cover }) => (
    <g>
      <Shape
        d="M-50 20C-64 10 -72 -14 -68 -42L-30 -48C-38 -34 -40 -10 -42 10C-46 6 -50 10 -50 20ZM50 -42L62 -40C63 -24 59 -10 55 0C55 -14 54 -28 50 -42Z"
        wash={color}
        w={1.7}
        smooth
      />
      <Ink
        d="M-62 -30C-60 -14 -56 0 -52 8M-52 -34C-52 -20 -50 -6 -47 2"
        w={1}
        o={0.6}
      />
      <Shape
        d="M-72 -38C-82 -82 -48 -116 4 -114C52 -114 76 -84 66 -40C24 -54 -28 -54 -72 -38Z"
        wash={cover}
        w={1.9}
        smooth
      />
      <Shape
        d="M-74 -30C-76 -38 -76 -44 -74 -50C-30 -66 24 -66 68 -52C70 -46 70 -40 68 -32C24 -48 -28 -48 -74 -30Z"
        wash={cover}
        w={1.7}
        smooth
      />
      <Ink
        d="M-34 -104C-46 -92 -52 -78 -52 -64M8 -112C6 -96 6 -80 6 -66M42 -102C50 -90 52 -76 50 -62"
        w={1.1}
        o={0.5}
      />
    </g>
  ),
};

const Eye: React.FC<{
  x: number;
  /** Half width of the lid line. */
  w: number;
  r: number;
  open: number;
  gaze: readonly [number, number];
}> = ({ x, w, r, open, gaze }) => {
  // The upper lid travels from an arch over the iris to a line under it.
  const lid = lerp(23.5, 3.5, open);
  const ends = lerp(17, 13, open);
  const height = r * 1.28;
  const [gx, gy] = [x + gaze[0] * 3.2, 16 + gaze[1] * 2.4];
  const shown = clamp((open - 0.12) / 0.7, 0, 1);
  const cy = gy + height * (1 - shown) * 0.6;
  const ry = height * lerp(0.35, 1, shown);
  return (
    <g>
      {open > 0.14 ? (
        <g>
          <ellipse cx={gx} cy={cy} rx={r} ry={ry} fill={EYE} />
          <ellipse
            cx={gx}
            cy={cy + ry * 0.55}
            rx={r * 0.6}
            ry={ry * 0.26}
            fill="#8a5a45"
          />
          <circle
            cx={gx + r * 0.36}
            cy={cy - ry * 0.38}
            r={r * 0.33 * shown + 0.4}
            fill="#fffdf6"
          />
        </g>
      ) : null}
      <Ink
        d={`M${x - w} ${ends + 1}C${x - w * 0.6} ${lid - 1.5} ${x + w * 0.45} ${lid - 2.5} ${x + w * 0.9} ${ends - 1.5}`}
        w={2.5}
      />
      <Ink
        d={`M${x - w * 0.7} ${lerp(8, 1.5, open)}Q${x} ${lerp(4, -3, open)} ${x + w * 0.65} ${lerp(8, 1.5, open)}`}
        w={1}
        o={0.45}
      />
    </g>
  );
};

const Mouth: React.FC<{ open: number; man: boolean }> = ({ open, man }) => {
  const o = clamp(open);
  const low = lerp(56, 69, o);
  return (
    <g>
      {o > 0.04 ? (
        <path
          d={`M9 48Q23 ${lerp(56, 51, o)} 38 47Q36 ${low} 23 ${low}Q12 ${low} 9 48Z`}
          fill="#a8483f"
        />
      ) : (
        <Glaze
          d="M10 49Q23 53 36 48Q31 57 23 57Q15 57 10 49Z"
          c={LIP}
          o={man ? 0.25 : 0.5}
        />
      )}
      <Ink d={`M7 47Q23 ${lerp(57, 52, o)} 39 46`} w={1.9} />
      {o > 0.04 ? (
        <Ink d={`M9 48Q12 ${low} 23 ${low}Q36 ${low} 38 47`} w={1.7} />
      ) : null}
    </g>
  );
};

/** Head, neck and chest. Draw before the table, and each `Arm` after it. */
export const Figure: React.FC<{ rig: Rig; look: Look }> = ({ rig, look }) => {
  const { hair, cover = "#6fa394", man = false, old = false } = look;
  const tint = { color: look.color ?? (old ? GREY : HAIR), cover };
  const { head, facing } = rig.person;
  const Back = BACK[hair];
  const Front = FRONT[hair];
  // The head turns about the top of the neck, under the jaw.
  const place = `translate(${rig.neck[0].toFixed(2)} ${rig.neck[1].toFixed(2)}) rotate(${rig.tilt.toFixed(2)}) scale(${head * facing} ${head}) translate(-2 -52)`;
  const lids = rig.lids;
  const brow = -4 * rig.brow + (1 - Math.min(1, lids)) * 1.5;
  return (
    <g>
      {Back ? (
        <g transform={place}>
          <g transform={`rotate(${(rig.swing * facing).toFixed(2)} 0 -40)`}>
            <Back {...tint} />
          </g>
        </g>
      ) : null}
      <Torso rig={rig} outfit={look.outfit} />
      <g transform={place}>
        <Shape d={FACE} wash={SKIN} ink={JAW} w={1.9} off={0.8} smooth />
        <Glaze
          d="M-50 8C-50 34 -26 60 14 75C-8 73 -32 58 -44 40Z"
          c={WARM}
          o={0.4}
        />
        {hair === "bob" || hair === "long" ? null : (
          <g>
            <Shape
              d="M-44 6C-54 -2 -62 6 -58 19C-56 29 -48 33 -43 28Z"
              wash={SKIN}
              w={1.9}
              off={0.8}
              smooth
            />
            <Ink d="M-48 12C-54 10 -55 17 -51 22" w={1.1} />
          </g>
        )}
        <g
          transform={`translate(${(rig.turn * 4).toFixed(2)} ${(rig.nod * 3).toFixed(2)})`}
        >
          <Glaze
            d="M-27 36a16 10 0 1 0 32 0a16 10 0 1 0 -32 0"
            c={BLUSH}
            o={0.5}
            soft
          />
          <Glaze
            d="M37 35a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
            c={BLUSH}
            o={0.45}
            soft
          />
          <Glaze
            d="M22 33a5 3.4 0 1 0 10 0a5 3.4 0 1 0 -10 0"
            c={BLUSH}
            o={0.4}
          />
          <Ink d="M27 29Q33 35 26 37" w={1.7} />
          <Mouth open={rig.mouth} man={man} />
          <Eye
            x={0}
            w={14}
            r={man || old ? 6.6 : 7.8}
            open={lids}
            gaze={rig.gaze}
          />
          <Eye
            x={41}
            w={12}
            r={man || old ? 5.8 : 6.8}
            open={lids}
            gaze={rig.gaze}
          />
          {man ? null : (
            <Ink
              d={`M-14 ${lerp(18, 14, lids)}l-5 -1M51 ${lerp(15, 11.5, lids)}l3 -1`}
              w={1.5}
            />
          )}
          {old ? (
            <Ink
              d="M3 41Q-3 47 -1 54M-24 19l-7 1M-23 24l-6 4M-15 29Q-6 33 4 30"
              w={1}
              o={0.45}
            />
          ) : null}
        </g>
        <Front {...tint} />
        <g
          transform={`translate(${(rig.turn * 4).toFixed(2)} ${(rig.nod * 3 + brow).toFixed(2)})`}
        >
          <Ink
            d="M-20 -8Q-6 -16 10 -10M31 -10Q41 -15 50 -8"
            w={man ? 3 : 2.1}
            o={0.8}
            c={old ? "#8c858d" : undefined}
          />
          {look.glasses ? (
            <g transform={`translate(0 ${-brow})`}>
              <Ink
                d="M-19 11C-20 29 -13 34 -1 34C11 34 17 27 17 12C6 7 -8 7 -19 11ZM28 12C28 27 32 33 40 33C48 32 52 26 52 11C44 7 36 7 28 12ZM17 15Q22 10 28 15M-19 13L-46 9"
                w={1.6}
                c="#b06a4e"
              />
            </g>
          ) : null}
        </g>
      </g>
    </g>
  );
};
