import type { ReactNode } from "react";
import type { Vector3 } from "three";
import type { Pose, Side, Proportions } from "./types";
import { projector, type StageCamera, type Projector } from "./camera";
import { lerp, DEG } from "./curves";
import { Face, clothes, type Role } from "../faces";
import {
  move,
  Line,
  Star,
  ink,
  gold,
  paper,
  red,
  coral,
  deep,
  chalk,
  jade,
  times,
} from "../ink";

// The ink and the clothing are drawn in centimetres from the baked joint coordinates.
// All contact points pass through the same perspective as the scenery.
type Pt = [number, number];
export type StageCharacter = {
  role: Role;
  pose: Pose;
  proportions: Proportions;
  narrow?: number;
  medallion?: [number, number, number];
  colour?: string;
};
type View = { p: Projector; camera: StageCamera };
export const pin = (p: Projector, v: Vector3): Pt => p.point(v.x, v.y, v.z);
const project = ({ p, camera }: View, v: Vector3): Pt => {
  const [x, y] = pin(p, v);
  return [camera.x * 100 + ((x - 360) * 100) / p.unit, (y * 100) / p.unit - p.top * 100];
};
const patch = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const ribbon = (a: Pt, b: Pt, wa: number, wb: number) => {
  const x = b[0] - a[0],
    y = b[1] - a[1],
    r = Math.hypot(x, y) || 1;
  return `M${a[0] - (wa * y) / r} ${a[1] + (wa * x) / r} L${b[0] - (wb * y) / r} ${b[1] + (wb * x) / r} L${b[0] + (wb * y) / r} ${b[1] - (wb * x) / r} L${a[0] + (wa * y) / r} ${a[1] - (wa * x) / r}Z`;
};
const Leg = ({
  who,
  view,
  side,
  back,
}: {
  who: StageCharacter;
  view: View;
  side: Side;
  back: boolean;
}) => {
  const { pose, proportions: b, role } = who,
    leg = pose.legs[side];
  const [, , , pants] = clothes[role];
  const h = project(view, leg.hip),
    k = project(view, leg.knee),
    a = project(view, leg.ankle);
  const foot = (z: number) =>
    leg.ankle.clone().add(leg.ankle.clone().set(0, -b.ankle, z).applyQuaternion(leg.foot));
  const heel = project(view, foot(-b.heel)),
    ball = foot(b.ball);
  const tip = foot(b.toe);
  tip.y = ball.y - (b.toe - b.ball) * Math.sin(leg.footPitch - leg.toeBend);
  const end = project(view, tip),
    s = end[0] > heel[0] ? 1 : -1;
  return (
    <g>
      <path
        d={`M${heel[0] - s * 3} ${heel[1]}L${project(view, ball)}L${end[0] + s * 3} ${end[1]}Q${end[0] + s * 5} ${end[1] - 6} ${a[0]} ${a[1] - 2}L${heel[0] - s * 2} ${heel[1] - 7}Z`}
        fill={ink}
      />
      <Line d={`M${heel[0]} ${heel[1] - 1.4}L${end[0]} ${end[1] - 1.4}`} c={paper} w={1.1} />
      <Line d={`M${h}L${k}L${a}`} c={ink} w={10.5} />
      <g fill={back ? "#383043" : pants}>
        <path d={ribbon(h, k, 8.6, 6) + ribbon(k, a, 6, 4.6)} />
        <circle cx={k[0]} cy={k[1]} r="6" />
      </g>
      <Line d={`M${a[0] - 4} ${a[1] - 3}h8`} c={paper} w={1} />
    </g>
  );
};
const Hand = ({
  at,
  kind,
  colour,
  angle = 0,
}: {
  at: Pt;
  kind: string;
  colour: string;
  angle?: number;
}) => {
  const open = kind === "palm",
    wave = kind === "hello";
  const d = open
    ? "M-2 -3Q1 -4 5 -7Q7 -8 7 -5L5 -2L14 -4Q17 -4 15 -1Q11 4 5 4L-2 3Z"
    : wave
      ? "M-3 2L-6 -5Q-6 -8 -3 -5L-2 -11Q-1 -14 .1 -11L1 -13Q3 -14 3 -10Q5 -13 5 -9L5 -5Q9 -9 9 -6L5 1L3 3Z"
      : kind === "rub"
        ? "M3 -2Q0 -6 -5 -8Q-7 -8 -6 -5Q-12 -7 -11 -4Q-14 -2 -11 0Q-12 3 -6 4L2 3Z"
        : kind === "pinch"
          ? "M2 -3Q-6 -6 -11 -3Q-13 -1 -10 1L-6 1Q-8 5 -4 5L2 3Z"
          : kind === "grip"
            ? "M-4 -3Q-7 0 -4 4Q-1 7 4 4L5 -1Q4 -6 -4 -3Z"
            : "M-3 -2L-5 5Q-5 9 -3 7Q-1 14 2 10Q5 12 5 6L3 -1Z";
  return (
    <g transform={move(...at) + " rotate(" + angle + ")"}>
      <path d={d} fill={colour} stroke={ink} strokeWidth=".81" />
      <Line
        w={0.48}
        d={
          open
            ? "M6 1L13 -1"
            : wave
              ? "M0 -10L0 -6M2.6 -10L2.6 -6"
              : kind === "pinch"
                ? "M-7 0L-4 -1"
                : kind === "rub"
                  ? "M-10 0L-6 1M-10 -3L-6 -2"
                  : kind === "grip"
                    ? "M-2 1v3M1 1v3"
                    : "M0 9L0 6M2 10L2 6"
        }
      />
    </g>
  );
};
const Arm = ({
  who,
  view,
  side,
  scene,
}: {
  who: StageCharacter;
  view: View;
  side: Side;
  scene: string;
}) => {
  const { role, pose } = who;
  const { shoulder, elbow, wrist } = pose.arms[side];
  const [coat, shade, skin] = clothes[role];
  const s = project(view, shoulder),
    e = project(view, elbow),
    w = project(view, wrist);
  const long = role === "driver" || role === "friend",
    cuff = long ? patch(e, w, 0.84) : patch(s, e, 0.64);
  const line = `M${s}L${e}L${w}`,
    shirt = `M${s}${long ? "L" + e : ""}L${cuff}`;
  const kind =
    role === "buyer" && scene !== "wait" && scene !== "notice" && side === "L"
      ? "palm"
      : role === "seller" && side === "R"
        ? "pinch"
        : (role === "man" || role === "friend") && side === "L"
          ? "grip"
          : role === "late" && scene === "hello" && side === "L" && w[1] < e[1] + 3
            ? "hello"
            : role === "driver" && scene === "rub" && side === "L" && w[1] < s[1] - 4
              ? "rub"
              : "rest";
  const angle =
    kind === "rub"
      ? -19
      : kind === "hello"
        ? Math.atan2(w[0] - e[0], e[1] - w[1]) / DEG
        : kind === "rest"
          ? Math.atan2(e[0] - w[0], w[1] - e[1]) / DEG
          : 0;
  return (
    <g>
      <Line d={line} w={8.7} />
      <Line d={line} w={7.1} c={skin} />
      <Line d={shirt} w={12.3} />
      <Line d={shirt} w={10.6} c={coat} />
      <Line d={shirt} w={1.6} c={shade} opacity={0.66} />
      <path
        d={ribbon(patch(long ? e : s, cuff, 0.79), cuff, 5.9, 5.6)}
        fill={role === "driver" ? gold : paper}
        stroke={ink}
        strokeWidth=".55"
      />
      <Hand at={w} kind={kind} colour={skin} angle={angle} />
    </g>
  );
};
const Bicycle = ({ view, pose }: { view: View; pose: Pose }) => {
  const hand = project(view, pose.arms.L.wrist);
  const x = (pose.pelvis.x - 0.39) * 100;
  const wheels = [x - 13, x + 85],
    z = 0.29;
  const k = view.camera.distance / (view.camera.distance - z);
  const [cx, fy] = project(view, pose.pelvis.clone().set(x / 100, 0, z));
  return (
    <g>
      <g transform={move(cx, fy, k)}>
        <ellipse cy="1" cx="34" rx="84" ry="4" fill={ink} opacity=".2" />
        {wheels.map((v, i) => (
          <g key={i} transform={move(v - x, -30) + " rotate(" + v / 30 / DEG + ")"}>
            <circle r="28.5" fill="none" stroke={ink} strokeWidth="3" />
            <circle r="26" fill="none" stroke={paper} strokeWidth="1.6" />
            {times(9).map((n) => (
              <path
                key={n}
                d="M0 -26V26"
                transform={"rotate(" + n * 20 + ")"}
                stroke={deep}
                strokeWidth=".47"
              />
            ))}
            <circle r="3" fill={ink} />
          </g>
        ))}
        <Line d="M-13 -30L-2 -79M-6 -58L38 -31L85 -30L44 -75L38 -31M-5 -67L44 -70" w={4.5} />
        <Line
          d="M-13 -30L-2 -79M-6 -58L38 -31L85 -30L44 -75L38 -31M-5 -67L44 -70"
          w={2.65}
          c={coral}
        />
        <path d="M30 -75Q24 -80 50 -81Q63 -79 57 -73L39 -72Z" fill={ink} />
        <circle cx="38" cy="-31" r="9" fill={paper} stroke={ink} strokeWidth="2" />
        <Line d="M38 -31L44 -18h8" w={2.8} />
        <path
          d="M-8 -82L-35 -85L-30 -67L-9 -65Z"
          fill={gold}
          stroke={ink}
          strokeWidth="1.4"
        />
        <Line d="M-28 -80l3 10M-21 -79l2 10M-14 -78v10" w={1} />
      </g>
      <Line d={`M${cx - 2 * k} ${fy - 79 * k}Q${cx} ${hand[1]} ${hand}h8`} w={3} />
    </g>
  );
};
const Actor = ({ who, view, scene }: { who: StageCharacter; view: View; scene: string }) => {
  const { role, pose: q } = who;
  const [coat, shade, skin] = clothes[role];
  const h = project(view, q.headCenter),
    n = project(view, q.neckBase),
    hip = project(view, q.pelvis);
  const left = project(view, q.arms.L.shoulder),
    right = project(view, q.arms.R.shoulder);
  const far: Side = q.arms.L.shoulder.z < q.arms.R.shoulder.z ? "L" : "R",
    near = far === "L" ? "R" : "L";
  const wide = Math.max(13, Math.abs(left[0] - right[0]) * 0.5 + 3);
  const [x, y] = patch(left, right, 0.5),
    [u, v] = hip;
  const driver = role === "driver",
    aunt = role === "seller",
    buyer = role === "buyer",
    man = role === "man";
  const fore = aunt || buyer || scene === "stir" || scene === "hello";
  const headScale = view.camera.distance / (view.camera.distance - q.headCenter.z);
  const foot = project(view, q.pelvis.clone().setY(0));
  const atNeck = scene === "rub" && q.arms.L.wrist.z < 0;
  const shadow = (
    <ellipse cx={foot[0] + 8} cy={foot[1]} rx="38" ry="5.1" fill="#663447" opacity=".24" />
  );
  const outfit = `M${x - 5} ${y - 7} Q${x - wide - 4} ${y - 6} ${x - wide} ${y + 9} L${u - 17} ${v + 5}Q${u} ${v + 10} ${u + 17} ${v + 4} L${x + wide} ${y + 6}Q${x + wide + 1} ${y - 7} ${x + 5} ${y - 7}Z`;
  return (
    <g>
      {shadow}
      <Leg who={who} view={view} side={far} back />
      <Leg who={who} view={view} side={near} back={false} />
      {!fore && <Arm who={who} view={view} side={far} scene={scene} />}
      {driver && (
        <g transform={move(u + 10, v - 34)}>
          <path d="M-4 -5L23 -8L28 -5L30 29L0 32Z" fill={red} stroke={ink} strokeWidth="1" />
          <path d="M0 -6L24 -7L26 25L2 27Z" fill={coral} stroke={ink} strokeWidth=".82" />
          <path d="M1 -2L25 -3V2L1 3Z" fill={gold} />
          <path d="M8 9L19 5L15 11L21 10L10 20L13 13L7 14Z" fill={chalk} />
        </g>
      )}
      <path d={outfit} fill={coat} style={{ translate: "var(--paint)" }} />
      <path
        d={outfit}
        fill="none"
        stroke={ink}
        strokeWidth="1.1"
        strokeDasharray="49 1.3 28 1 14 1.6"
      />
      <path
        d={`M${x - wide + 2} ${y + 6}L${u - 7} ${v + 4}L${u - 16} ${v + 5}Z`}
        fill={shade}
      />
      <Line d={`M${u - 14} ${v + 1}q14 3 29 -1`} w={1} c={shade} />
      {aunt ? (
        <path
          d={`M${x - 10} ${y + 5}l1 -10h2v9h15v-9h2l1 10L${u + 16} ${v + 11}h-32Z`}
          fill={paper}
          stroke={ink}
          strokeWidth=".75"
        />
      ) : (
        <g transform={move(x, y)}>
          {driver && <path d={`M${-wide} 10L${wide} 5v6L${-wide} 16Z`} fill={gold} />}
          <path
            d="M-6 -6L0 1L6 -6L10 -3L4 6L0 1L-5 6L-11 -3Z"
            fill={chalk}
            stroke={ink}
            strokeWidth=".7"
          />
          {!driver &&
            times(3).map((i) => <circle key={i} cx="0" cy={9 + 7 * i} r="1.19" fill={ink} />)}
          {buyer && <path d="M-12 -3L10 39" stroke={deep} strokeWidth="3.3" />}
          {man && <path d="M-14 10h10v8l-5 2l-5 -2Z" fill={shade} />}
        </g>
      )}
      <Line d={`M${x} ${y - 6}L${n}L${h}`} w={11.7} />
      <Line d={`M${x} ${y - 6}L${n}L${h}`} w={9.8} c={skin} />
      {fore && <Arm who={who} view={view} side={far} scene={scene} />}
      {atNeck && <Arm who={who} view={view} side={near} scene={scene} />}
      <g transform={move(...h, headScale)}>
        <Face role={role} pose={q} narrow={who.narrow} />
      </g>
      {man && <Bicycle view={view} pose={q} />}
      {!atNeck && <Arm who={who} view={view} side={near} scene={scene} />}
    </g>
  );
};
export const CharacterStage = ({
  camera,
  characters,
  scene,
  children,
  beforeBike,
}: {
  camera: StageCamera;
  characters: StageCharacter[];
  scene: string;
  children?: ReactNode;
  beforeBike?: ReactNode;
}) => {
  const p = projector(camera, 720, 1280);
  return (
    <g>
      {characters.map((who) => {
        const actor = (
          <g transform={p.plane(0)}>
            <Actor who={who} view={{ p, camera }} scene={scene} />
          </g>
        );
        if (scene === "catch") {
          if (who.role === "driver")
            return (
              <g key={who.role}>
                {actor}
                <path
                  d="M-40 636L770 532V1300H-40Z"
                  fill={gold}
                  stroke={ink}
                  strokeWidth="9"
                />
              </g>
            );
          return (
            <g key={who.role} clipPath="url(#strip)">
              {actor}
            </g>
          );
        }
        if (!who.medallion)
          return (
            <g key={who.role}>
              {who.role === "man" && beforeBike}
              {actor}
            </g>
          );
        const [x, y, r] = who.medallion;
        const [hx, hy] = pin(p, who.pose.headCenter);
        const scale = r / (0.256 * p.unit);
        const id = scene + "-" + who.role;
        return (
          <g key={who.role}>
            <clipPath id={id}>
              <circle cx={x} cy={y} r={r} />
            </clipPath>
            <circle cx={x + 6} cy={y + 7} r={r} fill={who.colour ?? paper} />
            <g clipPath={"url(#" + id + ")"}>
              <g transform={move(x - hx * scale, y - hy * scale - r * 0.1, scale)}>{actor}</g>
            </g>
            <circle
              cx={x}
              cy={y}
              r={r}
              stroke={ink}
              fill="none"
              strokeWidth="4"
              strokeDasharray="440 9 48 7"
            />
          </g>
        );
      })}
      {children}
    </g>
  );
};
export const Exchange = ({
  p,
  actors,
  t = 0,
}: {
  p: Projector;
  actors: StageCharacter[];
  t?: number;
}) => {
  const a = actors.find((w) => w.role === "buyer")!,
    b = actors.find((w) => w.role === "seller")!;
  const from = pin(p, b.pose.arms.R.wrist),
    to = pin(p, a.pose.arms.L.wrist),
    k = (p.unit / 100) * 1.06;
  const point = patch([from[0] - 6 * k, from[1] + k], [to[0] + 7 * k, to[1] - 4 * k], t);
  return (
    <g transform={move(...point, k) + " rotate(" + (-14 + 19 * t) + ")"}>
      <path
        d="M-14 -2Q-8 -6 3 -3L3 3Q-6 1 -14 5Z"
        fill="#77c78b"
        stroke={ink}
        strokeWidth=".63"
      />
      <path
        d="M-12 -1Q-9 -4 1 -2V1Q-6 0 -12 3Z"
        fill="none"
        stroke={deep}
        strokeWidth=".47"
      />
      <circle cx="-6" cy="-.38" r="2.1" fill={jade} />
      <Star x={-6} y={-0.38} r={1.43} c={paper} />
      {t < 0.8 && (
        <path
          d="M5 -2Q-1 -5 -1 -1Q-1 1 4 1"
          fill={clothes.seller[2]}
          stroke={ink}
          strokeWidth=".56"
        />
      )}
    </g>
  );
};
