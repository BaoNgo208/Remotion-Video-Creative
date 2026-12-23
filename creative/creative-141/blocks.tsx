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
  r,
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
  Antenna,
} from "./ink";

const plaster = [
  "#b7ad87",
  "#6c9085",
  "#ce875f",
  "#dfc498",
  "#8da393",
  "#caa785",
];
function Bay({ seed, light = 1 }: { seed: number; light?: number }) {
  const v = r(seed);
  return (
    <g>
      <R
        x={4}
        y={5}
        b={51}
        h={48}
        s={ink}
        c={v > 0.53 ? dark : "#496b69"}
        w={4}
      />
      <R x={9} y={10} b={19} h={37} c={v > 0.63 ? gold : "#93b3a1"} o={light} />
      <L d="M32 7V50M6 23H54M0 56H59" w={4} />
      {v < 0.32 ? (
        <>
          <R x={31} y={36} b={34} h={22} c={rice} s={ink} />
          <O x={52} y={47} b={8} c={jade} />
          <L d="M35 40v13m5 -13v13" w={2} />
        </>
      ) : v > 0.75 ? (
        <>
          <R x={-4} y={35} b={66} h={34} c={jade} s={ink} />
          <L d="M-4 39H61M0 51H61" c={moss} />
          <P d="M7 37L35 36L34 61L9 63Z" c={v > 0.9 ? red : rice} />
        </>
      ) : (
        <P d="M0 52H61L57 61H6Z" c={wash("hatch")} />
      )}
    </g>
  );
}
export function Block({
  i,
  rows = 10,
  light = 1,
}: {
  i: number;
  rows?: number;
  light?: number;
}) {
  const h = rows * 76 + 36;
  return (
    <g>
      <R b={147} h={h} c={plaster[i % 6]} s={ink} w={5} />
      <P d={`M0 0H147L54 ${h}H0Z`} o={0.19} />
      <R x={5} y={3} b={30} h={h} c={wash("hatch")} />
      <R x={-2} y={-12} b={151} h={20} c={jade} s={ink} />
      <L d={`M68 -3V${h}M139 0V${h}`} w={6} />
      {seq(rows).map((j) => (
        <g key={j} transform={at(3, j * 76 + 14)}>
          <Bay seed={i * 21 + j * 7} light={light} />
          <g transform={at(72, 0)}>
            <Bay seed={i * 21 + j * 7 + 4} light={light} />
          </g>
          <L d="M0 70H140" w={2} />
        </g>
      ))}
    </g>
  );
}

export const Street: Shot = ({ p, t }) => {
  const tilt = ease(p, 0, 0.98);
  return (
    <>
      <Sky t={t} />
      <g transform={at(-100, tilt * 435 - 376, 1.14)}>
        {seq(7).map((i) => (
          <g key={i} transform={at(i * 144 - 58, 68 + r(i + 8) * 168)}>
            <Antenna x={42} y={0} z={0.47 + r(i) * 0.35} />
            <Block i={i} rows={13} />
          </g>
        ))}
      </g>
      <g transform={at(0, tilt * 780)}>
        <L
          d="M-10 34Q441 290 758 24M-30 76Q406 300 759 8M-10 132Q411 180 726 300"
          w={6}
        />
        <P d="M0 733L427 840L517 1008L0 913Z" c={red} s={ink} w={7} />
        {seq(5).map((i) => (
          <P
            key={i}
            d={`M${i * 95 - 30} ${728 + i * 24}l38 10l67 174l-47 -10Z`}
            c={rice}
          />
        ))}
        <P d="M0 915L516 1008L442 1058L0 1032Z" c={dark} />
        <R x={429} y={1009} b={25} c={dark} />
        <L d="M672 1300L640 -50M558 213L737 208" w={23} c={dark} />
      </g>
    </>
  );
};

function Room({ i }: { i: number }) {
  return (
    <g>
      <R
        b={153}
        h={88}
        c={[rice, "#f5b16a", "#94b6a3", "#d99860"][i % 4]}
        s={ink}
        w={5}
      />
      <P d="M0 0H151V30L15 53L0 85Z" o={0.23} />
      {i % 3 === 0 ? (
        <>
          <L d="M23 76V32H77V76M23 48H78M110 0V16" w={5} />
          <P d="M97 31L105 14H119L132 31Z" c={red} />
          <O x={112} y={34} b={6} c={rice} />
          <L d="M91 76V62H135V77" w={8} />
        </>
      ) : i % 3 === 1 ? (
        <>
          <R x={10} y={18} b={51} h={54} c={jade} s={ink} />
          <L d="M35 18V73M11 44H59" c={rice} />
          <L d="M77 69H139M91 66V50H126V67" w={7} />
          <O x={108} y={42} b={9} c={clay} />
        </>
      ) : (
        <>
          <L d="M6 84h26V70H53V56H74V42H95V28H116V14H137V4" w={7} />
          <L d="M4 61L105 0" w={3} />
        </>
      )}
    </g>
  );
}
export const Section: Shot = ({ p }) => {
  const lift = ease(p, 0.08, 0.54),
    gap = ease(p, 0.43, 0.95);
  return (
    <>
      <R c={wash("paper")} />
      <R c={wash("grid")} o={0.34} />
      <g transform={at(58, 343 + 70 * gap, 0.97)}>
        {seq(4).map((i) => (
          <g
            key={i}
            transform={at(
              i * 150 + (i - 1.5) * gap * 17,
              gap * [60, -37, 14, -76][i],
            )}
          >
            {seq(7).map((j) => (
              <g key={j} transform={at(0, j * 87)}>
                <Room i={i * 17 + j} />
              </g>
            ))}
            <g opacity={1 - ease(p, 0.15 + i * 0.06, 0.42 + i * 0.07)}>
              <Block i={i} rows={8} />
            </g>
            <P d="M0 0L30 -23H182L152 0Z" c={jade} s={ink} />
          </g>
        ))}
        <g transform={at(0, -lift * 272)}>
          <P d="M-12 0L48 -62H663L609 0Z" c={plaster[0]} s={ink} w={5} />
          <R x={-12} b={622} h={27} c={clay} s={ink} w={5} />
          <Antenna x={123} y={-14} z={0.56} />
          <Antenna x={391} y={-33} z={0.42} />
          <R x={455} y={-127} b={89} h={107} c={jade} s={ink} />
          <O x={499} y={-127} b={44} h={10} c={moss} s={ink} />
          <L d="M15 -22H605" c={rice} w={5} />
        </g>
      </g>
    </>
  );
};

export const Weave: Shot = ({ p }) => (
  <>
    <R c={ink} />
    <g transform={at(332, 601, 1.48 - 0.55 * ease(p), -23)}>
      {seq(14).map((j) => (
        <g key={j} transform={at(-740 + 38 * (j % 2), -840 + 120 * j)}>
          {seq(11).map((i) => {
            const k = i * 56 + j * 13,
              h = 40 + r(k) * 43;
            return (
              <g key={i} transform={at(i * 131, h - 24)}>
                <R b={126} h={116} c={jade} s={ink} w={5} />
                <R b={126} h={80} c={plaster[k % 6]} s={ink} w={4} />
                <R
                  x={11}
                  y={10}
                  b={102}
                  h={58}
                  s={ink}
                  c={wash("hatch")}
                  w={2}
                />
                <R x={19} y={26} b={44} h={33} c={rice} s={ink} />
                <O x={89} y={24} b={14} c={jade} s={ink} />
                <L d="M9 87H110M8 95H113" w={4} />
              </g>
            );
          })}
        </g>
      ))}
      <L
        d="M-308 -890V-355h93v148h-33V-76h147V93h111V316h128v274"
        c={gold}
        w={8}
        a={ease(p, 0.05, 0.91)}
      />
    </g>
  </>
);

export const People: Shot = ({ p }) => {
  const area = ease(p, 0.49, 0.74);
  return (
    <>
      <R c={dark} />
      <g transform={at(41, 117)}>
        {seq(17).map((j) => (
          <g key={j} transform={at((j % 2) * 17, j * 48)}>
            {seq(18).map((i) => (
              <g
                key={i}
                transform={at(i * 35, 0, 0.85 + r(j + i) * 0.17)}
                opacity={ease(
                  p,
                  (0.55 * (j * 18 + i)) / 306,
                  0.12 + (0.55 * (j * 18 + i)) / 306,
                )}
              >
                <O x={0} y={0} b={8} c={moss} />
                <P
                  d="M-13 29Q-16 10 0 10Q14 10 13 29Z"
                  c={[clay, jade, moss, rice][Math.floor(4 * r(i + j * 19))]}
                />
              </g>
            ))}
          </g>
        ))}
      </g>
      <g transform={at(0, -70 * area)} opacity={ease(p, 0, 0.2)}>
        <P d="M-4 371L640 334L740 355V710L-5 732Z" c={ink} />
        <Text x={64} y={435} n={31} c={rice} start>
          KHOẢNG
        </Text>
        <Text x={344} y={606} n={173} c={gold} serif>
          33.000
        </Text>
        <Text x={601} y={674} n={40} c={rice}>
          người
        </Text>
      </g>
      <g opacity={area} transform={at(0, 60 * (1 - area))}>
        <P d="M120 692L596 667L581 826L105 843Z" c={red} />
        <Text x={345} y={791} n={97} c={rice} serif>
          2,6 ha
        </Text>
      </g>
    </>
  );
};

export const Plot: Shot = ({ p }) => {
  const draw = ease(p, 0.08, 0.47),
    flood = ease(p, 0.64, 0.98);
  return (
    <>
      <R c={wash("paper")} />
      <R c={wash("grid")} />
      <Text x={352} y={138} n={35} serif>
        Diện tích tương đương
      </Text>
      <R x={228} y={257} b={260} h={676} c="#abc3a0" o={0.8} />
      <L d="M228 257H488V933H228Z" a={draw} w={5} />
      <g opacity={ease(p, 0.09, 0.24)}>
        <L d="M228 199V237M488 199V237M228 218H488" c={red} w={4} />
        <Text x={358} y={205} n={36}>
          100 m
        </Text>
      </g>
      <g opacity={ease(p, 0.33, 0.5)}>
        <L d="M507 257h39M507 933h39M528 257V933" c={red} w={4} />
        <g transform={at(585, 595, 1, -90)}>
          <Text x={0} y={0} n={40}>
            260 m
          </Text>
        </g>
      </g>
      {seq(16).map((j) => (
        <g key={j} transform={at(234, 264 + j * 41)}>
          {seq(6).map((i) => (
            <g
              key={i}
              transform={at(i * 41, 0)}
              opacity={ramp(flood, (j + i) / 24, (j + i + 3) / 24)}
            >
              <R b={37} h={37} c={ink} />
              <R b={32} h={30} s={ink} w={2} c={plaster[(i * 7 + j * 5) % 6]} />
              <R x={4} y={4} b={14} h={9} c={rice} />
            </g>
          ))}
        </g>
      ))}
      <g transform={at(128, 894)}>
        <O x={-2} y={0} b={52} h={7} o={0.22} />
        <L d="M-6 -61L20 -25L21 0M-7 -61L-19 -25L-38 -7" w={15} />
        <P d="M-8 -112Q17 -111 14 -57H-29L-25 -97Z" c={red} s={ink} />
        <O x={-4} y={-128} b={16} />
        <L d="M-7 -98L-30 -71L-45 -69M10 -96L21 -72L35 -77" w={9} />
      </g>
    </>
  );
};

export const Gap: Shot = ({ p, t }) => (
  <>
    <Sky t={t} />
    {[0, 1].map((i) => (
      <g
        key={i}
        transform={`translate(${i ? 720 : 0},0) scale(${i ? -1 : 1} 1)`}
      >
        <g transform={at(-80 + ease(p) * 78, 0)}>
          <P
            d="M-60 -20L289 0L352 1280H-60Z"
            c={i ? jade : "#a76a4c"}
            s={ink}
            w={9}
          />
          {seq(9).map((j) => (
            <g key={j} transform={at(0, j * 148, 1 + 0.022 * j)}>
              <R x={-20} b={248} h={85} c={ink} />
              <L d="M75 0V81M154 0V81" w={12} c={moss} />
              <P d="M0 92L315 106L268 146L0 128Z" c={dark} />
              <L d="M0 89L315 102" c={clay} w={9} />
            </g>
          ))}
          <L d="M279 0L335 1217" c={ink} w={15} />
        </g>
      </g>
    ))}
    <L
      d="M40 47Q371 505 710 84M-20 567Q291 886 763 732M90 823Q582 876 677 454"
      w={5}
    />
  </>
);

export const Erase: Shot = ({ p, t }) => (
  <>
    <Sky t={t} />
    <Hills y={648} />
    <R y={886} c={wash("floor")} />
    {seq(6).map((i) => {
      const u = ease(p, 0.22 + r(i) * 0.27, 0.73 + r(i) * 0.22);
      return (
        <g
          key={i}
          transform={at(i * 132 - 42, 208 + r(i + 12) * 126 + 740 * u, 0.93)}
        >
          <Block i={i} rows={10} light={1 - ramp(p, 0, 0.33)} />
        </g>
      );
    })}
    <R y={930} c="#af996c" />
    <L d="M0 931H720" w={9} />
    {seq(12).map((i) => (
      <g key={i} opacity={Math.sin(Math.PI * ramp(p, 0.33, 1)) * 0.38}>
        <O
          x={i * 81 - 130 + 110 * p}
          y={935 - r(i) * 255 * p}
          b={127}
          h={105}
          c={rice}
        />
      </g>
    ))}
    <g opacity={ease(p, 0.21, 0.48)}>
      <Text x={344} y={166} n={47} c={dark} serif>
        Đầu thập niên 1990
      </Text>
    </g>
  </>
);
