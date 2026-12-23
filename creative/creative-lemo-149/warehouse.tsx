import { Hand, Bust, Fencer } from "./actors";
import { Boat, Haze, Sky, Town, Water, Pine, Roof } from "./lands";
import { Brush, Grip } from "./morning";
import {
  Shot,
  repeat,
  move,
  block,
  flat,
  line,
  rect,
  oval,
  ease,
  step,
  blue,
  paper,
  ink,
  red,
  bark,
  straw,
  leaf,
  grain,
  bale,
  Crest,
  Seal,
  label,
} from "./print";

export const Dock = ({ f }: Shot) => {
  const a = ease(f, -8, 54);
  return (
    <>
      <Sky x={486} sun={268} />
      <Haze x={441 - f * 0.4} y={329} />
      <Town x={-14} y={456} s={0.79} />
      <Water y={549} f={f} />
      <Boat x={704 - a * 334} y={812 + 4 * Math.sin(step(f, 12) / 10)} s={1.05} />
      {rect(0, 892, 724, 396, "url(#slats)", 5)}
      {rect(42, 605, 85, 293, bark, 5)}
      {oval(84, 608, 44, 21, straw, 5)}
      {oval(84, 608, 31, 14, "none", 2, bark)}
      {oval(81, 607, 18, 9, "none", 2, bark)}
      {repeat(4, (i) => line(`M35 ${696 + i * 16}q50 24 103 0`, paper, 10))}
      {line("M84 730Q222 956 568 881", ink, 15)}
      {line("M84 730Q222 956 568 881", straw, 8)}
    </>
  );
};

export const Bill = ({ f }: Shot) => {
  const t = ease(f, 0, 25);
  return (
    <>
      {rect(0, 0, 720, 1280, blue)}
      {repeat(7, (j) => (
        <g transform={move(j % 2 ? -155 : -21, 14 + j * 175)}>
          {repeat(4, (i) => bale(i * 303, 0, 2.04))}
        </g>
      ))}
      <g transform={move(333, 641 - 120 * t, 1, -9)}>
        {rect(-242, -338, 483, 731, paper, 5)}
        {rect(-217, -314, 433, 679, "none", 3, bark)}
        {rect(-201, -296, 400, 645, "none", 1.5, bark)}
        <g transform={move(0, -231, 1.6)}>
          <Crest c={red} />
        </g>
        {label(0, -118, "Giao kho", 53)}
        {line("M-172 -81H173M-171 -71H172M-175 196H176", bark, 3)}
        {label(0, 90, "100", 160, ink)}
        {label(0, 161, "bao gạo", 52)}
        <g opacity={ease(f, 33, 38)}>
          <Seal x={112} y={273} s={2.4 - 0.74 * ease(f, 37, 42)} />
        </g>
      </g>
      <Hand x={488} y={754 - 102 * t} r={21} s={1.32} />
    </>
  );
};

export const Missing = ({ f }: Shot) => {
  const a = ease(f, 8, 78);
  const closer = ease(f, 95, 143);
  const count = Math.min(99, Math.floor(a * 100));
  // Reading order follows the handscroll. Final position sits to the left.
  return (
    <>
      {rect(0, 0, 720, 1280, ink)}
      <g transform={`translate(${167 * closer} ${-406 * closer}) scale(${1 + 0.41 * closer})`}>
        {rect(-189, 120, 199, 842, "url(#slats)", 4)}
        {rect(28, 195, 666, 704, blue, 5)}
        {repeat(10, (j) => (
          <g transform={move(0, 248 + j * 65)}>
            {rect(34, 22, 656, 15, bark, 3)}
            {line("M35 24H688", straw, 2.2)}
            {repeat(10, (k) => {
              const index = 10 * j + k;
              const x = 650 - k * 64.5;
              if (index === 99)
                return (
                  <g opacity={ease(f, 63, 80)}>
                    <rect
                      x={x - 31}
                      y={-22}
                      width={61}
                      height={44}
                      fill="none"
                      stroke={red}
                      strokeWidth={5}
                      strokeDasharray="8 4"
                    />
                    {label(x, 14, "?", 39, paper)}
                    <path
                      d={`M${x - 31} -22q33 -19 63 4q20 23 -3 41q-42 19 -66 -6q-9 -19 9 -35`}
                      pathLength={1}
                      fill="none"
                      stroke={red}
                      strokeWidth={4.1}
                      strokeDasharray={1}
                      strokeDashoffset={1 - ease(f, 103, 133)}
                      strokeLinecap="round"
                    />
                  </g>
                );
              return (
                <g opacity={index < count ? 1 : 0.55}>
                  {bale(x, 0, 0.415)}
                  {count === index + 1 && count !== 99 ? line(`M${x - 26} 24h52`, red, 7) : null}
                </g>
              );
            })}
          </g>
        ))}
      </g>
      {rect(15, 0, 690, 177, "url(#slats)", 4)}
      {rect(0, 172, 730, 30, bark, 6)}
      <g transform={move(358, 126)}>
        {rect(-198, -67, 396, 138, paper, 5)}
        {rect(-188, -58, 376, 120, "none", 1.6)}
        {label(-79, 35, String(count), 93, count === 99 ? red : ink)}
        {label(75, 28, "/ 100", 64)}
      </g>
      {rect(22, 901, 682, 400, "url(#slats)", 5)}
      {repeat(5, (i) => grain(219 + i * 42, 927 - 6 * (i % 2), 0.77, 69 * i))}
    </>
  );
};
export const BrushDown = ({ f }: Shot) => {
  const a = ease(f, 3, 20);
  return (
    <>
      {rect(0, 0, 720, 1280, "url(#slats)")}
      <g transform={move(-27, 530, 1, -13)}>
        {rect(-37, -566, 373, 1034, paper, 6)}
        {repeat(5, (i) => line(`M${i * 62} -546V436`, bark, 2))}
        {repeat(4, (i) =>
          line(`M44 ${-309 + i * 82}l-12 27l13 -7M117 ${-350 + i * 82}l-28 32l4 24l20 -39`, ink, 6),
        )}
        {label(155, -184, "99", 79, red)}
      </g>
      <Brush x={314 + a * 93} y={690 + 78 * a} s={1.43} r={14 - 27 * a} />
      <Hand x={355 - 68 * a + 360 * ease(f, 20, 40)} y={387 + 93 * a} s={1.26} r={-27} />
      {grain(497, 833, 1.6, 15)}
      {grain(555, 859, 1.25, -21)}
      {grain(598, 789, 1.25, 72)}
    </>
  );
};

export const Trail = ({ f, n }: Shot) => {
  const a = ease(f, -9, n);
  return (
    <>
      <Water y={-90} f={f} />
      {rect(0, 620, 720, 850, blue)}
      <g transform={move(0, -656 + 850 * a)}>
        {block("M-92 -53L846 98V2124H-98Z", "url(#slats)", 6)}
        {line("M-36 -11L794 127", ink, 13)}
        {repeat(19, (i) => {
          const x = 375 + Math.sin(0.52 * i + 1.1) * 154 + Math.cos(i * 29) * 60;
          return grain(x, 119 + i * 75, 1.24 + (i % 3) * 0.36, i * 73);
        })}
        {bale(771, 2, 3.15, -21)}
        {line("M447 -11Q481 130 631 101T720 254", paper, 6)}
        {rect(28, -64, 118, 617, bark, 6)}
        {line("M48 -2V441M94 137L101 524", ink, 3)}
        {block("M2 490L163 500L196 609L-25 587Z", ink)}
      </g>
    </>
  );
};

export const Sew = ({ f }: Shot) => {
  const p = ease(f, 13, 88);
  const draw = ease(f, 46, 85);
  const x = 370 + 147 * draw,
    y = 716 - 195 * draw;
  return (
    <>
      <Sky />
      <Water y={547} f={f} />
      <g transform={`translate(${-110 * p} ${-361 * p}) scale(${1 + 0.32 * p})`}>
        <g transform={move(199, 399, 1.49)}>
          <Bust f={f} worker />
        </g>
        <Roof x={305} y={101} s={2.46} />
        {block("M-175 917Q-39 615 144 612Q216 599 330 654L829 811V1408H-124Z", "url(#reed)", 6)}
        {repeat(3, (i) => (
          <g transform={move(-3 + i * 308, 0)}>
            {line("M176 625Q55 654 -19 1056", ink, 28)}
            {line("M176 625Q55 654 -19 1056", paper, 19)}
            {repeat(10, (j) => line(`M${128 - j * 11} ${645 + j * 26}l15 14`, bark, 3))}
          </g>
        ))}
        <g transform={move(338, 792, 1, 21)}>
          {flat(
            `M-155 1L-81 -9L-30 -5L17 -11L50 ${-18 + 15 * draw}L127 -2L53 ${26 - 20 * draw}L-33 9L-82 11Z`,
          )}
          {repeat(7, (i) => line(`M${-120 + i * 29} -19l14 38`, paper, 7))}
          {repeat(6, (i) => line(`M${-106 + i * 29} 19l15 -38`, bark, 4))}
          {grain(72, 31, 1, 40)}
          {grain(142, 87, 1.1, -21)}
          {grain(135, 123, 0.89, 38)}
        </g>
        {line(`M382 799Q${563 - 129 * draw} ${991 - 319 * draw} ${x} ${y}`, ink, 9)}
        {line(`M382 799Q${563 - 129 * draw} ${991 - 319 * draw} ${x} ${y}`, paper, 5)}
        {line(`M${x - 27} ${y + 53}L${x + 17} ${y - 36}`, ink, 5)}
        <Hand x={x - 7} y={y - 10} r={-29} s={1.06} worker />
      </g>
    </>
  );
};

export const Last = ({ f }: Shot) => {
  const a = ease(f, 2, 24);
  return (
    <>
      {rect(0, 0, 720, 1280, blue)}
      {repeat(4, (j) => (
        <g transform={move(0, 37 + j * 259)}>
          {rect(-20, 111, 862, 44, bark, 5)}
          {line("M0 116H748", straw, 4)}
          {repeat(3, (i) => (i !== 0 || j !== 3 ? bale(188 + 390 * i, 0, 2.43) : null))}
        </g>
      ))}
      <g transform={move(-217 + 403 * a, 781 + 33 * a)}>
        {bale(0, 0, 2.45)}
        {repeat(6, (i) => line(`M${-52 + i * 29} 34l11 41`, paper, 7))}
      </g>
      <Hand x={-144 + 334 * a - 390 * ease(f, 25, 44)} y={719} r={177} s={1.33} worker />
      {rect(0, 970, 720, 333, "url(#slats)")}
    </>
  );
};

export const Book = ({
  home = false,
  closed = 0,
  written = 1,
  stamp = 1,
}: {
  home?: boolean;
  closed?: number;
  written?: number;
  stamp?: number;
}) => {
  const cover = home ? red : blue;
  const remaining = Math.max(0, 1 - 2 * closed);
  const shut = Math.max(0, 2 * closed - 1);
  return (
    <g>
      {rect(-13, -224, 308, 462, cover, 6)}
      {rect(1, -215, 282, 436, paper, 4)}
      {rect(15, -201, 251, 405, "none", 2, bark)}
      {label(140, -123, home ? "Sổ nhà" : "Sổ kho", 54)}
      {line("M17 -94H264M18 -86H265", bark, 2)}
      {home ? (
        <>
          {repeat(5, (i) => line(`M29 ${-49 + i * 53}h218`, bark, 1.6))}
          {label(66, 0, "Dầu", 31)}
          {label(67, 53, "Vải", 31)}
          {line("M119 -51V161M187 -50V162", bark, 2)}
        </>
      ) : (
        <>
          {repeat(3, (i) => (
            <g opacity={ease(written, 0.3 * i, 0.3 * i + 0.28)}>
              {label(77 + i * 62, 33, "100"[i], 105)}
            </g>
          ))}
          {label(139, 87, "bao", 43)}
          <g opacity={stamp}>
            <Seal x={196} y={146} s={2.39 - stamp * 0.7} />
          </g>
        </>
      )}
      {remaining > 0 && (
        <g transform={`scale(${remaining} 1)`}>
          {rect(-295, -224, 295, 462, cover, 5)}
          {rect(-283, -215, 281, 436, paper, 3)}
          {repeat(6, (i) => line(`M${-266 + i * 43} -199V199`, bark, 1.6))}
          {repeat(5, (i) => (
            <g transform={move(-238 + i * 43, -165 + (i % 2) * 33)}>
              {repeat(5 - (i % 3), (j) =>
                line(
                  `M-10 ${j * 52}l19 -6M-5 ${j * 52 - 14}l-6 39l19 -11M-2 ${j * 52 + 12}l8 9`,
                  ink,
                  3.8,
                ),
              )}
            </g>
          ))}
        </g>
      )}
      {shut > 0 && (
        <g transform={`scale(${shut} 1)`}>
          {rect(-3, -224, 300, 463, cover, 5)}
          {rect(17, -200, 260, 414, "none", 3, paper)}
          {rect(27, -190, 240, 392, "none", 1.3, paper)}
          <g transform={move(145, -96, 1.93)}>
            <Crest />
          </g>
          {rect(47, -13, 199, 93, paper, 3)}
          {label(146, 48, home ? "Sổ nhà" : "Sổ kho", 48)}
        </g>
      )}
      {repeat(9, (i) => line(`M-13 ${-188 + i * 47}h30`, ink, 6))}
    </g>
  );
};
export const Received = ({ f }: Shot) => {
  const a = ease(f, 3, 33);
  return (
    <>
      {rect(0, 0, 720, 1280, "url(#slats)")}
      <g transform={move(342, 523, 1.03, -11)}>
        <Book written={a} stamp={ease(f, 41, 45)} />
        <g transform={move(440 * ease(f, 34, 49), -90 * ease(f, 34, 49))}>
          <Brush x={57 + a * 161} y={28} r={31} />
          <Grip x={135 + a * 161} y={-102} r={31} />
        </g>
      </g>
    </>
  );
};

export const Yard = ({ f, close = false }: { f: number; close?: boolean }) => {
  const t = step(f);
  const s = close ? 0.99 : 0.64;
  return (
    <>
      <Sky dusk sun={close ? 218 : 340} x={close ? 415 : 476} />
      <Haze x={117 - t * 0.49} y={361} s={0.72} />
      {rect(-25, 464, 828, 807, straw)}
      {rect(-30, close ? 343 : 468, 810, close ? 320 : 195, paper)}
      {repeat(9, (i) => rect(i * 100 - 18, close ? 343 : 461, 14, close ? 332 : 214, bark, 2))}
      {rect(-10, 651, 822, 31, ink)}
      <g transform={move(0, close ? -125 : 0)}>
        {rect(0, 445, 720, 27, blue, 4)}
        {repeat(22, (i) => line(`M${-40 + i * 36} 442l23 -27h47`, ink, 6))}
      </g>
      {repeat(17, (i) =>
        line(`M${(103 * i) % 557} ${711 + i * 29}l${102 + 113 * Math.sin(i)} -3`, bark, 2, 0.6),
      )}
      <Pine x={close ? -173 : -63} y={520} s={close ? 1.04 : 1.4} />
      {repeat(2, (i) => {
        const side = i === 0 ? 1 : -1;
        const x = 360 - 285 * side * s,
          y = 890 - 280 * s;
        return (
          <g transform={move(x, y, s)}>
            {oval(0, 278, 175, 13, bark)}
            <Fencer side={side} f={close ? f : 0} />
          </g>
        );
      })}
      {repeat(8, (i) => (
        <g
          transform={move(
            52 + 80 * i + t * 1.4 + 37 * Math.sin(i + t / 21),
            207 + i * 66 + t * 1.86,
            0.77 + Math.sin(i) * 0.2,
            t * 3 + i * 57,
          )}
        >
          {flat("M-23 0L-4 -8L-9 -20L6 -10L19 -17L14 -2L28 6L6 10L-5 21L-3 9Z", i % 3 ? red : leaf)}
        </g>
      ))}
      <Pine x={798} y={1396} reverse s={1.26} />
    </>
  );
};
export const Practice = ({ f }: Shot) => <Yard f={f} close />;
