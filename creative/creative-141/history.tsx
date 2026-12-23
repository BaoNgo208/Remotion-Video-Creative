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
  wash,
  L,
  P,
  R,
  O,
  Text,
  Hills,
} from "./ink";

export function Eaves() {
  return (
    <g>
      <P
        d="M-354 0Q-273 19 -187 -113L175 -116Q258 4 357 -6L308 54L-300 55Z"
        c={wash("roof")}
        s={ink}
        w={6}
      />
      <P
        d="M-182 -106L-294 34H-143L-105 -101ZM112 -106L170 37H281L168 -106Z"
        c={wash("hatch")}
      />
      {seq(31).map((i) => {
        const a = (i - 15) / 15;
        return (
          <g key={i}>
            <L
              d={`M${178 * a} -110Q${196 * a} -43 ${326 * a} ${45 - 27 * a ** 4}`}
              w={4}
              c="#87a293"
            />
            <O x={326 * a} y={45 - 27 * a ** 4} b={8} c={jade} s={ink} />
          </g>
        );
      })}
      <L
        d="M-232 -156Q-210 -114 -182 -114H179Q218 -119 228 -156M-357 -5Q-345 33 -228 50H229Q331 38 358 -11"
        w={12}
      />
      <L
        d="M-186 -126H189M-318 25Q-291 40 -167 40H180Q281 39 318 23"
        w={4}
        c={gold}
      />
    </g>
  );
}

export function Hall() {
  return (
    <g>
      <R x={-302} b={604} h={307} c="#e5ce9d" s={ink} w={6} />
      <R x={-301} y={194} b={603} h={105} c={wash("brick")} />
      <R x={-258} y={41} b={516} h={246} c={dark} />
      {[-1, 1].map((i) => (
        <g key={i} transform={at(i * 164, 98)}>
          <R x={-55} b={110} h={147} s={clay} w={9} c={jade} />
          {seq(6).map((j) => (
            <L
              key={j}
              d={`M${j * 18 - 45} 2V147M-52 ${j * 24}H52`}
              c="#b6754e"
              w={5}
            />
          ))}
        </g>
      ))}
      <R x={-68} y={105} b={136} h={178} c={wash("floor")} />
      {[-260, -90, 90, 260].map((x) => (
        <g key={x}>
          <R x={x - 12} y={40} b={24} h={245} c="#a73f28" s={ink} />
          <R x={x - 18} y={258} b={36} h={35} c={moss} s={ink} />
          <L d={`M${x - 6} 46V250`} c={clay} w={4} />
        </g>
      ))}
      <R x={-305} y={42} b={610} h={36} c={clay} s={ink} w={6} />
      {seq(3).map((i) => (
        <R
          key={i}
          x={-305 - i * 24}
          y={290 + i * 17}
          b={610 + i * 48}
          h={17}
          c={i === 1 ? "#95987e" : "#c7bf94"}
          s={ink}
        />
      ))}
      <Eaves />
    </g>
  );
}

export const Fort: Shot = ({ p }) => (
  <>
    <R c={wash("paper")} />
    <O x={535} y={283} b={113} c={red} o={0.74} />
    <g opacity={0.48}>
      <Hills y={553} />
    </g>
    <P d="M0 961L720 864V1280H0Z" c="#b0a67d" />
    <g transform={at(360, 516 + 110 * (1 - ease(p, 0.14, 0.75)), 0.77)}>
      <Hall />
    </g>
    <g transform={at(0, 130 * (1 - ease(p, 0, 0.49)))}>
      <R y={663} h={244} c="#aaab8b" s={ink} />
      <R y={663} h={244} c={wash("brick")} />
      {seq(11).map((i) => (
        <R key={i} x={70 * i - 22} y={619} b={46} h={46} c="#bac6a8" s={ink} />
      ))}
      <P d="M257 916V787A103 103 0 0 1 463 787V916Z" c={dark} s={rice} w={15} />
      <L
        d="M0 904H242V784A118 118 0 0 1 478 784V904H721"
        w={6}
        a={ease(p, 0.24, 0.9)}
      />
      <L d="M372 719V913M267 794H454M267 855H454" c={clay} w={6} />
    </g>
    <Text x={65} y={214} n={56} start serif>
      Nhà Thanh
    </Text>
    <L d="M65 237L284 232" w={8} c={red} a={ease(p, 0, 0.5)} />
  </>
);

function Watermarks() {
  return (
    <>
      {seq(62).map((i) => (
        <L
          key={i}
          d={`M${r(i) * 860 - 120} ${512 + r(i + 77) * 742}q24 -8 49 0t54 0`}
          c={rice}
          o={0.48}
          w={2}
        />
      ))}
    </>
  );
}
function Junk() {
  return (
    <g>
      <P d="M-95 0Q17 16 96 -10L62 22L-61 27Z" c={ink} />
      <L d="M-19 1V-161M50 0V-106" w={5} />
      {[-19, 50].map((x, i) => (
        <g key={x} transform={at(x, -17, i ? 0.67 : 1)}>
          <P
            d="M7 2L-67 -14Q-42 -78 -59 -121L3 -145Q32 -50 7 2Z"
            c={red}
            s={ink}
          />
          {seq(5).map((j) => (
            <L key={j} d={`M-54 ${-21 - j * 22}l67 ${6 - j * 5}`} w={3} />
          ))}
        </g>
      ))}
      <L d="M-118 33h102m13 2h84" c={rice} w={5} />
    </g>
  );
}

export const Coast: Shot = ({ p }) => {
  const d =
    "M-5 -10H730V619L604 580L549 622L576 714L520 768L466 733L449 674L404 651L373 778L391 843L340 895L265 879L282 812L203 762L181 648L87 626L52 674L-10 663Z";
  return (
    <>
      <R c={wash("water")} />
      <Watermarks />
      <P d={d} c={wash("paper")} s={ink} w={6} />
      <clipPath id="land">
        <path d={d} />
      </clipPath>
      <g clipPath="url(#land)">
        <O x={387} y={612} b={1050 * ease(p, 0.13, 0.81)} c={moss} o={0.75} />
        <R c={wash("grid")} o={0.6} />
        {seq(12).map((i) => (
          <g key={i} transform={at(24 + i * 62, 301 + r(i) * 61)}>
            <P
              d="M-70 0L0 -65L38 -20L57 -48L118 0Z"
              c={wash("hatch")}
              s={jade}
              w={2}
            />
          </g>
        ))}
      </g>
      <Text x={345} y={163} n={42} serif>
        Cuối thế kỷ XIX
      </Text>
      <g opacity={ease(p, 0.12, 0.47)}>
        <Text x={324} y={451} n={53} c={ink} serif>
          Tân Giới
        </Text>
      </g>
      <R x={345} y={552} b={99} h={73} c={rice} s={red} w={8} />
      <R x={359} y={565} b={72} h={48} c={wash("brick")} s={red} />
      <L d="M346 591H236L201 553" w={4} />
      <Text x={174} y={538} n={33}>
        Đồn
      </Text>
      <g transform={at(52 + 82 * p, 850, 0.6)}>
        <Junk />
      </g>
      <Text x={503} y={942} n={26} c={rice}>
        Sơ đồ minh họa
      </Text>
    </>
  );
};

const boundary = "M-202 136V-136H206V136H38M-38 136H-202";
function Enclosure({ p }: { p: number }) {
  return (
    <g>
      <R x={-202} y={-136} b={408} h={272} c={rice} />
      <L d={boundary} a={ease(p, 0, 0.35)} w={22} c={ink} />
      <L d={boundary} a={ease(p, 0.02, 0.37)} w={13} c={moss} />
      {[-1, 1].map((s) =>
        [-1, 1].map((v) => (
          <R
            key={s + "_" + v}
            x={s * 202 - 19}
            y={v * 136 - 19}
            b={38}
            h={38}
            s={ink}
            c={clay}
            w={6}
          />
        )),
      )}
      <g opacity={ease(p, 0.19, 0.46)}>
        <R x={-157} y={-89} b={314} h={169} c={wash("hatch")} o={0.38} />
        <R x={-100} y={-82} b={200} h={63} c={jade} s={ink} />
        <L
          d="M-100 -50H100M-100 -82L-77 -50L-100 -19M100 -82L77 -50L100 -19"
          c={rice}
        />
        <Text x={0} y={43} n={33} serif>
          Nhà Thanh
        </Text>
      </g>
    </g>
  );
}

export const Terms: Shot = ({ p }) => {
  const slide = ease(p, 0.4, 0.75);
  return (
    <>
      <R c={wash("paper")} />
      <R c={wash("grid")} o={0.62} />
      <g transform={at(360, 546 - 154 * slide, 1.22 - 0.22 * slide)}>
        <O x={0} y={0} b={306} h={276} c={gold} o={0.16} />
        <Enclosure p={p} />
        <L
          d="M-296 -63L-296 -232H-103M315 55V216H106"
          c={red}
          w={6}
          a={ease(p, 0.24, 0.62)}
        />
      </g>
      <g transform={at(0, 231 * (1 - slide))}>
        <P
          d="M0 679L81 629L239 717L382 665L510 727L720 633V1320H0Z"
          c={wash("water")}
          s={ink}
          w={4}
        />
        <g transform={at(0, 212)}>
          <Watermarks />
        </g>
        <g transform={at(683 - 339 * slide, 872, 0.96)}>
          <Junk />
        </g>
      </g>
      <Text x={360} y={149} n={29}>
        SƠ ĐỒ MINH HỌA
      </Text>
    </>
  );
};
export const Entry: Shot = ({ p }) => {
  const u = ease(p, 0.08, 0.76);
  return (
    <>
      <R c={wash("paper")} />
      <g transform={at(359, 495, 0.69)}>
        <Hall />
      </g>
      <P d="M295 735H421L681 1280H14Z" c="#cfa46c" />
      {[0, 1].map((i) => (
        <g
          key={i}
          transform={`translate(${i ? 720 : 0} 0) scale(${i ? -1 : 1} 1)`}
        >
          <R b={102} c={jade} />
          <R b={102} c={wash("brick")} />
          <g
            transform={`translate(97 170) scale(${1 - u * 0.87} 1) skewY(${u * 23})`}
          >
            <R b={263} h={928} s={ink} w={12} c="#9d3826" />
            {seq(4).map((j) => (
              <L key={j} d={`M${26 + j * 57} 0V924`} w={6} c="#783023" />
            ))}
            {seq(6).map((j) => (
              <g key={j} transform={at(0, 78 + j * 136)}>
                {seq(4).map((k) => (
                  <O
                    key={k}
                    x={35 + k * 60}
                    y={0}
                    b={10}
                    c={wash("brass")}
                    s={ink}
                  />
                ))}
              </g>
            ))}
            <O x={192} y={406} b={40} c={dark} s={gold} w={6} />
            <O x={192} y={449} b={37} c="none" s={gold} w={10} />
          </g>
        </g>
      ))}
      <R h={201} c={dark} />
      <L d="M0 166H720" w={19} c={clay} />
      <g opacity={u}>
        {seq(10).map((i) => (
          <O
            key={i}
            x={360 + (i % 2) * 21 - 10}
            y={1120 - i * 43}
            b={10 - i * 0.48}
            h={17 - i * 0.83}
            c={red}
            o={ease(p, 0.33 + i * 0.05, 0.47 + i * 0.05)}
          />
        ))}
      </g>
    </>
  );
};

export const Dispute: Shot = ({ p }) => (
  <>
    <R c={wash("paper")} />
    <R c={wash("grid")} />
    <g transform={at(345, 552, 1.13, -12)}>
      <Enclosure p={1} />
      {[-1, 1].map((i) => (
        <g
          key={i}
          transform={at(
            i * 28 * ease(p),
            i * 64 * ease(p),
            1.13,
            i * 12 * ease(p),
          )}
        >
          <L
            d={boundary}
            w={8}
            c={i === 1 ? red : jade}
            a={ease(p, i < 0 ? 0 : 0.17, i < 0 ? 0.57 : 0.72)}
          />
        </g>
      ))}
    </g>
    <g opacity={ease(p, 0.33, 0.7)}>
      <O x={348} y={572} b={132} c={rice} />
      <L
        d="M290 521C289 415 457 457 394 542Q340 582 347 611"
        w={26}
        c={red}
        a={ease(p, 0.38, 0.77)}
      />
      <O x={348} y={654} b={16} c={red} o={ease(p, 0.73, 0.85)} />
    </g>
  </>
);

export const Arrival: Shot = ({ p, t }) => (
  <>
    <R c={wash("paper")} />
    <O x={188} y={286} b={100} c={clay} />
    <Hills y={415} />
    <R y={527} c={wash("water")} />
    <Watermarks />
    <g transform={at(723 - p * 734, 543 + 3 * Math.sin(t * 3), 1.1)}>
      <P d="M-212 -35H219L164 22H-166Z" c={dark} s={ink} />
      <R x={-169} y={-113} b={308} h={80} c={rice} s={ink} />
      <R x={-119} y={-151} b={214} h={39} c={rice} s={ink} />
      <R x={-33} y={-201} b={46} h={51} c={red} s={ink} />
      {seq(9).map((i) => (
        <R key={i} x={-156 + i * 32} y={-100} b={23} h={45} c={jade} />
      ))}
      <L d="M-212 22H187L277 14M98 35H238" c={rice} w={6} />
    </g>
    <g transform={at(0, 241 * (1 - ease(p, 0.12, 0.88)))}>
      <R y={869} c="#887257" />
      <L d="M0 892H720M0 967H720" w={8} />
      <g transform={at(102, 696, 1, -4)}>
        <R x={117} y={-55} b={132} h={87} s={ink} w={20} c="none" k={21} />
        <R b={414} h={245} c="#aa5737" k={25} s={ink} w={9} />
        <R
          x={15}
          y={13}
          b={381}
          h={214}
          k={15}
          c={wash("hatch")}
          s={gold}
          w={3}
        />
        {[68, 314].map((x) => (
          <g key={x}>
            <R x={x} b={36} h={244} s={ink} c="#5d382c" />
            <R x={x - 3} y={96} b={42} h={48} s={gold} w={7} c="none" />
          </g>
        ))}
        <L d="M0 66H412" w={7} />
        <P d="M149 140L239 111L261 158L165 181Z" c={rice} s={ink} />
      </g>
      <g transform={at(607, 842, 0.94, -21)}>
        <R x={-118} y={-316} b={236} h={341} k={63} c={jade} s={ink} w={8} />
        <L d="M-113 -191H119M-113 -173H119M-104 -71H107" w={12} c={gold} />
        <O x={0} y={-23} b={115} h={90} c={moss} s={ink} w={7} />
        <L
          d="M-105 -15C-80 -139 159 -68 60 28C-10 74 -89 -1 -27 -38Q13 -62 28 -20"
          w={14}
        />
      </g>
    </g>
  </>
);

export const Rent: Shot = ({ p }) => {
  const open = ease(p, 0.07, 0.64);
  return (
    <>
      <R c={wash("wall")} />
      <g transform={at(51, 214)}>
        <R b={592} h={682} c="#bca879" s={dark} w={15} />
        <R x={60} y={51} b={217} h={290} c={wash("sun")} s={ink} w={11} />
        <L d="M169 50V342M60 159H280M60 253H280" w={9} />
        <P d="M64 336L273 337L624 707H352Z" c={gold} o={0.42} />
        <R x={5} y={509} b={486} h={117} c={clay} s={ink} w={8} />
        <R x={5} y={464} b={473} h={67} k={22} c={rice} s={ink} w={6} />
        <R x={19} y={412} b={138} h={51} k={26} c={moss} s={ink} />
        <P d="M178 456H486V566H157Z" c={jade} s={ink} />
        <L d="M213 458L198 563M236 459L228 564" c={rice} w={10} />
      </g>
      <g transform={at(-open * 363, 0)}>
        <R b={650} c={ink} s={dark} w={11} />
        <R x={27} y={83} b={582} h={1047} c={wash("wall")} s={jade} w={17} />
        <O x={533} y={463} b={64} c={wash("brass")} s={dark} w={8} />
        <O x={533} y={459} b={19} c={dark} />
        <g
          transform={at(533, 459, 1, 33 * Math.exp(-3 * p) * Math.cos(13 * p))}
        >
          <L d="M0 0L-47 161L47 161Z" c={red} w={8} />
          <O x={0} y={186} b={47} c="none" s={gold} w={16} />
          <P
            d="M-15 229H16V318H59V345H31V365H-15Z"
            c={wash("brass")}
            s={dark}
            w={5}
          />
        </g>
      </g>
    </>
  );
};
