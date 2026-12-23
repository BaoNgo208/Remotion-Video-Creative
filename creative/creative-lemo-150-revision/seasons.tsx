import {
  C,
  bg,
  camera,
  Dots,
  e,
  Halo,
  Label,
  log,
  mix,
  pose,
  range,
  Scale,
  Scout,
  seed,
  Stars,
  Stone,
  Target,
  type ShotProps,
} from "./ink";
import { Globe } from "./earth";

// Side view. Traces of the two inner and outer edge rays are also the clip
// boundaries of the projected shadow, so the shadow stays attached at any angle.
function CrossSection({ id, f, g }: ShotProps) {
  const tangent = id === "horizon",
    recall = id === "reverse";
  const u = e(g, 1720, 1793),
    z = log(1, 1.45, e(g, 1762, 1822));
  const slope = 0.46 * u,
    cx = -114 * e(g, 1762, 1822),
    R = 135;
  const project = (x: number, y: number) => [360 + (x - cx) * z, 563 + y * z];
  // Follow the ray through the sunward ring, inside the projected band.
  const markX = -70;
  const [tx, ty] = project(markX, (250 + markX) * slope);
  const limbY = R / Math.hypot(1, slope);
  const limbX = slope * limbY;
  const halfShadow = R * Math.hypot(1, slope);
  const [ax, ay] = project(0, -R);
  const top = project(0, -R)[1],
    bottom = project(0, R)[1];
  return (
    <>
      <Stars g={g} z={z ** 0.18} />
      <g transform={camera(cx, 0, z, 360, 563)}>
        <Halo x={0} y={0} r={R} />
        {!tangent && (
          <>
            <path
              d={`M${limbX} ${-limbY}L940 ${940 * slope - halfShadow}V${940 * slope + halfShadow}L${-limbX} ${limbY}Z`}
              fill={C.deep}
            />
            {range(9).map((i) => {
              const x = -507,
                off = (i - 4) * 38;
              return (
                <path
                  key={i}
                  d={`M${x} ${off + x * slope}L0 ${off}`}
                  stroke={C.gold}
                  strokeWidth="3.3"
                  strokeDasharray="21 13"
                  strokeDashoffset={-g * 2}
                />
              );
            })}
            <path d={`M-346 -1L0 ${-1 + 346 * slope}V${193 * slope + 1}L-193 1Z`} fill={C.deep} />
          </>
        )}
        <Globe r={R} drift={-8 + (g - 1628) * 0.043} angle={-34 + u * 25} />
        <clipPath id="ball">
          <circle r={R} />
        </clipPath>
        <g clipPath="url(#ball)">
          <path d={`M-346 -1L0 ${-1 + 346 * slope}V${193 * slope + 1}L-193 1Z`} fill={C.halo} />
          <path d={`M-263 0L0 ${263 * slope}V${238 * slope}L-238 0Z`} fill={C.sea} />
        </g>
        {[-1, 1].map((i) => (
          <g key={i} transform={`scale(${i} 1)`}>
            <path
              d="M193 0H265M274 0H321M329 0H346"
              stroke={!tangent && i === 1 ? C.violet : C.milk}
              strokeWidth="8"
            />
            {range(17).map((j) => (
              <circle
                key={j}
                cx={194 + j * 9.32}
                cy={1.6 * ((j % 3) - 1)}
                r={2 + seed(j) * 2}
                fill={i === 1 && !tangent ? C.halo : C.mist}
              />
            ))}
          </g>
        ))}
        {tangent && (
          <>
            {[-1, 1].map((i) => (
              <g key={i} transform={pose(0, i * R)}>
                <path
                  d={`M${-358 * e(f, 0, 27)} 0H${358 * e(f, 0, 27)}`}
                  fill="none"
                  strokeWidth="3"
                  stroke={C.gold}
                  strokeDasharray="9 10"
                />
                <circle r="8" fill={C.gold} />
                <Target x={0} y={0} r={16} t={f - 6} />
                <Dots x={0} y={0} tx={251} ty={-i * R} t={f - 18} />
              </g>
            ))}
          </>
        )}
      </g>
      {tangent && (
        <>
          <Label x={74} y={244} tx={ax} ty={ay} tag="TẠI HAI CỰC" title="Chân trời" t={f} />
          <Scout x={559} y={top - 92} s={0.64} g={g} tilt={-8} lookX={-0.99} lookY={0.35} />
          <Scout x={185} y={bottom + 117} s={0.64} g={g} tilt={170} lookX={-0.99} lookY={0.42} />
        </>
      )}
      {recall && <Target x={616} y={563} r={59} t={f} />}
      {id === "shade" && (
        <>
          <Label x={361} y={186} tag="BAN NGÀY" title="Bóng vành đai" tx={tx} ty={ty} t={f - 13} />
          <Target x={tx} y={ty} r={25} t={f - 27} />
          <Scout x={174} y={833} g={g} tilt={18} s={0.86} focus={e(f, 15, 62)} lookX={1} lookY={-1} />
        </>
      )}
      <Scale z={z} />
    </>
  );
}
function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={pose(x, y, s)} fill={C.milk}>
      <rect x="-110" y="-24" width="220" height="38" rx="19" />
      <circle cx="-38" cy="-25" r="44" />
      <circle cx="10" cy="-47" r="57" />
      <circle cx="55" cy="-23" r="35" />
      <path d="M-95 9H120M-33 32H78" stroke={C.mist} strokeWidth="10" />
    </g>
  );
}
function Paddy({ shade, season }: { shade: boolean; season: number }) {
  const a = shade ? C.halo : C.jade,
    b = shade ? C.sea : C.mint,
    c = shade ? C.jade : season > 0.58 ? C.gold : C.mint;
  return (
    <>
      <path
        d="M-23 529Q61 414 201 453Q269 474 313 432Q513 267 743 435V957H-23Z"
        fill={shade ? C.halo : C.sea}
      />
      <path d="M-25 419Q76 373 253 507Q333 549 529 462Q620 418 760 475V958H-25Z" fill={a} />
      <path d="M-30 654Q216 494 333 559T773 487V1283H-30Z" fill={b} />
      <path d="M-52 689Q136 483 415 615Q525 662 770 612V1300H-52Z" fill={a} />
      <path d="M0 635Q186 554 392 648Q591 734 731 621V937L-12 1017Z" fill={c} />
      {range(5).map((i) => (
        <path
          key={i}
          transform={pose(0, i * 59)}
          d="M-16 628Q142 564 367 652T774 656L774 688Q551 775 365 671T-16 657Z"
          fill={a}
        />
      ))}
      <path
        d="M-55 587Q359 527 414 610C519 753 122 665 173 736C232 816 684 744 737 886L740 1204H-28V887C185 793 401 919 453 858C444 827 51 848 82 734C105 646 453 707 395 609Q337 550 -55 587Z"
        fill={shade ? C.mid : C.sea}
      />
      <path
        d="M-55 587Q359 527 414 610C519 753 122 665 173 736C232 816 684 744 737 886"
        fill="none"
        stroke={shade ? C.violet : C.mist}
        strokeWidth="9"
      />
      <g transform="translate(476 508)">
        {[
          [-68, 34, 1.2],
          [-26, 39, 0.71],
          [135, 24, 0.97],
        ].map(([x, y, s], i) => (
          <g key={i} transform={pose(x, y, s)}>
            <rect x="-6" y="-86" width="12" height="113" fill={C.mid} />
            <ellipse cy="-90" rx="24" ry="72" fill={a} />
            <ellipse cx="-5" cy="-100" rx="19" ry="60" fill={c} />
          </g>
        ))}
        <rect width="106" height="70" fill={shade ? C.mist : C.milk} />
        <rect x="75" width="40" height="70" fill={shade ? C.violet : C.sand} />
        <path d="M-19 6L22 -38H102L139 6Z" fill={shade ? C.rust : C.red} />
        <path d="M-19 6L22 -38H47L11 6Z" fill={shade ? C.mid : C.rust} />
        <path d="M20 68V22H48V68M87 20H107V42H87Z" fill={C.mid} />
      </g>
      {range(34).map((i) => (
        <path
          key={i}
          transform={pose(seed(i * 7) * 738, 875 + seed(81 + i) * 318, 1.4 + seed(i) * 1.7)}
          d="M0 10Q-7 -20 -19 -23Q-1 -18 1 -8Q5 -35 18 -39Q3 -14 5 7Z"
          fill={a}
        />
      ))}
    </>
  );
}
function Rice({ g, cool = false }: { g: number; cool?: boolean }) {
  return (
    <g>
      {[
        [713, 1175, 1.15, 1],
        [-24, 1180, 1.28, -1],
        [305, 1202, 1.76, 1],
      ].map(([rootX, rootY, size, side], i) => {
        const sway = -1 + Math.sin(g * 0.057 + i * 0.4) * 3;
        return (
          <g key={i} transform={pose(rootX, rootY, size, sway)}>
            <g transform={`scale(${side} 1)`}>
              <path
                d="M0 0Q67 -279 18 -382"
                fill="none"
                stroke={cool ? C.jade : C.mint}
                strokeWidth="8"
              />
              <path
                d="M34 -230Q134 -377 188 -376Q114 -359 31 -191M27 -174Q-33 -303 -148 -320Q-50 -280 19 -142"
                stroke={cool ? C.halo : C.jade}
                fill={cool ? C.sea : C.mint}
                fillRule="evenodd"
                strokeWidth="6"
              />
              <path
                d="M18 -382C8 -491 -53 -468 -124 -399"
                stroke={cool ? C.mint : C.amber}
                fill="none"
                strokeWidth="5"
              />
              {range(11).map((j) => {
                // Root each spikelet on the cubic panicle above.
                const t = 0.98 - j * 0.086;
                const u = 1 - t;
                const x = 18 * u ** 3 + 24 * u * u * t - 159 * u * t * t - 124 * t ** 3;
                const y = -382 * u ** 3 - 1473 * u * u * t - 1404 * u * t * t - 399 * t ** 3;
                return (
                  <g key={j} transform={pose(x, y, 0.92, -25 + j * 4)}>
                    <path d="M0 -3L-6 56" stroke={cool ? C.jade : C.amber} strokeWidth="3" />
                    {[0, 1, 2].map((k) => (
                      <ellipse
                        key={k}
                        cx={-k * 3}
                        cy={k * 16 + 9}
                        rx="6"
                        ry="12"
                        fill={cool ? (k === 2 ? C.jade : C.mint) : k === 2 ? C.amber : C.gold}
                      />
                    ))}
                  </g>
                );
              })}
            </g>
          </g>
        );
      })}
    </g>
  );
}
function RiceBank({ g, shade }: { g: number; shade: boolean }) {
  return (
    <>
      <path d="M0 564Q239 464 407 602T737 548V1300H0Z" fill={shade ? C.mid : C.sea} />
      <path d="M0 649Q126 740 417 612T732 617V1300H0Z" fill={shade ? C.halo : C.jade} />
      <path d="M0 760Q238 595 737 708V1300H0Z" fill={shade ? C.sea : C.mint} />
      <path d="M0 790Q262 651 740 729V1300H0Z" fill={shade ? C.mid : C.jade} />
      {range(25).map((i) => (
        <path
          key={i}
          transform={pose(31 * i, 892 + 80 * seed(i), 1.1 + seed(i + 4), -22 + seed(i) * 41)}
          d="M0 0Q-41 -119 -122 -131Q-39 -134 -11 -66Q-8 -133 24 -166Q-2 -87 16 -12Z"
          fill={shade ? C.halo : C.sea}
        />
      ))}
      <Rice g={g} cool={shade} />
    </>
  );
}

function Cooling({ f, g, p }: ShotProps) {
  const edge = mix(-244, 1192, e(p, 0.04, 0.87));
  const fall = e(f, 34, 78);
  const level = -88 + 129 * fall;
  return (
    <>
      {bg(C.blue)}
      <Cloud x={111 + 37 * p} y={194} s={0.74} />
      <Cloud x={374 + 62 * p} y={283} s={0.49} />
      <clipPath id="riceShade">
        <path d={`M-40 0H${edge + 140}L${edge - 376} 1290H-40Z`} />
      </clipPath>
      <RiceBank g={g} shade={false} />
      <g clipPath="url(#riceShade)">
        <RiceBank g={g} shade />
      </g>
      <g transform={pose(568, 368, 1.22)}>
        <path d="M0 99V367" stroke={C.deep} strokeWidth="17" />
        <ellipse cy="369" rx="31" ry="6" fill={C.night} />
        <rect x="-48" y="-139" width="96" height="285" rx="47" fill={C.night} />
        <rect x="-24" y="-116" width="32" height="215" rx="16" fill={C.halo} />
        {[0, 1].map((i) => (
          <g key={i} opacity={i ? e(f, 51, 70) : 1} fill={i ? C.mint : C.red}>
            <rect x="-21" y={level} width="26" height={96 - level} rx="13" />
            <circle cx="-8" cy="96" r="27" />
          </g>
        ))}
        {range(6).map((i) => (
          <path key={i} d={`M18 ${-89 + i * 29}h${i % 2 ? 8 : 16}`} stroke={C.milk} strokeWidth="4" />
        ))}
      </g>
    </>
  );
}

function Fields({ p }: ShotProps) {
  const edge = mix(-550, 850, e(p, 0.06, 0.93));
  const x = mix(110, 585, e(p));
  const y = 230 + 103 * (2 * p - 1) ** 2;
  return (
    <>
      {bg(C.blue)}
      <Halo x={x} y={y} r={64} light />
      <circle cx={x} cy={y} r={64} fill={C.gold} />
      <Cloud x={603 - 90 * p} y={265} s={0.81} />
      <Cloud x={124 + 38 * p} y={398} s={0.49} />
      <clipPath id="swath">
        <path d={`M${edge + 164} 0L${edge - 319} 1290H${edge - 777}L${edge - 308} 0Z`} />
      </clipPath>
      <Paddy shade={false} season={p} />
      <g clipPath="url(#swath)">
        <Paddy shade season={p} />
      </g>
    </>
  );
}
function Sieve({ g, p, f }: ShotProps) {
  const dense = e(p, 0.05, 0.51);
  return (
    <>
      <Stars g={g} count={56} />
      <g transform={pose(360, 500, 1, -16)}>
        <Halo x={0} y={-594} r={294} />
        <circle cy="-594" r="294" fill={C.gold} />
        {range(11).map((i) => {
          const x = 65 * (i - 5),
            y = Math.cos(i * 7) * 40;
          const cover = i % 2 === 0,
            clear = i === 1 || i === 9;
          // Narrow only the transmitted segment as the moving stone meets its ray.
          const transmission = cover ? 0 : clear ? 1 : 1 - e(dense, 0.34, 0.67);
          const size = cover ? 1.13 : clear ? 0 : 1.17 * dense;
          return (
            <g key={i}>
              <path
                d={`M${x} -455V${y}`}
                stroke={C.gold}
                strokeWidth="7"
                strokeDasharray="25 17"
                strokeDashoffset={-g * 3}
              />
              {transmission > 0 && (
                <path
                  d={`M${x} ${y}V576`}
                  stroke={C.gold}
                  strokeWidth={7 * transmission}
                  strokeDasharray="25 17"
                  strokeDashoffset={455 + y - g * 3}
                />
              )}
              <Stone x={x + (cover ? 0 : 31 * (1 - dense))} y={y} s={size} a={i * 65 + f * 0.36} />
            </g>
          );
        })}
        {range(19).map((i) =>
          Math.abs(Math.abs(-443 + i * 49) - 260) < 31 ? null : (
            <Stone
              key={i}
              x={-443 + i * 49}
              y={(i % 2 ? 1 : -1) * (90 + seed(9 + i) * 51)}
              s={0.76 * dense}
              a={i * 32 - f * 0.43}
            />
          ),
        )}
      </g>
      <path d="M-88 1096Q190 717 852 878V1399H-88Z" fill={C.jade} />
      <path d="M-88 1156Q204 768 852 907V1399H-88Z" fill={C.sea} />
      <Scout x={510} y={734} g={g} s={0.89} tilt={-8} lookX={-0.67} lookY={-1} focus={dense} />
    </>
  );
}
export function Seasons(props: ShotProps) {
  switch (props.id) {
    case "seasons":
      return <Fields {...props} />;
    case "cool":
      return <Cooling {...props} />;
    case "filter":
      return <Sieve {...props} />;
    default:
      return <CrossSection {...props} />;
  }
}
