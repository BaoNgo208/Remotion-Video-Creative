import React, { createContext, useContext } from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
} from "remotion";

/** A picture made for the video. `box` is the part that is not transparent. */
export type Art = {
  src: string;
  width: number;
  height: number;
  box: { x: number; y: number; w: number; h: number };
  /** The same doll with closed eyes. */
  blink?: string;
};
export type Camera = { x: number; y: number; zoom: number };
type Moving = number | ((frame: number) => number);

const W = 720;
const H = 1280;
const View = createContext<Camera>({ x: 0, y: 0, zoom: 1 });
const at = (value: Moving, frame: number) =>
  typeof value === "function" ? value(frame) : value;

/** Stop-motion: dolls and props change on every third frame, the camera on every frame. */
export const onThrees = (frame: number) => Math.floor(frame / 3) * 3;

/** Moves what is inside by its depth: 0 stands still, 1 is where the dolls are. */
const Depth: React.FC<{ depth: number; children: React.ReactNode }> = ({
  depth,
  children,
}) => {
  const { x, y, zoom } = useContext(View);
  return (
    <AbsoluteFill
      style={{
        transform: `scale(${1 + (zoom - 1) * depth}) translate(${-x * depth}px, ${-y * depth}px)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** One shot of a video. Mount it inside a <Sequence>: frames are local. */
export const WoolShot: React.FC<{
  camera?: (frame: number) => Camera;
  /** 0 to 1: warm floating dust. */
  dust?: number;
  children: React.ReactNode;
}> = ({ camera, dust = 0.5, children }) => {
  const frame = useCurrentFrame();
  return (
    <View.Provider value={camera?.(frame) ?? { x: 0, y: 0, zoom: 1 }}>
      <AbsoluteFill style={{ backgroundColor: "#3a3027", overflow: "hidden" }}>
        {children}
        <Dust amount={dust} />
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(40,22,8,0.34) 100%)",
          }}
        />
      </AbsoluteFill>
    </View.Provider>
  );
};

const Dust: React.FC<{ amount: number }> = ({ amount }) => {
  const frame = useCurrentFrame();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute" }}>
      {Array.from({ length: Math.round(amount * 28) }, (_, i) => {
        const r = (k: string) => random(`dust-${i}-${k}`);
        const y = (r("y") * H - frame * (0.15 + r("v") * 0.35) + H * 9) % H;
        const x = r("x") * W + Math.sin(frame / 50 + r("p") * 6.28) * 16;
        const glow = 0.5 + 0.5 * Math.sin(frame / 28 + r("g") * 6.28);
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={1 + r("s") * 2.2}
            fill="#fff1cf"
            opacity={0.12 + 0.4 * glow}
          />
        );
      })}
    </svg>
  );
};

/** The place. Fills the frame with a margin, so the camera can move. */
export const Plate: React.FC<{
  art: Art;
  /** Smaller moves less with the camera. */
  depth?: number;
  /** Extra enlargement, about the point `focus` (0 to 1 of the picture). */
  zoom?: number;
  focus?: [number, number];
  blur?: number;
  mirror?: boolean;
}> = ({
  art,
  depth = 0.35,
  zoom = 1,
  focus = [0.5, 0.5],
  blur = 0,
  mirror,
}) => {
  const scale = Math.max(W / art.width, H / art.height) * 1.1 * zoom;
  const w = art.width * scale;
  const h = art.height * scale;
  return (
    <Depth depth={depth}>
      <Img
        src={staticFile(art.src)}
        style={{
          position: "absolute",
          width: w,
          height: h,
          maxWidth: "none",
          left: (W - w) * focus[0],
          top: (H - h) * focus[1],
          transform: mirror ? "scaleX(-1)" : undefined,
          filter: blur ? `blur(${blur}px)` : undefined,
        }}
      />
    </Depth>
  );
};

type Placed = {
  /** Bottom centre of the visible wool, in pixels of the 720 x 1280 frame. */
  x: Moving;
  y: Moving;
  /** Height of the visible wool in pixels. */
  height: number;
  depth?: number;
  mirror?: boolean;
  /** Degrees, turned about the bottom centre. */
  turn?: Moving;
  blur?: number;
  /** Soft contact shadow, for things that stand on a visible ground. */
  grounded?: boolean;
};

const Standing: React.FC<
  Placed & { art: Art; stretch?: number; children: React.ReactNode }
> = ({
  art,
  x,
  y,
  height,
  depth = 1,
  mirror,
  turn = 0,
  blur = 0,
  grounded,
  stretch = 1,
  children,
}) => {
  const frame = onThrees(useCurrentFrame());
  const scale = height / art.box.h;
  const footX = (art.box.x + art.box.w / 2) * scale;
  const footY = (art.box.y + art.box.h) * scale;
  const wide = art.box.w * scale;
  return (
    <Depth depth={depth}>
      <div
        style={{
          position: "absolute",
          left: at(x, frame) - footX,
          top: at(y, frame) - footY,
          width: art.width * scale,
          height: art.height * scale,
          filter: blur ? `blur(${blur}px)` : undefined,
        }}
      >
        {grounded ? (
          <div
            style={{
              position: "absolute",
              left: footX - wide * 0.5,
              top: footY - wide * 0.1,
              width: wide,
              height: wide * 0.2,
              background:
                "radial-gradient(ellipse closest-side, rgba(35,20,10,0.55), transparent)",
            }}
          />
        ) : null}
        <AbsoluteFill
          style={{
            transformOrigin: `${footX}px ${footY}px`,
            transform: `rotate(${at(turn, frame)}deg) scale(${mirror ? -1 : 1}, ${stretch})`,
          }}
        >
          {children}
        </AbsoluteFill>
      </div>
    </Depth>
  );
};

const Picture: React.FC<{ src: string; shown?: boolean }> = ({
  src,
  shown = true,
}) => (
  <Img
    src={staticFile(src)}
    style={{
      position: "absolute",
      width: "100%",
      height: "100%",
      opacity: shown ? 1 : 0,
    }}
  />
);

/** An object. `sway` is in degrees, for plants, cloth and hanging things. */
export const Prop: React.FC<Placed & { art: Art; sway?: number }> = ({
  sway = 0,
  turn = 0,
  ...rest
}) => {
  const phase = random(rest.art.src) * 6.28;
  return (
    <Standing
      {...rest}
      turn={(f) => at(turn, f) + sway * Math.sin(f / 19 + phase)}
    >
      <Picture src={rest.art.src} />
    </Standing>
  );
};

/**
 * A person. `poses` lists [frame, picture]; each picture stays until the next one,
 * as in stop-motion. All poses are drawn at the size that `height` gives the first;
 * `fit` corrects a picture whose doll came out larger, smaller or off to one side.
 */
export const Doll: React.FC<
  Placed & {
    poses: readonly (readonly [
      number,
      Art,
      { scale?: number; dx?: number }?,
    ])[];
    /** 0 stands still, 1 is calm breathing and swaying. */
    life?: number;
  }
> = ({ poses, life = 1, height, turn = 0, x, ...rest }) => {
  const frame = onThrees(useCurrentFrame());
  const now = poses.reduce((k, [from], i) => (frame >= from ? i : k), 0);
  const [from, art, fit] = poses[now];
  const seed = poses[0][1].src;
  const phase = random(seed) * 6.28;
  const settle = now
    ? interpolate(frame - from, [0, 3, 6, 9], [1, 0.5, -0.25, 0], {
        extrapolateRight: "clamp",
      })
    : 0;
  // One blink in every 100 frames, at a different moment each time.
  const round = Math.floor(frame / 100);
  const start = 15 + Math.floor(random(`${seed}-${round}`) * 24) * 3;
  const closed = frame % 100 >= start && frame % 100 < start + 5;
  return (
    <Standing
      {...rest}
      art={art}
      height={height * (art.box.h / poses[0][1].box.h) * (fit?.scale ?? 1)}
      x={(f) => at(x, f) + (fit?.dx ?? 0)}
      turn={(f) =>
        at(turn, f) + life * (0.55 * Math.sin(f / 23 + phase) + settle)
      }
      stretch={
        1 + life * (0.004 * Math.sin(frame / 16 + phase) - 0.012 * settle)
      }
    >
      {poses.map(([key, pose], i) => (
        <React.Fragment key={key}>
          <Picture
            src={pose.src}
            shown={i === now && !(closed && pose.blink)}
          />
          {pose.blink ? (
            <Picture src={pose.blink} shown={i === now && closed} />
          ) : null}
        </React.Fragment>
      ))}
    </Standing>
  );
};
