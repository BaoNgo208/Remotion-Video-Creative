import { Group, Mesh, SphereGeometry, TorusGeometry, Vector3 } from "three";
import { clamp, keyed, lerp } from "./curves";
import { Loft, superPow } from "./loft";
import type { Look } from "./look";
import { addInked, paintedTexture, toon } from "./materials";
import type { Pose } from "./types";

const TEXTURE = 768;
const SPAN = 0.29;
const K = TEXTURE / SPAN;

const smooth = (a: number, b: number, v: number) => {
  const u = clamp((v - a) / (b - a));
  return u * u * (3 - 2 * u);
};

/** Point on a head-shaped cross-section. 0 = front, positive = own left. */
const contourPoint = (c: number[], angle: number, exponent: number) => {
  const [front, back, width] = c;
  // The widest part of a skull sits behind the middle.
  const middle = lerp(front, back, 0.54);
  const depth = Math.cos(angle) > 0 ? front - middle : middle - back;
  return [
    width * superPow(Math.sin(angle), 2 / exponent),
    middle + depth * superPow(Math.cos(angle), 2 / exponent),
  ];
};

type Ctx = CanvasRenderingContext2D;

const paintFace = (ctx: Ctx, look: Look, pose: Pose) => {
  const h = look.head;
  const {
    eyeSize = 1,
    eyeOpen = 1,
    eyeGap = 0,
    eyeTilt = 0,
    eyeCrease = false,
    browArch = 1,
    browHeight = 0,
    browThickness = 1,
    browTilt = 0,
    noseWidth = 1,
    mouthWidth = 1,
    lipFullness = 1,
    mouthHeight = 0,
    blush = 1,
    freckles = false,
    mole,
    moustache,
  } = h.face ?? {};
  const px = (x: number) => TEXTURE / 2 + x * K;
  const py = (y: number) => TEXTURE / 2 - y * K;
  const line = (
    points: readonly (readonly [number, number])[],
    color: string,
    width: number,
  ) => {
    ctx.beginPath();
    ctx.moveTo(px(points[0][0]), py(points[0][1]));
    for (let i = 1; i < points.length - 1; i++) {
      const [x, y] = points[i];
      const end = i === points.length - 2;
      const nx = end ? points[i + 1][0] : (x + points[i + 1][0]) / 2;
      const ny = end ? points[i + 1][1] : (y + points[i + 1][1]) / 2;
      ctx.quadraticCurveTo(px(x), py(y), px(nx), py(ny));
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = width * K;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
  };
  ctx.globalAlpha = 1;
  ctx.fillStyle = look.skin;
  ctx.fillRect(0, 0, TEXTURE, TEXTURE);

  const glow = (x: number, y: number, r: number, color: string, a: number) => {
    const g = ctx.createRadialGradient(px(x), py(y), 0, px(x), py(y), r * K);
    g.addColorStop(0, color);
    g.addColorStop(1, `${color}00`);
    ctx.globalAlpha = a;
    ctx.fillStyle = g;
    ctx.fillRect(px(x) - r * K, py(y) - r * K, 2 * r * K, 2 * r * K);
    ctx.globalAlpha = 1;
  };
  for (const s of [1, -1])
    glow(s * 0.044, -0.036, 0.027, "#d8604a", 0.34 * blush);
  glow(0, -0.04, 0.017, "#c9604a", 0.3);

  if (h.beard) {
    ctx.fillStyle = h.beard.base;
    ctx.beginPath();
    ctx.moveTo(px(-0.09), py(-0.012));
    ctx.quadraticCurveTo(px(-0.062), py(-0.03), px(-0.052), py(-0.058));
    ctx.quadraticCurveTo(px(-0.03), py(-0.046), px(0), py(-0.0515));
    ctx.quadraticCurveTo(px(0.03), py(-0.046), px(0.052), py(-0.058));
    ctx.quadraticCurveTo(px(0.062), py(-0.03), px(0.09), py(-0.012));
    ctx.lineTo(px(0.09), py(-0.14));
    ctx.lineTo(px(-0.09), py(-0.14));
    ctx.closePath();
    ctx.fill();
    for (let i = -7; i <= 7; i++) {
      line(
        [
          [i * 0.0085, -0.088 - 0.002 * (i % 2)],
          [i * 0.0083, -0.1],
          [i * 0.0072, -0.118],
        ],
        i % 2 ? h.beard.light : "#8d8a90",
        0.0016,
      );
    }
    // Moustache parting
    line(
      [
        [-0.034, -0.066],
        [-0.018, -0.055],
        [0, -0.0575],
      ],
      h.beard.light,
      0.003,
    );
    line(
      [
        [0.034, -0.066],
        [0.018, -0.055],
        [0, -0.0575],
      ],
      h.beard.light,
      0.003,
    );
  }

  if (freckles) {
    ctx.fillStyle = look.skinShade;
    for (let i = 0; i < 9; i++) {
      for (const s of [1, -1]) {
        ctx.beginPath();
        ctx.arc(
          px(s * (0.02 + ((i * 7) % 9) * 0.0035)),
          py(-0.026 - ((i * 4) % 9) * 0.0019),
          0.0013 * K,
          0,
          7,
        );
        ctx.fill();
      }
    }
  }
  if (mole) {
    ctx.fillStyle = "#5a2f28";
    ctx.beginPath();
    ctx.arc(px(mole[0]), py(mole[1]), 0.0024 * K, 0, 7);
    ctx.fill();
  }

  // Nose: underside shadow only, the bridge is modelled in the mesh
  ctx.fillStyle = look.skinShade;
  ctx.beginPath();
  const nw = noseWidth;
  ctx.moveTo(px(-0.014 * nw), py(-0.036));
  ctx.quadraticCurveTo(px(0), py(-0.0465), px(0.014 * nw), py(-0.036));
  ctx.quadraticCurveTo(px(0.008 * nw), py(-0.05), px(0), py(-0.0495));
  ctx.quadraticCurveTo(px(-0.008 * nw), py(-0.05), px(-0.014 * nw), py(-0.036));
  ctx.fill();
  for (const s of [1, -1]) {
    line(
      [
        [s * 0.0135 * nw, -0.032],
        [s * 0.0165 * nw, -0.038],
        [s * 0.012 * nw, -0.0425],
      ],
      look.skinShade,
      0.0018,
    );
    ctx.fillStyle = "#7d4236";
    ctx.beginPath();
    ctx.ellipse(
      px(s * 0.0062 * nw),
      py(-0.0445),
      0.003 * K,
      0.0014 * K,
      -s * 0.3,
      0,
      7,
    );
    ctx.fill();
  }

  // Mouth
  const smile = pose.smile;
  const open = pose.mouth;
  const my = -0.0705 + mouthHeight;
  const mw = (0.0185 + 0.005 * smile) * mouthWidth;
  const corner = my + 0.0085 * smile;
  const drop = 0.0105 * open;
  ctx.fillStyle = "#6e2a2c";
  ctx.beginPath();
  ctx.moveTo(px(-mw), py(corner));
  ctx.quadraticCurveTo(px(0), py(my - 0.0005), px(mw), py(corner));
  ctx.quadraticCurveTo(px(0), py(my - 0.002 - drop * 1.9), px(-mw), py(corner));
  ctx.fill();
  if (open > 0.25) {
    ctx.fillStyle = "#f6ece0";
    ctx.beginPath();
    ctx.moveTo(px(-mw * 0.66), py(lerp(my, corner, 0.4)));
    ctx.quadraticCurveTo(
      px(0),
      py(my - 0.0005),
      px(mw * 0.66),
      py(lerp(my, corner, 0.4)),
    );
    ctx.quadraticCurveTo(
      px(0),
      py(my - 0.0055),
      px(-mw * 0.66),
      py(lerp(my, corner, 0.4)),
    );
    ctx.fill();
  }
  ctx.fillStyle = h.lips;
  if (!h.beard) {
    ctx.beginPath();
    ctx.moveTo(px(-mw), py(corner));
    const bow = my + 0.0085 * lipFullness;
    const dip = my + 0.0048 * lipFullness;
    ctx.quadraticCurveTo(px(-0.008), py(bow), px(0), py(dip));
    ctx.quadraticCurveTo(px(0.008), py(bow), px(mw), py(corner));
    ctx.quadraticCurveTo(px(0), py(my - 0.0005), px(-mw), py(corner));
    ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(px(-mw * 0.9), py(corner - 0.0012));
  ctx.quadraticCurveTo(
    px(0),
    py(my - 0.002 - drop * 1.9),
    px(mw * 0.9),
    py(corner - 0.0012),
  );
  ctx.quadraticCurveTo(
    px(0),
    py(my - 0.012 * lipFullness - drop * 2.1),
    px(-mw * 0.9),
    py(corner - 0.0012),
  );
  ctx.fill();
  line(
    [
      [-mw, corner],
      [0, my - 0.0012],
      [mw, corner],
    ],
    "#6e2a2c",
    0.0014,
  );

  if (moustache) {
    for (const s of [1, -1]) {
      line(
        [
          [s * 0.001, my + 0.0125],
          [s * 0.013, my + 0.0128],
          [s * 0.025, my + 0.006],
        ],
        moustache,
        0.0052,
      );
    }
  }

  // Eyes
  const lid = 1 - pose.blink;
  for (const s of [1, -1]) {
    const ex = s * (0.0325 + eyeGap);
    const ey = -0.002;
    const w = 0.0148 * eyeSize;
    const top =
      (0.0092 - 0.0014 * smile - 0.001 * h.age) * lid * eyeSize * eyeOpen;
    const bottom = (0.0056 - 0.0016 * smile) * eyeSize;
    const closedY = ey - bottom * 0.7;
    const inner = ex - s * w;
    const outer = ex + s * w;
    glow(ex, ey + 0.004, 0.021, look.skinShade, 0.5);
    ctx.save();
    ctx.beginPath();
    const inY = ey - 0.0022 - eyeTilt / 2;
    const outY = eyeTilt / 2;
    ctx.moveTo(px(inner), py(inY));
    ctx.quadraticCurveTo(
      px(ex),
      py(lerp(closedY, ey, lid) + top * 1.9),
      px(outer),
      py(ey + 0.0008 + outY),
    );
    ctx.quadraticCurveTo(px(ex), py(ey - bottom * 1.9), px(inner), py(inY));
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = "#fbf3e6";
    ctx.fillRect(px(ex - 0.03), py(ey + 0.03), 0.06 * K, 0.06 * K);
    const ix = ex + pose.gaze[0] * 0.0062;
    const iy = ey + 0.0008 + pose.gaze[1] * 0.0036;
    ctx.fillStyle = h.iris;
    ctx.beginPath();
    ctx.arc(px(ix), py(iy), 0.0072 * eyeSize * K, 0, 7);
    ctx.fill();
    ctx.fillStyle = "#1b1016";
    ctx.beginPath();
    ctx.arc(px(ix), py(iy), 0.0038 * K, 0, 7);
    ctx.fill();
    ctx.fillStyle = "rgba(60,30,50,.28)";
    ctx.fillRect(
      px(ex - 0.03),
      py(ey + 0.03),
      0.06 * K,
      (0.03 - top * 0.45) * K,
    );
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(px(ix + 0.0026), py(iy + 0.0028), 0.0018 * K, 0, 7);
    ctx.fill();
    ctx.restore();
    const lidMid = lerp(closedY, ey, lid) + top * 1.9;
    line(
      [
        [inner, inY],
        [ex, lidMid],
        [outer + s * 0.0018 * h.lashes, ey + 0.0012 + outY],
      ],
      look.ink,
      0.0021 + 0.0011 * h.lashes,
    );
    line(
      [
        [ex + s * 0.004, ey - bottom * 0.95],
        [ex + s * 0.009, ey - bottom * 0.75],
        [outer, ey + outY],
      ],
      look.skinShade,
      0.0013,
    );
    if (eyeCrease) {
      line(
        [
          [inner + s * 0.003, lidMid - 0.001],
          [ex, lidMid + 0.0042],
          [outer, ey + 0.0052 + outY],
        ],
        look.skinShade,
        0.0014,
      );
    }
    if (h.age > 0) {
      line(
        [
          [outer + s * 0.004, ey + 0.002],
          [outer + s * 0.008, ey + 0.004],
          [outer + s * 0.011, ey + 0.006],
        ],
        look.skinShade,
        0.0013,
      );
      line(
        [
          [outer + s * 0.004, ey - 0.002],
          [outer + s * 0.008, ey - 0.003],
          [outer + s * 0.011, ey - 0.004],
        ],
        look.skinShade,
        0.0013,
      );
    }
    const by = 0.0205 + 0.0055 * pose.brow + browHeight;
    line(
      [
        [s * 0.0145, by - 0.002 + 0.002 * pose.brow],
        [s * 0.031, by + 0.0068 * browArch],
        [s * 0.05, by - 0.001 + browTilt],
      ],
      h.brow,
      (h.age > 0 ? 0.0056 : 0.0038) * browThickness,
    );
  }
  if (h.age > 0) {
    line(
      [
        [-0.028, 0.047],
        [0, 0.05],
        [0.028, 0.047],
      ],
      look.skinShade,
      0.0014,
    );
  }
};

const paintHair = (ctx: Ctx, size: number, look: Look) => {
  const { base, light, dark } = look.hair;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  let seed = 4211;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 230; i++) {
    const x = next() * size;
    const wave = (next() - 0.5) * 26;
    ctx.strokeStyle = next() > 0.45 ? dark : light;
    ctx.globalAlpha = 0.16 + next() * 0.3;
    ctx.lineWidth = 1 + next() * 3.5;
    ctx.beginPath();
    const top = next() * size * 0.5;
    ctx.moveTo(x, top);
    ctx.quadraticCurveTo(x + wave, size * 0.6, x + wave * 0.6, size);
    ctx.stroke();
  }
  // Painted gloss band broken into strands
  ctx.fillStyle = light;
  for (let i = 0; i < 64; i++) {
    const x = (i / 64) * size;
    const reach = 10 + 26 * next();
    ctx.globalAlpha = 0.3 + 0.4 * next();
    ctx.beginPath();
    ctx.ellipse(x, size * 0.31 + 8 * Math.sin(i), size / 150, reach, 0, 0, 7);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
};

export const createHead = (look: Look) => {
  const root = new Group();
  const h = look.head;
  const face = paintedTexture(TEXTURE);

  // --- Skull and face ------------------------------------------------------
  const rings = 72;
  const segments = 84;
  const skull = new Loft(rings, segments);
  const contour = keyed(h.contour);
  const low = h.contour[0][0];
  const high = h.contour[h.contour.length - 1][0];
  for (let r = 0; r < rings; r++) {
    const y = lerp(low, high, r / (rings - 1));
    const c = contour(y);
    const inside = r === 0 || r === rings - 1;
    for (let s = 0; s < segments; s++) {
      // Concentrate vertices around the nose and mouth.
      const t = s / segments;
      const angle = t * Math.PI * 2 - 0.55 * Math.sin(t * Math.PI * 2);
      let [x, z] = contourPoint(c, angle, 2.25);
      if (inside) {
        x *= 0.05;
        z = lerp(z, (c[0] + c[1]) / 2, 0.95);
      }
      if (Math.cos(angle) > 0) {
        const bridge =
          y > 0.014
            ? 0
            : y > -0.036
              ? ((0.014 - y) / 0.05) ** 1.15
              : 1 - smooth(-0.036, -0.0475, y);
        const half = lerp(0.0065, 0.0125, clamp((0.014 - y) / 0.05));
        z += h.nose * bridge * Math.exp(-((x / half) ** 2));
        z +=
          0.0048 *
          Math.exp(-((x / 0.019) ** 2)) *
          (Math.exp(-(((y + 0.0655) / 0.0045) ** 2)) +
            0.9 * Math.exp(-(((y + 0.0775) / 0.005) ** 2)));
        for (const e of [1, -1]) {
          z -=
            0.0042 *
            Math.exp(-(((x - e * 0.032) / 0.013) ** 2) - (y / 0.011) ** 2);
        }
      }
      skull.set(r, s, x, y, z);
      const k = (r * skull.stride + s) * 2;
      skull.uv[k] = 0.5 + x / SPAN;
      skull.uv[k + 1] = 0.5 + y / SPAN;
      if (s === 0) {
        const e = (r * skull.stride + segments) * 2;
        skull.uv[e] = skull.uv[k];
        skull.uv[e + 1] = skull.uv[k + 1];
      }
    }
  }
  skull.finish();
  // Shade the face as a simple volume: small features must not break the tone.
  const smoothNormal = new Vector3();
  for (let i = 0; i < skull.position.length; i += 3) {
    smoothNormal
      .set(
        skull.position[i],
        0.03 + skull.position[i + 1] * 0.3,
        skull.position[i + 2] + 0.02,
      )
      .normalize();
    for (let d = 0; d < 3; d++) {
      skull.normal[i + d] = lerp(
        skull.normal[i + d],
        smoothNormal.getComponent(d),
        0.92,
      );
    }
  }
  addInked(
    root,
    skull.geometry,
    toon(look.skin, { map: face.texture, rim: 0.3 }),
    look.ink,
    0.003,
  );

  if (h.ears) {
    for (const s of [1, -1]) {
      const ear = new SphereGeometry(1, 16, 12);
      ear.scale(0.0085, 0.028, 0.0165);
      ear.rotateX(-0.2);
      ear.rotateY(s * 0.35);
      ear.translate(s * 0.082, -0.01, -0.014);
      addInked(root, ear, toon(look.skin), look.ink, 0.0024);
    }
  }
  if (h.glasses) {
    const metal = toon("#2c2430", { rim: 0.2 });
    for (const s of [1, -1]) {
      const rim = new Mesh(new TorusGeometry(0.0205, 0.0019, 8, 28), metal);
      rim.position.set(s * 0.0325, -0.004, 0.0905);
      rim.rotation.y = s * 0.2;
      root.add(rim);
      const temple = new Loft(2, 6);
      const from = new Vector3(s * 0.053, 0.0, 0.086);
      const to = new Vector3(s * 0.084, 0.001, -0.01);
      const up = new Vector3(0, 1, 0);
      const out = to.clone().sub(from).normalize().cross(up);
      temple.ellipse(0, from, up, out, 0.002, 0.0016);
      temple.ellipse(1, to, up, out, 0.002, 0.0016);
      temple.finish();
      root.add(new Mesh(temple.geometry, metal));
    }
    const bridge = new Mesh(
      new TorusGeometry(0.0125, 0.0018, 6, 14, Math.PI),
      metal,
    );
    bridge.position.set(0, -0.002, 0.0965);
    root.add(bridge);
  }

  // --- Hair: a closed shell with an inner wall, so its edge has thickness --
  const outerCount = 72;
  const innerCount = 40;
  const hairRings = 46;
  const hair = new Loft(hairRings, outerCount + innerCount);
  const hairContour = keyed(h.hairContour);
  const opening = keyed(h.hairOpening);
  const hairLow = h.hairContour[0][0];
  const hairHigh = h.hairContour[h.hairContour.length - 1][0];
  const hairTexture = paintedTexture(512);
  paintHair(hairTexture.context, 512, look);
  const hairMesh = addInked(
    root,
    hair.geometry,
    toon(look.hair.base, {
      map: hairTexture.texture,
      rim: 0.7,
      doubleSided: true,
    }),
    look.ink,
    0.0034,
  );
  // Hair shadow would cover the acting; the painted fringe is enough.
  hairMesh.castShadow = false;

  const updateHair = (pose: Pose) => {
    const offset = pose.hair.offset
      .clone()
      .applyQuaternion(pose.headQ.clone().invert());
    for (let r = 0; r < hairRings; r++) {
      const t = r / (hairRings - 1);
      const y = lerp(hairLow, hairHigh, t);
      const c = hairContour(y);
      const [right, left] = opening(y);
      // Lower strands lag more than the roots.
      const loose = h.ears ? 0 : clamp((0.05 - y) / 0.17) ** 1.4;
      const twist = pose.hair.twist * 0.55 * loose;
      const ox = offset.x * loose;
      const oz = offset.z * loose;
      const closing = r === 0;
      const point = (angle: number, inset: number) => {
        const [x, z] = contourPoint(c, angle, 2.15);
        const k = 1 - inset / 0.09;
        return [x * k, z * k - inset * 0.05];
      };
      const total = outerCount + innerCount;
      for (let s = 0; s < total; s++) {
        const outer = s < outerCount;
        const u = outer
          ? s / (outerCount - 1)
          : 1 - (s - outerCount + 0.5) / innerCount;
        const angle = lerp(left, Math.PI * 2 + right, u);
        const inset = closing
          ? h.hairInner * 0.5
          : outer
            ? // Round the cut edge into the inner wall
              h.hairInner * 0.55 * (1 - smooth(0, 0.035, Math.min(u, 1 - u)))
            : h.hairInner;
        let [x, z] = point(angle, inset);
        // Irregular tips instead of a machined hem
        const strand =
          Math.sin(angle * 23) * 0.5 + Math.sin(angle * 41 + 1.3) * 0.5;
        const tip = h.ears ? 0 : clamp((-0.085 - y) / 0.037);
        const cx = x * Math.cos(twist) + z * Math.sin(twist);
        const cz = -x * Math.sin(twist) + z * Math.cos(twist);
        x = cx + ox;
        z = cz + oz;
        const lift = 1 + 0.018 * strand * (0.3 + 0.7 * loose);
        hair.set(r, s, x * lift, y + 0.0055 * strand * tip, z * lift);
      }
    }
    hair.finish();
  };

  return {
    root,
    update: (pose: Pose) => {
      root.position.copy(pose.headCenter);
      root.quaternion.copy(pose.headQ);
      paintFace(face.context, look, pose);
      face.texture.needsUpdate = true;
      updateHair(pose);
    },
  };
};
