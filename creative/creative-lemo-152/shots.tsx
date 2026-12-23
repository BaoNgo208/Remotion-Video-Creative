import {
  bakePerformance,
  CharacterStage,
  projector,
  ramp,
  lerp,
  type Performance,
  type StageCamera,
  type Projector,
  type StageCharacter,
} from "./human";
import { Exchange, pin } from "./human/CharacterStage";
import * as cast from "./performance";
import type { Role } from "./faces";
import { CafeWall, DoorPost, Table } from "./cafe";
import {
  Street,
  CartRoof,
  Counter,
  BreadInsert,
  Roofs,
  WindowPane,
  Sprig,
  Awning,
} from "./street";
import {
  paper,
  ink,
  red,
  gold,
  deep,
  sky,
  mint,
  peach,
  move,
  times,
  Line,
  Star,
  Cue,
  Rays,
  Trace,
} from "./ink";

type Cast = Partial<Record<Role, Performance>>;
const casting: Record<string, Cast> = {
  catch: { driver: cast.hookDriver, buyer: cast.hookBuyer, seller: cast.hookSeller },
  cart: { buyer: cast.orderBuyer, seller: cast.orderSeller },
  halt: { driver: cast.passing },
  palm: { buyer: cast.waitingBuyer, seller: cast.waitingSeller },
  noPoint: { driver: cast.notPointing },
  which: { buyer: cast.searching },
  wait: { buyer: cast.earlyBuyer, friend: cast.earlyFriend },
  stir: { friend: cast.spoon },
  notice: { buyer: cast.reader },
  peek: { late: cast.arrival },
  hello: { late: cast.greeting },
  relay: { friend: cast.relayFriend, buyer: cast.relayBuyer, late: cast.relayLate },
  across: { driver: cast.far },
  angle: { driver: cast.profile },
  wave: { driver: cast.first, buyer: cast.second, seller: cast.third },
  bike: {
    driver: cast.groupDriver,
    buyer: cast.groupBuyer,
    seller: cast.groupVendor,
    man: cast.walkingBike,
  },
  squint: { man: cast.fourth },
  backtrack: {
    man: cast.backMan,
    seller: cast.backSeller,
    buyer: cast.backBuyer,
    driver: cast.backDriver,
  },
  question: { driver: cast.pause },
  rub: { driver: cast.relief },
  change: { buyer: cast.paid, seller: cast.payout },
  linger: { man: cast.puzzled },
};
export const bakeShot = (id: string) =>
  Object.entries(casting[id] ?? {}).map(([role, action]) => ({
    role: role as Role,
    proportions: action.proportions,
    poses: bakePerformance(action),
  }));
type Roll = ReturnType<typeof bakeShot>;
// Lens-shift the camera so the chosen height in metres falls on a specific scan line.
function lens(
  x: number,
  field: number,
  height: number,
  screen: number,
  y = 1.32,
): StageCamera {
  return {
    x,
    field,
    y,
    distance: field / 0.375,
    floor: height - ((1280 - screen) * field) / 720,
  };
}
function cameraAt(id: string, f: number) {
  switch (id) {
    case "catch":
      return lens(0, 0.665, 1.15, 811, 1.3);
    case "cart":
      return lens(0.18, 2.12, 0, 935);
    case "halt":
      return lens(1.41 * (1 - ramp(f, -18, 67)) - 0.131, 1.65, 0, 957);
    case "palm": {
      const t = ramp(f, 14, 54);
      return lens(-0.026 - 0.296 * t, 0.86 + 0.27 * t, 1.17 + 0.27 * t, 586 - 191 * t);
    }
    case "noPoint":
      return lens(-0.09, 1.07, 1.6, 331);
    case "which":
      return lens(-0.63, 0.64, 1.53, 547);
    case "wait":
      return lens(0, 1.37, 1.53, 490);
    case "stir":
      return lens(0, 0.79, 1.53, 342);
    case "notice":
      return lens(0.04, 0.856, 1.53, 482);
    case "peek":
      return lens(-0.067, 1, 1.61, 487);
    case "hello":
      return lens(0.122, 1.29, 1.61, 373);
    case "across":
      return lens(0.56, 4.43, 0, 702, 0.98);
    case "angle":
      return lens(-0.06, 0.712, 1.61, 516);
    case "wave":
      return lens(-0.298, 2.69, 1.54, 501);
    case "bike": {
      const t = ramp(f, 9, 85);
      return lens(2.6 - 2.12 * t, 1.98 + 2.18 * t, 0, 951 - 125 * t);
    }
    case "squint":
      return lens(-0.19, 1.02, 1.6, 409, 1.17);
    case "backtrack":
    case "relay":
      return lens(0, 1.67, 1.54, 461);
    case "question":
      return lens(-0.07, 0.94, 1.61, 421);
    case "rub":
      return lens(0.086, 0.975, 1.61, 395);
    case "change":
      return lens(0, 1.61, 1.52, 389);
    case "linger": {
      const t = ramp(f, 10, 77);
      return lens(-0.145 - 0.12 * t, 0.72 + 0.64 * t, 1.61, 456 + 160 * t, 1.1);
    }
    default:
      return lens(0, 2, 0, 958);
  }
}
const HeadWall = ({ scene }: { scene: string }) => (
  <>
    <rect width="720" height="1280" fill={scene === "noPoint" ? gold : sky} />
    {scene !== "noPoint" && <circle cx="183" cy="219" r="168" fill={paper} />}
    <path d="M0 664L720 391V1280H0Z" fill={scene === "noPoint" ? peach : mint} />
    <Line d="M0 666L738 388M-49 57Q262 420 794 67" w={5} />
    <Line d="M-94 80Q293 454 754 123" w={2.8} />
    <g transform="translate(573 523) skewY(-19) scale(2.2)">
      <WindowPane x={0} y={0} />
    </g>
    <Sprig x={59} y={986} s={2.05} />
  </>
);
const RoadCut = ({ f }: { f: number }) => {
  const x = lerp(-828, 1221, ramp(f, -21, 52));
  return (
    <g transform={move(x, 690)}>
      <path
        d="M-304 480L-298 58Q-291 -141 -236 -158L209 -160Q269 -152 281 -34L320 12L320 376Z"
        fill={deep}
        stroke={ink}
        strokeWidth="7"
      />
      <path d="M-301 65H312V142H-302Z" fill={gold} />
      {times(4).map((i) => (
        <rect
          key={i}
          x={-259 + i * 128}
          y="-115"
          width="110"
          height="136"
          rx="11"
          fill={sky}
        />
      ))}
    </g>
  );
};
const framePortraits = ({
  actors,
  reverse,
  f,
}: {
  actors: StageCharacter[];
  reverse: boolean;
  f: number;
}) => {
  const slots = reverse
    ? [
        [536, 191, 129],
        [190, 396, 130],
        [514, 600, 130],
        [191, 797, 137],
      ]
    : [
        [509, 240, 144],
        [503, 749, 145],
        [179, 482, 151],
      ];
  const onsets = reverse ? [0, 50, 87, 127] : [0, 41, 72];
  const paperC = reverse ? [mint, peach, paper, sky] : ["#e5c6be", gold, mint];
  actors.forEach((who, i) => {
    const [x, y, r] = slots[i],
      t = ramp(f, onsets[i], onsets[i] + 11);
    who.medallion = [x, y, r * (0.79 + 0.23 * t)];
    who.colour = t > 0.05 ? paperC[i] : paper;
    who.narrow = who.role === "man" ? 0.8 : 0;
  });
};
const Diagram = ({ f, reverse }: { f: number; reverse: boolean }) => (
  <>
    <rect width="720" height="1280" fill={reverse ? "#ffdaa1" : "#f6b58d"} />
    <path
      d={reverse ? "M-70 287L760 5V721L0 1033Z" : "M-32 172L739 661V1143L-4 608Z"}
      fill={paper}
    />
    {reverse ? (
      <>
        <Trace d="M396 150Q163 86 177 259" c={red} w={8} t={ramp(f, 35, 56)} />
        <Trace d="M324 372Q565 304 538 460" c={red} w={8} t={ramp(f, 72, 95)} />
        <Trace d="M378 593Q132 547 173 658" c={red} w={8} t={ramp(f, 111, 137)} />
        {[
          [177, 259, 51, 0],
          [538, 460, 90, 12],
          [173, 658, 132, -18],
        ].map(([x, y, t, a]) => (
          <path
            key={x}
            transform={move(x, y, ramp(f, t, t + 6)) + " rotate(" + a + ")"}
            fill={red}
            d="M-21 -33L0 7L18 -33L0 -23Z"
          />
        ))}
      </>
    ) : (
      <>
        <Trace d="M382 236Q145 113 168 350" c={deep} w={8} t={ramp(f, 23, 65)} />
        <Trace d="M376 751Q165 849 172 615" c={deep} w={8} t={ramp(f, 58, 94)} />
        <path
          transform={move(171, 341, ramp(f, 54, 65))}
          d="M-25 -32L0 6L16 -37L-3 -22Z"
          fill={deep}
        />
        <path
          transform={move(173, 633, ramp(f, 88, 98))}
          d="M-23 34L0 -6L19 33L0 22Z"
          fill={deep}
        />
      </>
    )}
  </>
);
const Corner = ({ id, p }: { id: string; p: Projector }) => (
  <>
    <Street p={p} road={id === "across"} />
    {["cart", "palm", "wave", "bike", "change"].includes(id) && <CartRoof p={p} />}
    {id === "halt" && (
      <g transform={p.plane(-0.39)}>
        <path d="M-293 0V-374H377V0Z" fill="#ffd795" />
        <path d="M-260 -188L389 -366V-297L-214 -84Z" fill={peach} />
        <WindowPane x={-128} y={-212} />
        <WindowPane x={71} y={-214} />
        <g transform="translate(-243 -274)">
          <Awning w={651} h={99} />
        </g>
        <Sprig x={143} y={-8} />
        <Sprig x={-83} y={-27} s={0.83} />
      </g>
    )}
  </>
);
const Intro = () => (
  <>
    <rect width="720" height="1280" fill={sky} />
    <Rays x={346} y={401} count={17} />
    <circle cx="342" cy="357" r="266" fill={paper} />
    <Line d="M-44 230Q306 344 803 34M-56 208Q261 305 784 5" w={4} />
    <clipPath id="strip">
      <path d="M-40 636L770 532V1300H-40Z" />
    </clipPath>
  </>
);
const reveal = (f: number, t: number) => ramp(f, t, t + 4) * (1 - ramp(f, t + 13, t + 20));
const TiltRule = ({ f }: { f: number }) => (
  <>
    <rect width="720" height="1280" fill={gold} />
    <Rays x={392} y={520} count={24} />
    <circle cx={397} cy={510} r="297" fill={paper} />
    <Trace d="M51 516Q45 277 219 189" t={ramp(f, 68, 94)} w={8} c={red} />
    {times(8).map((i) => (
      <Line
        key={i}
        d={`M${392 - 310 * Math.cos(i * 0.153)} ${517 - 310 * Math.sin(i * 0.153)} l${-21 * Math.cos(i * 0.153)} ${-21 * Math.sin(i * 0.153)}`}
        w={4}
        opacity={ramp(f, 32 + i * 6, 39 + i * 6)}
      />
    ))}
    <path d="M179 186L231 183L205 229L200 199Z" fill={red} opacity={ramp(f, 90, 95)} />
  </>
);
export const Picture = ({
  id,
  frame: f,
  roll,
}: {
  id: string;
  frame: number;
  roll: Roll;
}) => {
  const camera = cameraAt(id, f),
    p = projector(camera, 720, 1280);
  const actors: StageCharacter[] = roll.map(({ role, poses, proportions }) => ({
    role,
    proportions,
    pose: poses[Math.min(poses.length - 1, Math.max(0, f))],
    narrow:
      id === "linger"
        ? 0.77
        : id === "squint"
          ? 0.6 * ramp(f, 78, 98)
          : id === "rub"
            ? 0.9 * (ramp(f, 15, 35) - ramp(f, 68, 92))
            : 0,
  }));
  const diagram = id === "backtrack" || id === "relay";
  if (diagram) framePortraits({ actors, f, reverse: id === "backtrack" });
  const stage = actors.length ? (
    <CharacterStage
      characters={actors}
      camera={camera}
      beforeBike={id === "bike" ? <Counter p={p} /> : null}
      scene={id}
    >
      {["catch", "cart", "palm", "wave", "change", "bike"].includes(id) && (
        <Exchange p={p} actors={actors} t={id === "change" ? ramp(f, 50, 57) : 0} />
      )}
    </CharacterStage>
  ) : null;
  const head = actors.length ? pin(p, actors[0].pose.headCenter) : [0, 0];
  const cafe = [
    "coffee",
    "wait",
    "doors",
    "stir",
    "notice",
    "peek",
    "hello",
    "plan",
  ].includes(id);
  return (
    <svg
      width="720"
      height="1280"
      viewBox="0 0 720 1280"
      strokeLinejoin="round"
      strokeLinecap="round"
      style={
        {
          position: "absolute",
          inset: 0,
          "--paint":
            ((1.2 + Math.sin(Math.floor(f / 2) * 2.3) * 0.45) * 100) / p.unit +
            "px " +
            ((0.73 + Math.cos(Math.floor(f / 2) * 3.1) * 0.44) * 100) / p.unit +
            "px",
          "--slip":
            Math.sin(Math.floor(f / 2) * 7) * 0.43 +
            "px " +
            Math.cos(Math.floor(f / 2) * 13) * 0.41 +
            "px",
        } as React.CSSProperties
      }
    >
      {id === "catch" ? (
        <Intro />
      ) : id === "sky" ? (
        <Roofs f={f} />
      ) : id === "return" ? (
        <BreadInsert f={f} />
      ) : diagram ? (
        <Diagram f={f} reverse={id === "backtrack"} />
      ) : cafe ? (
        <CafeWall scene={id} f={f} />
      ) : id === "angle" ? (
        <TiltRule f={f} />
      ) : ["noPoint", "which", "squint", "question", "rub", "linger"].includes(id) ? (
        <HeadWall scene={id} />
      ) : (
        <Corner id={id} p={p} />
      )}
      {id === "notice" && (
        <path
          d="M0 0H720V1280H0Z M169 78C-64 78 -64 794 169 794C402 794 402 78 169 78Z"
          fillRule="evenodd"
          fill={deep}
          opacity={ramp(f, 27, 71) * 0.48}
        />
      )}
      {stage}
      {id === "catch" && (
        <>
          <Cue x={head[0] - 188} y={head[1] - 136} s={1.55 * reveal(f, 12)} />
          <Star x={149} y={742} r={28 * ramp(f, 10, 18)} c={paper} a={f * 0.6} />
          <Line d="M0 631L720 538" w={6} />
        </>
      )}
      {["cart", "wave", "palm", "change"].includes(id) && <Counter p={p} />}
      {id === "which" && (
        <Trace
          d={`M${head[0] - 139} ${head[1] - 108}Q43 308 164 99`}
          t={ramp(f, 3, 31)}
          c={red}
          w={5}
        />
      )}
      {id === "across" && <RoadCut f={f} />}
      {id === "halt" && <Cue x={head[0] - 79} y={head[1] - 52} s={reveal(f, 73) * 0.83} />}
      {id === "wave" &&
        actors.map((actor, i) => {
          const [x, y] = pin(p, actor.pose.headCenter);
          return <Cue key={i} x={x - 58} y={y - 47} s={0.82 * reveal(f, [-9, 14, 48][i])} />;
        })}
      {(id === "wait" || id === "stir" || id === "notice") && (
        <Table p={p} pose={actors[0].pose} stir={id === "stir"} />
      )}
      {id === "stir" && <Cue x={243} y={274} s={1.1 * reveal(f, 38)} />}
      {(id === "peek" || id === "hello") && <DoorPost wide={id === "hello"} />}
      {id === "peek" && <Star x={594} y={363} r={38 * reveal(f, 55)} c={paper} a={f} />}
      {id === "hello" && <Cue x={598} y={227} s={reveal(f, 41) * 1.2} a={66} />}
      {id === "squint" && (
        <Cue x={head[0] - 138} y={head[1] - 108} s={1.35 * reveal(f, 72)} />
      )}
      {id === "rub" && (
        <g opacity={ramp(f, 35, 40) - ramp(f, 73, 80)}>
          <Line
            d={`M${head[0] + 138} ${head[1] + 29 + Math.sin(f * 0.41) * 7}q22 5 29 25m-10 -45q23 9 28 33`}
            w={6}
            c={red}
          />
        </g>
      )}
      {id === "change" && <Star x={275} y={527} c={gold} r={33 * reveal(f, 52)} a={f * 2} />}
      {id === "linger" && (
        <path
          fill={paper}
          fillRule="evenodd"
          d={iris(head[0] - 33, head[1] - 17, lerp(1430, 122, ramp(f, 75, 103)))}
        />
      )}
    </svg>
  );
};
function iris(x: number, y: number, r: number) {
  return `M0 0H720V1280H0Z M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;
}
