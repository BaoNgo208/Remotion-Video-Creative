import React from "react";
import { light, mix, shade } from "../../src/style/museum";
import { range, Steam, useSafeId } from "./kit";

/** Props stand at the origin, in centimetres. `t` flattens their circles. */
type P = { t: number };

const Shadow: React.FC<{ r: number; t: number; o?: number }> = ({
  r,
  t,
  o = 0.38,
}) => (
  <ellipse
    cx={r * 0.28}
    cy={r * t * 0.12}
    rx={r * 1.25}
    ry={r * t * 1.2}
    fill="#2a1420"
    opacity={o}
  />
);

export const Bowl: React.FC<
  P & {
    r: number;
    h: number;
    color: string;
    inside?: string;
    band?: string;
    /** Content surface, drawn in a unit where rim radius is r. */
    children?: React.ReactNode;
    /** Depth of the content below the rim, 0..1 of the height. */
    level?: number;
    over?: React.ReactNode;
  }
> = ({ t, r, h, color, inside, band, children, level = 0.2, over }) => {
  const id = useSafeId();
  const f = r * 0.5;
  const body = `M${-r} ${-h}C${-r * 0.96} ${-h * 0.42} ${-f * 1.5} ${-h * 0.14} ${-f} ${-h * 0.1}V0A${f} ${f * t} 0 0 0 ${f} 0V${-h * 0.1}C${f * 1.5} ${-h * 0.14} ${r * 0.96} ${-h * 0.42} ${r} ${-h}z`;
  return (
    <g>
      <Shadow r={r * 0.75} t={t} />
      <clipPath id={`${id}b`}>
        <path d={body} />
        <ellipse cy={-h} rx={r} ry={r * t} />
      </clipPath>
      <clipPath id={`${id}i`}>
        <ellipse cy={-h} rx={r * 0.94} ry={r * 0.94 * t} />
      </clipPath>
      <g clipPath={`url(#${id}b)`}>
        <rect
          x={-r}
          y={-h - r * t}
          width={2 * r}
          height={h + 2 * r * t}
          fill={color}
        />
        {band && (
          <g fill="none" stroke={band}>
            <path
              d={`M${-r} ${-h * 0.8}Q0 ${-h * 0.8 + r * t * 1.9} ${r} ${-h * 0.8}`}
              strokeWidth={h * 0.07}
            />
            <path
              d={range(-4, 5, 1)
                .map((i) => {
                  const x = r * 0.86 * Math.sin(i * 0.36);
                  const y =
                    -h * 0.55 + r * t * 0.85 * Math.cos(i * 0.36) - h * 0.02;
                  const w = r * 0.1 * Math.cos(i * 0.3);
                  return `M${x - w} ${y}q${w} ${-h * 0.13} ${w * 2} 0q${-w} ${h * 0.13} ${-w * 2} 0`;
                })
                .join("")}
              strokeWidth={h * 0.035}
            />
          </g>
        )}
        <path
          d={`M${r * 0.42} ${r}C${r * 0.62} ${-h * 0.2} ${r * 0.72} ${-h * 0.5} ${r * 0.7} ${-h * 1.4}H${r * 1.1}V${r}z`}
          fill={shade(color, 0.42)}
          opacity=".62"
        />
        <path
          d={`M${-r * 0.88} ${-h * 0.72}Q${-r * 0.78} ${-h * 0.36} ${-r * 0.55} ${-h * 0.2}`}
          stroke="#fff3d6"
          strokeWidth={r * 0.05}
          fill="none"
          strokeLinecap="round"
          opacity=".8"
        />
      </g>
      <ellipse cy={-h} rx={r} ry={r * t} fill={light(color, 0.45)} />
      <ellipse
        cy={-h}
        rx={r * 0.94}
        ry={r * 0.94 * t}
        fill={inside ?? shade(color, 0.3)}
      />
      <g clipPath={`url(#${id}i)`}>
        <g transform={`translate(0 ${-h + h * level})`}>{children}</g>
        <path
          d={`M${-r} ${-h - r * t}H${r}V${-h}A${r * 0.94} ${r * 0.94 * t * 0.72} 0 0 0 ${-r} ${-h}z`}
          fill="#2a1530"
          opacity=".16"
        />
      </g>
      {over && <g transform={`translate(0 ${-h})`}>{over}</g>}
      <path
        d={`M${-r * 0.985} ${-h}A${r * 0.985} ${r * 0.985 * t} 0 0 0 ${r * 0.985} ${-h}`}
        fill="none"
        stroke={light(color, 0.7)}
        strokeWidth={r * 0.03}
      />
    </g>
  );
};

const YOLK = "#e8962a";
const CREAMY = "#f5d88c";

const Yolk: React.FC<P & { x: number; y: number; r: number }> = ({
  t,
  x,
  y,
  r,
}) => {
  const ry = r * Math.max(0.5, t * 1.12);
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx=".3" cy={ry * 0.24} rx={r * 1.05} ry={ry} fill="#9c4d1c" opacity=".5" />
      <ellipse rx={r} ry={ry} fill={YOLK} />
      <path
        d={`M${r * 0.35} ${-ry * 0.92}A${r} ${ry} 0 0 1 ${-r * 0.2} ${ry * 0.98}Q${r * 0.75} ${ry * 0.4} ${r * 0.35} ${-ry * 0.92}z`}
        fill="#c96d1f"
        opacity=".75"
      />
      <ellipse
        cx={-r * 0.36}
        cy={-ry * 0.42}
        rx={r * 0.3}
        ry={ry * 0.17}
        fill="#fff0c0"
        transform={`rotate(-18 ${-r * 0.36} ${-ry * 0.42})`}
      />
    </g>
  );
};

/** White porcelain bowl with raw yolks. */
export const YolkBowl: React.FC<P> = ({ t }) => (
  <Bowl t={t} r={9.5} h={6.4} color="#e6d9c0" inside="#cfbd9f" band="#4f7488" level={0.16}>
    <ellipse rx="8.4" ry={8.4 * t} cy=".6" fill="#efc574" opacity=".8" />
    <Yolk t={t} x={2.6} y={-3.6 * t} r={3.3} />
    <Yolk t={t} x={-3.7} y={-1.4 * t} r={3.4} />
    <Yolk t={t} x={1.8} y={3.2 * t} r={3.4} />
  </Bowl>
);

const BUBBLES = range(0, 150, 1).map((i) => {
  const a = i * 2.39996;
  const d = Math.sqrt((i + 0.5) / 150);
  return {
    x: Math.cos(a) * d,
    y: Math.sin(a) * d,
    r: 0.016 + 0.034 * (((i * 7) % 11) / 11) ** 2,
    order: ((i * 53) % 150) / 150,
  };
});

export const whiskAngle = (frame: number) => frame * 0.3;

/**
 * Yolk being whipped: `mixed` 0 loose yolk .. 1 pale, `foam` 0 flat .. 1 a high
 * dome, `bubbles` share of visible air cells.
 */
export const CreamBowl: React.FC<
  P & { mixed: number; foam: number; bubbles?: number; swirl?: number }
> = ({ t, mixed, foam, bubbles = 0, swirl = 0 }) => {
  const base = mix("#e79a33", CREAMY, mixed);
  const r = 8.85;
  const rise = foam * 4.2;
  const ry = r * t;
  // Silhouette height of a low dome seen from this tilt
  const top = ry < 2 * rise ? rise + (ry * ry) / (4 * rise) : ry;
  const dome = `M${-r} 0C${-r} ${-top * 0.62} ${-r * 0.56} ${-top} 0 ${-top}S${r} ${-top * 0.62} ${r} 0A${r} ${ry} 0 0 1 ${-r} 0z`;
  const ribbons = (
    <g fill="none" strokeLinecap="round">
      {range(0, 5, 1).map((i) => {
        const k = 0.86 - i * 0.17;
        const a = swirl + i * 0.8;
        const q = (b: number) =>
          `${(Math.cos(b) * r * k).toFixed(2)} ${(Math.sin(b) * ry * k - rise * (1 - k * k) * 0.9).toFixed(2)}`;
        const arc = (from: number, to: number) =>
          range(0, 13, 1)
            .map((j) => `${j ? "L" : "M"}${q(from + ((to - from) * j) / 12)}`)
            .join("");
        return (
          <g key={i}>
            <path d={arc(a, a + 2.3)} stroke={shade(base, 0.22)} strokeWidth=".55" opacity=".55" />
            <path d={arc(a + 0.12, a + 2)} stroke="#fff0c0" strokeWidth=".4" opacity=".85" transform="translate(0 -.45)" />
          </g>
        );
      })}
    </g>
  );
  return (
    <Bowl
      t={t}
      r={9.5}
      h={6.4}
      color="#e6d9c0"
      inside="#cfbd9f"
      band="#4f7488"
      level={0.05}
      over={
        <g>
          <path d={dome} fill={base} />
          <path
            d={`M${r * 0.42} ${-top * 0.93}C${r * 0.8} ${-top * 0.78} ${r} ${-top * 0.4} ${r} 0A${r} ${ry} 0 0 1 ${r * 0.1} ${ry * 0.995}C${r * 0.62} ${ry * 0.72} ${r * 0.86} ${-top * 0.3} ${r * 0.42} ${-top * 0.93}z`}
            fill={shade(base, 0.3)}
            opacity=".34"
          />
          {ribbons}
          {BUBBLES.filter((b) => b.order < bubbles).map((b, i) => {
            const grow = Math.min(1, (bubbles - b.order) * 7);
            const k = 1 - (b.x * b.x + b.y * b.y);
            const cx = b.x * r * 0.93;
            const cy = b.y * ry * 0.93 - rise * k * 0.92;
            const q = b.r * r * 1.25 * grow;
            return (
              <g key={i} transform={`translate(${cx} ${cy})`}>
                <circle r={q} fill="#fff2c6" opacity=".55" />
                <circle r={q} fill="none" stroke={shade(base, 0.35)} strokeWidth=".09" opacity=".8" />
                <circle cx={-q * 0.35} cy={-q * 0.35} r={q * 0.26} fill="#fffaf0" />
              </g>
            );
          })}
        </g>
      }
    />
  );
};

/** Balloon whisk, tip at the origin, handle upward. */
export const Whisk: React.FC<{ long?: number }> = ({ long = 13 }) => (
  <g fill="none" strokeLinecap="round">
    {[3.2, 1.8, 0.4].map((w) => (
      <path
        key={w}
        d={`M0 -13C${-w * 0.5} -10 ${-w} -6 ${-w * 0.9} -3Q${-w * 0.5} 0 0 0T${w * 0.9} -3C${w} -6 ${w * 0.5} -10 0 -13`}
        stroke={w > 3 ? "#7c6d66" : "#cbbba4"}
        strokeWidth=".38"
      />
    ))}
    <path d={`M0 -12.500V${-13 - long}`} stroke="#5d3526" strokeWidth="2.1" />
    <path d={`M-.55 -13.500V${-12.600 - long}`} stroke="#b4794c" strokeWidth=".6" />
    <path d="M0 -12.500v-1.800" stroke="#c7a25a" strokeWidth="2.200" strokeLinecap="butt" />
  </g>
);

/** Drinking glass of black coffee; `cream` is the thickness of the top layer. */
export const CoffeeGlass: React.FC<
  P & { fill?: number; cream?: number; frame?: number; steam?: boolean; pour?: number }
> = ({ t, fill = 0.8, cream = 0, frame = 0, steam = false, pour = 1 }) => {
  const id = useSafeId();
  const [a, b, h] = [4.4, 3.4, 8.6];
  const rAt = (y: number) => b + ((a - b) * y) / h;
  const surface = 0.7 + (h - 1) * fill;
  const rs = rAt(surface) * 0.93;
  const split = surface - cream * 2.9;
  const rc = rAt(split) * 0.93;
  const wall = `M${-a} ${-h}L${-b} 0A${b} ${b * t} 0 0 0 ${b} 0L${a} ${-h}`;
  const drink = (to: number, from: number) =>
    `M${-rAt(to) * 0.93} ${-to}L${-rAt(from) * 0.93} ${-from}A${rAt(from) * 0.93} ${rAt(from) * 0.93 * t} 0 0 0 ${rAt(from) * 0.93} ${-from}L${rAt(to) * 0.93} ${-to}A${rAt(to) * 0.93} ${rAt(to) * 0.93 * t} 0 0 1 ${-rAt(to) * 0.93} ${-to}z`;
  return (
    <g>
      <Shadow r={b} t={t} />
      <path
        d={`M${a * 0.94} ${-h * 0.82}q4.200 -.4 3.500 3.200t-4.100 2.400`}
        fill="none"
        stroke="#cfc4ae"
        strokeWidth="1.050"
      />
      <path
        d={`M${a * 0.98} ${-h * 0.86}q3.700 -.2 3.600 2.200`}
        fill="none"
        stroke="#fff3d6"
        strokeWidth=".35"
      />
      <path d={`${wall}A${a} ${a * t} 0 0 0 ${-a} ${-h}z`} fill="#d9d2c0" opacity=".42" />
      <path d={drink(split, 0.7)} fill="#3a1d1a" />
      <path
        d={`M${-rAt(1) * 0.7} -1.200L${-rc * 0.76} ${-split + 0.4}`}
        stroke="#8a4c30"
        strokeWidth=".7"
        opacity=".9"
        strokeLinecap="round"
      />
      {cream > 0 && (
        <g>
          <path d={drink(surface, split)} fill="#efc56c" />
          <path
            d={range(-3, 4, 1)
              .map((i) => {
                const x = (i / 3.4) * rc;
                const y = -split + rc * t * Math.sqrt(Math.max(0, 1 - (x / rc) ** 2));
                return `M${x - 0.5} ${y - 0.2}q.5 ${1.100 + (i % 2) * 0.5} 1 0z`;
              })
              .join("")}
            fill="#efc56c"
          />
          <path
            d={`M${rc * 0.45} ${-surface}V${-split + rc * t * 0.85}L${rc} ${-split}L${rs} ${-surface}z`}
            fill="#b97a35"
            opacity=".5"
          />
        </g>
      )}
      <ellipse cy={-surface} rx={rs} ry={rs * t} fill={cream > 0 ? mix("#3a1d1a", "#f7dc93", pour) : "#4d2820"} />
      {cream > 0 ? (
        <g opacity={pour}>
          <path
            d={`M${-rs * 0.97} ${-surface}C${-rs} ${-surface - 1.500 * cream - rs * t * 0.6} ${-rs * 0.45} ${-surface - 1.500 * cream - rs * t} 0 ${-surface - 1.300 * cream - rs * t}S${rs} ${-surface - 1.500 * cream - rs * t * 0.6} ${rs * 0.97} ${-surface}A${rs} ${rs * t} 0 0 1 ${-rs * 0.97} ${-surface}z`}
            fill="#f7dc93"
          />
          <path
            d={`M${-rs * 0.6} ${-surface - 0.2}q${rs * 0.5} ${-rs * t * 1.300} ${rs * 1.100} ${-rs * t * 0.4}q${-rs * 0.2} ${rs * t * 0.9} ${-rs * 0.65} ${rs * t * 0.55}q${-rs * 0.2} ${-rs * t * 0.3} ${rs * 0.18} ${-rs * t * 0.45}`}
            fill="none"
            stroke="#d59a45"
            strokeWidth=".36"
            strokeLinecap="round"
          />
          <path
            d={`M${-rs * 0.72} ${-surface - 0.700 * cream}q${rs * 0.3} ${-rs * t * 0.9} ${rs * 0.8} ${-rs * t * 0.95}`}
            fill="none"
            stroke="#fff6da"
            strokeWidth=".5"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <path
          d={`M${-rs * 0.7} ${-surface}A${rs * 0.75} ${rs * 0.75 * t} 0 0 1 ${rs * 0.1} ${-surface - rs * 0.75 * t}`}
          stroke="#a3653f"
          strokeWidth=".35"
          fill="none"
        />
      )}
      <clipPath id={id}>
        <path d={`${wall}V${-h - 4}H${-a}z`} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <path d={`M${a * 0.55} ${-h}L${b * 0.6} 2H${a}V${-h}z`} fill="#2a1530" opacity=".16" />
        <path d={`M${-a * 0.8} ${-h + 0.5}L${-b * 0.82} -1`} stroke="#fff6e0" strokeWidth=".65" opacity=".75" />
      </g>
      <path d={wall} fill="none" stroke="#efe4cb" strokeWidth=".3" opacity=".8" />
      <ellipse cy={-h} rx={a} ry={a * t} fill="none" stroke="#fff3d6" strokeWidth=".32" />
      {steam && (
        <g transform={`translate(0 ${-h - 1})`}>
          <Steam frame={frame} w={4.4} h={15} />
        </g>
      )}
    </g>
  );
};

/** Aluminium drip filter resting on a glass 8.6 cm high. */
export const Phin: React.FC<P & { frame?: number }> = ({ t, frame = 0 }) => {
  const drop = (frame % 24) / 24;
  return (
    <g>
      <CoffeeGlass t={t} fill={0.46} />
      {drop > 0.25 && (
        <path
          d="M0 -.7q.55 .8 0 1.200q-.55 -.4 0 -1.200z"
          transform={`translate(0 ${-7.6 + 2.900 * ((drop - 0.25) / 0.75) ** 2})`}
          fill="#4a231b"
        />
      )}
      {drop < 0.3 && (
        <ellipse
          cy="-4.400"
          rx={1 + drop * 7}
          ry={(1 + drop * 7) * t}
          stroke="#a3653f"
          strokeWidth=".25"
          fill="none"
          opacity={1 - drop * 3}
        />
      )}
      <g transform="translate(0 -8.800)">
        <ellipse rx="6.200" ry={6.2 * t} fill="#84766f" />
        <ellipse cy="-.5" rx="6.200" ry={6.2 * t} fill="#cdbfa8" />
        <ellipse cy="-.5" rx="5" ry={5 * t} fill="#a39488" />
        <path
          d={`M-4 -7.500V-.600A4 ${4 * t} 0 0 0 4 -.600V-7.500z`}
          fill="#bfb09b"
        />
        <path d={`M1.600 -7.500V${-0.6 + 3.6 * t}Q4 ${-0.6 + 2 * t} 4 -.600V-7.500z`} fill="#7f7069" />
        <path d="M-2.900 -7V-.200" stroke="#fff3d6" strokeWidth=".7" opacity=".85" />
        <path
          d={`M-4 -2.200A4 ${4 * t} 0 0 0 4 -2.200M-4 -5.800A4 ${4 * t} 0 0 0 4 -5.800`}
          stroke="#75665f"
          strokeWidth=".25"
          fill="none"
        />
        <path d="M4 -5.500q3 .2 2.600 2.400t-2.600 1.500" fill="none" stroke="#8c7c70" strokeWidth=".8" />
        <ellipse cy="-7.300" rx="4.500" ry={4.5 * t} fill="#8c7c70" />
        <ellipse cy="-7.900" rx="4.500" ry={4.5 * t} fill="#d8cab1" />
        <ellipse cy="-8.200" rx="2.900" ry={2.9 * t} fill="#bfb09b" />
        <path d="M-.8 -8.200v-1.100h1.600v1.100z" fill="#5a3a30" />
        <ellipse cy="-9.600" rx="1.300" ry=".8" fill="#7a4c38" />
        <path d={`M-3.700 -8.100A4 ${4 * t} 0 0 1 -.500 ${-7.9 - 4 * t}`} stroke="#fff6e0" strokeWidth=".35" fill="none" />
      </g>
    </g>
  );
};

/** Empty glass milk bottle with a milky film left at the bottom. */
export const MilkBottle: React.FC<P & { label?: boolean }> = ({
  t,
  label = true,
}) => {
  const body =
    "M-2.300 -25V-21C-2.300 -18.500 -5 -17.500 -5 -14V0A5 X 0 0 0 5 0V-14C5 -17.500 2.300 -18.500 2.300 -21V-25z".replace(
      "X",
      String(5 * t),
    );
  return (
    <g>
      <Shadow r={5} t={t} />
      <path d={body} fill="#cfd9cb" opacity=".5" />
      <path
        d={`M-4.600 -1.900V-.300A4.600 ${4.6 * t} 0 0 0 4.600 -.300V-1.900A4.600 ${4.6 * t} 0 0 1 -4.600 -1.900z`}
        fill="#fbf1dc"
        opacity=".9"
      />
      <ellipse cy="-1.900" rx="4.600" ry={4.6 * t} fill="#fff8e8" opacity=".85" />
      <path
        d="M3.700 -14.500q-.9 3 -.2 6.500t-.4 4M-1.200 -20.500q-.4 1.800 -1.300 2.800"
        stroke="#fff8e8"
        strokeWidth=".7"
        fill="none"
        opacity=".55"
        strokeLinecap="round"
      />
      <path d={`M2.400 -16.200Q5 -16 5 -14V0Q4.500 ${3 * t} 2 ${4.6 * t}z`} fill="#4b6468" opacity=".32" />
      {label && (
        <g>
          <path
            d={`M-4.950 -12.500A5 ${5 * t} 0 0 0 4.950 -12.500V-6.200A5 ${5 * t} 0 0 1 -4.950 -6.200z`}
            fill="#ead9b4"
          />
          <path
            d={`M2.500 ${-12.5 + 4.2 * t}Q4.400 ${-12.5 + 2.4 * t} 4.950 -12.500V-6.200Q4.400 ${-6.2 + 2.4 * t} 2.500 ${-6.2 + 4.2 * t}z`}
            fill="#a98a68"
            opacity=".55"
          />
          <text
            y={-8.2 + 5 * t * 0.8}
            textAnchor="middle"
            fontSize="3.700"
            fontWeight="700"
            fontFamily="Georgia, 'Times New Roman', serif"
            fill="#355f73"
          >
            SỮA
          </text>
        </g>
      )}
      <path d="M-3.900 -14.300V-1.500M-1.500 -24V-20.500" stroke="#fffaf0" strokeWidth=".8" opacity=".85" strokeLinecap="round" />
      <path d={body} fill="none" stroke="#eee7d2" strokeWidth=".3" opacity=".75" />
      <path d={`M-2.700 -25.500V-24A2.700 ${2.7 * t} 0 0 0 2.700 -24V-25.500z`} fill="#c9d0c0" opacity=".9" />
      <ellipse cy="-25.500" rx="2.700" ry={2.7 * t} fill="#5d6f6d" stroke="#fff3d6" strokeWidth=".4" />
    </g>
  );
};

export const Egg: React.FC<{
  x?: number;
  y?: number;
  r?: number;
  tone?: number;
  rot?: number;
}> = ({ x = 0, y = 0, r = 2.6, tone = 0, rot = 0 }) => {
  const c = mix("#dfae83", "#efd3ae", tone);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${r / 2.6})`}>
      <path d="M0 -3.500C1.900 -3.500 2.700 -.800 2.700 .700A2.700 2.700 0 0 1 -2.700 .700C-2.700 -.800 -1.900 -3.500 0 -3.500z" fill={c} />
      <path d="M.700 -3.300C2.100 -2.700 2.700 -.700 2.700 .700A2.700 2.700 0 0 1 -.800 3.270C1.900 2.600 2 -1 .700 -3.300z" fill={shade(c, 0.34)} opacity=".7" />
      <path d="M-1.500 -1.300q.3 -1 .9 -1.400" stroke="#fff6e0" strokeWidth=".6" strokeLinecap="round" fill="none" />
    </g>
  );
};

/** Turned wooden bowl with whole eggs. */
export const EggBowl: React.FC<P> = ({ t }) => (
  <Bowl
    t={t}
    r={10.5}
    h={5.8}
    color="#9a6238"
    inside="#5b3328"
    level={0.1}
    over={
      <g>
        <Egg x={-1.600} y={-2.600 - 4 * t} rot={-14} tone={0.2} />
        <Egg x={4.200} y={-1.600 - 3 * t} rot={38} tone={0.8} />
        <Egg x={-6} y={-0.900 - t} rot={-52} tone={0.6} />
        <Egg x={1.300} y={-0.800 + 2 * t} rot={78} tone={0} />
        <Egg x={6.400} y={0.200 + t} rot={-30} tone={0.35} r={2.400} />
        <path
          d={`M-10.200 0A10.200 ${10.2 * t} 0 0 0 10.200 0L9 4H-9z`}
          fill="#9a6238"
        />
        <path d={`M-10.300 0A10.300 ${10.3 * t} 0 0 0 10.300 0`} stroke="#dba46a" strokeWidth=".8" fill="none" />
        <path d={`M4 ${9.4 * t}Q8 ${7 * t} 10.200 0L9 4H4z`} fill="#5b3328" opacity=".5" />
      </g>
    }
  />
);

/** Canh with drops of fat floating on top; `apart` 0..1 pushes them away. */
export const SoupBowl: React.FC<P & { frame: number }> = ({ t, frame }) => {
  const r = 11.5;
  const discs = [
    [-5.200, -3.400, 1.700],
    [1.200, -5.600, 1.200],
    [5.800, -1.600, 1.900],
    [-1.400, 0.600, 2.500],
    [-6.900, 2.300, 1.150],
    [3.400, 4.300, 1.500],
    [-3.300, 5.500, 1.250],
    [7.900, 2.600, 0.900],
    [-8.600, -0.900, 0.850],
    [2.400, -1.900, 0.700],
    [0.700, 7.300, 0.800],
  ];
  return (
    <Bowl t={t} r={13} h={7.4} color="#7f9a86" inside="#5e7a6c" band="#3f5f5c" level={0.07}>
      <ellipse rx="12.200" ry={12.2 * t} fill="#a98a45" />
      <ellipse cx="-1.500" cy={-1.5 * t} rx="9.600" ry={9.6 * t} fill="#c4a552" opacity=".7" />
      {range(0, 9, 1).map((i) => {
        const a = i * 2.4 + frame * 0.0022;
        const d = 4 + ((i * 5) % 7);
        return (
          <g key={i} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d * t}) rotate(${i * 41})`}>
            <ellipse rx="1" ry=".48" fill="#5f8a4c" />
            <ellipse rx=".5" ry=".2" fill="#a7c07a" />
          </g>
        );
      })}
      {discs.map(([x, y, s], i) => {
        const k = r / 11.5;
        const dx = Math.sin(frame * 0.021 + i * 1.7) * 0.45;
        const dy = Math.cos(frame * 0.017 + i * 2.3) * 0.4;
        return (
          <g key={i} transform={`translate(${(x + dx) * k} ${(y + dy) * k * t})`}>
            <ellipse cx=".15" cy=".22" rx={s * 1.06} ry={s * 1.06 * t} fill="#6d4f2a" opacity=".6" />
            <ellipse rx={s} ry={s * t} fill="#f0c559" />
            <ellipse rx={s * 0.76} ry={s * 0.76 * t} fill="#f8da83" />
            <path
              d={`M${-s * 0.6} ${-s * 0.1 * t}A${s * 0.62} ${s * 0.62 * t} 0 0 1 ${s * 0.1} ${-s * 0.62 * t}`}
              stroke="#fffaf0"
              strokeWidth={0.12 + s * 0.09}
              fill="none"
              strokeLinecap="round"
            />
          </g>
        );
      })}
    </Bowl>
  );
};

/** One soap bubble: clear in the middle, bright and tinted at the skin. */
const Bubble: React.FC<{ x: number; y: number; r: number; tint: number }> = ({
  x,
  y,
  r,
  tint,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#dff0ea" opacity=".3" />
    <path
      d={`M${r * 0.92} ${-r * 0.1}A${r * 0.92} ${r * 0.92} 0 0 1 ${-r * 0.3} ${r * 0.87}Q${r * 0.55} ${r * 0.6} ${r * 0.92} ${-r * 0.1}z`}
      fill={["#e9a7a0", "#8fc4d4", "#efc877"][tint % 3]}
      opacity=".55"
    />
    <circle r={r} fill="none" stroke="#fbfff6" strokeWidth={0.16 + r * 0.05} opacity=".95" />
    <circle r={r * 1.05} fill="none" stroke="#54747c" strokeWidth=".14" opacity=".6" />
    <path
      d={`M${-r * 0.7} ${-r * 0.12}A${r * 0.71} ${r * 0.71} 0 0 1 ${-r * 0.12} ${-r * 0.7}`}
      stroke="#ffffff"
      strokeWidth={0.2 + r * 0.13}
      fill="none"
      strokeLinecap="round"
    />
    <circle cx={r * 0.42} cy={r * 0.42} r={r * 0.09} fill="#ffffff" />
  </g>
);

const FOAM = range(0, 74, 1).map((i) => {
  const row = ((i * 29) % 74) / 73;
  const u = ((i * i * 7 + i * 31) % 73) / 36 - 1;
  return { i, row, u, r: 1.2 + 2.5 * (((i * 13) % 17) / 16) ** 1.5 };
});

/** A little soapy water in a glass basin; `grow` 0..1 swells the foam. */
export const SoapFoam: React.FC<P & { grow: number; frame: number }> = ({
  t,
  grow,
  frame,
}) => {
  const [r, foot, h] = [15, 10.5, 9];
  const high = 1.2 + 20 * grow;
  const wall = `M${-r} ${-h}C${-r * 0.98} ${-h * 0.4} ${-foot * 1.1} ${-h * 0.05} ${-foot} 0A${foot} ${foot * t} 0 0 0 ${foot} 0C${foot * 1.1} ${-h * 0.05} ${r * 0.98} ${-h * 0.4} ${r} ${-h}`;
  const wide = 11.4;
  const water = -2.6;
  return (
    <g>
      <Shadow r={11} t={t} />
      <path d={`${wall}A${r} ${r * t} 0 0 0 ${-r} ${-h}z`} fill="#c9dcd6" opacity=".34" />
      {/* Water: only a finger deep */}
      <path
        d={`M${-wide} ${water}Q${-foot * 1.05} -.4 ${-foot * 0.95} 0A${foot * 0.95} ${foot * 0.95 * t} 0 0 0 ${foot * 0.95} 0Q${foot * 1.05} -.4 ${wide} ${water}z`}
        fill="#5f9fae"
        opacity=".85"
      />
      <ellipse cy={water} rx={wide} ry={wide * t} fill="#8cc0c6" />
      {/* Pale froth between the bubbles */}
      <path
        d={`M${-11 - 2 * grow} ${water}C${-14 - grow} ${water - high * 0.75} ${-7} ${water - high} 0 ${water - high}S${14 + grow} ${water - high * 0.75} ${11 + 2 * grow} ${water}A${11 + 2 * grow} ${11 * t} 0 0 1 ${-11 - 2 * grow} ${water}z`}
        fill="#eef6ee"
        opacity={0.42}
      />
      {[...FOAM]
        .sort((a, b) => b.row - a.row)
        .map((c) => {
          const born = Math.min(1, Math.max(0, (grow * 1.25 + 0.16 - c.row) * 5));
          if (born <= 0) return null;
          const span = (11.6 + 2 * grow) * Math.sqrt(1 - 0.72 * c.row * c.row);
          return (
            <Bubble
              key={c.i}
              x={c.u * span}
              y={
                water +
                2.6 * t * (1 - c.row) -
                c.row * high * (1 - 0.4 * c.u * c.u) +
                0.12 * Math.sin(frame * 0.05 + c.i)
              }
              r={c.r * (0.4 + 0.6 * grow) * born}
              tint={c.i}
            />
          );
        })}
      {/* A few get away */}
      {[0, 1, 2].map((i) => {
        const up = Math.max(0, grow - 0.45 - i * 0.16);
        return up > 0 ? (
          <Bubble
            key={i}
            x={[-9, 3, -2][i] + Math.sin(frame * 0.05 + i * 2) * 1.2}
            y={-high - 4 - up * (22 + i * 8)}
            r={Math.min(1, up * 8) * [1.9, 1.3, 2.3][i]}
            tint={i}
          />
        ) : null;
      })}
      <path d={wall} fill="none" stroke="#f3fbf2" strokeWidth=".5" opacity=".9" />
      <path d={`M${-r * 0.88} ${-h * 0.8}Q${-r * 0.82} ${-h * 0.36} ${-foot * 1.02} ${-h * 0.16}`} stroke="#ffffff" strokeWidth=".9" fill="none" strokeLinecap="round" opacity=".85" />
      <path d={`M${-r} ${-h}A${r} ${r * t} 0 0 0 ${r} ${-h}`} fill="none" stroke="#fffdf2" strokeWidth=".7" />
    </g>
  );
};

/** Bar of green laundry soap, wet, on a small dish. */
export const SoapBar: React.FC<P> = ({ t }) => (
  <g>
    <Shadow r={7.5} t={t} />
    <ellipse cy="-.6" rx="9" ry={9 * t * 0.8} fill="#b9aa92" />
    <ellipse cy="-1.1" rx="9" ry={9 * t * 0.8} fill="#efe2c6" />
    <path d="M-6.6 -2.200V-5.200L-5 -8H6.200L7.200 -5.200V-2.200Q7.200 -1.200 6.200 -1.200H-5.600Q-6.600 -1.200 -6.600 -2.200z" fill="#7f9c4e" />
    <path d="M-6.600 -5.200L-5 -8H6.200L7.200 -5.200z" fill="#b6cb7c" />
    <path d="M4.400 -5.200H7.200V-2.200Q7.200 -1.200 6.200 -1.200H4.400z" fill="#5c763c" />
    <rect x="-4.600" y="-4.500" width="7.600" height="2.400" rx="1.100" fill="none" stroke="#5c763c" strokeWidth=".5" />
    <path d="M-4.200 -7.300H1" stroke="#eef6c8" strokeWidth=".6" strokeLinecap="round" />
    <Bubble x={-5.400} y={-8} r={1.500} tint={1} />
    <Bubble x={-3.200} y={-8.600} r={1} tint={0} />
    <Bubble x={5.600} y={-1.800} r={1.200} tint={2} />
  </g>
);

/** Egg coffee kept warm in a bowl of hot water. */
export const WarmCup: React.FC<P & { frame: number; cup?: boolean }> = ({
  t,
  frame,
  cup = true,
}) => (
  <g>
    <Bowl
      t={t}
      r={9.4}
      h={6.6}
      color="#d9cdb4"
      inside="#8fa9a5"
      band="#3f6d86"
      level={0.16}
      over={
        <g>
          <clipPath id="warm-front">
            <path d={`M-20 -40H20V0H8.600A8.600 ${8.6 * t} 0 0 1 -8.600 0H-20z`} />
          </clipPath>
          <g clipPath="url(#warm-front)">
            {cup && (
              <g transform={`translate(0 ${4 + 1.200 * t})`}>
                <CoffeeGlass t={t} fill={0.86} cream={1} />
              </g>
            )}
            <path
              d={`M-8.400 1.500A8.400 ${8.4 * t} 0 0 0 8.400 1.500V${9 * t + 3}H-8.400z`}
              fill="#a9c4bd"
              opacity=".0"
            />
          </g>
          {[-1, 1].map((s) => (
            <g key={s} transform={`translate(${s * 6.600} -1)`}>
              <Steam frame={frame + (s > 0 ? 31 : 0)} w={2.600} h={17} opacity={0.42} />
            </g>
          ))}
        </g>
      }
    >
      <ellipse rx="8.800" ry={8.8 * t} fill="#9cbcb6" />
      <path
        d={range(0, 3, 1)
          .map((i) => {
            const q = 5.200 + i * 1.300 + 0.25 * Math.sin(frame * 0.06 + i);
            return `M${-q} 0A${q} ${q * t} 0 0 0 ${-q * 0.2} ${q * t * 0.97}M${q} ${-0.2 * t}A${q} ${q * t} 0 0 1 ${q * 0.5} ${q * t * 0.86}`;
          })
          .join("")}
        stroke="#e6f0df"
        strokeWidth=".16"
        fill="none"
        opacity=".5"
      />
    </Bowl>
  </g>
);

const GLASS = ["#35594a", "#7c3a2c", "#a86a2c", "#59304a", "#3c5a69", "#8d8a48"];
/** One shelf bottle, 0..n picks silhouette, colour and label. */
export const Bottle: React.FC<{ i: number; x: number; y: number }> = ({
  i,
  x,
  y,
}) => {
  const c = GLASS[i % GLASS.length];
  const h = 24 + ((i * 5) % 4) * 2.600;
  const w = 3.300 + (i % 3) * 0.600;
  const neck = 1.200;
  const sh = h * (i % 2 ? 0.6 : 0.68);
  const d =
    i % 4 === 3
      ? `M${-w * 1.150} 0V${-sh * 0.55}Q${-w * 1.150} ${-sh} ${-neck} ${-sh}V${-h}H${neck}V${-sh}Q${w * 1.150} ${-sh} ${w * 1.150} ${-sh * 0.55}V0z`
      : `M${-w} 0V${-sh * 0.86}Q${-w} ${-sh} ${-neck} ${-sh - 2.500}V${-h}H${neck}V${-sh - 2.500}Q${w} ${-sh} ${w} ${-sh * 0.86}V0z`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={d} fill={c} />
      <path d={`M${w * 0.35} 0V${-sh * 0.95}L${w} ${-sh * 0.8}V0z`} fill="#24121f" opacity=".42" />
      <path d={`M${-w * 0.62} ${-sh * 0.78}V-2M${-neck * 0.4} ${-h + 1}V${-sh - 3}`} stroke={light(c, 0.7)} strokeWidth=".8" opacity=".85" strokeLinecap="round" />
      <rect x={-w * 0.86} y={-sh * 0.66} width={w * 1.720} height={sh * 0.36} fill={i % 2 ? "#e3cd9f" : "#d2ad6d"} />
      <path d={`M${-w * 0.5} ${-sh * 0.54}h${w}M${-w * 0.35} ${-sh * 0.44}h${w * 0.7}`} stroke="#6b3e30" strokeWidth=".6" />
      <rect x={-neck - 0.300} y={-h - 1.600} width={neck * 2 + 0.600} height="3.200" fill={i % 3 ? "#c79a4e" : "#7b2f30"} />
    </g>
  );
};
export const Goblet: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} stroke="#e9dcbc" fill="none" strokeWidth=".7">
    <path d="M-3.400 -13Q-3.600 -7 0 -6.500T3.400 -13z" fill="#d8d3b8" fillOpacity=".3" />
    <path d="M0 -6.500V-.600M-2.600 -.400H2.600" />
    <path d="M-2.200 -12Q-2.200 -9 -1.200 -8" stroke="#fffaf0" />
  </g>
);
