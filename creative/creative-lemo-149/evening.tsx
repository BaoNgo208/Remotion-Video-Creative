import { Hand, Bust } from "./actors";
import { Lattice, Haze, Sky, Town } from "./lands";
import { Book } from "./warehouse";
import { Measure, Scoop, Brush } from "./morning";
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
  mist,
  paper,
  ink,
  red,
  bark,
  straw,
  leaf,
  grain,
  light,
  Crest,
  coin,
  heap,
} from "./print";

const Lamp = ({
  x,
  y,
  f,
  s = 1,
  on = 1,
}: {
  x: number;
  y: number;
  f: number;
  s?: number;
  on?: number;
}) => {
  const wind = step(f, 12);
  const tilt = Math.sin(wind * 0.17) + 0.6 * Math.cos(wind * 0.31);
  return (
    <g transform={move(x, y, s)}>
      {oval(0, 252, 133, 28, ink)}
      {block("M-30 61H28V183Q32 221 108 233L117 253H-119L-107 232Q-31 220 -30 177Z", bark, 5)}
      {line("M-17 109V183Q-20 212 -79 229M-90 240H93", straw, 4)}
      {block("M-113 2Q-82 93 -2 94Q81 92 115 2Z", ink)}
      {oval(0, 0, 116, 36, red, 5)}
      {oval(0, 1, 101, 28, straw, 4)}
      {line("M-90 -6Q-29 -29 38 -19M0 9Q41 4 62 -1", paper, 3)}
      {line("M19 5Q-18 -2 -21 -35", ink, 12)}
      <g transform={move(-21, -34, on, 5 * tilt)}>
        {flat(`M1 8Q-56 -10 -24 -79Q-4 -117 ${tilt * 9} -173Q71 -53 22 -10Q10 7 1 8Z`, red)}
        {flat("M0 6C-38 -11 -23 -63 -3 -115C4 -90 51 -22 0 6Z", straw)}
        {flat("M-1 3Q-17 -16 -6 -68Q23 -19 -1 3Z", light)}
      </g>
    </g>
  );
};

export const Light = ({ f }: Shot) => {
  const on = ease(f, 7, 17);
  const open = ease(f, 35, 64);
  return (
    <>
      <Lattice night />
      <g opacity={on}>
        {oval(245, 354, 303, 303, bark)}
        {oval(245, 354, 282, 282, straw)}
        {oval(245, 354, 249, 249, "#f5d694")}
      </g>
      {rect(-2, 613, 737, 777, blue, 7)}
      <g transform={move(443 - 75 * open, 754, 0.83, -11)}>
        <Book home closed={1 - open} />
      </g>
      <Lamp x={223} y={372} s={1.05} f={f} on={on} />
      <g
        opacity={1 - ease(f, 14, 34)}
        transform={move(388 * (1 - ease(f, 0, 7) + ease(f, 13, 34)), 0)}
      >
        {line("M201 334L644 129", ink, 13)}
        {line("M201 334L641 132", straw, 8)}
        {oval(203, 336, 12, 18, red)}
        <Hand x={431} y={225} r={-31} s={0.98} />
      </g>
    </>
  );
};

export const Share = ({ f, n }: Shot) => {
  const t = ease(f, 1, n - 8);
  return (
    <>
      {rect(0, 0, 720, 1280, "url(#reed)")}
      <g transform={move(-131 + 134 * t, -253 + 270 * t, 1.41 - 0.41 * t)}>
        {block(
          "M44 351L11 201L135 251L237 162L349 231L512 126L474 314Q539 421 549 716Q301 919 22 744Q-32 561 44 351Z",
          "url(#check)",
          5,
        )}
        {oval(251, 338, 230, 115, ink, 6)}
        {heap(247, 343, 1.56)}
        {line("M16 336Q27 468 251 463Q507 477 491 323", straw, 16)}
        {line("M54 447Q49 569 142 682M102 479Q141 593 183 610M411 450L376 546", ink, 5)}
        <g transform={move(257, 615, 2.4)}>
          <Crest />
        </g>
        <Scoop x={382 + 85 * t} y={397 + 416 * t} s={1.2} r={-26 + 16 * t} />
        {repeat(8, (i) => grain(136 + 47 * i, 825 + 43 * Math.sin(i), 0.73, i * 41))}
      </g>
    </>
  );
};

const Shop = ({ cool = false }: { cool?: boolean }) => (
  <>
    <Sky x={530} sun={cool ? 452 : 329} dusk={!cool} />
    <Town x={22} y={447} s={0.82} />
    {rect(8, 0, 77, 1104, bark, 6)}
    {rect(621, 0, 67, 1125, bark, 6)}
    {repeat(4, (i) => (
      <g transform={move(-6 + 183 * i, 0)}>
        {block("M4 -3H182V259Q87 283 4 261Z", i % 2 ? blue : sea, 4)}
        {line("M11 243Q89 257 173 243", mist, 3)}
        <g transform={move(96, 157, 1.92)}>
          <Crest />
        </g>
      </g>
    ))}
    {rect(-50, 547, 862, 776, "url(#slats)", 6)}
  </>
);

export const Cloth = ({ f }: Shot) => {
  const t = ease(f, 4, 54);
  return (
    <>
      <Shop />
      <g transform={move(87 - 183 * t, 0)}>
        {repeat(3, (i) => (
          <g transform={move(127 * i - 16, 195 + i * 81, 1, -5 + i * 4)}>
            {block("M-70 -382H96V501L-71 510Z", ["url(#check)", "url(#hemp)", "url(#waves)"][i], 5)}
            {oval(14, 497, 83, 28, paper, 4)}
            {oval(14, 496, 48, 18, straw, 3)}
            {oval(14, 496, 22, 8, ink)}
          </g>
        ))}
      </g>
      <g transform={move(573 - 92 * t, 666, 1.2)}>
        {oval(0, 150, 139, 24, ink)}
        {block(
          "M-47 -194L-44 -134C-48 -94 -129 -104 -130 16Q-136 108 -77 147Q-23 172 79 144Q152 45 120 -19Q99 -72 48 -99L48 -193Z",
          leaf,
          5,
        )}
        {block("M-52 -208H57L66 -188L57 -172H-52L-64 -186Z", straw, 4)}
        {oval(-3, -205, 51, 14, ink, 4)}
        {block("M-128 -6Q-3 36 128 -6L114 91Q0 142 -120 92Z", paper, 4)}
        {flat("M-3 19Q-21 52 -30 62Q-31 89 0 92Q29 88 23 63Z", ink)}
        {line("M-22 76Q-10 90 -4 83", paper, 2.8)}
        {line("M-39 -144Q9 -138 68 -145L85 -115L48 -128L58 -104", straw, 7)}
      </g>
    </>
  );
};

const SalePrint = ({ f, less }: { f: number; less: boolean }) => {
  const p = ease(f, 12, 41);
  const pull = ease(f, 43, 64);
  const dx = 331 * (1 - p);
  const count = less ? 2 : 5;
  return (
    <>
      <Shop cool={less} />
      <Measure x={241} y={546} s={1.38} />
      {repeat(9, (i) => grain(110 + i * 37, 760 + Math.sin(i * 12) * 32, 0.71, i * 57))}
      {repeat(count, (i) => coin(111 + 104 * i + dx, 842 + (i % 2) * 18, 0.98, i * 23))}
      <Hand
        x={111 + 104 * (count - 1) + 41 + dx + pull * 497}
        y={837 + (count % 2 === 0 ? 18 : 0) - pull * 124}
        s={1.06}
        r={-27}
        worker
      />
    </>
  );
};
export const Sale = ({ f }: Shot) => <SalePrint f={f} less={false} />;
export const Loss = ({ f }: Shot) => <SalePrint f={f} less />;

export const Close = ({ f }: Shot) => {
  const a = ease(f, 21, 58);
  return (
    <>
      {rect(0, 0, 720, 1280, "url(#slats)")}
      <g transform={move(344, 556, 0.99, -10)}>
        <Brush x={-221} y={-272} r={83} />
        <Book closed={a} />
        <Hand x={-245 + 496 * a} y={25 - 122 * Math.sin(a * Math.PI)} r={-18 + 13 * a} s={1.33} />
      </g>
    </>
  );
};

export const Reckon = ({ f }: Shot) => {
  const q = ease(f, 16, 56);
  const halt = ease(f, 67, 90);
  return (
    <>
      {rect(0, 0, 720, 1280, blue)}
      {oval(153, 366, 434, 484, ink)}
      {oval(153, 366, 388, 450, bark)}
      <g transform={move(344, 556, 0.99, -10)}>
        <Book home />
        {coin(71, 111, 0.86, 8)}
        {coin(180, 124, 0.91, 24)}
        <Hand x={210 - 105 * q + 28 * halt} y={104 - 21 * q - 46 * halt} s={1.33} r={-14} />
      </g>
      <Lamp x={151} y={193} f={f} s={0.72} />
    </>
  );
};
export const Thought = ({ f }: Shot) => {
  const t = ease(f, 0, 97);
  return (
    <>
      <Lattice night />
      {oval(224, 328, 259, 259, ink, 7, bark)}
      {oval(224, 328, 242, 242, "url(#night)")}
      {oval(176, 278, 105, 105, paper)}
      <Haze x={152 + t * 41} y={295} s={0.46} />
      {line("M147 99V556M298 100V555M2 391H454", ink, 9)}
      <g transform={move(608 - t * 37, 374 + 9 * t, 2 + t * 0.11)}>
        <Bust f={f} />
      </g>
      {block("M-5 824L749 782V1301H-56Z", ink, 5)}
      <g transform={move(516, 986, 0.83, -12)}>
        <Book home />
      </g>
      <Lamp x={183} y={588} s={1.26} f={f} />
    </>
  );
};
export const Open = ({ f }: Shot) => {
  const a = ease(f, 7, 31);
  const retreat = ease(f, 33, 63);
  return (
    <>
      {rect(0, 0, 720, 1280, "url(#slats)")}
      <g transform={move(125, 260, 0.82, -12)}>
        <Book closed={1} />
      </g>
      <Brush x={103} y={476} r={83} s={0.86} />
      {block("M-54 523L762 331V1316H-72Z", blue, 6)}
      {line("M-3 526L747 348", straw, 4)}
      <g transform={move(350, 731, 0.93, -9)}>
        <Book home />
        {coin(72, 123, 0.76)}
        {coin(172, 126, 0.78, 19)}
        <Hand x={340 - 205 * a + 28 * retreat} y={-47 + 49 * a - 13 * retreat} s={1.13} r={-13} />
      </g>
      <Lamp x={539} y={296} s={0.88} f={f} />
    </>
  );
};
