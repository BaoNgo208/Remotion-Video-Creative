import {
  type Shot,
  ink,
  jade,
  moss,
  gold,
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
  Sky,
  Hills,
  Text,
  Cloud,
} from "./ink";
import { Hall } from "./history";

function Branch({ t, seed }: { t: number; seed: number }) {
  return (
    <g>
      <P
        d="M-89 35Q148 11 209 -113L308 -176L251 -117Q185 34 -69 84ZM102 8Q245 0 378 99Q263 35 67 31Z"
        c="#3e4031"
        s={ink}
        w={5}
      />
      <L d="M-5 39Q148 26 188 -67M204 15Q260 36 292 52" c="#8e7447" w={6} />
      {seq(9).map((i) => (
        <g
          key={i}
          transform={at(
            65 + i * 34,
            i % 2 ? 21 + i * 8 : -i * 18,
            0.68 + r(seed + i) * 0.7,
            (i % 2 ? 45 : -44) + 2.8 * Math.sin(t * 1.64 + i),
          )}
        >
          <L d="M-43 0Q56 -8 138 0" w={5} />
          {seq(6).map((j) => (
            <g
              key={j}
              transform={at(
                22 * j,
                0,
                0.76 + r(i * 52 + j) * 0.6,
                (j % 2 ? 57 : -63) + j * 4,
              )}
            >
              <P
                d="M0 0Q37 -54 98 -3Q49 38 0 0Z"
                c={
                  ["#326753", "#85a449", "#477c51", "#abc15d", "#1d5548"][
                    Math.floor(5 * r(i * 22 + j + seed))
                  ]
                }
                s="#214a3e"
                w={1.6}
              />
              <L d="M0 0L77 -4" c="#cad17e" w={2} o={0.67} />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}
function Tree({ x, y, z }: { x: number; y: number; z: number }) {
  return (
    <g transform={at(x, y, z)}>
      <P
        d="M-111 11Q3 -38 -28 -267L-142 -425L-21 -311L6 -501L24 -309L196 -471L48 -265Q-6 -61 85 5Z"
        c="#503f2b"
        s={dark}
        w={6}
      />
      <L d="M-21 -17Q15 -96 6 -252M3 -152Q-13 -249 41 -317" w={9} c="#937244" />
      {seq(19).map((i) => (
        <O
          key={i}
          x={Math.cos(i * 2) * 144}
          y={-383 - r(i + 12) * 190}
          b={64 + r(i) * 74}
          h={62 + r(i) * 46}
          c={[jade, "#678a52", "#90a854", "#4e774d", moss][i % 5]}
        />
      ))}
    </g>
  );
}
function Grounds() {
  return (
    <g>
      <Hills y={648} />
      <R y={714} c="#91aa5b" />
      <P
        d="M294 710C612 757 87 784 128 904Q152 975 210 1006L-44 1300H736Q691 1039 413 920C149 806 626 773 367 708Z"
        c={wash("paper")}
      />
      <L
        d="M-68 1131L235 992M222 941L357 891M301 839L339 811M271 760L490 793"
        w={6}
        c="#cba276"
      />
      <g transform={at(336, 578, 0.47)}>
        <Hall />
      </g>
      {seq(7).map((i) => (
        <Tree
          key={i}
          x={i % 2 ? 574 + i * 34 : 120 - i * 37}
          y={729 + i * 34}
          z={0.5 + i * 0.13}
        />
      ))}
      {seq(31).map((i) => (
        <g
          key={i}
          transform={at(
            i % 2 ? 530 + r(i) * 190 : r(i) * 112,
            760 + r(i + 2) * 214,
            0.52 + r(i),
          )}
        >
          <P
            d="M0 0L-43 -33L-13 -21L0 -71L9 -19L51 -51L22 1Z"
            c={i % 3 ? jade : moss}
          />
          <O x={0} y={-38} b={7} c={gold} />
        </g>
      ))}
    </g>
  );
}
export const Garden: Shot = ({ p, t }) => {
  const reveal = ease(p, 0.01, 0.93);
  return (
    <>
      <Sky t={t} />
      <g transform={at(0, -40 * reveal, 1 + 0.07 * reveal)}>
        <Grounds />
      </g>
      <g transform={at(-345 * reveal, 302 + 206 * (1 - reveal), 1.59, 8)}>
        <Branch t={t} seed={2} />
      </g>
      <g transform={at(753 + 175 * reveal, 288, 1.39, 178)}>
        <Branch t={t} seed={12} />
      </g>
    </>
  );
};

export const Yamen: Shot = ({ p, t }) => {
  const u = ease(p);
  return (
    <>
      <Sky t={t} />
      <Hills y={464} />
      <R y={721} c="#dbbf8d" />
      <R y={758} c={wash("grid")} o={0.54} />
      <g transform={at(352, 444 + 22 * u, 1.02 + 0.12 * u)}>
        <Hall />
      </g>
      <P
        d="M-10 761L230 841L125 877L466 922L160 980L409 1260H-20Z"
        c={jade}
        o={0.34}
      />
      <g transform={at(-130 - 127 * u, 114, 1.17, 13)}>
        <Branch t={t} seed={41} />
      </g>
      <g transform={at(798 + 62 * u, 252, 0.91, 202)}>
        <Branch t={t} seed={5} />
      </g>
      <g opacity={ease(p, 0.12, 0.34)}>
        <Text x={350} y={910} n={56} serif>
          Nha môn
        </Text>
      </g>
    </>
  );
};
function Crown({ t, open }: { t: number; open: number }) {
  return (
    <>
      <g
        transform={at(-75 - 127 * open, 348 - 237 * open, 1.25, 14 - 16 * open)}
      >
        <Branch t={t} seed={24} />
      </g>
      <g transform={at(731 + 148 * open, 309 - 252 * open, 1.04, 185)}>
        <Branch t={t} seed={42} />
      </g>
      <g transform={at(780 + 65 * open, 811 + 265 * open, 1.05, 204)}>
        <Branch t={t} seed={52} />
      </g>
      <g transform={at(-64, 923 + 280 * open, 1.14, 13)}>
        <Branch t={t} seed={19} />
      </g>
    </>
  );
}
export const Canopy: Shot = ({ p, t }) => {
  const tilt = ease(p, 0, 0.89);
  return (
    <>
      <Sky t={t} />
      <Cloud x={281 + t * 6} y={798} z={1.44} />
      <g transform={at(0, 1640 * tilt - 920)}>
        <Grounds />
      </g>
      <g transform={at(0, -840 * (1 - tilt))}>
        <Crown t={t} open={ease(p, 0.37, 1)} />
      </g>
      <R c="#fff7de" o={1 - ease(p, 0, 0.18)} />
    </>
  );
};
export const Air: Shot = ({ p, t }) => {
  const s = t + 4.82;
  return (
    <>
      <Sky t={s} />
      <Cloud x={281 + s * 6} y={798} z={1.44} />
      <Crown t={s} open={1 + 0.25 * ease(p)} />
      <g
        transform={at(
          -163 + 977 * p,
          767 - 440 * p - 93 * Math.sin(6.28 * p),
          1.2 - 0.81 * p,
          -14 - 24 * Math.cos(6.28 * p),
        )}
      >
        <P d="M-112 -62L146 0L-90 54L-51 6Z" c="#fffde6" s={ink} w={4} />
        <P d="M-51 6L146 0L-27 63Z" c="#c1d2bf" s={ink} />
        <P d="M-23 25L146 0L-26 63Z" c={jade} />
        <L d="M-112 -62L-26 22L146 0" w={4} />
      </g>
    </>
  );
};
