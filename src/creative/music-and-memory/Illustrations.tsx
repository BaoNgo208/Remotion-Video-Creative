import type { ReactNode } from "react";

export const ink = "#162841";
export const paper = "#fff3db";
export const orange = "#ff845f";
export const mint = "#91e1c7";
export const yellow = "#ffd16d";
export const lavender = "#bcb2f4";

export const Note = ({
  x,
  y,
  size = 1,
  color = ink,
}: {
  x: number;
  y: number;
  size?: number;
  color?: string;
}) => (
  <g transform={`translate(${x} ${y}) scale(${size})`} fill={color}>
    <ellipse cx="0" cy="0" rx="17" ry="12" transform="rotate(-20)" />
    <path d="M9 0V-56Q13-62 20-56Q24-45 43-39L40-27Q26-29 19-36V0Z" />
  </g>
);

export const Spark = ({
  x,
  y,
  size = 1,
  color = yellow,
}: {
  x: number;
  y: number;
  size?: number;
  color?: string;
}) => (
  <path
    transform={`translate(${x} ${y}) scale(${size})`}
    d="M0-24Q3-4 24 0Q3 4 0 24Q-4 4-24 0Q-4-4 0-24Z"
    fill={color}
  />
);

export const Wave = ({
  time,
  y,
  color,
  amplitude = 65,
  left = 86,
  width = 908,
}: {
  time: number;
  y: number;
  color: string;
  amplitude?: number;
  left?: number;
  width?: number;
}) => (
  <g stroke={color} strokeWidth="8" strokeLinecap="round">
    {Array.from({ length: 49 }, (_, index) => {
      const position = index / 48;
      const envelope = Math.sin(position * Math.PI);
      const height =
        5 +
        amplitude *
          envelope *
          Math.abs(
            Math.sin(index * 0.54 - time * 6) *
              Math.cos(index * 0.19 + time * 3),
          );
      return (
        <path
          key={index}
          d={`M${left + position * width} ${y - height}v${2 * height}`}
        />
      );
    })}
  </g>
);

export const Listener = ({ time }: { time: number }) => (
  <g
    transform={`translate(0 ${Math.sin(time * 2.4) * 12})`}
    stroke={ink}
    strokeWidth="10"
    strokeLinejoin="round"
  >
    <path
      d="M206 1001Q237 828 381 768L453 748H633L724 781Q837 832 869 1001Z"
      fill={orange}
    />
    <path d="M355 1000L371 918M721 1000L701 919" fill="none" />
    <path
      d="M450 683H633V784Q615 853 541 856Q469 852 450 784Z"
      fill="#bb6957"
    />
    <path
      d="M338 450Q363 285 535 289Q709 283 751 435L745 610Q729 767 549 796Q385 780 349 662Z"
      fill="#e99472"
    />
    <path
      d="M337 564Q296 482 350 378Q386 307 434 312Q475 237 578 276Q708 263 767 374Q792 432 748 551L714 529Q717 478 681 437Q602 465 540 386Q488 486 362 482L360 565Z"
      fill={ink}
    />
    <path
      d="M403 386Q445 370 475 335M606 323Q652 333 681 364"
      fill="none"
      stroke={lavender}
      strokeWidth="5"
      strokeLinecap="round"
      opacity=".55"
    />
    <path
      d="M407 578q31 31 64 0m129 0q35 31 66 0M535 595l-12 54q12 8 29 4m-60 39q45 37 85-6"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M389 638l29 2m250-2l29-3"
      stroke={orange}
      strokeWidth="15"
      strokeLinecap="round"
    />
    <path
      d="M309 565V489C309 191 772 191 772 489V561"
      fill="none"
      stroke={ink}
      strokeWidth="42"
    />
    <path
      d="M309 548V489C309 191 772 191 772 489V548"
      fill="none"
      stroke={mint}
      strokeWidth="23"
    />
    <rect x="270" y="514" width="98" height="179" rx="45" fill={mint} />
    <rect x="706" y="514" width="98" height="179" rx="45" fill={mint} />
    <path d="M301 565v70m471-70v70" strokeWidth="7" strokeLinecap="round" />
    <path
      d="M774 690q18 136-103 222"
      fill="none"
      strokeWidth="7"
      strokeLinecap="round"
    />
    <path
      d="M498 1001v-88m85 88v-88"
      stroke={paper}
      strokeWidth="7"
      strokeLinecap="round"
    />
  </g>
);

const ear =
  "M514 812c-38 0-68-27-72-63-5-45 38-73 40-111 2-31-20-48-21-95-1-98 72-171 166-171 88 0 154 65 154 144 0 86-57 120-100 149-36 24-50 43-63 81-15 43-51 66-104 66Z";

export const Hearing = ({ time }: { time: number }) => (
  <>
    {[0, 1, 2].map((index) => {
      const phase = (time * 0.65 + index / 3) % 1;
      return (
        <ellipse
          key={index}
          cx="603"
          cy="572"
          rx={204 + phase * 138}
          ry={229 + phase * 144}
          fill="none"
          stroke={mint}
          strokeWidth="5"
          opacity={(1 - phase) * 0.55}
        />
      );
    })}
    <Wave
      time={time}
      y={563}
      left={90}
      width={900}
      color={mint}
      amplitude={102}
    />
    <path d={ear} fill={orange} stroke={ink} strokeWidth="13" />
    <path
      d="M515 550c-6-60 37-112 102-114 66-2 108 41 108 91 0 49-41 83-81 98-33 12-70 38-76 77-3 21-24 39-45 34-26-6-27-39-4-66 24-27 60-41 70-69 9-25-8-53-36-51-24 2-35 22-33 42"
      fill="none"
      stroke={ink}
      strokeWidth="13"
      strokeLinecap="round"
    />
    <circle
      cx="528"
      cy="592"
      r={11 + 6 * Math.sin(time * 7) ** 2}
      fill={yellow}
    />
    <Note x={195} y={381 + 20 * Math.sin(time * 2)} size={1.7} color={yellow} />
    <Note
      x={844}
      y={795 + 27 * Math.sin(time * 2 + 1)}
      size={1.4}
      color={lavender}
    />
    <Spark x={850} y={365} size={1.5} color={paper} />
  </>
);

const brain =
  "M530 301C483 245 385 257 340 318C271 299 206 343 193 415C134 453 132 533 165 579C147 644 196 703 261 715C287 778 356 795 407 773C439 822 511 800 546 762C583 808 656 816 695 770C763 787 819 755 832 700C891 671 917 603 889 553C918 485 887 421 835 399C814 333 747 304 685 321C650 260 574 252 530 301Z";
const brainLines = [
  "M530 301q-39 72 7 134t7 118q-40 54-9 107t11 102",
  "M340 318q-26 50 9 87t-13 84q-36 34-90 12",
  "M193 415q53-5 78 25",
  "M425 307q-23 55 28 90t13 100",
  "M165 579q75-47 123 11t108 19q49-41 14-84",
  "M261 715q35-26 23-81m123 139q-39-38-17-91t75-37",
  "M685 321q20 53-22 84t-28 83",
  "M835 399q-51-7-69 50t-71 64",
  "M889 553q-64-37-123 18t-107 4",
  "M832 700q-60 11-71-38",
  "M695 770q-49-53-23-110",
];

export const Brain = ({ time }: { time: number }) => (
  <>
    <ellipse
      cx="540"
      cy="537"
      rx="447"
      ry="392"
      fill="none"
      stroke={ink}
      strokeOpacity=".2"
      strokeWidth="3"
      strokeDasharray="9 14"
    />
    <path
      d="M513 714Q534 816 578 881H659Q613 822 632 743Z"
      fill={lavender}
      stroke={ink}
      strokeWidth="9"
    />
    <path d={brain} fill="#eae6fb" stroke={ink} strokeWidth="10" />
    <g
      fill="none"
      stroke={ink}
      strokeWidth="6"
      strokeLinecap="round"
      opacity=".7"
    >
      {brainLines.map((line) => (
        <path key={line} d={line} />
      ))}
    </g>
    <g
      fill="none"
      strokeWidth="8"
      strokeLinecap="round"
      strokeDasharray="12 17"
      strokeDashoffset={-time * 58}
    >
      <path d="M300 574Q400 442 518 525T748 473" stroke="#26816b" />
      <path d="M300 574Q415 716 573 668T748 473" stroke="#b34228" />
      <path d="M518 525Q570 567 573 668" stroke="#5b48a3" />
    </g>
    {[
      { x: 300, y: 574, color: mint },
      { x: 518, y: 525, color: lavender },
      { x: 748, y: 473, color: yellow },
      { x: 573, y: 668, color: orange },
    ].map(({ x, y, color }, index) => (
      <g key={x}>
        <circle
          cx={x}
          cy={y}
          r={30 + 13 * Math.sin(time * 3 + index)}
          fill={color}
          opacity=".55"
        />
        <circle
          cx={x}
          cy={y}
          r="15"
          fill={color}
          stroke={ink}
          strokeWidth="6"
        />
      </g>
    ))}
    <Note x={155} y={300} size={1.15} color={ink} />
    <Spark x={908} y={318} size={1.45} color={ink} />
    <g transform={`translate(880 793) scale(${1 + 0.08 * Math.sin(time * 5)})`}>
      <circle r="46" fill={paper} stroke={ink} strokeWidth="5" />
      <path
        d="M0 20C-13 11-29 2-27-11C-25-24-8-27 0-15C8-27 25-24 27-11C29 2 13 11 0 20Z"
        fill={orange}
        stroke={ink}
        strokeWidth="4"
      />
    </g>
  </>
);

const Rider = ({
  x,
  y,
  shirt,
  skin,
  time,
  friend = false,
}: {
  x: number;
  y: number;
  shirt: string;
  skin: string;
  time: number;
  friend?: boolean;
}) => (
  <g
    transform={`translate(${x} ${y + 3 * Math.sin(time * 5 + x)})`}
    stroke={ink}
    strokeWidth="6"
    strokeLinecap="round"
  >
    <path d="M-92 191Q-80 120-33 102H36Q88 114 102 191Z" fill={shirt} />
    <path d="M-19 80H22V113Q0 133-19 114Z" fill={skin} />
    <path
      d="M-53 26Q-43-24 3-24Q51-22 57 27L46 66Q26 105-3 102Q-38 99-53 57Z"
      fill={skin}
    />
    <path
      d={
        friend
          ? "M-53 54Q-88 11-51-28Q-27-67 21-48Q75-47 67 20L48 41L42 8Q-6 23-41 6Z"
          : "M-53 57Q-80 7-44-27Q-27-54 15-41Q57-43 68 11L52 38L39 18Q7 23-14-4Q-23 20-43 23Z"
      }
      fill={ink}
    />
    <path d="M-29 44q8 8 17 0m29 0q8 8 17 0M-10 67q14 16 28-1" fill="none" />
    {!friend && (
      <path
        d="M-57 16Q-60-55 8-54Q61-48 66 13M-58 27v26m121-27v25"
        stroke={mint}
        strokeWidth="12"
        fill="none"
      />
    )}
  </g>
);

export const BusRide = ({ time }: { time: number }) => (
  <>
    <rect width="850" height="605" rx="29" fill="#55477e" />
    <rect
      x="30"
      y="28"
      width="790"
      height="333"
      rx="25"
      fill="#f8a3a0"
      stroke={ink}
      strokeWidth="8"
    />
    <svg
      x="35"
      y="33"
      width="780"
      height="324"
      viewBox="0 0 780 324"
      overflow="hidden"
    >
      <circle cx="600" cy="115" r="85" fill={yellow} />
      <g fill="#8b6299">
        {Array.from({ length: 12 }, (_, index) => {
          const x = ((index * 103 - ((time * 39) % 1236) + 1300) % 1236) - 116;
          const height = 55 + ((index * 43) % 115);
          return (
            <rect
              key={index}
              x={x}
              y={324 - height}
              width={78}
              height={height}
              rx="5"
            />
          );
        })}
      </g>
      <path
        d="M238-30L110 365m528-401L509 380"
        stroke={paper}
        strokeWidth="29"
        opacity=".26"
      />
    </svg>
    <path
      d="M300 34v318m251-318v318M0 401H850M0 465H850"
      stroke={ink}
      strokeWidth="10"
    />
    <path
      d="M116 100H734m-530 0v55m440-55v55"
      stroke={paper}
      strokeWidth="8"
      strokeLinecap="round"
    />
    <path
      d="M181 148q23-25 46 0l-14 32h-18Zm440 0q23-25 46 0l-14 32h-18Z"
      fill={yellow}
      stroke={ink}
      strokeWidth="5"
    />
    <path
      d="M49 605V445Q49 422 76 422H354Q380 422 380 447V605M466 605V445Q466 422 494 422H774Q799 422 799 447V605"
      fill="#324864"
      stroke={ink}
      strokeWidth="8"
    />
    <Rider x={303} y={401} time={time} skin="#e99472" shirt={orange} />
    <Rider x={526} y={410} time={time} skin="#a76457" shirt={yellow} friend />
    <path
      d="M353 550q73 0 110-40m-91 62q106 9 154-47"
      fill="none"
      stroke={mint}
      strokeWidth="5"
      strokeLinecap="round"
      strokeDasharray="6 10"
    />
    <Note x={431} y={460 + 11 * Math.sin(time * 4)} color={mint} size={0.93} />
    <path d="M0 583H850V605H0Z" fill={ink} />
  </>
);

export const Cake = ({ time }: { time: number }) => (
  <>
    <rect width="320" height="232" rx="15" fill={lavender} />
    <path d="M0 185H320V232H0Z" fill="#8b70a9" />
    <ellipse
      cx="161"
      cy="194"
      rx="120"
      ry="20"
      fill={mint}
      stroke={ink}
      strokeWidth="5"
    />
    <path
      d="M79 135h162v51q-85 34-162 0Z"
      fill={orange}
      stroke={ink}
      strokeWidth="5"
    />
    <path
      d="M79 138q0-30 81-32 81 2 81 32-16 13-29 7-19 20-35 4-18 19-37 1-21 13-36-4-15 6-25-8Z"
      fill={paper}
      stroke={ink}
      strokeWidth="5"
    />
    {[124, 160, 196].map((x, index) => (
      <g key={x}>
        <path
          d={`M${x} 116V89`}
          stroke={ink}
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d={`M${x} 83q-16-7 0-${20 + 4 * Math.sin(time * 9 + index)}q15 18 0 23Z`}
          fill={yellow}
        />
      </g>
    ))}
    <Spark x={68} y={64} color={paper} />
    <Spark x={247} y={77} size={0.7} color={paper} />
  </>
);

export const RainyRoom = ({ time }: { time: number }) => (
  <>
    <rect width="320" height="232" rx="15" fill="#6a8caa" />
    <path d="M38 20H228V162H38Z" fill={ink} stroke={paper} strokeWidth="6" />
    {Array.from({ length: 13 }, (_, index) => {
      const y = 34 + ((index * 26 + time * 89) % 104);
      return (
        <path
          key={index}
          d={`M${58 + index * 12} ${y}l-8 15`}
          stroke={mint}
          strokeWidth="3"
          strokeLinecap="round"
        />
      );
    })}
    <path d="M132 21v140M39 95h188" stroke={paper} strokeWidth="5" />
    <path d="M0 177H320V232H0Z" fill={lavender} />
    <path
      d="M188 195h98m-79-47h52v28q-9 15-26 15t-26-15Z"
      fill={orange}
      stroke={ink}
      strokeWidth="5"
      strokeLinecap="round"
    />
    <path
      d="M259 154q27-7 20 12-5 8-20 8M221 133q-9-8 0-16t0-17"
      fill="none"
      stroke={paper}
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M33 181l46-13 66 20-51 17Z"
      fill={paper}
      stroke={ink}
      strokeWidth="4"
    />
  </>
);

export const Photo = ({
  x,
  y,
  angle,
  width,
  label,
  children,
}: {
  x: number;
  y: number;
  angle: number;
  width: number;
  label: string;
  children: ReactNode;
}) => (
  <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${width / 354})`}>
    <rect
      x="8"
      y="12"
      width="354"
      height="305"
      rx="20"
      fill={ink}
      opacity=".27"
    />
    <rect
      width="354"
      height="305"
      rx="20"
      fill={paper}
      stroke={ink}
      strokeWidth="4"
    />
    <g transform="translate(17 17)">{children}</g>
    <text
      x="177"
      y="285"
      textAnchor="middle"
      fill={ink}
      fontSize="27"
      fontWeight="700"
    >
      {label}
    </text>
  </g>
);
