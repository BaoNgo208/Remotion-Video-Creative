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
  Shoe,
} from "./ink";

export const Build: Shot = ({ p, t }) => (
  <>
    <Sky t={t} />
    <Hills y={661} />
    <R x={20} y={792} b={671} c={clay} s={ink} w={12} />
    <R x={20} y={792} b={671} c={wash("brick")} />
    {seq(4).map((i) => (
      <g key={i} transform={at(30, 791 - i * 145)}>
        <g
          transform={at(0, -162 * (1 - ease(p, i * 0.18, i * 0.18 + 0.23)))}
          opacity={ease(p, i * 0.18, i * 0.18 + 0.12)}
        >
          <R
            y={-146}
            b={650}
            h={146}
            c={i % 2 ? jade : "#bd865b"}
            s={ink}
            w={7}
          />
          <R y={-146} b={650} h={146} c={wash("brick")} />
          {seq(5).map((j) => (
            <g key={j} transform={at(21 + j * 128, -114)}>
              <R b={88} h={98} s={rice} w={5} c={dark} />
              <L d="M44 0V98M0 38H86" w={7} c={moss} />
            </g>
          ))}
          <R x={-26} y={-166} b={704} h={32} c="#adab8b" s={ink} w={7} />
        </g>
      </g>
    ))}
    {seq(5).map((i) => (
      <g key={i} transform={at(43 + i * 160, 0)}>
        <L d="M0 110V1090M-150 599L165 222M-150 934L165 557" w={13} />
        <L
          d="M0 110V1090M-150 599L165 222M-150 934L165 557"
          w={7}
          c="#d99a5b"
        />
        {seq(6).map((j) => (
          <L key={j} d={`M-13 ${205 + 147 * j}h170`} w={8} c="#915138" />
        ))}
      </g>
    ))}
    <g transform={at(0, -360 + ease(p, 0.4, 0.99) * 435)}>
      <L d="M358 -85V52L95 142M358 52L609 142" w={6} />
      <R x={43} y={132} b={623} h={35} c={red} s={ink} w={5} />
    </g>
  </>
);

export const Shade: Shot = ({ p, t }) => {
  const u = ease(p, 0.02, 0.87),
    w = 365 * (1 - u) + 4;
  return (
    <>
      <Sky t={t} />
      <Hills y={820} />
      <P d="M172 826H539L870 1280H-168Z" c={wash("floor")} />
      <P
        d={`M${360 - w * 0.36} 826h${w * 0.72}L${360 + w} 1270H${360 - w}Z`}
        c={gold}
      />
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${i * 720} 0) scale(${i ? -1 : 1} 1)`}>
          <R b={178} h={887} c={ink} />
          {seq(5).map((j) => (
            <g key={j} transform={at(-194 + u * (188 - j * 38), j * 160 - 115)}>
              <R b={361} h={163} c={i ? jade : clay} s={ink} w={6} />
              <R b={356} h={153} c={wash("brick")} />
              <R x={199} y={18} b={131} h={104} c={dark} s={ink} />
              <L d="M261 18V123M198 63H330" w={6} c={moss} />
              <P d="M0 145H363L324 181H0Z" c={ink} />
              <L d="M361 12V143" w={6} c={moss} />
            </g>
          ))}
          <L d="M141 69V686H166V895" w={16} c={dark} />
        </g>
      ))}
      <R c={dark} o={0.77 * u} />
      <g opacity={ease(p, 0.78, 0.96)}>
        <L d="M224 274H493" c={rice} w={16} />
        <O x={360} y={275} b={321} h={113} c={wash("lamp")} />
      </g>
    </>
  );
};

function Tube({ x, y, z }: { x: number; y: number; z: number }) {
  return (
    <g transform={at(x, y, z)}>
      <L d="M-112 -97V0H115V-86" w={5} />
      <R x={-155} y={-22} b={310} h={43} s={dark} c={moss} w={8} />
      <O x={0} y={13} b={331} h={138} c={wash("lamp")} />
      <L d="M-130 12H129" w={15} c="#fffde1" />
    </g>
  );
}
export const Lane: Shot = ({ p }) => {
  const z = 1 + 0.69 * ease(p);
  return (
    <>
      <R c={dark} />
      <g transform={at(358, 738, z)}>
        <P d="M-475 543L-37 -4L34 -4L480 543Z" c={wash("floor")} />
        <R x={-57} y={-239} b={114} h={246} c={jade} />
        <R x={-27} y={-101} b={55} h={112} c={gold} />
        {[-1, 1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`}>
            {seq(5).map((i) => {
              const sc = 1.57 ** i;
              return (
                <g key={i} transform={at(43 * sc, -155 * sc, sc)}>
                  <P
                    d="M0 -89L32 -197V229L0 190Z"
                    c={i % 2 ? jade : "#325356"}
                    s={ink}
                    w={2}
                  />
                  <P d="M2 14L25 -17V214L2 187Z" c={dark} />
                  {seq(9).map((j) => (
                    <L
                      key={j}
                      d={`M4 ${19 + j * 18}l21 ${-30 + j * 6}`}
                      w={2}
                      c={i === 2 ? clay : jade}
                    />
                  ))}
                  <L d="M2 -82V185M29 -123V218" w={4} c={moss} />
                  {i % 2 === 0 ? (
                    <>
                      <P
                        d="M-23 1L4 -7V67L-23 65Z"
                        c={side === 1 ? red : "#c49149"}
                        s={ink}
                      />
                      <L d="M-17 10H-4M-17 19H-6M-16 54H-9" w={2} c={rice} />
                    </>
                  ) : null}
                </g>
              );
            })}
            {seq(5).map((i) => (
              <L
                key={i}
                d={`M${130 + i * 63} -886Q${305 + i * 16} -610 ${51 + i * 4} -164`}
                w={8 + i * 2}
                c={i % 2 ? ink : "#48615a"}
              />
            ))}
          </g>
        ))}
        {seq(9).map((i) => (
          <L
            key={i}
            d={`M-410 ${-810 + i * 21}Q${-90 + i * 39} ${-240 + i * 28} 406 ${-709 + i * 27}`}
            w={5}
            c={dark}
          />
        ))}
        <Tube x={0} y={-192} z={0.31} />
        <Tube x={0} y={-300} z={0.55} />
        <Tube x={0} y={-464} z={1} />
        <Tube x={0} y={-739} z={1.46} />
        {seq(32).map((i) => (
          <L
            key={i}
            d={`M${-13 + r(i) * 75 - i * 3} ${i * 12 + 18}l${11 + r(i) * i * 5} -2`}
            c={i % 3 ? gold : rice}
            w={r(i) * 6 + 1}
            o={r(i + 55) * 0.7}
          />
        ))}
      </g>
    </>
  );
};

export const Drip: Shot = ({ p }) => {
  const u = ramp(p, 0.59, 0.718),
    hit = ease(p, 0.71, 0.85);
  return (
    <>
      <R c={wash("wall")} />
      <R c={wash("brick")} />
      {seq(6).map((i) => (
        <g key={i} transform={at(74 + i * 122, -33, 1, i % 2 ? 3 : -3)}>
          <L d="M0 0V483Q0 538 75 538H390" w={54} c={dark} />
          <L
            d="M0 0V483Q0 538 75 538H390"
            w={38}
            c={i % 2 ? jade : "#925337"}
          />
          <L d="M-9 0V475" w={6} c={moss} />
        </g>
      ))}
      <Tube x={196} y={93} z={1.36} />
      <L d="M-30 271H286Q381 271 381 354V417" w={148} c={dark} />
      <L d="M-30 271H286Q381 271 381 354V417" w={128} c="#6b8370" />
      <L d="M-30 241H286Q410 241 410 351V408" w={22} c="#afbb95" />
      <R x={130} y={188} b={65} h={168} s={ink} c={jade} w={9} />
      <R x={291} y={373} b={180} h={65} s={ink} c={jade} w={9} />
      <O x={381} y={436} b={85} h={16} c={dark} />
      <L d="M301 388H455M147 206V335" c={moss} w={8} />
      <P
        d="M-40 586L117 636Q162 770 369 810Q610 853 662 1310H-20Z"
        c={wash("sun")}
        s={ink}
        w={9}
      />
      <P d="M0 637Q214 919 349 837L486 904Q283 909 242 1134L0 1155Z" c={clay} />
      <L d="M26 602Q127 842 282 847M237 988Q356 889 499 910" w={8} />
      <g transform={at(381, 443 + u * u * 356, ease(p, 0, 0.56) * (1 - hit))}>
        <P
          d="M0 0C0 24 -30 48 -24 67C-20 98 29 92 26 62C20 36 3 25 0 0Z"
          c="#99dbd3"
          s={rice}
          w={4}
        />
        <O x={-10} y={60} b={6} h={12} c="white" />
      </g>
      <O x={382} y={829} b={42 * hit} h={20 * hit} c="#865330" o={0.66} />
      {seq(5).map((i) => (
        <O
          key={i}
          x={382 + hit * (i - 2) * 42}
          y={810 - 83 * Math.sin(hit * Math.PI) * r(i)}
          b={6}
          c={rice}
          o={Math.sin(hit * Math.PI)}
        />
      ))}
    </>
  );
};

export const Soup: Shot = ({ p, t }) => {
  const lift = ease(p, 0, 0.76) * 300;
  return (
    <>
      <R c="#944529" />
      <R c={wash("brick")} />
      <O x={310} y={451} b={575} c={wash("lamp")} />
      {seq(5).map((i) => (
        <P
          key={i}
          d={`M-112 ${514 - i * 42}h294q-20 100 -151 106Z`}
          c={rice}
          s={jade}
          w={7}
        />
      ))}
      <R y={688} c="#b77a4f" />
      <L d="M0 771H720M0 862H720M0 877H720" w={6} c="#7b4830" />
      <O x={337} y={895} b={246} h={39} o={0.5} />
      <P d="M36 638Q98 904 328 898Q601 892 655 641Z" c={rice} s={ink} w={10} />
      <P d="M91 762Q309 893 605 750L546 826Q307 956 152 830Z" c={jade} />
      <O x={346} y={637} b={309} h={101} c={rice} s={ink} w={9} />
      <O x={346} y={642} b={288} h={83} c="#b75a2c" s={jade} w={6} />
      {seq(8).map((i) => (
        <L
          key={i}
          d={`M${105 + i * 46} 644q46 -83 91 0t-33 39t65 -24`}
          w={9}
          c={gold}
        />
      ))}
      {seq(6).map((i) => (
        <O
          key={i}
          x={151 + i * 83}
          y={646 + 24 * Math.sin(i * 5)}
          b={20}
          h={13}
          c={jade}
          s={moss}
          w={7}
        />
      ))}
      {seq(7).map((i) => (
        <L
          key={i}
          d={`M${293 + i * 15} ${548 - lift}q${38 * Math.sin(t * 4 + i)} ${48 + lift / 2} -12 ${98 + lift}q-10 38 46 22`}
          c="#ffdb83"
          w={10}
        />
      ))}
      <g transform={at(283, 552 - lift)}>
        <L d="M-34 0L492 -153M-29 17L499 -93" w={17} />
        <L d="M-34 -5L492 -158M-29 12L499 -98" w={6} c={clay} />
      </g>
      {seq(4).map((i) => {
        const u = (t * 0.44 + i * 0.25) % 1;
        return (
          <g
            key={i}
            transform={at(160 + i * 117 + Math.sin(4 * u) * 41, 599 - u * 417)}
          >
            <L
              d="M0 0C-136 -120 125 -125 -26 -245"
              c={rice}
              w={25}
              o={0.43 * Math.sin(Math.PI * u)}
            />
          </g>
        );
      })}
      <R x={720 - 741 * ease(p, 0.8, 1)} b={750} c={ink} />
    </>
  );
};

export const Mirror: Shot = ({ p }) => {
  const u = ease(p, 0.04, 0.85);
  return (
    <>
      <R c={wash("floor")} />
      <R c={wash("grid")} />
      <L
        d="M-21 851L142 727L234 441Q278 368 341 415L297 715L383 819L339 911H0Z"
        w={34}
        c={dark}
      />
      <P
        d="M-20 817L127 671L222 382Q306 323 337 408L255 717L353 834H-21Z"
        c={jade}
        s={ink}
        w={9}
      />
      <L d="M683 0V105L438 269" w={33} c={dark} />
      <O x={427} y={273} b={135} h={78} c={rice} s={ink} w={12} />
      <O x={425} y={290} b={90} h={44} c={gold} />
      <g transform={at(402 - 70 * u, 614 - 81 * u, 1, -42 + 22 * u)}>
        <R x={-35} y={120} b={70} h={880} c="#92aba3" s={dark} w={8} k={34} />
        <L d="M-18 214V880" c={rice} w={9} />
        <O x={0} y={0} b={193} c={rice} s={ink} w={9} />
        <O x={0} y={0} b={171} c="#a6d6d6" s={jade} w={8} />
        <clipPath id="glass">
          <circle r={167} />
        </clipPath>
        <g clipPath="url(#glass)">
          <g transform={at(-108 + 159 * u, -70)}>
            <O x={0} y={0} b={135} h={83} c={jade} s={ink} w={8} />
            <O x={0} y={11} b={107} h={63} c="#fff6c9" />
            <O x={0} y={10} b={49} h={38} c={gold} />
          </g>
          <g transform={at(-361 + 791 * u, 0)}>
            <P
              d="M-192 222L89 -212H179L-101 222ZM-68 222L208 -212H231L-43 222Z"
              c="white"
              o={0.88}
            />
          </g>
        </g>
      </g>
      <R c={rice} o={1 - ease(p, 0, 0.12)} />
    </>
  );
};

export const ClassRoom: Shot = ({ p }) => (
  <>
    <R c={wash("paper")} />
    <g transform={at(-315 * ease(p), 0)}>
      {seq(4).map((i) => (
        <g key={i} transform={at(i * 259 + 33, 145, 1, i % 2 ? -5 : 4)}>
          <R b={229} h={245} c="#fff4d5" s={moss} w={4} />
          <O x={151} y={60} b={30} c={gold} />
          <L
            d="M30 171L122 80L197 163M60 148L52 218H178L174 146M95 219V166H135V215"
            c={i % 2 ? red : jade}
            w={10}
          />
          <L d="M18 209L121 226L203 203" c={moss} w={8} />
          <R x={72} y={-8} b={77} h={24} c="#b8a579" />
        </g>
      ))}
      <R y={458} b={1110} h={510} c="#ad5837" s={ink} w={12} />
      {seq(8).map((i) => (
        <g
          key={i}
          transform={at((i % 4) * 260 + 17, 485 + 235 * Math.floor(i / 4))}
        >
          <R b={245} h={203} c={dark} k={11} />
          <R y={155} b={245} h={48} c="#915637" />
          {[0, 1].map((j) => (
            <g key={j} transform={at(61 + j * 99, 150 + j * 29, 0.93)}>
              <Shoe
                color={[jade, clay, red, moss, "#5c85a9", gold, red, jade][i]}
              />
            </g>
          ))}
        </g>
      ))}
    </g>
    <R y={968} c="#e4b882" />
  </>
);

export const Passage: Shot = ({ p }) => {
  const enter = ease(p, 0.1, 0.89);
  return (
    <>
      <R c={dark} />
      <R c={wash("grid")} o={0.52} />
      <g transform={at(0, -enter * 9)}>
        <L
          d="M0 301H183V568H281V810H0M719 327H590V538H671V829H520V982M88 982V888H177M296 302H518V438H393M721 930H629"
          c={jade}
          w={29}
          o={0.71}
        />
        <L
          d="M80 382H269V500H478V652H366V780H585V906"
          w={66}
          c="#476664"
          a={enter}
        />
        <L
          d="M80 382H269V500H478V652H366V780H585V906"
          w={4}
          c={rice}
          a={enter}
        />
      </g>
      <Text x={347} y={170} n={37} c={gold}>
        Tình huống giả định
      </Text>
    </>
  );
};

const path = [
  [80, 382],
  [269, 382],
  [269, 500],
  [478, 500],
  [478, 652],
  [366, 652],
  [366, 780],
  [585, 780],
  [585, 906],
];
const point = (d: number) => {
  for (let i = 1; i < path.length; i++) {
    const [x, y] = path[i - 1],
      dx = path[i][0] - x,
      dy = path[i][1] - y,
      len = Math.hypot(dx, dy);
    if (d <= len)
      return at(
        x + (dx * d) / len,
        y + (dy * d) / len,
        1,
        (Math.atan2(dy, dx) * 180) / Math.PI,
      );
    d -= len;
  }
  return at(585, 906);
};
export const Flow: Shot = ({ p }) => {
  const close = ease(p, 0.63, 1);
  return (
    <>
      <g
        transform={`translate(438 615) scale(${1 + 0.42 * close}) translate(-438 -615)`}
      >
        <Passage p={1} t={0} />
        {[0, 1].map((i) => {
          const a = ease(p, i ? 0.28 : 0, i ? 0.91 : 0.77);
          return (
            <g key={i}>
              {seq(6).map((j) => {
                const d = a * (i ? 548 : 653) - j * 45;
                if (d < 0) return null;
                return (
                  <g key={j} transform={point(i ? 1253 - d : d)}>
                    <g transform={at(0, -10, 0.94, i ? 180 : 0)}>
                      <O
                        x={0}
                        y={0}
                        b={16}
                        c={i ? "#ff8057" : "#9de7cb"}
                        s={dark}
                      />
                      <P d="M-5 -8L8 0L-5 8Z" />
                    </g>
                  </g>
                );
              })}
            </g>
          );
        })}
      </g>
      <R h={266} c={dark} />
      <Text x={347} y={144} n={32} c={rice}>
        Sơ đồ giả định
      </Text>
      <Text x={177} y={219} n={28} c="#9de7cb">
        Cư dân đi ra
      </Text>
      <g opacity={ease(p, 0.23, 0.36)}>
        <Text x={479} y={219} n={28} c="#ff8057">
          Cứu hỏa đi vào
        </Text>
      </g>
    </>
  );
};
