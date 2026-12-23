export const ink = "#322738",
  paper = "#fff1ce",
  chalk = "#fff8df",
  coral = "#e65b40",
  red = "#b63e39",
  jade = "#178882",
  deep = "#20545b",
  sky = "#90cfd0",
  mint = "#b8dbb4",
  gold = "#f5b83e",
  lilac = "#a487b3",
  peach = "#f4ae77";
export const times = (count: number) => Array.from({ length: count }, (_, i) => i);
export const move = (x: number, y: number, s = 1) =>
  "translate(" + x + " " + y + ") scale(" + s + ")";
export const Line = ({
  d,
  c = ink,
  w = 3,
  dash,
  opacity = 1,
}: {
  d: string;
  c?: string;
  w?: number;
  dash?: string;
  opacity?: number;
}) => (
  <path
    d={d}
    fill="none"
    stroke={c}
    strokeWidth={w}
    strokeDasharray={dash}
    opacity={opacity}
  />
);
export const Cel = ({
  d,
  c,
  w = 3.3,
  edge = ink,
  gap = "74 3 9 2 10 2",
  off = 2,
}: {
  d: string;
  c: string;
  w?: number;
  edge?: string;
  gap?: string;
  off?: number;
}) => (
  <>
    <path
      d={d}
      fill={c}
      transform={move(off, 0.72 * off)}
      style={{ translate: "var(--slip, 0px 0px)" }}
    />
    <path
      d={d}
      fill="none"
      stroke={edge}
      strokeWidth={w}
      pathLength={100}
      strokeDasharray={gap}
    />
  </>
);
export const Star = ({
  x,
  y,
  r,
  c = gold,
  a = 0,
}: {
  x: number;
  y: number;
  r: number;
  c?: string;
  a?: number;
}) => (
  <path
    transform={move(x, y, r / 10) + " rotate(" + a + ")"}
    d="M0 -13 Q1 -1 9 0 Q1 1 0 13 Q-1 1 -9 0 Q-1 -1 0 -13"
    fill={c}
  />
);
export const Rays = ({
  x,
  y,
  r = 700,
  count = 21,
  c = paper,
}: {
  x: number;
  y: number;
  r?: number;
  count?: number;
  c?: string;
}) => (
  <g transform={move(x, y)} opacity=".27">
    {times(count).map((i) => (
      <path
        key={i}
        fill={c}
        d={`M0 0 L${r} -${r * 0.052} v${r * 0.11}Z`}
        transform={"rotate(" + (i * 360) / count + ")"}
      />
    ))}
  </g>
);
export const Cue = ({
  x,
  y,
  s = 1,
  a = 0,
}: {
  x: number;
  y: number;
  s?: number;
  a?: number;
}) => (
  <g transform={move(x, y, s) + " rotate(" + a + ")"} fill={red}>
    <path d="M0 0L-42 -21L-36 -30Z M11 -13L-9 -61L2 -64Z M26 -19L30 -57L41 -52Z" />
  </g>
);
export const Trace = ({
  d,
  t,
  c = ink,
  w = 5,
}: {
  d: string;
  t: number;
  c?: string;
  w?: number;
}) => (
  <path
    d={d}
    stroke={c}
    fill="none"
    strokeWidth={w}
    pathLength="1"
    strokeDasharray="1 1"
    strokeDashoffset={1 - t}
    opacity={t > 0 ? 1 : 0}
  />
);
