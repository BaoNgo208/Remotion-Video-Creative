export const paper = "#F6F3EB",
  ink = "#252B32",
  red = "#EF4929",
  gold = "#EABB53",
  green = "#80B59F",
  purple = "#9696C4",
  gray = "#DAD8CF";
export const edge = (color: string) =>
  color === purple
    ? "#4F5077"
    : color === green
      ? "#386859"
      : color === gold
        ? "#875C26"
        : color === red
          ? "#A83720"
          : "#858682";
export const shade = (color: string) =>
  color === purple
    ? "#7376A5"
    : color === green
      ? "#5D907E"
      : color === gold
        ? "#C38F39"
        : color === red
          ? "#C53B22"
          : "#B2B2AC";
export const rad = Math.PI / 180;
export const steps = (n: number) => Array.from({ length: n }, (_, i) => i);
export const clamp = (x: number) => Math.min(1, Math.max(0, x));
export const ease = (x: number, a = 0, b = 1) => {
  const u = clamp((x - a) / (b - a));
  return u * u * (3 - 2 * u);
};
export const point = (r: number, a: number) => [
  r * Math.cos(a * rad),
  r * Math.sin(a * rad),
];
export const xy = (r: number, a: number) =>
  point(r, a)
    .map((n) => n.toFixed(2))
    .join(" ");
export const at = (x: number, y: number, a = 0) =>
  "translate(" + x + " " + y + ") rotate(" + a + ")";
export type View = { id: string; f: number; t: number; p: number };
export const Defs = () => (
  <defs>
    <pattern id="cut" patternUnits="userSpaceOnUse" width="8" height="8">
      <rect width="8" height="8" fill="#E4E1D8" />
      <path
        d="M-2 2 L2 -2 M0 8 L8 0 M6 10 L10 6"
        stroke="#858682"
        strokeWidth="1.6"
      />
    </pattern>
    <clipPath id="stage">
      <path d="M0 0H720V936 Q360 976 0 936Z" />
    </clipPath>
  </defs>
);
export const Screw = ({
  x = 0,
  y = 0,
  r = 14,
  a = -35,
  c = gray,
}: {
  x?: number;
  y?: number;
  r?: number;
  a?: number;
  c?: string;
}) => (
  <g transform={at(x, y, a)} stroke={edge(c)} strokeWidth={r * 0.115}>
    <circle r={r} fill={shade(c)} />
    <circle r={r * 0.76} fill={c} />
    <path d={"M-" + r * 0.65 + " 0h" + r * 1.3} strokeWidth={r * 0.22} />
  </g>
);
export const Label = ({
  x,
  y,
  tx,
  ty,
  s,
  c,
  t,
}: {
  x: number;
  y: number;
  tx: number;
  ty: number;
  s: string;
  c: string;
  t: number;
}) => {
  const k = ease(t, 0, 12),
    dx = tx + (tx < x ? 16 : 0);
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={6 * k}
        fill={edge(c)}
        stroke={paper}
        strokeWidth={1.4 * k}
      />
      <path
        d={`M${x} ${y}L${dx} ${ty + 14}h${s.length * 17}`}
        pathLength="1"
        stroke={ink}
        fill="none"
        strokeWidth="1.6"
        strokeDasharray="1"
        strokeDashoffset={1 - k}
      />
      <g opacity={ease(t, 7, 14)} transform={at(dx + 14 * (1 - k), ty)}>
        <circle cx="7" cy="-11" r="7" fill={c} stroke={edge(c)} />
        <text x="24" fontSize="32" fontWeight="bold" fill={ink}>
          {s}
        </text>
      </g>
    </g>
  );
};
export const Slow = () => (
  <g transform="translate(52 104)" fill={ink}>
    <path d="M0 -17L15 -7 0 3ZM19 -17L34 -7 19 3Z" fill={ink} />
    <path d="M41 -17V3" stroke={ink} strokeWidth="4" />
    <text x="56" y="2" fontWeight="bold" fontSize="28">
      Quay chậm
    </text>
  </g>
);

// Tooth profiles use a common module at each mesh. The radial coordinate
// runs along the involute of the base circle with a short root relief.
const profiles = new Map<string, string>();
const teeth = (z: number, r: number, club = false) => {
  const key = [z, r, club].join("/");
  const saved = profiles.get(key);
  if (saved) return saved;
  const m = (2 * r) / z,
    root = club ? r * 0.79 : r - 1.16 * m,
    base = r * Math.cos(20 * rad);
  const d = steps(z)
    .map((i) => {
      const a = (360 * i) / z,
        pt = (h: number, offset: number) => xy(h, a + (offset * 360) / z);
      if (club)
        return [
          pt(root, -0.42),
          pt(r * 0.94, -0.12),
          pt(r, 0),
          pt(r, 0.14),
          pt(r * 0.94, 0.12),
          pt(r * 0.9, 0.04),
          pt(root, 0.19),
        ].join("L");
      const flank = (n: number, sign: number) => {
        const h =
          Math.max(base, root) + ((r + m - Math.max(base, root)) * n) / 3;
        const phi = Math.acos(base / h);
        const width = Math.max(
          0.045,
          0.24 +
            ((Math.tan(20 * rad) - 20 * rad - Math.tan(phi) + phi) * z) /
              (2 * Math.PI),
        );
        return pt(h, sign * width);
      };
      return [
        pt(root, -0.34),
        ...steps(4).map((j) => flank(j, -1)),
        ...steps(4).map((j) => flank(3 - j, 1)),
        pt(root, 0.34),
      ].join("L");
    })
    .join("L");
  const path = "M" + d + "Z";
  profiles.set(key, path);
  return path;
};
type GearProps = {
  z: number;
  r: number;
  a: number;
  c: string;
  x?: number;
  y?: number;
  club?: boolean;
  solid?: boolean;
  depth?: number;
};
export const Wheel = ({
  z,
  r,
  a,
  c,
  x = 0,
  y = 0,
  club = false,
  solid = false,
  depth = 6,
}: GearProps) => {
  const n = club ? 5 : 6,
    outer = r * (club ? 0.696 : 0.78),
    inner = r * 0.237;
  const d =
    teeth(z, r, club) +
    (solid
      ? ""
      : steps(n)
          .map((i) => {
            const u = (i * 360) / n,
              v = ((i + 1) * 360) / n;
            return `M${xy(inner, u + 12)}L${xy(outer, u + 4)}A${outer} ${outer} 0 0 1 ${xy(outer, v - 4)}L${xy(inner, v - 12)}A${inner} ${inner} 0 0 0 ${xy(inner, u + 12)}Z`;
          })
          .join(""));
  return (
    <g
      transform={at(x, y)}
      stroke={edge(c)}
      strokeLinejoin="round"
      strokeWidth={Math.min(r * 0.055, 1.45)}
      fillRule="evenodd"
    >
      {[depth, 0].map((h, i) => (
        <path key={i} transform={at(0, h, a)} fill={i ? c : shade(c)} d={d} />
      ))}
      {!solid && (
        <>
          <circle r={outer + r * 0.046} strokeWidth="1" fill="none" />
          <Screw r={r * 0.155} a={a + 30} c={c} />
        </>
      )}
    </g>
  );
};
export const spiral = (
  inner: number,
  outer: number,
  turns: number,
  angle: number,
  power = 1,
) => {
  const n = 220;
  return (
    "M" +
    steps(n + 1)
      .map((i) => {
        const u = i / n;
        return xy(
          inner + (outer - inner) * Math.pow(u, power),
          angle - 360 * turns * (1 - u),
        );
      })
      .join("L")
  );
};
