import {
  type Shot,
  ink,
  jade,
  moss,
  gold,
  rice,
  red,
  clay,
  dark,
  seq,
  at,
  ease,
  ramp,
  wash,
  L,
  P,
  R,
  O,
  Text,
  Sky,
  Hills,
  Shoe,
  Antenna,
} from "./ink";

export const Fork: Shot = ({ p }) => {
  const turn = ease(p, 0.66, 0.91),
    step = ease(p, 0.87, 1);
  return (
    <>
      <R c={wash("wall")} />
      <P d="M-15 690L64 0H350L365 730L730 603V1300H-15Z" c="#618275" />
      <P d="M0 720L720 641V1300H0Z" c={wash("floor")} />
      <P d="M0 0H350L300 732L0 964Z" c={gold} o={0.25} />
      {seq(10).map((i) => (
        <g key={i}>
          <g transform={at(25 - i * 6, 50 + i * 61, 1 + i * 0.036)}>
            <P d="M0 0L282 4L281 49L0 58Z" c="#425a52" s={ink} />
            <L d="M0 1L280 5" c={rice} w={7} />
            <P d="M0 6L172 5L110 44L0 48Z" c={wash("hatch")} />
          </g>
          <g transform={at(398 - i * 3, 259 + i * i * 4, 0.52 + i * 0.063)}>
            <P d="M0 0L310 -4V62L0 49Z" c="#305053" s={dark} />
            <L d="M0 0L316 -4" c={moss} w={5} />
          </g>
        </g>
      ))}
      <P d="M349 0L382 0L400 691L350 707Z" c={ink} />
      <L d="M358 0L367 693" c={clay} w={9} />
      <L
        d="M132 540L176 220L100 301M176 220L221 316"
        c={gold}
        w={16}
        a={ease(p, 0, 0.35)}
      />
      <L
        d="M513 298L562 558L482 486M562 558L599 462"
        c={rice}
        w={15}
        a={ease(p, 0.33, 0.66)}
      />
      <L
        d="M-10 748L737 660M44 940L78 814L43 800L51 775M665 698L618 720L627 748"
        w={4}
      />
      {[0, 1].map((i) => (
        <g
          key={i}
          transform={at(
            251 + i * 200 - (1 - i) * 60 * step,
            835 - i * 33 - (1 - i) * 199 * step,
            1.08 + (1 - i) * step * 0.14,
            i * 24 - 11 - turn * 22,
          )}
        >
          <O x={-16} y={25} b={89} h={155} c={dark} o={0.42} />
          <P
            d="M-65 66Q-87 -19 -61 -94Q-14 -174 53 -111Q82 -80 67 4L63 90Q-8 143 -65 66"
            c={rice}
            s={ink}
            w={6}
          />
          <P
            d="M-61 26L-55 -76Q-3 -50 56 -77L60 48L34 110H-39Z"
            c={red}
            s={ink}
            w={4}
          />
          <L d="M-36 -46L31 -19L-33 -15L33 -44M-28 -4L28 3" c={rice} w={9} />
          <P d="M-46 47Q0 -4 44 44L69 217H-47Z" c={rice} s={ink} w={5} />
          <L d="M-42 93Q5 117 52 90M-44 107Q0 132 53 106" c={jade} w={7} />
          <P
            d="M-48 123L-90 465H101L58 127Q14 150 -48 123"
            c="#d99461"
            s={ink}
            w={6}
          />
        </g>
      ))}
    </>
  );
};

// Each foot holds one tread for a complete support phase. The knee is the
// forward intersection of two equal-length bones between hip and ankle.
function Child({
  step,
  rise = 0,
  pace = 57,
  still = false,
}: {
  step: number;
  rise?: number;
  pace?: number;
  still?: boolean;
}) {
  const bounce = still ? 0 : Math.sin(step * Math.PI) ** 2 * 5;
  const hip = -79 - bounce;
  const swing = still ? 0 : Math.cos(step * Math.PI);
  const limb = (side: number) => {
    const phase = (step + side) % 2;
    const u = ramp(phase, 1, 2),
      air = Math.sin(u * Math.PI);
    const dx = still ? side * 23 - 11 : pace * (0.5 - phase + 2 * ease(u));
    const dy = still ? -8 : -rise * (0.5 - phase + 2 * ease(u)) - 8 - air * 24;
    const dist = Math.hypot(dx, dy - hip);
    const k = Math.sqrt(Math.max(0, 48 ** 2 - dist ** 2 / 4)) / dist;
    const kneeX = dx / 2 + (dy - hip) * k,
      kneeY = (dy + hip) / 2 - dx * k;
    return (
      <g>
        <L d={`M0 ${hip}L${kneeX} ${kneeY}L${dx} ${dy}`} w={21} />
        <L
          d={`M0 ${hip}L${kneeX} ${kneeY}L${dx} ${dy}`}
          c={side ? "#f0b17a" : "#b06d50"}
          w={14}
        />
        <g transform={at(dx, dy + 8, 0.33, air * 16)}>
          <Shoe />
        </g>
      </g>
    );
  };
  const arm = (i: number) => (
    <g transform={at(2, -134, 1, (i ? 1 : -1) * swing * 42 - 8)}>
      <L d="M0 0L-8 33L14 55" w={19} />
      <L d="M0 0L-8 33L14 55" c="#edac72" w={13} />
      <O x={14} y={55} b={7} c="#edac72" />
    </g>
  );
  return (
    <>
      {limb(0)}
      {limb(1)}
      <g transform={at(0, -bounce)}>
        {arm(0)}
        <P
          d="M-30 -96L29 -93L32 -64L1 -60L-4 -72L-10 -60L-34 -64Z"
          c="#235165"
          s={ink}
        />
        <P
          d="M-31 -89L-22 -137Q6 -163 28 -131L30 -91Z"
          c={gold}
          s={ink}
          w={4}
        />
        <P d="M-28 -112L28 -114L30 -103L-29 -101Z" c={red} />
        {arm(1)}
        <P d="M-15 -124Q-9 -152 11 -136L16 -119L-9 -112Z" c={gold} s={ink} />
        <P
          d="M-10 -157L-9 -145Q2 -136 12 -147L15 -159L29 -163L30 -172L37 -176L29 -185Q30 -215 0 -214Q-40 -203 -23 -173Z"
          c="#f2b176"
          s={ink}
        />
        <P
          d="M-28 -156Q-48 -181 -28 -208L-38 -214L-17 -212Q6 -237 39 -203L30 -192L8 -195L-2 -177L-13 -185L-12 -162Z"
          c={dark}
        />
        <O x={20} y={-182} b={3} />
        <O x={17} y={-173} b={4} c={red} o={0.56} />
        <L d="M-26 -193Q-16 -209 3 -209" w={4} c="#456064" />
      </g>
    </>
  );
}

export const Climb: Shot = ({ p, t }) => {
  const step = t * 2.12,
    x = step * 57,
    y = step * 32;
  return (
    <>
      <R c={wash("wall")} />
      <g transform={at(115 - x * 0.83, 910 + y * 0.65)}>
        <R x={-300} y={-1290} b={1780} h={1960} c={wash("brick")} o={0.4} />
        <L d="M-120 -690L1350 115M-120 -710L1350 95" w={14} />
        {seq(4).map((i) => (
          <g key={i} transform={at(35 + i * 357, -480 - i * 196)}>
            <R b={138} h={212} s={dark} w={13} c={wash("sun")} />
            <L d="M67 0V212M0 98H139M0 150H139" w={8} />
            <P d="M0 209L138 209L418 502L189 561Z" c={gold} o={0.14} />
            <O x={68} y={117} b={227} h={290} c={wash("lamp")} o={0.48} />
          </g>
        ))}
      </g>
      <g transform={at(120 - x * 0.44, 931 + y * 0.59)}>
        <L d="M-440 140L1140 -749" w={10} />
        {seq(24).map((i) => (
          <g key={i} transform={at(57 * (i - 3), -32 * (i - 3))}>
            <P d="M-29 0H29V650H-29Z" c={dark} />
            <L d="M-29 1H29" w={5} c={moss} />
            <L d="M-27 7H26" c={jade} />
          </g>
        ))}
        <g transform={at(x - 28.5, -y + 16)}>
          <Child step={step} rise={32} />
        </g>
      </g>
      <g transform={at(120 - x * 0.44, 931 + y * 0.59)}>
        {seq(10).map((i) => (
          <L
            key={i}
            d={`M${i * 114 - 114} ${-17 - i * 64}v252`}
            w={10}
            c={dark}
          />
        ))}
        <L d="M-225 44L1230 -773" w={17} c={dark} />
        <L d="M-225 37L1230 -780" w={4} c={clay} />
      </g>
      <g opacity={1 - ease(p, 0.4, 0.65)}>
        <Text x={60} y={167} n={48} c={rice} start serif>
          Cửu Long Thành Trại
        </Text>
        <Text x={63} y={211} n={27} start c={gold}>
          HỒNG KÔNG
        </Text>
      </g>
    </>
  );
};

export const Door: Shot = ({ p, t }) => {
  const u = ease(p, 0.04, 0.78);
  return (
    <>
      <Sky t={t} />
      <Hills y={620} />
      <Antenna x={430} y={797} />
      <P d="M-20 -20H740V1300H-20ZM132 165V845H581V165Z" c={ink} />
      <R y={848} c={wash("floor")} />
      <L d="M120 850V151H591V848" w={19} c={dark} />
      <P
        d={`M132 844H${142 + 438 * u}L${840 + u * 420} 1300H${794 - u * 640}Z`}
        c={gold}
      />
      <g
        transform={`translate(581 164) scale(${0.99 - 0.96 * u} 1) skewY(${u * 10})`}
      >
        <R x={-451} b={452} h={682} c={wash("wall")} s={dark} w={12} />
        <R x={-397} y={46} b={344} h={271} s={dark} c={jade} w={11} />
        <L d="M-384 605V385H-65V605" w={12} />
        <O x={-393} y={350} b={25} c={wash("brass")} />
        <L d="M-393 351h72" w={12} c={gold} />
      </g>
      <O x={163} y={445} b={160 + u * 750} c={wash("lamp")} o={0.4 + u * 0.5} />
      <R c="#fffbe4" o={ease(p, 0.72, 1)} />
    </>
  );
};

export const Roof: Shot = ({ p, t }) => {
  const x = -112 + 950 * p,
    wave = Math.sin(3 * t);
  return (
    <>
      <Sky t={t} />
      <Hills y={666} />
      <Antenna x={142} y={781} z={1.32} />
      <Antenna x={565} y={762} z={0.78} />
      <R y={762} h={169} c={clay} s={ink} w={6} />
      <R y={775} h={140} c={wash("brick")} />
      <R y={913} c="#e9b878" />
      <L
        d="M0 768H720M0 918H720M25 1280L190 923M557 916L695 1270"
        c={rice}
        w={6}
      />
      <P d="M0 992L718 921V959L0 1071Z" o={0.3} />
      <O x={x - 39} y={941} b={104} h={12} o={0.35} />
      <g transform={at(x, 941, 1.32)}>
        <Child step={(x + 112) / 80.52} pace={61} />
      </g>
      <O
        x={x + 156}
        y={939 - 139 * Math.abs(Math.sin(p * 11))}
        b={28}
        c={red}
        s={ink}
        w={4}
      />
      <O
        x={x + 146}
        y={928 - 139 * Math.abs(Math.sin(p * 11))}
        b={7}
        c={gold}
      />
      <L d="M-20 158Q362 311 750 175" w={5} />
      {[-80, 199, 481].map((xx, i) => (
        <g key={i} transform={at(xx, [153, 216, 224][i], 1, [18, 4, -9][i])}>
          <g transform={`skewX(${-6 + wave * 5 + ease(p, 0.1, 0.68) * 17})`}>
            <P
              d={`M0 0H${i === 1 ? 238 : 210}Q204 143 ${257 + wave * 39} ${373 + i * 36}Q127 ${335 + wave * 55} ${45 + wave * 41} 407Q-22 257 0 0Z`}
              c={i === 2 ? "#ea6a3c" : "#fff8df"}
              s={ink}
            />
            <P
              d="M9 1L90 2Q42 230 103 380L55 400Q14 266 9 1M171 0L183 0L193 324Z"
              c="#799994"
              o={0.26}
            />
            <L d="M19 68H201M18 84H201" w={7} c={i === 1 ? blueGreen : gold} />
          </g>
          <L d="M18 -15L19 19M193 -17L190 16" w={12} c={clay} />
        </g>
      ))}
      <R c="#fffbe4" o={1 - ease(p, 0, 0.17)} />
    </>
  );
};
const blueGreen = "#6baba4";

export const Memory: Shot = ({ p, t }) => {
  const y = ease(p) * 318;
  return (
    <>
      <Sky t={t} />
      <g transform={at(0, y)}>
        <Hills y={510} />
        <Antenna x={615} y={688} />
        <R y={672} c={clay} />
        <R y={679} h={375} c={wash("brick")} />
        <L d="M0 672H720" w={14} c={rice} />
        <g transform={at(270, 894, 1.93)}>
          <Child still step={0} />
        </g>
      </g>
      <g transform={at(-459 + 1280 * ease(p, 0.48, 1), 0)}>
        <P
          d="M-1000 -20H380Q330 106 465 407Q552 677 381 1051L-1000 1350Z"
          c="#fff7de"
        />
        <P
          d="M319 0Q295 174 415 424Q279 277 319 0M-10 742L-174 1200L80 1200Z"
          c="#c4d9cb"
        />
      </g>
    </>
  );
};
