import {
  at,
  ease,
  edge,
  gold,
  gray,
  Label,
  paper,
  point,
  Screw,
  shade,
  spiral,
  steps,
  View,
  Wheel,
} from "./plate";
import { Crown, Dial } from "./station";

const Bench = () => (
  <g stroke={edge(gray)} strokeWidth="3" fill={gray}>
    <path d="M-30 144L750 5V922L-30 1105Z" fill="#E8E5DA" />
    <g transform="translate(90 136) rotate(-23)">
      <path d="M-10 0Q0 -31 10 0L18 240L8 332L4 104H-4L-8 332L-18 240Z" />
      <path d="M-11 62H11M-11 74H11M-11 86H11" />
    </g>
    <g transform="translate(562 230) rotate(27)">
      <path d="M-9 0H9V-294H-9Z" />
      <rect x="-24" y="-352" width="48" height="250" rx="14" />
      <path d="M-6 0V63L6 59V0" fill={shade(gray)} />
    </g>
    <g transform="translate(598 836)">
      <circle r="87" />
      <circle r="72" fill={paper} />
      {steps(4).map((i) => (
        <Screw
          key={i}
          x={i * 21 - 33}
          y={Math.sin(i * 4) * 29}
          a={38 * i}
          r={13}
        />
      ))}
    </g>
  </g>
);

const Pinch = ({ u }: { u: number }) => (
  <g
    transform="translate(272 0)"
    stroke="#A27758"
    strokeWidth="2.2"
    fill="#E9BF99"
  >
    <g transform={at(0, -26, -4 + u * 9)}>
      <path d="M350 -142 Q215 -155 110 -132 L6 -112 C-66 -96 -57 -8 -16 -3 Q14 1 55 -16 Q142 -49 201 -28 L350 8Z" />
      <path
        d="M-30 -18 Q-10 -13 15 -27 M56 -30Q45 -42 50 -58 M111 -109Q145 -82 141 -64"
        fill="none"
      />
      <path
        d="M-37 -72 Q-16 -110 48 -104 L50 -81 Q1 -53 -37 -72"
        fill="#F5D5B6"
      />
    </g>
    <g transform={at(0, 25, -10 + u * 15)}>
      <path d="M321 169Q236 126 150 56 Q83 5 12 1 C-63 -7 -81 83 -27 118 Q3 144 53 148 Q111 154 185 251 L346 310Z" />
      <path
        d="M-43 68C-44 2 35 7 62 41 Q74 67 40 107 C11 112 -25 94 -43 68Z"
        fill="#F6D6B9"
      />
      <path
        d="M102 63Q115 98 92 126 M112 72Q121 98 106 115 M-24 118Q0 135 49 140"
        fill="none"
      />
    </g>
  </g>
);

export const Drum = ({
  tight,
  a,
  section = false,
}: {
  tight: number;
  a: number;
  section?: boolean;
}) => {
  const d = spiral(23, 120, 4.15 + 1.24 * tight, a, 1 + 0.32 * tight);
  const [x, y] = point(120, a);
  return (
    <g>
      <Wheel z={60} r={150} c={gray} a={a} solid depth={14} />
      <circle
        r="137"
        fill={section ? "url(#cut)" : gray}
        stroke={edge(gray)}
        strokeWidth="2"
      />
      <circle r="124" fill={shade(gray)} stroke={edge(gray)} strokeWidth="2" />
      <circle r="121" cy="3" fill="#F7EED8" />
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path
          d={d}
          transform="translate(0 5)"
          stroke={edge(gold)}
          strokeWidth="11"
        />
        <path d={d} stroke={edge(gold)} strokeWidth="11" />
        <path d={d} stroke={gold} strokeWidth="8.5" />
      </g>
      <circle
        cx={x}
        cy={y}
        r="6"
        fill={gold}
        stroke={edge(gold)}
        strokeWidth="2"
      />
      <Screw c={gold} a={a - 360 * (4.15 + 1.24 * tight)} r={24} />
    </g>
  );
};
export const BenchShot = ({ id, t, p }: View) => {
  const u = ease(t, 1, 22) - ease(t, 22, 33) + ease(t, 33, 55);
  // The ratchet holds the arbor during the return of the fingers.
  const wound = ease(t, 1, 22) + ease(t, 33, 55);
  if (id === "wind")
    return (
      <>
        <Bench />
        <g transform="translate(-126 535) scale(1.85)">
          <Dial a={120} turn={u * 4} />
          <Pinch u={u} />
        </g>
      </>
    );
  if (id === "stem")
    return (
      <>
        <Bench />
        <g transform="translate(246 516) scale(1.52)">
          <circle r="239" stroke={edge(gray)} strokeWidth="3" fill={gray} />
          <circle r="219" stroke={shade(gray)} strokeWidth="6" fill={paper} />
          <Crown turn={u * 4} />
          <rect
            x="89"
            y="-9"
            width="162"
            height="18"
            fill={gray}
            stroke={edge(gray)}
          />
          <rect
            x={246 - 152 * ease(p, 0, 0.36)}
            y="-8"
            width={152 * ease(p, 0, 0.36)}
            height="16"
            fill={gold}
          />
          <g transform="translate(-55 0) scale(.75)">
            <Drum tight={wound * 0.12} a={-46} />
          </g>
          <Wheel x={-55} z={32} r={96} a={wound * 49} c={gold} />
          <Wheel x={89} z={16} r={48} a={11.25 - wound * 98} c={gold} />
          <Screw x={-111} y={-150} />
          <Screw x={22} y={171} />
        </g>
      </>
    );
  const opening = id === "barrel",
    k = opening ? ease(p, 0, 0.55) : 1;
  const tilt = opening ? 0.59 + 0.27 * ease(p, 0.53, 1) : 0.97;
  const y = opening ? 650 - 104 * ease(p, 0.5, 1) : 520;
  const a = opening ? -49 : -49 + ease(p, 0, 1) * 102;
  const [x1, y1] = point(120, a);
  return (
    <>
      <g transform={at(352, y) + " scale(2 " + 2 * tilt + ")"}>
        <ellipse cy="22" rx="158" ry="155" fill="#DAD8CD" />
        <Drum
          a={a}
          tight={
            opening
              ? 0.24 + 0.76 * ease(p, 0.22, 0.74)
              : 1 - 0.41 * ease(p, 0, 1)
          }
          section
        />
        {opening && (
          <g transform={at(0, -k * 545)}>
            <circle
              cy="8"
              r="142"
              fill={shade(gray)}
              stroke={edge(gray)}
              strokeWidth="2"
            />
            <circle r="142" fill={gray} stroke={edge(gray)} strokeWidth="2" />
            <circle r="119" fill="none" stroke={shade(gray)} strokeWidth="2" />
            <Screw r={26} />
          </g>
        )}
      </g>
      {opening ? (
        <Label
          x={352 + 2 * x1}
          y={y + 2 * tilt * y1}
          tx={67}
          ty={198}
          t={t - 67}
          s="Dây cót"
          c={gold}
        />
      ) : (
        <Label
          x={352 + 2 * x1}
          y={y + 2 * tilt * y1}
          tx={73}
          ty={157}
          t={t}
          s="Hộp cót"
          c={gray}
        />
      )}
    </>
  );
};
