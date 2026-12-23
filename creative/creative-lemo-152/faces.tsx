import { Euler } from "three";
import type { Pose } from "./human/types";
import { clamp, DEG } from "./human/curves";
import {
  ink,
  red,
  deep,
  coral,
  chalk,
  peach,
  jade,
  paper,
  gold,
  lilac,
  Line,
  Star,
  move,
} from "./ink";

export const clothes = {
  driver: [jade, deep, "#ef9d66", "#293249"],
  buyer: [gold, "#dd7d33", "#ffc188", "#345662"],
  seller: [coral, red, "#dd875e", "#613653"],
  man: ["#a8b969", "#657643", "#dc8558", "#514159"],
  friend: [lilac, "#755280", "#f6b181", deep],
  late: ["#ffc14e", "#cf7332", "#ef9d66", "#464966"],
};
export type Role = keyof typeof clothes;
type HeadProps = { role: Role; pose: Pose; narrow?: number };
const hair = "#302435",
  shine = "#604150";
export const Face = ({ role, pose: q, narrow = 0 }: HeadProps) => {
  const e = new Euler().setFromQuaternion(q.headQ, "YXZ");
  const dir = Math.sin(e.y),
    yaw = Math.abs(dir),
    flip = dir < 0 ? -1 : 1;
  const rot = (dir * e.x - e.z) / DEG;
  const young = role === "buyer",
    aunt = role === "seller",
    senior = role === "man",
    helmet = role === "driver",
    glasses = role === "friend";
  const bob = young || glasses,
    skin = clothes[role][2],
    grey = senior ? "#e6d7bb" : hair;
  const foreshorten = clamp((yaw - 0.52) / 0.4);
  const eyeY = -1.1 + e.x * (1 - yaw) * 6;
  const contour = `M-12 6 C-20 -8 -10 -17 1 -17 Q16 -17 15 -2 L${15 + foreshorten * 3} 1 Q${17 + foreshorten * 4} 3 15 4 Q16 14 9 16 Q-4 20 -12 6Z`;
  const bangs = q.hair.offset.x * 80 * flip;
  return (
    <g
      transform={`rotate(${rot}) scale(${flip} 1)`}
      stroke={ink}
      strokeWidth=".83"
      fill="none"
    >
      {bob && (
        <g transform={move(bangs, 0)}>
          <path
            fill={hair}
            d="M-15 -8Q-19 -3 -18 7Q-18 15 -23 17Q-17 21 -6 17L9 14Q19 17 20 13Q16 10 16 -3Z"
          />
          <Line d="M-15 6Q-15 14 -18 15" w={1.4} c={shine} />
        </g>
      )}
      {aunt && (
        <>
          <circle cx={-12 + bangs} cy="-15" r="9" fill={hair} />
          <Line d="M-17 -16Q-15 -21 -11 -19" w={1.5} c={shine} />
          <path
            d="M-18 -10Q-25 -12 -23 -18Q-19 -18 -15 -10M-17 -10Q-29 -8 -27 -5Q-25 -2 -17 -10"
            fill={gold}
          />
        </>
      )}
      {role === "late" && (
        <path
          d="M-15 9Q-24 4 -17 -2Q-25 -11 -15 -14Q-17 -23 -6 -20Q0 -27 7 -19Q18 -23 17 -13Q24 -8 14 0Z"
          fill={hair}
        />
      )}
      <path d={contour} fill={skin} style={{ translate: "var(--paint)" }} stroke="none" />
      <path d={contour} strokeDasharray="42 1 24 1 10 1.3" />
      <path d="M-12 1Q-4 16 13 13Q4 22 -9 11Z" fill="#bf5d41" stroke="none" opacity=".56" />
      {senior ? (
        <>
          <path d="M-13 7Q-23 -4 -10 -14Q-2 -20 6 -15Q-10 -14 -7 5Z" fill={grey} />
          <Line d="M-1 -10q5 -2 10 0M2 -8q4 -1 6 0M-14 -5l4 -5" w={0.58} />
        </>
      ) : (
        <path
          d={
            helmet
              ? "M-14 6L-15 -6L2 -13L-7 4Z"
              : glasses
                ? "M-14 5Q-23 -14 -6 -17 Q16 -23 17 -8L10 -8L7 -13L7 -8L-7 -7L-10 3Z"
                : young
                  ? "M-14 4C-22 -12 -8 -21 5 -18Q19 -17 17 -6Q11 -5 6 -12Q0 -5 -11 0L-10 6Z"
                  : aunt
                    ? "M-14 6 Q-24 -12 -5 -17Q13 -22 16 -6Q12 -6 7 -13Q3 -6 -9 -4L-10 5Z"
                    : "M-14 4Q-18 -10 -8 -16Q2 -20 13 -13L17 -9Q11 -4 4 -10Q-6 -4 -8 -8L-10 4Z"
          }
          fill={hair}
        />
      )}
      {!helmet && !senior && <Line d="M-12 -10Q-9 -15 -3 -14M-9 -9l2 -1" c={shine} w={1.9} />}
      {young && (
        <g transform={move(-13, -10)}>
          <path fill={coral} d="M0 0Q-10 2 -9 -5Q-8 -9 0 -2Q3 -10 7 -7Q11 -3 0 0Z" />
          <circle r="1.9" fill={gold} />
        </g>
      )}
      {aunt && <path d="M-17 -4Q-13 -23 6 -17Q-10 -16 -14 -4Z" fill={gold} />}
      {helmet && (
        <>
          <path fill={coral} d="M-15 4Q-26 -20 -3 -22Q13 -24 17 -8L5 -7L-8 -6L-10 4Z" />
          <path
            fill={red}
            stroke="none"
            d="M-16 -2Q-16 -10 -10 -15Q-12 -5 5 -8L-9 -5L-11 3L-15 3Z"
          />
          <path d="M-4 -21Q3 -22 9 -9L5 -8Q2 -16 -4 -21" fill={paper} stroke="none" />
          <path d="M-10 -6Q13 -12 22 -8Q26 -5 17 -5Q10 -7 -10 -6Z" fill={red} />
          <Line d="M-13 -12q2 -5 6 -6" w={1.7} c={chalk} />
          <Line d="M-10 3Q-8 17 6 17" w={2.2} />
        </>
      )}
      <g transform={move(-13 + 3 * yaw, 3)}>
        <path d="M2 3Q-4 7 -5 -1Q-5 -6 0 -3" fill={skin} />
        <Line d="M-3 -1Q-2 -3 0 1" w={0.62} />
        {(aunt || young) && <circle cx="-1" cy="4" r="1.65" fill={aunt ? gold : coral} />}
      </g>
      <ellipse
        cx={-8 + 5 * yaw}
        cy="6.2"
        rx="3.45"
        ry="1.7"
        stroke="none"
        fill="#df6249"
        opacity=".79"
      />
      {[1, -1].map((side) => {
        const k = side === 1 ? 1 - foreshorten * 0.96 : 1;
        const cx = side === 1 ? 6.7 + 6.6 * yaw : -4.5 + 10.9 * yaw;
        const open = (1 - q.blink) * (1 - 0.74 * narrow);
        const pupil = flip * q.gaze[0] * 1.95;
        return (
          <g
            key={side}
            opacity={side === 1 ? clamp(k * 2.2 - 0.4) : 1}
            transform={`translate(${cx} ${eyeY}) scale(${k} 1)`}
          >
            {glasses && <circle r="5.46" cy=".7" fill="#f9d1ab" strokeWidth="1.14" />}
            <path
              d={`M-3.9 ${-4.55 - q.brow * 2} q3 ${-1.95 - q.brow} 7 ${-0.18 + side * 0.65}`}
              strokeWidth={senior ? 1.95 : 1.16}
              stroke={senior ? grey : ink}
            />
            {open > 0.14 ? (
              <g transform={`scale(1 ${open})`}>
                <ellipse rx="3.86" ry="4.25" fill={chalk} strokeWidth=".57" />
                <ellipse
                  cx={pupil}
                  cy={-0.98 * q.gaze[1]}
                  rx="1.88"
                  ry="3.02"
                  fill={ink}
                  stroke="none"
                />
                <circle
                  cx={pupil - 0.43}
                  cy={-1.92 - 0.98 * q.gaze[1]}
                  r=".68"
                  fill={chalk}
                  stroke="none"
                />
                {(bob || aunt) && <Line d="M-2 -3l-2 -1.2M-3 -2l-2 -.6" w={0.68} />}
              </g>
            ) : (
              <Line d="M-3 0 Q0 2 3 0" w={0.97} />
            )}
          </g>
        );
      })}
      {glasses && <Line d={`M${0.9 + 10 * yaw} 0h1.6M-12 0L${-10 + 11 * yaw} -1`} w={1.1} />}
      <path
        d={`M${1 + 10 * yaw} 1q${2 + yaw * 3} 2 1.4 3.15l-1.8 .1`}
        fill={peach}
        strokeWidth=".62"
      />
      <g transform={move(1 + 8.4 * yaw, 8.3)}>
        {q.mouth > 0.15 ? (
          <path
            fill={ink}
            d={`M${-2 - 3 * q.smile} -1 Q0 ${q.smile * 3 - 1} 2 -1 Q3 ${1 + 9 * q.mouth} -1 ${1 + 7 * q.mouth} Q-3 2 ${-2 - 3 * q.smile} -1Z`}
          />
        ) : (
          <Line d={`M${-2.8 - 3 * q.smile} -1Q-1 ${0.1 + q.smile * 6} 2.5 -.5`} w={1.03} />
        )}
        {senior && (
          <path
            d="M0 -2Q-4 -5 -9 .5Q-6 2 0 -.4Q2 1 6 .5Q4 -3 0 -2"
            fill={grey}
            strokeWidth=".6"
          />
        )}
        {helmet && <Line d="M-7 1l-1 1M-5 2l-1 1M-3 3l-1 1" w={0.45} />}
      </g>
      {young && <Star x={-14} y={-12} r={1.65} c={paper} />}
    </g>
  );
};
