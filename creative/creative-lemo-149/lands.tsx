import {
  bale,
  block,
  blue,
  flat,
  ink,
  leaf,
  line,
  mist,
  move,
  oval,
  paper,
  rect,
  red,
  repeat,
  skin,
  sea,
  step,
  straw,
  bark,
} from "./print";
import { Face } from "./actors";

export const Sky = ({
  dusk = false,
  sun = 305,
  x = 232,
}: {
  dusk?: boolean;
  sun?: number;
  x?: number;
}) => (
  <>
    {rect(-500, -300, 2160, 1700, paper)}
    {flat(
      "M-500 -106Q-215 -145 60 -100T571 -90T1119 -114L1660 -90V563Q1256 535 854 561T141 556T-500 551Z",
      dusk ? "url(#evening)" : "url(#morning)",
    )}
    {oval(x, sun, 118, 118, red)}
    {flat(
      "M-250 567L-36 376L14 393L128 318L156 339L186 331L383 465L475 412L596 315L713 376L930 242L1213 468L1450 348V763H-250Z",
      mist,
    )}
    {flat(
      "M-46 547L142 408L188 429L218 406L414 551L565 426L619 451L803 380L922 455L1190 384L1320 491V730H-46Z",
      "#71979b",
    )}
    {flat("M119 436L143 406L170 430L141 417L113 452M603 466L620 447L726 402L654 449", paper)}
  </>
);
export const Haze = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={move(x, y, s)}>
    {flat(
      "M-404 17Q-391 9 -300 10L-189 10C-211 0 -190 -4 -168 -4L101 -8Q112 -8 108 1L308 1Q374 4 382 9L32 14Q21 17 32 21L200 23Q230 27 225 32L-181 34Q-259 32 -286 29L-83 24Q-66 21 -83 17Z",
      paper,
    )}
    {flat("M-293 44Q-242 36 -80 43Q-247 50 -293 44", paper)}
  </g>
);
export const Birds = ({ f }: { f: number }) => (
  <g transform={move(540 - step(f) * 2.6, 205 - step(f) * 0.38)}>
    {repeat(5, (i) => (
      <g transform={move(i * 66, i * i * 4 - 10 * i, 0.87 - i * 0.08, i * 4 - 12)}>
        {flat(
          (Math.floor(step(f) / 9) + i) % 2
            ? "M0 3Q-4 -13 -32 -9Q-13 -8 0 11Q7 -5 29 -10Q14 -13 0 3"
            : "M0 0Q-17 -2 -27 -18Q-16 3 0 6Q16 4 30 -20Q12 1 0 0",
        )}
      </g>
    ))}
  </g>
);

const Pad = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={move(x, y, s)}>
    {block(
      "M-101 0Q-109 -7 -87 -12Q-104 -28 -68 -25Q-62 -47 -29 -34Q-12 -57 12 -35Q48 -52 59 -29Q82 -32 81 -19Q113 -23 99 -6Q120 8 76 8Q63 19 16 11Q-27 24 -51 8Q-89 15 -101 0Z",
      leaf,
      3.2,
    )}
    {repeat(8, (i) => (
      <g transform={move(-82 + i * 23, 1 - (i % 3) * 7, 1, i * 6 - 24)}>
        {line("M-16 -13L0 0L-6 -18M0 0L3 -20M0 0L15 -12", i % 2 ? ink : paper, 1.9, 0.89)}
      </g>
    ))}
    {flat("M-83 7L-2 4L56 -1L93 5L0 16Z", ink)}
  </g>
);
export const Pine = ({
  x,
  y,
  s = 1,
  reverse = false,
}: {
  x: number;
  y: number;
  s?: number;
  reverse?: boolean;
}) => (
  <g transform={move(x, y, s)}>
    <g transform={reverse ? "scale(-1 1)" : undefined}>
      {block(
        "M-70 201Q42 93 36 12L-11 -122L16 -182L63 -210L78 -288L97 -299L89 -193L40 -146L39 -111L132 -127L211 -196L220 -171L147 -101L72 -69L96 29L53 204Z",
        bark,
        5,
      )}
      {flat(
        "M-43 197Q80 52 46 -17L27 -121L80 -203L54 -132L52 -87L132 -114L234 -179L206 -142L111 -85L72 -69L96 29L51 207M52 -126L-97 -218L-35 -159L27 -113M70 -232L183 -338L153 -287L76 -201",
      )}
      {line("M-4 164Q63 73 55 8M50 -39L18 -126L49 -178M13 180Q53 120 62 52", straw, 3)}
      <Pad x={78} y={-279} s={1.6} />
      <Pad x={228} y={-190} s={1.06} />
      <Pad x={142} y={-143} s={0.78} />
      <Pad x={-42} y={-195} s={0.94} />
      <Pad x={-75} y={-89} s={1.35} />
      <Pad x={104} y={-335} s={1} />
    </g>
  </g>
);

export const Roof = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={move(x, y, s)}>
    {block("M-220 1Q-130 -2 -78 -81L73 -82Q142 -5 221 1L184 26H-185Z", blue, 4)}
    {repeat(23, (i) =>
      line(
        `M${-72 + i * 6.5} -74Q${(i - 11) * 10} -27 ${-195 + i * 17.7} 6`,
        i % 4 ? mist : sea,
        1.7,
      ),
    )}
    {block("M-231 -15Q-204 10 0 6Q193 9 230 -15L222 3Q184 31 1 23Q-192 28 -225 4Z", ink)}
    {line("M-222 -7Q-190 17 0 12Q172 18 216 -3", mist, 3)}
    {line("M-86 -87H84", ink, 12)}
    {line("M-83 -89H81", mist, 3)}
  </g>
);
export const Town = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={move(x, y, s)}>
    {repeat(5, (i) => (
      <g transform={move(211 * i, (i % 2) * 25)}>
        {rect(-107, 0, 226, 132, paper, 3)}
        {rect(-108, 64, 229, 65, bark, 3)}
        {repeat(12, (k) => rect(-96 + k * 18, 67, 6, 60, ink))}
        {repeat(3, (k) => rect(-79 + 63 * k, 31, 38, 22, blue, 2))}
        <Roof x={0} y={0} s={0.69} />
      </g>
    ))}
  </g>
);
export const Castle = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={move(x, y, s)}>
    {block("M-158 -60Q-155 -3 -246 103H246Q163 3 158 -60Z", leaf)}
    {repeat(4, (j) => line(`M${-160 - j * 15} ${-28 + 34 * j}h${320 + j * 30}`, ink, 2))}
    {repeat(5, (j) => (
      <g transform={move(0, -33 * j)}>
        {repeat(7, (i) => line(`M${-147 + 45 * i + 16 * (j % 2)} 60l13 -31`, ink, 2))}
      </g>
    ))}
    {repeat(3, (i) => (
      <g transform={move(0, -46 - 89 * i, 1 - i * 0.16)}>
        {rect(-149, -101, 298, 110, paper, 4)}
        {repeat(9, (j) => rect(-132 + j * 31, -54, 14, 28, ink))}
        {rect(-149, -16, 298, 7, blue)}
        <Roof x={0} y={-90} />
        {i === 2 && (
          <>
            {flat(
              "M-77 -175L-112 -221L-82 -211L-98 -209L-66 -176M77 -175L112 -221L82 -211L98 -209L66 -176",
            )}
            {block("M-79 -98Q-18 -111 0 -152Q22 -112 79 -98Z", paper)}
            {line("M-83 -98Q-18 -111 0 -152Q22 -112 83 -98", ink, 9)}
          </>
        )}
      </g>
    ))}
  </g>
);

export const Water = ({ y, f }: { y: number; f: number }) => (
  <g transform={move(0, y)}>
    {rect(-501, 0, 2188, 780, "url(#river)")}
    {repeat(7, (i) => (
      <g transform={move(-301 + Math.sin(i * 5 + step(f, 12) / 23) * 16, 29 + i * 81)}>
        {repeat(5, (j) => (
          <g transform={move(j * 362, -7 * ((j + i) % 3))}>
            {flat(
              "M0 0Q64 -12 135 -7Q241 1 323 -1Q270 8 135 0Q54 -3 0 0M120 16Q206 12 247 20L153 18Z",
              i % 3 === 0 ? blue : paper,
            )}
            {line("M36 33Q168 26 256 37M211 54L328 49", i % 2 ? mist : blue, 3)}
          </g>
        ))}
      </g>
    ))}
  </g>
);

export const Boat = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={move(x, y, s)}>
    {line("M155 -328V-27M-77 -50L154 -322L239 -56", ink, 5)}
    {block("M148 -313Q73 -304 -14 -257Q-6 -141 -33 -108L145 -122Z", paper)}
    {repeat(6, (i) => line(`M${5 + i * 25} ${-260 - i * 7}q4 84 -10 ${140 + i * 7}`, bark, 1.7))}
    {repeat(3, (j) => (
      <g transform={move(0, -j * 45)}>
        {repeat(4 - j, (i) => bale(-156 + i * 95 + j * 51, -58, 0.63))}
      </g>
    ))}
    {block("M-314 -127Q-199 -29 291 -81L226 -8Q-55 21 -236 -14Z", bark, 5)}
    {flat("M-286 -101Q-209 -30 275 -69L253 -48Q-159 -3 -263 -68Z", ink)}
    {line("M-280 -106Q-174 -38 246 -69M-231 -34Q-33 -3 233 -25", straw, 4)}
    {flat(
      "M-291 -18L-272 -25L-278 -32Q-230 -34 -198 -11L-162 -7Q-130 -19 -70 -5Q-50 2 -31 0L231 -12Q299 -16 307 -7Q160 9 -85 10Q-212 5 -328 -3Q-273 -4 -291 -18",
      paper,
    )}
  </g>
);

export const Lattice = ({ night = false }: { night?: boolean }) => (
  <>
    {rect(-50, -60, 870, 1450, night ? "url(#night)" : paper)}
    {repeat(10, (i) => rect(i * 88 - 31, 0, 8, 1000, night ? ink : bark))}
    {repeat(10, (i) => rect(-25, i * 100, 800, 8, night ? ink : bark))}
    {rect(50, -8, 35, 1150, ink)}
    {rect(635, -8, 35, 1170, ink)}
    {rect(-5, 361, 750, 24, ink)}
  </>
);

export const Porter = ({
  x,
  y,
  s = 1,
  alt = false,
}: {
  x: number;
  y: number;
  s?: number;
  alt?: boolean;
}) => (
  <g transform={move(x, y, s)}>
    {block(
      "M-5 -31Q98 -58 192 126L201 241L-83 233L-40 66Z",
      alt ? "url(#check)" : "url(#stripe)",
      4,
    )}
    <g transform="translate(-33 -61) rotate(-11) scale(.74)">
      <Face worker />
    </g>
    {block("M-12 -48L-68 91L-44 99L13 -32Z", paper)}
    {bale(109, -119, 1.64, 19)}
    {block("M45 22L117 -37L153 -136Q163 -158 176 -144L177 -105L149 -13L77 60Z", skin)}
    {line("M155 -130L158 -107M165 -137L168 -112", bark, 2)}
    {block("M-1 20L98 -44L138 7L42 114L-50 98Z", alt ? "url(#check)" : "url(#stripe)")}
    {line("M52 -10L16 48L122 -24", ink, 4)}
    {block("M-66 127L169 101L184 145L-77 177Z", alt ? red : straw)}
  </g>
);
