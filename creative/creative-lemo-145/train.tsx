import type React from "react";
import { Drum } from "./bench";
import {
  at,
  ease,
  edge,
  gray,
  green,
  paper,
  red,
  Screw,
  steps,
  Wheel,
} from "./plate";

type DyeProps = {
  id: string;
  x: number;
  y: number;
  r: number;
  progress: number;
  draw: (c: string) => React.ReactNode;
};
const Dye = ({ id, x, y, r, progress, draw }: DyeProps) => {
  if (progress <= 0) return <>{draw(gray)}</>;
  if (progress >= 1) return <>{draw(green)}</>;
  return (
    <>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={r * progress} />
      </clipPath>
      {draw(gray)}
      <g clipPath={"url(#" + id + ")"}>{draw(paper)}</g>
      <clipPath id={id + "edge"}>
        <circle cx={x} cy={y} r={Math.max(0, r * progress - 3)} />
      </clipPath>
      <g clipPath={"url(#" + id + "edge)"}>{draw(green)}</g>
    </>
  );
};

export const EscapeWheel = ({
  beat,
  c = green,
}: {
  beat: number;
  c?: string;
}) => <Wheel z={15} r={120} a={132 - beat * 12} c={c} club />;

// Three superposed wheel planes. Each pinion sits on the next wheel's staff.
// A half pitch of the 15-tooth escape wheel gives 1 degree on the seconds wheel.
export const Train = ({
  beat,
  f,
  focus = false,
}: {
  beat: number;
  f: number;
  focus?: boolean;
}) => {
  const sec = beat,
    third = (-sec * 8) / 60,
    bar = (-third * 8) / 60;
  const dye = (delay: number, length: number) =>
    focus ? 0 : ease(f, delay, delay + length);
  return (
    <>
      <Dye
        id="end"
        x={0}
        y={-12}
        r={140}
        progress={focus ? 1 : dye(728, 16)}
        draw={(c) => <EscapeWheel beat={beat} c={c} />}
      />
      <Dye
        id="second"
        x={0}
        y={-246}
        r={245}
        progress={dye(707, 25)}
        draw={(c) => (
          <>
            <Wheel z={96} r={144} y={-156} a={sec} c={c} depth={3} />
            <Wheel z={8} r={12} a={22.5 - 12 * beat} c={c} solid depth={3} />
            <Screw r={6} a={-12 * beat} c={c} />
          </>
        )}
      />
      <Dye
        id="third"
        x={-20}
        y={-258}
        r={115}
        progress={dye(687, 25)}
        draw={(c) => (
          <>
            <Wheel z={60} r={90} y={-258} a={third} c={c} depth={3} />
            <Wheel z={8} r={12} y={-156} a={sec + 22.5} c={c} solid depth={3} />
            <Screw y={-156} r={6} a={sec} c={c} />
          </>
        )}
      />
      <g transform={at(-170, -258)}>
        <Drum tight={0.6} a={bar} />
      </g>
      <Wheel
        z={8}
        r={20}
        y={-258}
        a={third + 22.5}
        c={focus ? gray : green}
        solid
        depth={4}
      />
      <Screw y={-258} r={9} a={third} />
    </>
  );
};

export const Case = () => (
  <g transform={at(-67, 19)} stroke={edge(gray)} strokeWidth="3">
    <rect x="431" y="-38" width="94" height="76" rx="10" fill={gray} />
    <rect x="494" y="-62" width="89" height="124" rx="14" fill={gray} />
    {steps(8).map((i) => (
      <path key={i} d={`M502 ${i * 15 - 52}h74`} strokeWidth="5" />
    ))}
    <circle cy="15" r="478" fill="#C0C0B8" />
    <circle r="478" fill="url(#cut)" />
    <circle r="449" fill={gray} />
    <circle r="414" fill={paper} />
    {steps(10).map((i) => (
      <g key={i} transform={`rotate(${i * 36})`}>
        <Screw y={-432} a={i * 73} r={14} />
      </g>
    ))}
    <path
      d="M-418 -70Q-281 -73 -175 40L-152 199Q-199 209 -250 329A413 413 0 0 1 -418 -70Z"
      fill={gray}
    />
    <Screw x={-333} y={20} r={22} />
    <Screw x={-240} y={178} r={22} />
  </g>
);

export const Hit = ({ x, y, u }: { x: number; y: number; u: number }) =>
  u > 0 && u < 1 ? (
    <g transform={at(x, y)}>
      <circle
        r={8 + 31 * u}
        stroke={red}
        strokeWidth={2.2 * (1 - u)}
        fill="none"
      />
      <circle
        r={5 + 16 * u}
        stroke={edge(green)}
        strokeWidth={1.7 * (1 - u)}
        fill="none"
      />
    </g>
  ) : null;
