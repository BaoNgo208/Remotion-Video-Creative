import {
  at,
  ease,
  edge,
  gray,
  ink,
  Label,
  paper,
  point,
  purple,
  rad,
  red,
  Screw,
  shade,
  Slow,
  spiral,
  steps,
  View,
  xy,
} from "./plate";

export const Hair = ({ angle, c = purple }: { angle: number; c?: string }) => {
  // The stud is fixed. Only the collet follows the staff.
  const d = spiral(14, 93, 6.8 - angle / 360, -38);
  const [x, y] = point(93, -38);
  return (
    <g stroke={edge(c)}>
      <path d={d} fill="none" strokeWidth="2.1" />
      <path d="M74 -58L106 -84" strokeWidth="9" />
      <Screw x={x} y={y} c={c} r={6} />
      <Screw r={14} c={c} a={angle} />
    </g>
  );
};

export const Rim = ({
  angle,
  c = purple,
  mark = true,
}: {
  angle: number;
  c?: string;
  mark?: boolean;
}) => (
  <g>
    {[11, 6, 0].map((h) => (
      <g
        key={h}
        transform={at(0, h, angle)}
        stroke={edge(c)}
        strokeWidth="1.7"
        fill={h ? shade(c) : c}
      >
        {steps(3).map((i) => (
          <path
            key={i}
            transform={`rotate(${i * 120})`}
            d="M-17 0L-7 -97 Q-7 -112 -23 -117H23Q7 -112 7 -97L17 0Z"
          />
        ))}
        <circle r="28" />
        <path
          fillRule="evenodd"
          d="M-136 0a136 136 0 1 0 272 0a136 136 0 1 0 -272 0M-111 0a111 111 0 1 0 222 0a111 111 0 1 0 -222 0"
        />
        {!h && (
          <>
            {steps(12).map((i) => (
              <g key={i} transform={`rotate(${i * 30})`}>
                {i % 3 === 0 ? (
                  <Screw y={-123} r={8} a={24} c={c} />
                ) : (
                  <circle cy="-123" r="5" fill={shade(c)} />
                )}
              </g>
            ))}
            {mark && (
              <path d="M-8 -136H8V-111H-8Z" fill={red} stroke={edge(red)} />
            )}
          </>
        )}
      </g>
    ))}
  </g>
);

const Gap = ({ p, f }: View) => {
  const k = ease(p, 0.03, 0.96);
  const angle = 126 * Math.sin(((f - 1110) * Math.PI) / 40);
  return (
    <>
      <g
        transform={
          at(360, 415 + 55 * k) + " scale(2.49 " + (0.83 + 0.7 * k) + ")"
        }
      >
        <Rim angle={angle} />
        <Hair angle={angle} />
      </g>
      <g transform={at(360, 562 + 218 * k)}>
        {[-1, 1].map((s) => (
          <g key={s} transform={`scale(${s} 1)`}>
            <path
              d="M83 -142L172 -112L238 87L570 236V484H-1V245L159 159Z"
              fill={shade(purple)}
              stroke={edge(purple)}
              strokeWidth="4"
            />
            <path
              d="M83 -142L162 -203L255 -161L337 24L565 102V239L238 87L172 -112Z"
              fill={purple}
              stroke={edge(purple)}
              strokeWidth="4"
            />
            <path d="M83 -142L159 159L197 133L122 -128Z" fill={edge(purple)} />
            <path d="M121 316L433 176" stroke={edge(purple)} strokeWidth="3" />
          </g>
        ))}
      </g>
      <Slow />
    </>
  );
};

export const Oscillator = (v: View) => {
  const { id, f, t, p } = v;
  if (id === "gap") return <Gap {...v} />;
  const hair = id === "hair",
    back = id === "return";
  const lift = hair ? ease(t, 0, 37) : 0;
  const angle = back
    ? 102 * Math.sin(Math.PI * p)
    : 126 * Math.sin(((f - 1110) * Math.PI) / 40);
  const cy = hair ? 676 : back ? 556 : 529;
  const z = back ? 2.04 : 2.17,
    ys = hair ? 1.01 : back ? z : 1.42 + 0.48 * ease(p);
  const h = hair ? lift * 341 : 0;
  const [hx, hy] = point(93, -38);
  return (
    <>
      {back && (
        <g transform={at(360, cy)}>
          <path
            d="M0 -365V-295"
            stroke={ink}
            strokeWidth="2.6"
            strokeDasharray="8 6"
          />
          <path
            d={`M0 -325A325 325 0 0 1 ${xy(325, Math.max(0.01, angle))}`}
            stroke={edge(purple)}
            strokeWidth="4"
            fill="none"
          />
          <g transform={`rotate(${angle})`}>
            <path d="M0 -325V-284" stroke={ink} strokeWidth="2" />
            <circle cy="-325" r="8" fill={red} />
          </g>
        </g>
      )}
      <g transform={at(360, cy)}>
        {!hair && (
          <g transform={`scale(${z} ${ys})`}>
            <circle
              r="154"
              cy="9"
              fill={gray}
              stroke={edge(gray)}
              strokeWidth="1.4"
            />
            <circle
              r="145"
              cy="5"
              fill={paper}
              stroke={shade(gray)}
              strokeWidth="2"
            />
          </g>
        )}
        <g transform={`scale(${z} ${ys})`}>
          <Rim angle={angle} c={hair ? gray : purple} />
        </g>
        {hair && (
          <>
            <path d={`M0 0V-${h}`} stroke={edge(gray)} strokeWidth="23" />
            <path d={`M0 0V-${h}`} stroke={gray} strokeWidth="17" />
            {[-1, 1].map((s) => (
              <path
                key={s}
                d={`M${s * 195} 0v-${h}`}
                strokeDasharray="9 8"
                stroke={edge(gray)}
                strokeWidth="2"
              />
            ))}
          </>
        )}
        <g transform={at(0, -h) + " scale(" + z + " " + ys + ")"}>
          <Hair angle={angle} />
        </g>
      </g>
      {hair && (
        <Label
          x={360 + hx * z}
          y={cy - h + hy * ys}
          tx={58}
          ty={171}
          t={t - 23}
          s="Dây tóc"
          c={purple}
        />
      )}
      {!hair && !back && (
        <Label
          x={360 + z * 123 * Math.cos(-132 * rad)}
          y={cy + ys * 123 * Math.sin(-132 * rad)}
          tx={410}
          ty={194}
          t={t - 19}
          s="Bánh lắc"
          c={purple}
        />
      )}
      <Slow />
    </>
  );
};
