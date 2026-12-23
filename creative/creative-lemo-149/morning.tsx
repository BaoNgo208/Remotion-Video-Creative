import { Hand, Sword, Bust } from "./actors";
import { Sky, Haze, Castle, Lattice, Pine, Town, Water, Boat, Birds, Porter } from "./lands";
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
  sea,
  paper,
  ink,
  red,
  bark,
  straw,
  leaf,
  heap,
  grain,
  light,
  bale,
  Crest,
} from "./print";

export const Hilt = ({ f, belt = false }: { f: number; belt?: boolean }) => {
  const a = ease(f, 1, 21);
  const b = ease(f, 6, 39);
  const dx = belt ? 140 * (1 - b) : 0;
  return (
    <>
      {rect(0, 0, 720, 1280, "url(#hemp)")}
      {block("M-50 -60L391 414L812 -31L697 -77L406 264L157 -61Z", ink)}
      {block("M106 -32L401 307L740 -11L800 -65L402 226L231 -33Z", paper)}
      {line("M37 0L394 389L781 13", blue, 9)}
      {belt ? (
        <g transform={move(340, -49, 1.17)}>
          <Bust f={f} />
        </g>
      ) : (
        <g transform={move(187, 183, 2)}>
          <Crest />
        </g>
      )}
      {rect(-5, 673, 760, 625, "url(#stripe)", 6)}
      <g transform={belt ? move(0, 301, 0.88, -7) : move(-67, -107, 1.38, 3)}>
        {block("M-198 317L840 516V869L-210 566Z", bark, 6)}
        {repeat(12, (i) => line(`M-192 ${325 + i * 20}l1031 227`, i % 3 ? straw : ink, 5))}
        <Sword x={417} y={548} s={0.93} r={25} />
        <Sword x={367 - dx} y={399 - dx * 0.47} s={1.18} r={18} />
        {block("M529 448L747 491L725 809L514 757Z", "url(#stripe)", 6)}
        {line("M534 456L524 747M554 460L541 754", red, 7)}
        {block("M536 490L686 503L704 576L550 562Z", ink)}
        <Hand
          x={belt ? 227 - dx : 74 + 123 * a}
          y={belt ? 339 - dx * 0.47 : 305 + 131 * a}
          s={1.57}
          r={belt ? -19 : -27 + 12 * a}
        />
      </g>
    </>
  );
};
export const Belt = ({ f }: Shot) => <Hilt f={f} belt />;

export const Count = ({ f }: Shot) => {
  const first = ease(f, 8, 19),
    second = ease(f, 29, 38);
  const transfer = ease(f, 19, 29);
  const contactY = 244 - 258 * first + 316 * transfer - 258 * second;
  return (
    <>
      {rect(0, 0, 720, 1280, "url(#slats)")}
      <g transform={move(353, 551, 1, -15)}>
        {rect(-502, -516, 921, 777, paper, 4)}
        {repeat(12, (j) => rect(-475 + j * 78, -500, 1.8, 752, bark))}
        {rect(-470, -348, 941, 805, bark, 8)}
        {rect(-436, -316, 872, 735, ink, 5)}
        {repeat(11, (j) => {
          const x = -396 + j * 79;
          const p = j === 4 ? first : j === 5 ? second : j % 3 ? 0 : 1;
          const group = j === 4 ? 2 : j === 5 ? 3 : 1;
          const bead = (y: number, c: string) => (
            <g transform={move(x, y)}>
              {block("M-37 -7L-20 -26H20L37 -7V6L20 26H-20L-37 7Z", c, 3)}
              {flat("M-37 -5H37L37 6L-37 7Z", bark)}
              {line("M-23 -14L-15 -21H10", paper, 3)}
            </g>
          );
          return (
            <g>
              {rect(x - 5, -316, 10, 735, straw)}
              {bead(-281, straw)}
              {bead(-226 + 43 * (j % 2), straw)}
              {repeat(5, (k) =>
                bead(151 + k * 58 - (k < group ? 258 * p : 0), j === 5 ? red : straw),
              )}
            </g>
          );
        })}
        {rect(-444, -152, 889, 29, bark, 5)}
        {line("M-429 -144H433", straw, 4)}
        {repeat(3, (j) => oval(-235 + j * 237, -137, 6, 6, paper))}
        <Hand x={-80 + 79 * transfer} y={contactY} s={1.46} r={42} />
      </g>
    </>
  );
};
export const Portrait = ({ f, n }: Shot) => {
  const m = ease(f, 0, n - 7);
  return (
    <>
      <Sky sun={316} x={152} />
      <Haze x={135 - 55 * m} y={361} />
      <Town x={67} y={570} s={0.9} />
      <Pine x={665} y={628} s={1.12} reverse />
      <g transform={move(567 - 87 * m, 459 - 102 * m, 3.36 - 1.18 * m)}>
        <Bust f={f} />
      </g>
    </>
  );
};

const Bowl = ({
  x,
  y,
  s = 1,
  rice = false,
}: {
  x: number;
  y: number;
  s?: number;
  rice?: boolean;
}) => (
  <g transform={move(x, y, s)}>
    {oval(0, 145, 116, 26, ink)}
    {rect(-70, 112, 140, 36, red, 4)}
    {block("M-164 -5Q-146 143 0 138Q146 143 164 -5Z", rice ? paper : red, 5)}
    {oval(0, -6, 164, 63, ink, 4)}
    {rice ? (
      <>
        {oval(0, -6, 151, 55, light)}
        {heap(0, -16, 1.05)}
        {line("M-137 57Q1 124 137 57M-119 82Q0 146 119 82", sea, 6)}
        {repeat(5, (i) => (
          <g transform={move(i * 51 - 103, 71 - (i - 2) ** 2 * 5, 0.47)}>
            <Crest c={sea} />
          </g>
        ))}
      </>
    ) : (
      <>
        {oval(0, -2, 149, 51, bark, 4, straw)}
        {repeat(11, (i) => (
          <g transform={move(107 * Math.sin(i * 7), 27 * Math.cos(i * 8), 1, i * 44)}>
            {i % 3 ? oval(0, 0, 12, 6, leaf, 2) : rect(-12, -12, 24, 22, paper, 2)}
          </g>
        ))}
        {line("M-136 67Q0 140 136 67", ink, 8)}
      </>
    )}
  </g>
);

export const Meal = ({ f }: Shot) => {
  const p = ease(f, 1, 60);
  return (
    <>
      <Sky sun={396 - 158 * p} x={397} />
      <Haze x={271 + 35 * p} y={288} />
      {rect(-10, 0, 142, 556, paper)}
      {repeat(7, (i) => rect(-10, i * 81, 143, 6, bark))}
      {rect(114, 0, 31, 559, ink)}
      {rect(597, 0, 40, 550, ink)}
      {rect(627, 0, 121, 557, paper)}
      {repeat(7, (i) => rect(631, i * 81, 144, 7, bark))}
      {rect(-5, 402, 773, 92, ink)}
      {rect(-10, 440, 850, 987, "url(#slats)")}
      <g transform={move(0, -30 * p)}>
        {block("M-126 592L664 452L857 986L-8 1146Z", red, 6)}
        {block("M-104 604L652 472L831 972L-21 1122Z", ink)}
        <Bowl x={496} y={590} s={0.98} />
        {oval(510, 833, 143, 70, paper, 4)}
        {oval(510, 833, 121, 55, paper, 4, sea)}
        {repeat(5, (i) => (
          <g transform={move(440 + i * 30, 828 + Math.sin(i * 1.5) * 10, 1, 18)}>
            {block("M-28 -25Q41 -45 21 26Q-25 57 -28 -25Z", straw)}
            {line("M-20 -21Q22 -23 16 13", paper, 4)}
          </g>
        ))}
        <Bowl x={177} y={727} rice s={1.17} />
        {line("M49 968L579 923M50 983L588 950", straw, 9)}
        {repeat(4, (i) => (
          <g opacity={0.65} transform={move(408 + i * 55, 561, 1, Math.sin(i + step(f) / 26) * 7)}>
            {flat(
              `M0 0Q-49 -31 -18 -70T${12 * Math.sin(i + step(f) / 17)} -184Q58 -135 3 -70Q-22 -38 0 0`,
              paper,
            )}
          </g>
        ))}
      </g>
    </>
  );
};

export const River = ({ f, n }: Shot) => {
  const t = ease(f, 3, n - 10);
  return (
    <>
      <Sky sun={271} x={407 - 65 * t} />
      <Haze x={570 - 61 * t} y={326} />
      <g transform={move(-245 * t, 0)}>
        <Castle x={179} y={516} s={0.47} />
        <Town x={23} y={530} s={1.08} />
        <Water y={673} f={f} />
        <Boat x={836 - 100 * t} y={784} s={0.64} />
      </g>
      <g transform={move(-463 * t, 5)}>
        {block("M-104 846Q411 630 1159 1018L1160 1097Q423 730 -99 948Z", bark, 5)}
        {block("M-100 690Q425 504 1159 889V903Q424 534 -100 712Z", ink)}
        {repeat(11, (i) => rect(i * 113, 611 + (i * 113 - 334) ** 2 * 0.00037, 18, 222, ink))}
        <g transform={move(285, 646, 0.36)}>
          {block("M-104 179L-164 317L-20 313L10 274L90 314L152 304L114 164Z", "url(#stripe)")}
          <g transform="scale(-.7 .7)">
            <Bust f={20} />
          </g>
          <Sword x={42} y={172} s={0.44} r={164} />
          <Sword x={22} y={189} s={0.36} r={167} />
        </g>
        {line("M-30 746Q411 583 1159 940", ink, 13)}
      </g>
      <Pine x={-34 - 189 * t} y={429} s={1.56} />
      <Pine x={805} y={1328} s={1.18} reverse />
    </>
  );
};

export const Keep = ({ f, n }: Shot) => {
  const a = ease(f, 0, n);
  return (
    <>
      <Sky x={539} sun={274} />
      <Haze x={171 - 110 * a} y={317} />
      <Castle x={325} y={672} s={1.03} />
      <Haze x={692 - 114 * a} y={547} s={0.8} />
      <Town x={41} y={792} s={1.1} />
      <Water y={916} f={f} />
      <Pine x={-71} y={963} s={1.59} />
      <Pine x={730} y={1165} s={1.45} reverse />
      <Birds f={f} />
    </>
  );
};
export const Brush = ({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) => (
  <g transform={move(x, y, s, r)}>
    {block("M-10 -56L-9 -439Q1 -450 10 -439L12 -56Z", straw)}
    {rect(-11, -95, 24, 43, ink)}
    {block("M-10 -55Q-29 -23 0 0Q29 -20 12 -55Z", paper)}
    {flat("M-15 -35Q0 -26 17 -38Q14 -13 -1 1Q-16 -20 -15 -35")}
    {line("M4 -421L6 -103", bark, 2)}
  </g>
);

export const Grip = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g transform={move(x, y, 1, r - 25)}>
    {block(
      "M-22 -8Q-17 -32 16 -35L71 -43Q109 -44 149 -28L268 -69L301 70L162 66Q117 88 65 84L18 75Q-4 65 4 54Q-17 42 -6 30Q-31 21 -17 7Z",
      "#f1c39a",
      3.4,
    )}
    {line(
      "M-17 6L18 -9L68 -11M-8 30L22 15L63 15M4 54L26 40L68 42M20 74L38 61M-10 -9L3 -12M-10 17L7 9M-1 42L11 34",
      bark,
      2.4,
    )}
    {block("M111 17Q89 52 54 45L13 18Q-7 -1 22 -10L57 6L69 5", "#f1c39a", 3.2)}
    {line("M18 -6L37 5L24 19L12 10M54 9L48 20", bark, 2)}
    {block("M165 -50L194 100L256 104L231 -61Z", paper)}
    {block("M194 -67L227 132L570 236L521 -211Z", "url(#hemp)", 4)}
    {line("M196 -65L226 131", ink, 15)}
  </g>
);

export const Clerk = ({ f }: Shot) => {
  const a = step(f);
  const x = 224 + 59 * ease(a, 19, 81),
    y = 797 + 20 * Math.sin(a / 7);
  return (
    <>
      <Lattice />
      {rect(0, 367, 730, 763, blue)}
      {repeat(4, (i) => bale(103, 451 + 108 * i, 1.35))}
      <g transform={move(489, 324, 1.68)}>
        <Bust f={f} />
      </g>
      {block("M-48 782L712 701L833 1392H-74Z", "url(#slats)", 5)}
      {block("M31 792L529 742L687 923L124 958Z", paper)}
      {repeat(9, (i) => line(`M${86 + i * 52} ${788 - i * 5}l91 151`, bark, 1.5))}
      {line(`M173 813Q192 801 ${x} ${y}`, ink, 4)}
      <Brush x={x} y={y} s={0.69} r={25} />
      <Grip x={x + 62} y={y - 133} r={25} />
      {rect(-23, -23, 81, 1330, bark, 6)}
    </>
  );
};

export const Measure = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={move(x, y, s)}>
    {block("M-154 -12L-86 -60L161 -50L107 26L-154 19Z", ink)}
    {heap(1, -20, 1.01)}
    {block("M-158 -23L101 1V159L-158 132Z", straw, 5)}
    {block("M101 1L161 -50V95L101 159Z", bark, 4)}
    {line("M-157 -5L96 17M-157 108L95 133M-117 -14V132M65 0V149", bark, 3)}
    {repeat(5, (i) => rect(67, 15 + i * 29, 31, 12, ink))}
    {repeat(4, (i) => rect(-158, -5 + i * 36, 35, 13, ink))}
    <g transform={move(-27, 64, 1.5)}>
      <Crest c={ink} />
    </g>
  </g>
);
export const Scoop = ({ x, y, r, s = 1 }: { x: number; y: number; r: number; s?: number }) => (
  <g transform={move(x, y, s, r)}>
    {block("M116 -16H466V5H116Z", bark)}
    {block("M-132 -46L130 -51L118 40Q36 90 -91 56Z", "url(#reed)", 5)}
    {oval(0, -46, 132, 45, ink, 4)}
    {heap(1, -48, 0.9)}
    {line("M-103 12Q18 43 121 10", ink, 5)}
  </g>
);
export const Tax = ({ f }: Shot) => {
  const a = ease(step(f), 5, 31);
  return (
    <>
      <Sky x={255} sun={-142} />
      <Haze x={132} y={310} />
      {repeat(8, (i) => (
        <g transform={move(0, 459 + i * 65)}>
          {rect(-14, 0, 771, 65, i % 2 ? leaf : straw)}
          {repeat(17, (j) => line(`M${j * 55} 0l-105 64`, ink, 2))}
          {line("M0 0H745", paper, 6)}
        </g>
      ))}
      {rect(0, 821, 720, 469, "url(#slats)")}
      <Scoop x={355} y={371} r={-11 - a * 33} s={1.19} />
      <Hand
        x={355 + 274 * Math.cos(((-11 - a * 33) * Math.PI) / 180)}
        y={361 + 274 * Math.sin(((-11 - a * 33) * Math.PI) / 180)}
        r={-20 - 24 * a}
        s={0.9}
        worker
      />
      {repeat(36, (i) => {
        const age = (f - i * 0.91 - 12) / 18;
        return age > 0 && age < 1
          ? grain(221 + 31 * Math.sin(i * 3.5), 415 + 300 * age * age, 0.68, i * 37 + age * 72)
          : null;
      })}
      <Measure x={311} y={702} s={1.59} />
    </>
  );
};

export const Porters = ({ f, n }: Shot) => {
  const p = ease(f, 1, n);
  return (
    <>
      <Sky sun={-148} />
      <Town x={76 - 89 * p} y={478} />
      <Water y={585} f={f} />
      <Boat x={519 - 68 * p} y={725} s={0.68} />
      <g transform={move(-414 * p, 0)}>
        {repeat(4, (i) => rect(20 + i * 369, 0, 46, 1350, bark, 6))}
        {rect(-10, -5, 1190, 136, "url(#slats)", 5)}
        {rect(-16, 125, 1233, 47, ink)}
        {rect(-20, 784, 1249, 564, "url(#slats)")}
        <Porter x={153} y={577} s={1.67} />
        <Porter x={644} y={541} s={1.76} alt />
        {repeat(7, (i) => {
          const v = ease(f, 33 + i * 3, 55 + i * 3);
          return (
            <g opacity={ease(f, 31 + i * 3, 35 + i * 3)}>
              {grain(424 + 8 * i + 28 * v, 479 + v * v * 387, 0.83, i * 38 + v * 80)}
            </g>
          );
        })}
      </g>
      {rect(-5, 886, 740, 444, blue)}
      {line("M0 882H721", ink, 12)}
    </>
  );
};
