import {
  type Beat,
  at,
  Back,
  Bust,
  ease,
  Face,
  Flower,
  gold,
  ink,
  Line,
  series,
  sin,
  white,
} from "./ink";

function Sky({ t, p }: { t: number; p: number }) {
  return (
    <>
      <Back c="url(#night)" />
      {series(31).map((i) => (
        <circle
          key={i}
          cx={(i * 247) % 720}
          cy={(i * 127) % 537}
          r={1 + (i % 4)}
          fill={white}
          opacity={(1 - p) * (0.7 + 0.28 * sin(t + i))}
        />
      ))}
      <circle cx="491" cy="287" r="238" fill="url(#glow)" opacity=".4" />
      <circle cx="491" cy="287" r="92" fill="#ffeeaf" />
      <g transform={at(360 - 406 * p, 300)}>
        <path
          d="M-367 58Q-338 -24 -188 0Q-78 -135 77 -29Q213 -63 278 52Z"
          fill="#6888ae"
          opacity=".93"
        />
      </g>
      <path d="M0 512L141 391L274 509V432H366V503L523 369L679 466V330H720V800H0" fill="#203951" />
    </>
  );
}

function Room({ p, t, dawn = false }: { p: number; t: number; dawn?: boolean }) {
  const wake = dawn ? 1 : ease(p, 0.34, 0.71);
  return (
    <>
      <Sky p={p} t={t} />
      {dawn ? (
        <g opacity={0.56 + 0.44 * p}>
          <Back c="url(#dawn)" />
          <circle cx="309" cy={392 - 163 * p} r="116" fill="#fff2ab" />
        </g>
      ) : null}
      <path
        d="M0 0H720V1280H0ZM75 90V532H596V90Z"
        fill={dawn ? "#ffa76a" : "#24405d"}
        fillRule="evenodd"
      />
      <Line d="M332 86V553M63 530H610" c={ink} w={21} />
      <path d="M0 759L182 686L720 735V1280H0" fill="#162944" />
      <rect x="75" y="581" width="102" height="323" rx="24" fill="#488c98" />
      <path d="M72 763L623 728L749 847V959H72Z" fill="#a1bcb9" />
      <path d="M105 737L188 538Q252 489 352 695Q245 794 105 737" fill="url(#china)" />
      {!dawn ? (
        <g transform={at(229 + 41 * wake, 665 - 124 * wake, 0.72, -59 + 51 * wake)}>
          <Bust blink={1 - wake} tilt={-9 + 12 * wake} />
        </g>
      ) : null}
      <path d="M104 770Q233 631 384 681Q549 552 737 748V987Q369 899 70 955" fill="#427e95" />
      <path
        d="M81 777Q279 638 384 680Q226 691 202 832L77 879M437 789Q501 598 673 708Q526 710 437 789"
        fill="#73b3b5"
      />
      <rect x="549" y="551" width="171" height="309" fill="#142f4a" />
      <Line d="M632 550V424" c={gold} w={12} />
      <path d="M529 469L569 327H684L732 469" fill="#c4824f" />
      <g opacity={wake}>
        <circle cx="608" cy="462" r="282" fill="url(#glow)" />
        <path d="M529 469L569 327H684L732 469" fill="#ffdb77" />
        <path d="M536 470L109 927H691L703 470" fill="#ffdb8b" opacity=".14" />
      </g>
      {dawn ? (
        <g transform={at(0, -174 * p)}>
          {series(12).map((i) => (
            <path
              key={i}
              d={`M0 ${i * 110}L720 ${i * 110 - 126}v43L0 ${i * 110 + 43}Z`}
              fill={ink}
              opacity=".22"
            />
          ))}
        </g>
      ) : (
        <>
          <rect width="720" height="1280" fill="#09274e" opacity={0.54 - 0.39 * wake} />
          <path d="M0 0H720V1280H0ZM52 118V920H668V118Z" fill="#0d203a" fillRule="evenodd" />
          <path
            d="M53 363L365 118H535L53 540M53 603L668 118V160L53 647"
            fill="#cef9f6"
            opacity=".11"
          />
          <Line d="M38 947H697" c="#365577" w={12} />
        </>
      )}
    </>
  );
}
export function Night({ id, t, p }: Beat) {
  if (id === "sleep")
    return (
      <>
        <Sky p={p} t={t} />
        <path d="M0 563Q89 429 297 569Q674 469 720 653V1280H0" fill="#739eb4" />
        <g transform={at(297, 735 + 3 * sin(t * 2), 1.87, -72)}>
          <Face blink={1} />
        </g>
        <path d="M-20 1027Q209 766 405 861Q498 666 738 519V1280H0" fill="#215377" />
        <path d="M420 872Q538 662 720 628Q485 784 487 995" fill="#3f829e" />
        <rect width="720" height="1280" fill="#162459" opacity=".27" />
      </>
    );
  if (id === "lab" || id === "dawn") return <Room t={t} p={p} dawn={id === "dawn"} />;
  if (id === "report")
    return (
      <>
        <Back c="url(#night)" />
        <circle cx="128" cy="349" r="484" fill="url(#glow)" />
        <g transform={at(256, 457, 1.47)}>
          <Bust
            talk={Math.abs(sin(t * 12)) * (1 - ease(p, 0.75, 1))}
            gaze={6}
            tilt={5 * sin(p * 6)}
          />
        </g>
        <path d="M402 1280Q335 757 604 634L727 604V1280" fill="#83a9b1" />
        <ellipse cx="705" cy="431" rx="188" ry="246" fill="#101e36" />
        <path d="M522 390Q453 471 533 537" fill="#d38262" />
        <g transform={at(110, 737, 0.89, -11)}>
          <rect width="401" height="431" fill={white} />
          {series(5).map((i) => (
            <Line
              key={i}
              d={`M37 ${44 + 43 * i}q54 -6 91 3t75 1t112 -1`}
              draw={ease(p, i * 0.19, 0.18 + i * 0.19)}
              w={5}
            />
          ))}
          <g transform={at(37 + 280 * ((p * 5) % 1), 44 + Math.floor(p * 5) * 43)}>
            <path d="M0 0L28 -54L312 -239L329 -205L51 -17" fill="#d68e45" />
            <path
              d="M113 -119Q168 -160 272 -75L375 63L216 135L118 35Q62 65 72 3L59 -69Z"
              fill="#ea976b"
            />
          </g>
        </g>
      </>
    );
  return (
    <>
      <Back c="url(#night)" />
      {series(24).map((i) => (
        <Line key={i} d={`M0 ${i * 55}h720`} c={white} w={2} o={0.12} />
      ))}
      {[0, 1].map((i) => (
        <g key={i} transform={at(i ? 402 : 284, i ? 747 : 335, 0.92, i ? 6 : -7)}>
          <path
            d="M-116 127Q-305 75 -214 -79Q-120 -211 86 -145Q270 -97 209 40Q176 110 78 127L125 204L3 138Z"
            fill="#d3ebdb"
            fillOpacity=".09"
            stroke="#a2d4ce"
            strokeWidth="7"
          />
          {i ? (
            <g opacity={0.8 * (1 - ease(p, 0.34, 0.87))}>
              <Flower size={1.94} />
            </g>
          ) : null}
        </g>
      ))}
    </>
  );
}
