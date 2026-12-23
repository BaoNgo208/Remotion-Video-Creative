import {
  block,
  blue,
  ink,
  flat,
  line,
  move,
  oval,
  paper,
  repeat,
  red,
  skin,
  straw,
  bark,
  sea,
  mist,
  Crest,
  ease,
  step,
} from "./print";

// Profile origins are at the ear. The knot, ear and jaw turn together.
export const Face = ({
  bow = 0,
  worker = false,
  blink = 0,
}: {
  bow?: number;
  worker?: boolean;
  blink?: number;
}) => (
  <g transform={`rotate(${bow})`}>
    {block("M-46 31L-43 100L30 125L12 18Z", skin, 3)}
    {flat("M-41 56L-35 85L-15 56Z", bark)}
    {block(
      "M-77 -43C-74 -90 -16 -105 16 -79C49 -55 39 -1 20 18L8 34Q-30 71 -65 73Q-77 73 -75 58L-83 52L-79 43L-86 38L-83 29L-94 27Q-99 25 -95 21L-80 -5Q-85 -21 -77 -43Z",
      skin,
      2.8,
    )}
    {flat(
      "M-79 -42Q-89 -74 -42 -90C-21 -106 23 -96 39 -75C64 -64 60 -23 54 0Q51 27 19 54L12 24Q26 2 13 -12L-7 -10L-23 -28Q-51 -55 -79 -42",
    )}
    {!worker && (
      <>
        {block("M-69 -53Q-52 -86 -24 -88Q-6 -89 2 -81Q-27 -75 -30 -48Q-48 -56 -69 -53Z", skin, 2)}
        {flat("M-5 -87Q-19 -103 -36 -105L-55 -109Q-65 -124 -50 -129L-20 -119Q8 -115 22 -84Z")}
        {line("M-46 -123L-17 -114Q3 -109 11 -92M-55 -118L-39 -114", sea, 2.2)}
        {line("M-29 -108L-25 -120M-25 -106L-21 -118", straw, 2.4)}
        {repeat(7, (i) =>
          line(
            `M${3 + i * 6} ${-83 + i * 3}q${11 + i * 2} 27 ${-6 + i * 0.7} ${58 + i * 3}`,
            i % 3 ? sea : mist,
            1.1,
            0.74,
          ),
        )}
      </>
    )}
    {worker && (
      <>
        {block("M-86 -44Q-24 -74 59 -50L62 -27Q-32 -52 -83 -27Z", paper, 2.4)}
        {line("M-55 -43Q-9 -57 47 -44", sea, 2)}
        {block("M47 -35L83 -58L75 -37L63 -31L81 -13L57 -20Z", paper, 2)}
      </>
    )}
    {block("M-7 0C-8 -20 11 -26 17 -11Q24 6 1 21Q-8 23 -8 14", skin, 2.3)}
    {line("M-3 1Q1 -14 10 -10Q16 -7 5 6Q9 12 0 14", bark, 1.9)}
    {flat("M-77 -15Q-69 -24 -42 -18Q-37 -15 -43 -12Q-57 -17 -77 -15")}
    <g transform={`translate(-64 1) rotate(-9) scale(1 ${1 - blink * 0.86})`}>
      {flat("M-14 0Q-3 -6 16 -1Q10 -1 6 1Q-4 -2 -14 0")}
      {oval(-6, 0.1, 3, 3.3, ink)}
      {line("M-11 2Q-3 4 2 2", ink, 1.3)}
    </g>
    {line("M-82 25Q-78 23 -75 27M-75 51L-69 51M-59 65L-39 57", bark, 1.4)}
    {flat("M-85 39Q-82 34 -76 38L-62 39Q-76 46 -85 39", red)}
    {line("M-83 40L-65 39", ink, 1.7)}
  </g>
);

export const Bust = ({ f, worker = false }: { f: number; worker?: boolean }) => {
  const t = step(f);
  const bow = ease(t, 14, 62);
  return (
    <g>
      {block(
        "M-39 70Q-62 78 -89 125L-138 152Q-167 167 -176 316L-151 555H218L227 210Q206 151 151 133L38 64Z",
        worker ? "url(#check)" : "url(#hemp)",
        3.6,
      )}
      <Face worker={worker} bow={-4 - bow * 9} blink={ease(t, 43, 47) - ease(t, 49, 53)} />
      {block("M-46 64L-75 107L-28 250L17 147Z", paper)}
      {block("M-64 76L-88 114L-33 285L-16 230Z", ink)}
      {block("M20 53Q-42 146 -71 319L-39 334Q-12 191 63 83Z", paper)}
      {block("M43 60Q-45 182 -64 379L-39 393Q-8 195 82 94Z", ink)}
      {line("M61 83Q-7 171 -46 352", sea, 3)}
      {flat("M165 142Q107 202 120 337Q78 210 165 142M187 187Q185 290 212 344Q168 293 187 187")}
      {!worker && (
        <g transform={move(56, 179, 0.82)}>
          {oval(0, 0, 26, 26, blue)}
          <Crest />
        </g>
      )}
    </g>
  );
};

// The index tip is (0,0), making contacts independent of sleeve scale.
export const Hand = ({
  x,
  y,
  s = 1,
  r = 0,
  worker = false,
  flip = false,
}: {
  x: number;
  y: number;
  s?: number;
  r?: number;
  worker?: boolean;
  flip?: boolean;
}) => (
  <g transform={move(x, y, s, r)}>
    <g transform={flip ? "scale(1 -1)" : ""}>
      {block(
        "M354 -49L270 -26C220 -48 186 -49 152 -39L84 -25L19 -15C-5 -12 -5 12 11 15Q45 17 103 9L129 12L51 38Q23 46 34 63Q39 71 62 66L85 61L57 75Q43 84 56 97Q60 100 77 97L98 90Q77 105 90 118Q98 125 132 113L172 96Q202 97 232 77L265 56L360 59Z",
        skin,
        3.7,
      )}
      {line(
        "M37 7Q48 1 40 -11M82 -19L88 -8M89 -21L93 -14M61 66L139 43M97 90L138 70M80 46L90 55M99 73L103 82M118 95L122 106M14 9Q27 8 27 -5Q16 -9 8 -4",
        bark,
        2,
      )}
      {block(
        "M259 49C222 65 208 108 178 128L134 154Q117 158 110 143Q105 134 120 123L157 92Q160 60 175 43",
        skin,
        3,
      )}
      {line(
        "M115 137L129 129L139 145L125 151M155 108L162 111M160 103L167 106M142 -15Q174 -27 213 -13",
        bark,
        2,
      )}
      {block("M283 -53L307 93L378 91L366 -85Z", paper, 3)}
      {block(
        "M312 -83Q292 -22 334 123L744 294L746 -283Z",
        worker ? "url(#check)" : "url(#hemp)",
        4,
      )}
      {flat("M316 -82Q321 32 348 108L375 111Q342 17 341 -97ZM366 -69L579 -140Q436 -117 366 -69")}
      {line("M321 -77Q324 12 355 109", mist, 3)}
    </g>
  </g>
);

export const Sword = ({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) => (
  <g transform={move(x, y, s, r)}>
    {block("M8 -28Q343 -6 839 -80L850 -36Q390 38 8 29Z", ink, 4)}
    {line("M54 -16Q381 -3 792 -57", sea, 5)}
    {oval(0, 0, 24, 91, straw, 5)}
    {oval(-5, 0, 18, 82, ink, 2)}
    {line("M-3 -74Q24 1 -2 76", bark, 6)}
    {block("M-368 -31Q-381 -19 -374 28L-16 36L-14 -32Z", ink, 4)}
    {repeat(10, (i) => (
      <g transform={move(-350 + i * 32, 0)}>
        {flat("M-11 0L1 -18L13 0L0 17Z", paper)}
        {line("M-13 -26L14 24M-9 -30L17 20M-13 28L14 -25M-10 31L18 -24", sea, 2.5)}
      </g>
    ))}
    {block("M-378 -32L-352 -31L-353 30L-377 29Q-391 -5 -378 -32Z", straw)}
    {block("M-45 -32H-16V34H-47Z", straw)}
    {line("M23 -27L25 24M30 -28L33 24M39 -26L41 23", red, 5)}
  </g>
);

// A continuous carved silhouette of the stance. Sleeves pivot at the grip-side shoulder.
export const Fencer = ({ side, f }: { side: number; f: number }) => {
  const t = step(f, 15);
  const wind = ease(t, 8, 45),
    strike = ease(t, 62, 80),
    recover = ease(t, 85, 99),
    meet = ease(t, 99, 106);
  const a =
    side > 0
      ? -42 - 36 * wind + 41 * strike - 16 * recover + 14 * meet
      : -38 + 10 * wind - 9 * strike - 22 * recover + 20 * meet;
  const fabric = side > 0 ? "url(#hemp)" : "url(#check)";
  const turn = side > 0 ? -5 * wind + 8 * strike - 3 * recover : 2 * strike;
  const lift =
    side > 0
      ? -23 * wind + 23 * strike - 12 * recover + 12 * meet
      : 6 * wind - 6 * strike - 19 * recover + 19 * meet;
  return (
    <g transform={`scale(${side} 1)`}>
      {block(
        "M-85 211L-113 274L-55 276L-74 241L-49 219M47 226L64 279H122Q117 264 85 260L78 218Z",
        skin,
      )}
      {block(
        "M-42 68Q-49 123 -143 218Q-67 253 -14 245L15 185L39 251L124 244Q69 140 44 74Z",
        "url(#stripe)",
        4,
      )}
      {flat("M-10 103L-86 226L-21 146L-22 194L11 112L78 232L27 92Z")}
      <g transform={`rotate(${turn} 0 75)`}>
        <g transform="translate(1 -76) scale(-.52 .52)">
          <Face bow={-8} />
        </g>
        {block("M-26 -43L-56 -18L-45 82H48L43 -10L17 -47Z", fabric, 4)}
        {block("M-23 -42L30 38L37 14L-11 -47Z", paper)}
        {block("M-52 65H48V91H-55Z", ink)}
        {line("M-50 76H47", straw, 4)}
        <g transform={`translate(-15 -4) rotate(${lift})`}>
          {block("M7 -12L56 19L105 9L118 33L57 92Q20 82 -9 34Z", fabric)}
          {block("M86 14L138 -1L150 24L90 45Z", skin)}
          <g transform={`translate(127 13) rotate(${a - lift})`}>
            {block("M-60 -6Q60 -5 254 -12L256 -4Q106 9 -61 7Z", bark, 3)}
            {line("M29 -1L249 -9", straw, 2.7)}
            {block(
              "M-34 8L-34 -9Q-26 -20 -11 -10L-6 7Q-6 18 -34 8ZM0 6L-3 -9Q7 -21 21 -10L25 6Q20 15 0 6Z",
              skin,
              2.7,
            )}
            {line("M6 -11L9 -2M14 -12L16 -2M-24 -12L-22 -3", bark, 2)}
          </g>
        </g>
      </g>
    </g>
  );
};
