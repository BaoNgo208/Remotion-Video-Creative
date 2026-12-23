import React from "react";
import { type Projector } from "../../src/characters/human";
import {
  At,
  ContactShadow,
  LightPool,
  PerspectiveFloor,
  range,
  ShadowFall,
  Slab,
} from "../../src/style/museum";
import { Bowl, Cloths, Jar, PaperLoaf, PlateLoaf, Quad } from "./props";

/** Hạnh's kitchen. Table on the left, window behind it, open fridge on the right. */
const WALL = -1.4;
export const TABLE = { x0: -1.22, x1: -0.3, h: 0.9, zb: -0.6, zf: -0.12 };
export const FRIDGE = { x0: 0.42, x1: 1.12, h: 1.96, zf: -0.7, zb: -1.22 };

export type KitchenItems = {
  paperLoaf?: { dent?: number; old?: number };
  tablePlate?: { dent?: number };
  tableCloths?: number;
  fridgeLoaf?: { old?: number };
  fridgeCloths?: number;
};

const Window = () => (
  <g>
    <linearGradient id="kSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#7fa9a0" />
      <stop offset=".5" stopColor="#f0c27e" />
      <stop offset="1" stopColor="#f7dc9f" />
    </linearGradient>
    <rect x="-156" y="-256" width="116" height="136" fill="#4a3038" />
    <rect x="-154" y="-254" width="112" height="132" fill="#c7a878" />
    <rect x="-146" y="-246" width="96" height="116" fill="url(#kSky)" />
    <circle cx="-122" cy="-186" r="11" fill="#fff0c2" />
    <circle cx="-122" cy="-186" r="19" fill="#ffe9b8" opacity=".35" />
    <path d="M-146-166l16-12 18 11 14-9 18 12 30-10v44h-96z" fill="#c98662" />
    <path d="M-146-150h30v-9l14-8 15 8v9h37v20h-96z" fill="#8c4f48" />
    <path d="M-120-158l18-11 18 11z" fill="#b5644c" />
    <path d="M-108-150h10v9h-10zM-78-146h9v8h-9z" fill="#f7cd80" />
    <path d="M-60-130v-46" stroke="#4d5a45" strokeWidth="2.500" />
    <path
      d="M-60-176q-14-8-20 2 10-4 20-2-8-14-16-10 10 0 16 10 4-14 13-12-9 3-13 12 12-6 17 4-8-5-17-4z"
      fill="#54705a"
    />
    <path d="M-98-246v116M-146-196h96" stroke="#c7a878" strokeWidth="5" />
    <path d="M-100.500-246v116M-146-198.500h96" stroke="#f3dcaa" strokeWidth="1" />
    <path d="M-154-254h112M-154-254v132" stroke="#f3dcaa" strokeWidth="1.500" />
    <rect x="-50" y="-250" width="8" height="128" fill="#8f6d58" />
    <rect x="-162" y="-124" width="128" height="8" fill="#d8b985" />
    <rect x="-162" y="-124" width="128" height="1.800" fill="#fff0c9" />
    <rect x="-158" y="-116" width="120" height="4" fill="#3b2433" opacity=".35" />
    {/* short curtain */}
    <path d="M-162-262h128" stroke="#a9763f" strokeWidth="3" />
    {range(0, 10, 1).map((i) => (
      <path
        key={i}
        d={`M${-160 + i * 12.4}-262h12.400v${30 + (i % 2) * 3}q-6 5-12.400 0z`}
        fill={i % 2 ? "#e7cf9d" : "#c05f48"}
      />
    ))}
    <path d="M-160-240h124" stroke="#3b2433" strokeWidth="1" opacity=".2" />
    {/* herbs on the sill */}
    <g transform="translate(-68 -124)">
      <path d="M-8-13H8L6 0H-6z" fill="#b5603f" />
      <path d="M2-13h6L6 0H1z" fill="#84402f" />
      <path
        d="M0-13q-14-4-14-15 12 1 14 15-4-18 3-24 7 10-3 24 5-15 15-14-1 12-15 14z"
        fill="#5f7f4d"
      />
    </g>
  </g>
);

const Shelf: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g>
    <rect x={x + 2} y={y + 4} width={w} height="7" fill="#24202e" opacity=".3" />
    <rect x={x} y={y} width={w} height="5" fill="#8c5a3d" />
    <rect x={x} y={y} width={w} height="1.200" fill="#e9bf82" />
    <path
      d={`M${x + 8} ${y + 5}v9l7-9zM${x + w - 15} ${y + 5}v9l7-9z`}
      fill="#5f3a34"
    />
  </g>
);

const Wall = () => (
  <g>
    <defs>
      <pattern id="kPaper" width="36" height="44" patternUnits="userSpaceOnUse">
        <path
          d="M9 6q7 8 0 17-7-9 0-17zM27 28q7 8 0 17-7-9 0-17zM9 25l4 5M9 25l-4 5M27 3l4 5M27 3l-4 5"
          fill="#86a28d"
          stroke="#86a28d"
          strokeWidth="1"
          opacity=".22"
        />
      </pattern>
      <pattern id="kTile" width="21" height="21" patternUnits="userSpaceOnUse">
        <rect width="21" height="21" fill="#a98f70" />
        <rect x=".6" y=".6" width="19.800" height="19.800" fill="#c9b088" />
        <path d="M.6 1.200h19.800" stroke="#ead7a8" strokeWidth="1" />
        <path
          d="M10.500 5l5.500 5.500-5.500 5.500L5 10.500z"
          fill="#6f8f82"
          opacity=".55"
        />
      </pattern>
    </defs>
    <rect x="-900" y="-900" width="1800" height="900" fill="#577a70" />
    <rect x="-900" y="-300" width="1800" height="200" fill="url(#kPaper)" />
    <LightPool cx={-20} cy={-185} rx={230} ry={170} strength={0.9} />
    <rect x="-900" y="-108" width="1800" height="108" fill="url(#kTile)" />
    <linearGradient id="kLow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#4a2a3c" stopOpacity=".12" />
      <stop offset=".55" stopColor="#4a2a3c" stopOpacity=".5" />
      <stop offset="1" stopColor="#4a2a3c" stopOpacity=".62" />
    </linearGradient>
    <rect x="-900" y="-108" width="1800" height="108" fill="url(#kLow)" />
    <rect x="-900" y="-112" width="1800" height="6" fill="#8c5a3d" />
    <rect x="-900" y="-112" width="1800" height="1.500" fill="#ecc68b" />
    <rect x="-900" y="-12" width="1800" height="12" fill="#6b4640" />
    <rect x="-900" y="-12" width="1800" height="1.500" fill="#c08e62" />
    <Window />
    {/* crockery cupboard, far left */}
    <g>
      <rect x="-262" y="-222" width="90" height="222" fill="#7c4b38" />
      <rect x="-184" y="-222" width="12" height="222" fill="#54303a" />
      <rect x="-266" y="-228" width="98" height="8" fill="#a5694a" />
      <rect x="-266" y="-228" width="98" height="1.800" fill="#efc78c" />
      <rect x="-254" y="-212" width="66" height="92" fill="#43303a" />
      {[-182, -152, -122].map((y, i) => (
        <g key={y}>
          <rect x="-254" y={y} width="66" height="3" fill="#a5694a" />
          {[-240, -221, -202].map((x, j) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <Bowl
                r={7.5}
                fill={["#dcc79a", "#4186a0", "#b9574a"][(i + j) % 3]}
              />
            </g>
          ))}
        </g>
      ))}
      <rect x="-254" y="-108" width="66" height="94" fill="#8c5a40" />
      <path d="M-221-108v94" stroke="#54303a" strokeWidth="2" />
      <circle cx="-226" cy="-62" r="2" fill="#efc78c" />
      <circle cx="-216" cy="-62" r="2" fill="#efc78c" />
    </g>
    {/* shelves between window and fridge */}
    <Shelf x={-26} y={-206} w={84} />
    {(
      [
        [-15, "#c0713c", 17],
        [-1, "#7f8f4e", 13],
        [12, "#e3c98e", 18],
      ] as const
    ).map(([x, c, h]) => (
      <g key={x} transform={`translate(${x} -206)`}>
        <Jar fill={c} h={h} />
      </g>
    ))}
    <g transform="translate(35 -206)">
      <path d="M-10-3q-1-13 10-14 12 1 11 14 0 3-3 3H-7q-3 0-3-3z" fill="#b34f41" />
      <path d="M4-16q8 3 7 13 0 3-3 3H2q6-6 2-16z" fill="#7a3238" />
      <path d="M-9-9q-8-3-10-8l3-1q3 4 8 4zM11-12q8 0 6 6-2 3-7 3" fill="none" stroke="#b34f41" strokeWidth="2.500" />
      <rect x="-4" y="-20" width="8" height="3.500" rx="1.500" fill="#7a3238" />
      <path d="M-6-10q2-4 6-4.500" stroke="#ffe0b0" strokeWidth="1.200" fill="none" />
    </g>
    <Shelf x={-26} y={-246} w={84} />
    {[-14, 6, 26, 44].map((x, i) => (
      <g key={x} transform={`translate(${x} -246)`}>
        <Bowl r={8} fill={["#d9b46c", "#5d8f8e", "#dcc79a", "#a8483c"][i]} />
      </g>
    ))}
    {/* rail of tools */}
    <path d="M-24-176H56" stroke="#a9763f" strokeWidth="2.500" />
    <path d="M-24-177H56" stroke="#f6d58f" strokeWidth=".8" />
    <g transform="translate(-10 -176)">
      <path d="M0 0v18" stroke="#3f2a35" strokeWidth="2.500" />
      <circle cy="30" r="13" fill="#4b3540" />
      <circle cy="30" r="10" fill="#6b4c4c" />
      <path d="M-9 26q3-8 10-8" stroke="#dcb68c" strokeWidth="1.200" fill="none" />
    </g>
    <g transform="translate(14 -176)">
      <path d="M0 0v26" stroke="#c99a5e" strokeWidth="2.500" />
      <ellipse cy="32" rx="5" ry="8" fill="#b07d49" />
    </g>
    <g transform="translate(28 -176)">
      <path d="M0 0v22M-4 22h8l1.500 16h-11z" stroke="#8b9a8a" strokeWidth="1.500" fill="#8b9a8a" />
    </g>
    <g transform="translate(44 -176)">
      <path d="M0 0l-5 5v30h11V5z" fill="#c9573f" />
      <path d="M1 0l5 5v30H2z" fill="#8a3438" />
      <path d="M-5 12h11M-5 18h11" stroke="#f0d4a0" strokeWidth="1.500" />
    </g>
    {/* conical hat and broom, right */}
    <g transform="translate(172 -196)">
      <path d="M0-24L36 14Q0 26-36 14z" fill="#d6b47a" />
      <path d="M0-24L36 14Q22 20 8 21z" fill="#a87f55" />
      <path d="M-10-13Q0-10 10-13M-20-2Q0 4 20-2M-29 7Q0 16 29 7" stroke="#8a6144" strokeWidth="1" fill="none" />
      <path d="M0-24L-36 14" stroke="#fff0c9" strokeWidth="1.500" />
    </g>
    <rect x="140" y="-142" width="110" height="6" fill="#8c5a3d" />
    <rect x="140" y="-142" width="110" height="1.500" fill="#e9bf82" />
    {[152, 170, 190, 214].map((x, i) => (
      <g key={x} transform={`translate(${x} -142)`}>
        <Jar fill={["#8f4a3a", "#d0a35c", "#66804f", "#b9743d"][i]} h={13 + (i % 2) * 5} r={6} />
      </g>
    ))}
    <g>
      <rect x="146" y="-88" width="100" height="88" fill="#7c4b38" />
      <rect x="142" y="-94" width="108" height="7" fill="#b57c50" />
      <path d="M152-80h40v68h-40zM200-80h40v68h-40z" fill="#8c5a40" />
      <path d="M152-80h40M200-80h40" stroke="#d99f68" strokeWidth="1.500" />
    </g>
    <ShadowFall x={-900} y={-900} width={1800} height={800} strength={0.82} />
    {/* cornice */}
    <rect x="-900" y="-322" width="1800" height="26" fill="#a98f73" />
    <rect x="-900" y="-298" width="1800" height="3" fill="#5a3b44" />
    <rect x="-900" y="-322" width="1800" height="3" fill="#dcc497" />
    {range(-40, 40, 1).map((i) => (
      <rect key={i} x={i * 14} y="-313" width="7" height="10" fill="#6d4d50" />
    ))}
    <rect x="-900" y="-900" width="1800" height="578" fill="#33203a" />
    {[-230, -80, 70, 220].map((x) => (
      <g key={x}>
        <path d={`M${x}-322h20l12-300h-44z`} fill="#4c2f3c" />
        <path d={`M${x}-322l-12-300`} stroke="#8a5d4e" strokeWidth="1.500" />
      </g>
    ))}
  </g>
);

const Fridge: React.FC<{ p: Projector; items: KitchenItems }> = ({
  p,
  items,
}) => {
  const { x0, x1, h, zf, zb } = FRIDGE;
  const a = x0 + 0.05;
  const b = x1 - 0.04;
  const lo = 0.16;
  const hi = h - 0.06;
  const doorX = 1.34;
  const doorZ = -0.14;
  const on = (u: number, y: number) =>
    [x1 + (doorX - x1) * u, y, zf + (doorZ - zf) * u] as const;
  const shelf = (y: number) => (
    <Slab
      p={p}
      x0={a}
      x1={b}
      h={y}
      zb={zb}
      zf={zf - 0.03}
      top="#a9c4bb"
      glow="#d3e0cd"
      edge="#8fb0a9"
      lip="#fbf5da"
      thick={2}
    />
  );
  return (
    <g>
      <g transform={`${p.plane(zf)} translate(80 0)`}>
        <ContactShadow rx={46} />
      </g>
      <g transform={p.plane(zf)}>
        <rect x={x0 * 100} y={-h * 100} width="70" height={h * 100 - 6} rx="5" fill="#d8c69d" />
        <rect x={x0 * 100 + 5} y="-8" width="60" height="6" fill="#43303a" />
      </g>
      {/* inside of the box */}
      <Quad p={p} fill="#cfdcc9" pts={[[a, hi, zf], [b, hi, zf], [b, lo, zf], [a, lo, zf]]} />
      <Quad p={p} fill="#a5c0b6" pts={[[a, hi, zf], [a, hi, zb], [a, lo, zb], [a, lo, zf]]} />
      <Quad p={p} fill="#86a7a2" pts={[[b, hi, zf], [b, hi, zb], [b, lo, zb], [b, lo, zf]]} />
      <Quad p={p} fill="#b9d0c3" pts={[[a, hi, zf], [b, hi, zf], [b, hi, zb], [a, hi, zb]]} />
      <g transform={`${p.plane(zb)} translate(77 -178)`}>
        <rect x="-9" y="-3" width="18" height="6" rx="3" fill="#fff3cc" />
        <ellipse rx="30" ry="22" fill="#fff0c4" opacity=".4" />
      </g>
      {/* greens */}
      {shelf(1.52)}
      <At p={p} x={0.6} h={1.52} z={-0.88}>
        {() => (
          <g>
            {[-7, 0, 7].map((x, i) => (
              <g key={x} transform={`translate(${x} 0) rotate(${(i - 1) * 9})`}>
                <path d="M-3 0Q-4-9-1-14H2Q4-8 3 0z" fill="#dfe5bd" />
                <path d="M0-12q-9-3-7-12 4-4 8-3 8 1 7 9-2 6-8 6z" fill="#5d8a4a" />
                <path d="M1-26q8 0 7 8-2 6-8 6 4-6 1-14z" fill="#3f6a45" />
                <path d="M0-3v-19" stroke="#dfe5bd" strokeWidth="1" />
              </g>
            ))}
          </g>
        )}
      </At>
      <At p={p} x={0.93} h={1.52} z={-0.86}>
        {() => (
          <g>
            {[
              [-9, -5],
              [0, -5.5],
              [9, -5],
              [-4, -13],
              [5, -13],
            ].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <circle r="5.400" fill="#c94f3a" />
                <path d="M1-5.300A5.400 5.400 0 0 1 1 5.300Q4 0 1-5.300z" fill="#8f3038" />
                <path d="M-3-2q1-2 3-2.300" stroke="#ffd9a6" strokeWidth="1" fill="none" />
                <path d="M-2-5l2 1 2-1.500" stroke="#4f7a45" strokeWidth="1.200" fill="none" />
              </g>
            ))}
          </g>
        )}
      </At>
      {/* the bread shelf */}
      {shelf(1.16)}
      {items.fridgeLoaf && (
        <At
          p={p}
          x={items.fridgeCloths === undefined ? 0.74 : 0.66}
          h={1.16}
          z={-0.9}
          s={items.fridgeCloths === undefined ? 1 : 0.92}
        >
          {(t) => <PlateLoaf t={t} old={items.fridgeLoaf?.old} />}
        </At>
      )}
      {items.fridgeCloths !== undefined && (
        <At p={p} x={0.95} h={1.16} z={-0.86} s={0.72}>
          {() => (
            <Cloths
              k={items.fridgeCloths ?? 0}
              wet={(items.fridgeCloths ?? 0) - 0.5}
            />
          )}
        </At>
      )}
      {/* meat and eggs */}
      {shelf(0.86)}
      <At p={p} x={0.62} h={0.86} z={-0.88}>
        {() => (
          <g>
            <path d="M-14-4H14L12 0H-12z" fill="#e8dcc0" />
            <path d="M-12-4q-1-8 6-9 6 2 9-1 8 0 9 7l-1 3z" fill="#c4574f" />
            <path d="M-9-6q5-4 10-1M3-9q4 0 6 4" stroke="#f3cbb0" strokeWidth="1.600" fill="none" />
            <path d="M-14-4H14" stroke="#fffbe0" strokeWidth=".8" />
          </g>
        )}
      </At>
      <At p={p} x={0.93} h={0.86} z={-0.88}>
        {() => (
          <g>
            {[-8, 0, 8].map((x) => (
              <ellipse key={x} cx={x} cy="-7" rx="4" ry="5.200" fill="#e3b98b" />
            ))}
            <path d="M-13-6H13L11 0H-11z" fill="#8a7a78" />
            <path d="M-13-6H13" stroke="#d9c8b0" strokeWidth=".9" />
          </g>
        )}
      </At>
      {shelf(0.55)}
      {[0.58, 0.72, 0.86, 0.98].map((x, i) => (
        <At key={x} p={p} x={x} h={0.55} z={-0.9}>
          {() => (
            <Jar fill={["#b9743d", "#8fa05a", "#8f3b3b", "#d7b56a"][i]} h={14 + (i % 2) * 4} />
          )}
        </At>
      ))}
      <g transform={p.plane(zf - 0.04)}>
        <rect x={a * 100 + 1} y="-46" width="59" height="28" rx="2" fill="#8fb0a9" />
        <rect x={a * 100 + 1} y="-46" width="59" height="2" fill="#eef0d6" />
        <rect x={a * 100 + 22} y="-38" width="17" height="3" rx="1.500" fill="#5f8480" />
      </g>
      {/* open door, inner side */}
      <Quad p={p} fill="#c2b48f" pts={[[x1, h, zf], on(1, h), on(1, 0.06), [x1, 0.06, zf]]} />
      <Quad p={p} fill="#b4c9ba" pts={[on(0.08, h - 0.07), on(0.93, h - 0.07), on(0.93, 0.16), on(0.08, 0.16)]} />
      <Quad p={p} fill="#dfe6cc" pts={[on(0.08, h - 0.07), on(0.13, h - 0.07), on(0.13, 0.16), on(0.08, 0.16)]} />
      {[1.42, 1.02, 0.6].map((y, i) => (
        <g key={y}>
          {[0.3, 0.55, 0.8].map((u, j) => {
            const [x, , z] = on(u, y);
            return (
              <At key={u} p={p} x={x} h={y} z={z} s={0.8}>
                {() => (
                  <g>
                    <path
                      d="M-4 0V-16Q-4-20-1.800-22V-27H1.800V-22Q4-20 4-16V0z"
                      fill={["#7c8f4a", "#9c4a3a", "#e6dcc0", "#c98a3c"][(i + j) % 4]}
                    />
                    <path d="M1-22Q4-20 4-16V0H1z" fill="#3b2433" opacity=".25" />
                    <path d="M-2.600-16V-3" stroke="#fff0cf" strokeWidth=".9" />
                  </g>
                )}
              </At>
            );
          })}
          <Quad p={p} fill="#7fa29c" pts={[on(0.1, y + 0.07), on(0.93, y + 0.07), on(0.93, y - 0.02), on(0.1, y - 0.02)]} />
          <Quad p={p} fill="#f0f0d6" pts={[on(0.1, y + 0.078), on(0.93, y + 0.078), on(0.93, y + 0.066), on(0.1, y + 0.066)]} />
        </g>
      ))}
      <Quad p={p} fill="#9d8a72" pts={[[doorX, h, doorZ], [doorX + 0.05, h, doorZ - 0.02], [doorX + 0.05, 0.06, doorZ - 0.02], [doorX, 0.06, doorZ]]} />
      {/* trim on the box */}
      <g transform={p.plane(zf)}>
        <path d={`M${x0 * 100 + 1.5} -10V${-h * 100 + 4}q0-3 4-3H110`} stroke="#fff3cf" strokeWidth="1.500" fill="none" />
        <rect x={x0 * 100} y={-h * 100 - 9} width="70" height="9" fill="#24202e" opacity=".18" />
        {/* basket on top */}
        <g transform={`translate(74 ${-h * 100})`}>
          <path d="M-20-17H20L16 0H-16z" fill="#b98550" />
          <path d="M8-17H20L16 0H7z" fill="#815338" />
          <path d="M-19-12H19M-18-6H18M-12-17l1 17M-3-17V0M6-17V0" stroke="#7a4f36" strokeWidth="1" />
          <path d="M-20-17H20" stroke="#f3d39a" strokeWidth="1.600" />
          <path d="M-12-17q2-9 9-8 3-5 9-1 7-1 7 9z" fill="#d9a441" />
          <path d="M5-26q8-1 8 9H6z" fill="#a8702f" />
        </g>
      </g>
    </g>
  );
};

/** The table; draw it behind or in front of people. */
export const Table: React.FC<{ p: Projector; items: KitchenItems }> = ({
  p,
  items,
}) => {
  const { x0, x1, h, zb, zf } = TABLE;
  const cloths = items.tableCloths;
  return (
    <g>
      <g transform={`${p.plane(-0.3)} translate(-76 0)`}>
        <ContactShadow rx={58} />
      </g>
      {[x0 + 0.05, x1 - 0.11].map((x) => (
        <g key={x}>
          <g transform={p.plane(zb + 0.04)}>
            <rect x={x * 100} y={-88} width="6" height="88" fill="#4d2d35" />
          </g>
          <g transform={p.plane(zf - 0.03)}>
            <rect x={x * 100} y={-88} width="7" height="88" fill="#8a5439" />
            <rect x={x * 100 + 4.5} y={-88} width="2.500" height="88" fill="#5b3336" />
            <rect x={x * 100} y={-88} width="1" height="88" fill="#dba56b" />
          </g>
        </g>
      ))}
      <g transform={p.plane(zf - 0.02)}>
        <rect x={x0 * 100 + 6} y="-88" width={(x1 - x0) * 100 - 12} height="15" fill="#74443a" />
        <rect x={x0 * 100 + 30} y="-84" width="32" height="9" fill="#8a5439" />
        <circle cx={x0 * 100 + 46} cy="-79.500" r="1.500" fill="#f0c987" />
      </g>
      <Slab p={p} x0={x0} x1={x1} h={h} zb={zb} zf={zf} top="#b67a4b" glow="#e2ab6a" edge="#8a5439" lip="#ffe0a4" thick={4} grain="#7c4a35" />
      {cloths === undefined && items.tablePlate === undefined && (
        <At p={p} x={-0.45} h={h} z={-0.42}>
          {(t) => (
            <g>
              <ContactShadow rx={7} />
              <path d="M-5.500-9H5.500L4.500 0H-4.500z" fill="#e4d2a4" />
              <path d="M2-9H5.500L4.500 0H1.500z" fill="#ab8a6b" />
              <ellipse cy="-9" rx="5.500" ry={5.5 * t} fill="#6b3a30" />
              <path d="M-5-5.500H5" stroke="#4186a0" strokeWidth="1.200" />
            </g>
          )}
        </At>
      )}
      {items.paperLoaf && (
        <At p={p} x={-0.97} h={h} z={-0.36}>
          {(t) => <PaperLoaf t={t} {...items.paperLoaf} />}
        </At>
      )}
      {items.tablePlate && (
        <At p={p} x={-0.54} h={h} z={-0.36}>
          {(t) => <PlateLoaf t={t} {...items.tablePlate} />}
        </At>
      )}
      {cloths !== undefined && (
        <At p={p} x={-0.53} h={h} z={-0.36} s={0.9}>
          {() => <Cloths k={cloths} />}
        </At>
      )}
    </g>
  );
};

/** Everything behind people. `table` false when the table goes in front. */
export const Kitchen: React.FC<{
  p: Projector;
  items: KitchenItems;
  table?: boolean;
}> = ({ p, items, table = true }) => (
  <>
    <g transform={p.plane(WALL)}>
      <Wall />
    </g>
    <PerspectiveFloor p={p} back={WALL} base="#a9745a" dark="#7f5150" line="#563039" size={0.4} lightX={-0.2} />
    {/* sun from the window on the floor */}
    <Quad p={p} fill="#ffdf9a" opacity={0.2} pts={[[-0.55, 0, -0.9], [0.05, 0, -0.9], [0.55, 0, 0.5], [-0.2, 0, 0.5]]} />
    <Fridge p={p} items={items} />
    {table && <Table p={p} items={items} />}
    {/* pendant lamp */}
    <g transform={`${p.plane(-0.9)} translate(8 -252)`}>
      <path d="M0-300V-20" stroke="#24182b" strokeWidth="1.500" />
      <path d="M-5-22H5L22 0H-22z" fill="#a8483c" />
      <path d="M2-22H5L22 0H7z" fill="#6d2d38" />
      <path d="M-5-22L-22 0" stroke="#ffd9a0" strokeWidth="1.200" />
      <ellipse rx="22" ry="3" fill="#f7cd80" />
    </g>
  </>
);
