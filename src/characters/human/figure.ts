import {
  BoxGeometry,
  Group,
  Matrix4,
  Quaternion,
  RepeatWrapping,
  Vector3,
} from "three";
import { clamp, keyed, lerp } from "./curves";
import { createHead } from "./head";
import { limbPoint, Loft, superPow } from "./loft";
import type { Look } from "./look";
import { addInked, paintedTexture, toon } from "./materials";
import {
  SIDES,
  sideSign,
  type ArmPose,
  type LegPose,
  type Pose,
  type Proportions,
  type Side,
} from "./types";

const smooth = (a: number, b: number, v: number) => {
  const u = clamp((v - a) / (b - a));
  return u * u * (3 - 2 * u);
};

/** Subtle painted folds for sleeves and trousers. */
const foldTexture = (
  base: string,
  shade: string,
  folds: readonly (readonly [number, number, number, number])[],
  crease?: number,
) => {
  const size = 256;
  const { context: ctx, texture } = paintedTexture(size);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = shade;
  ctx.lineCap = "round";
  for (const [u, v, length, tilt] of folds) {
    ctx.globalAlpha = 0.6;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(u * size, (1 - v) * size);
    ctx.quadraticCurveTo(
      (u + length * 0.5) * size,
      (1 - v - tilt * 0.3) * size,
      (u + length) * size,
      (1 - v - tilt) * size,
    );
    ctx.stroke();
  }
  if (crease !== undefined) {
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(crease * size, size);
    ctx.lineTo(crease * size, 0);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return texture;
};

const createTorso = (root: Group, look: Look, p: Proportions) => {
  const rings = 58;
  const segments = 64;
  const loft = new Loft(rings, segments);
  const profile = keyed(look.torso);
  const low = look.torso[0][0];
  const high = look.torso[look.torso.length - 1][0];
  const size = 1024;
  const paint = paintedTexture(size);
  look.paintTorso(
    paint.context,
    (degrees, height) => [
      (0.5 + degrees / 360) * size,
      (1 - (height - low) / (high - low)) * size,
    ],
    size,
  );
  for (let r = 0; r < rings; r++) {
    for (let s = 0; s <= segments; s++) {
      loft.uv[(r * loft.stride + s) * 2] = s / segments + 0.5;
    }
  }
  paint.texture.wrapS = RepeatWrapping;
  addInked(
    root,
    loft.geometry,
    toon(look.coat, { map: paint.texture, rim: 0.55, doubleSided: true }),
    look.ink,
  );

  const [s0, s1, s2] = p.spine;
  const legRadii = keyed(look.leg);

  return (pose: Pose) => {
    const inversePelvis = pose.pelvisQ.clone().invert();
    const inverseChest = pose.chestQ.clone().invert();
    const girdle = {} as Record<Side, Vector3>;
    for (const side of SIDES) {
      girdle[side] = pose.arms[side].shoulder
        .clone()
        .sub(pose.chest)
        .applyQuaternion(inverseChest)
        .sub(
          new Vector3(sideSign(side) * p.shoulderHalf, p.shoulderUp, -0.014),
        );
    }
    const hemOffset = pose.hem.offset.clone().applyQuaternion(inversePelvis);
    const local = new Vector3();
    for (let r = 0; r < rings; r++) {
      const y = lerp(low, high, r / (rings - 1));
      const [w, d0, forward, exponent] = profile(y);
      const chestness = smooth(0.12, 0.34, y);
      const d = d0 * (1 + 0.014 * pose.breath * chestness);
      // Ring frame from the spine chain
      const q = pose.pelvisQ
        .clone()
        .slerp(pose.chestQ, smooth(0.03, s0 + s1 + 0.04, y));
      let center: Vector3;
      if (y <= s0)
        center = new Vector3(0, y, 0)
          .applyQuaternion(pose.pelvisQ)
          .add(pose.pelvis);
      else if (y <= s0 + s1)
        center = pose.waist.clone().lerp(pose.chest, (y - s0) / s1);
      else center = pose.chest.clone().lerp(pose.neckBase, (y - s0 - s1) / s2);

      const skirt = clamp(-y / 0.3);
      const twist = pose.hem.twist * 0.5 * skirt;
      const radius: number[] = [];
      const circles =
        y < 0.1
          ? SIDES.map((side) => {
              const leg = pose.legs[side];
              const drop = leg.hip.y - leg.knee.y;
              const t = clamp(-y / Math.max(0.12, drop), -0.07, 1);
              // A tilted thigh cuts the ring plane in a longer section.
              const slope = leg.hip.distanceTo(leg.knee) / Math.max(0.12, drop);
              const fade = 1 - smooth(-0.03, 0.1, y);
              return {
                at: leg.hip
                  .clone()
                  .lerp(leg.knee, t)
                  .sub(center)
                  .applyQuaternion(inversePelvis)
                  .sub(
                    hemOffset.clone().multiplyScalar(clamp(-y / 0.3) ** 1.5),
                  ),
                r:
                  (legRadii(Math.max(0, t) * 0.5)[1] * Math.min(1.35, slope) +
                    0.014) *
                  fade,
              };
            })
          : [];
      for (let s = 0; s < segments; s++) {
        const a = (s / segments) * Math.PI * 2;
        const x = w * superPow(Math.sin(a), 2 / exponent);
        const z = forward + d * superPow(Math.cos(a), 2 / exponent);
        let reach = Math.hypot(x, z);
        const nx = x / reach;
        const nz = z / reach;
        for (const { at: c, r: thighRadius } of circles) {
          // Cloth is pushed out by whichever thigh is behind it.
          const b = c.x * nx + c.z * nz;
          const disc =
            b * b - (c.x * c.x + c.z * c.z - thighRadius * thighRadius);
          if (disc > 0) reach = Math.max(reach, b + Math.sqrt(disc));
        }
        radius.push(reach);
      }
      let cloth = radius;
      if (circles.length) {
        for (let pass = 0; pass < 5; pass++) {
          cloth = cloth.map((v, s) => {
            const around =
              (cloth[(s + 1) % segments] +
                cloth[(s + segments - 1) % segments]) /
              2;
            return Math.max(radius[s], (v + around) / 2);
          });
        }
      }
      for (let s = 0; s < segments; s++) {
        const a = (s / segments) * Math.PI * 2;
        const x = superPow(Math.sin(a), 2 / exponent) * w;
        const z = forward + superPow(Math.cos(a), 2 / exponent) * d;
        const base = Math.hypot(x, z);
        // Gentle standing folds that deepen toward the hem
        const flute = 1 + 0.018 * skirt * Math.sin(a * 7 + 0.8);
        const k = (cloth[s] / base) * flute;
        const lx = x * k;
        const lz = z * k;
        local.set(
          lx * Math.cos(twist) +
            lz * Math.sin(twist) +
            hemOffset.x * skirt ** 1.5,
          0,
          -lx * Math.sin(twist) +
            lz * Math.cos(twist) +
            hemOffset.z * skirt ** 1.5,
        );
        if (y > 0.27) {
          const side: Side = x > 0 ? "L" : "R";
          const pull =
            smooth(0.35, 0.95, Math.abs(x) / p.shoulderHalf) *
            smooth(0.27, 0.38, y);
          local.addScaledVector(girdle[side], pull);
        }
        local.applyQuaternion(q).add(center);
        loft.set(r, s, local.x, local.y, local.z);
      }
    }
    loft.finish();
  };
};

const createArm = (root: Group, look: Look, side: Side) => {
  const rings = 34;
  const loft = new Loft(rings, 24);
  const map = foldTexture(look.coat, look.coatShade, [
    [0.05, 0.45, 0.3, 0.05],
    [0.15, 0.53, 0.32, -0.04],
    [0.6, 0.48, 0.25, 0.06],
    [0.1, 0.62, 0.22, 0.05],
    [0.5, 0.22, 0.3, -0.06],
    [0.0, 0.93, 1, 0],
  ]);
  addInked(root, loft.geometry, toon(look.coat, { map, rim: 0.55 }), look.ink);
  const cuff = look.cuff ? new Loft(4, 20) : null;
  if (cuff && look.cuff)
    addInked(root, cuff.geometry, toon(look.cuff), look.ink, 0.0026);
  const radii = keyed(look.sleeve);
  const palm = createHand(root, look, side);

  return (arm: ArmPose) => {
    const l1 = arm.shoulder.distanceTo(arm.elbow);
    const l2 = arm.elbow.distanceTo(arm.wrist);
    const total = l1 + l2 - 0.012;
    const cap = 7;
    const frameAt = (distance: number) => {
      const { point, tangent } = limbPoint(
        arm.shoulder,
        arm.elbow,
        arm.wrist,
        0.05,
        distance,
      );
      const a = arm.hinge
        .clone()
        .addScaledVector(tangent, -arm.hinge.dot(tangent))
        .normalize();
      return { point, a, b: tangent.clone().cross(a), tangent };
    };
    for (let r = 0; r < rings; r++) {
      let distance: number;
      let k = 1;
      if (r < cap) {
        // Hemispherical shoulder cap
        const u = r / cap;
        k = Math.sqrt(Math.max(0, 1 - (1 - u) ** 2));
        distance = -(1 - u) * radii(0)[0];
      } else if (r === rings - 1) {
        distance = total - 0.004;
        k = 0.72;
      } else distance = ((r - cap) / (rings - 2 - cap)) * total;
      const [ra, rb] = radii(clamp(distance / total));
      const f = frameAt(distance);
      // Cloth bunches on the inside of a bent elbow
      loft.ellipse(
        r,
        f.point,
        f.a,
        f.b,
        Math.max(0.0005, ra * k),
        Math.max(0.0005, rb * k),
      );
    }
    loft.finish();
    if (cuff) {
      const [ra, rb] = radii(1);
      for (let r = 0; r < 4; r++) {
        const f = frameAt(total - 0.02 + r * 0.011);
        const k = r === 3 ? 0.6 : 0.88;
        cuff.ellipse(r, f.point, f.a, f.b, ra * k, rb * k);
      }
      cuff.finish();
    }
    palm(arm);
  };
};

const createHand = (root: Group, look: Look, side: Side) => {
  const skin = toon(look.skin, { rim: 0.35 });
  const scale = look.handScale;
  const palm = new Loft(9, 16);
  addInked(root, palm.geometry, skin, look.ink, 0.0024);
  // [across, along, lengths, radius, splay]
  const fingers = [
    {
      across: 0.0265,
      along: 0.082,
      length: 0.072,
      radius: 0.0086,
      splay: 0.07,
    },
    {
      across: 0.009,
      along: 0.086,
      length: 0.079,
      radius: 0.0089,
      splay: 0.015,
    },
    {
      across: -0.0085,
      along: 0.083,
      length: 0.073,
      radius: 0.0085,
      splay: -0.04,
    },
    {
      across: -0.025,
      along: 0.076,
      length: 0.058,
      radius: 0.0076,
      splay: -0.1,
    },
  ];
  const digits = [
    ...fingers,
    { across: 0, along: 0, length: 0, radius: 0, splay: 0 },
  ].map(() => {
    const loft = new Loft(13, 10);
    addInked(root, loft.geometry, skin, look.ink, 0.002);
    return loft;
  });

  const digit = (
    loft: Loft,
    base: Vector3,
    direction: Vector3,
    toward: Vector3,
    lengths: readonly number[],
    bends: readonly number[],
    radius: number,
  ) => {
    const axis = direction.clone().cross(toward).normalize();
    const joints = [base.clone()];
    const directions: Vector3[] = [];
    let current = direction.clone();
    lengths.forEach((length, i) => {
      current = current
        .clone()
        .applyQuaternion(new Quaternion().setFromAxisAngle(axis, bends[i]));
      directions.push(current);
      joints.push(joints[i].clone().addScaledVector(current, length));
    });
    const total = lengths.reduce((a, b) => a + b, 0);
    const rings = loft.rings;
    for (let r = 0; r < rings; r++) {
      const tip = r >= rings - 4 ? (r - (rings - 4)) / 3 : 0;
      const body = Math.min(1, r / (rings - 4));
      let distance =
        body * (total - radius * 0.7) +
        radius * 0.7 * Math.sin((tip * Math.PI) / 2);
      let bone = 0;
      while (bone < lengths.length - 1 && distance > lengths[bone]) {
        distance -= lengths[bone];
        bone++;
      }
      const point = joints[bone]
        .clone()
        .addScaledVector(directions[bone], distance);
      const tangent = directions[bone].clone();
      if (distance < lengths[bone] * 0.25 && bone > 0)
        tangent.add(directions[bone - 1]).normalize();
      const b = tangent.clone().cross(axis);
      const taper =
        radius *
        lerp(1, 0.8, body) *
        Math.max(0.03, Math.cos((tip * Math.PI) / 2));
      loft.ellipse(r, point, axis, b, taper, taper);
    }
    loft.finish();
  };

  return (arm: ArmPose) => {
    const along = arm.fingersDir;
    const normal = arm.palm;
    // Thumb side: anatomically mirrored between the hands.
    const across =
      side === "L" ? normal.clone().cross(along) : along.clone().cross(normal);
    const at = (x: number, y: number, z: number) =>
      arm.wrist
        .clone()
        .addScaledVector(across, x * scale)
        .addScaledVector(along, y * scale)
        .addScaledVector(normal, z * scale);
    const [thumb, ...curls] = arm.curls;
    const shape = [
      [-0.03, 0.021, 0.016],
      [-0.012, 0.0225, 0.0165],
      [0.008, 0.026, 0.0165],
      [0.03, 0.032, 0.0165],
      [0.052, 0.0355, 0.015],
      [0.07, 0.036, 0.013],
      [0.082, 0.034, 0.0115],
      [0.089, 0.027, 0.008],
      [0.091, 0.002, 0.001],
    ];
    const b = along.clone().cross(across);
    shape.forEach(([y, w, d], r) => {
      palm.ellipse(r, at(0, y, 0), across, b, w * scale, d * scale);
    });
    palm.finish();
    fingers.forEach((f, i) => {
      const curl = curls[i];
      const direction = along
        .clone()
        .addScaledVector(across, f.splay * (1 - curl * 0.7))
        .normalize();
      const l = f.length * scale;
      digit(
        digits[i],
        at(f.across, f.along - 0.006, 0.001),
        direction,
        normal,
        [l * 0.46, l * 0.3, l * 0.24],
        // Middle joints fold most, fingertips least
        [curl * 1.35, curl * 1.75, curl * 1.05],
        f.radius * scale,
      );
    });
    const spread = lerp(0.85, 0.45, thumb);
    const direction = along
      .clone()
      .multiplyScalar(Math.cos(spread))
      .addScaledVector(across, Math.sin(spread))
      .addScaledVector(normal, 0.25 + 0.55 * thumb)
      .normalize();
    digit(
      digits[4],
      at(0.02, 0.022, 0.004),
      direction,
      across
        .clone()
        .multiplyScalar(-1)
        .addScaledVector(normal, 0.6)
        .normalize(),
      [0.034 * scale, 0.027 * scale, 0.02 * scale],
      [0.1, 0.15 + 0.5 * thumb, 0.15 + 0.4 * thumb],
      0.0105 * scale,
    );
  };
};

const createLeg = (root: Group, look: Look, p: Proportions) => {
  const rings = 36;
  const trousers = new Loft(rings, 28);
  const map = foldTexture(
    look.trousers,
    look.trousersShade,
    [
      [0.55, 0.52, 0.3, 0.04],
      [0.62, 0.57, 0.24, -0.03],
      [0.1, 0.5, 0.25, 0.04],
      [0.58, 0.9, 0.3, 0.03],
      [0.1, 0.93, 0.28, -0.03],
      [0.6, 0.22, 0.25, 0.07],
    ],
    0.75,
  );
  addInked(
    root,
    trousers.geometry,
    toon(look.trousers, { map, rim: 0.5, doubleSided: true }),
    look.ink,
  );
  const radii = keyed(look.leg);
  const shaft = new Loft(6, 16);
  addInked(root, shaft.geometry, toon(look.shoe), look.ink, 0.0026);
  const shoe = new Loft(20, 24);
  const shoePaint = paintedTexture(128);
  shoePaint.context.fillStyle = look.shoe;
  shoePaint.context.fillRect(0, 0, 128, 128);
  shoePaint.context.fillStyle = look.sole;
  shoePaint.context.fillRect(128 * 0.268, 0, 128 * 0.464, 128);
  addInked(
    root,
    shoe.geometry,
    toon(look.shoe, { map: shoePaint.texture, rim: 0.6 }),
    look.ink,
    0.0028,
  );

  const f = p.toe / 0.182;
  // [station along the sole, half width, height, sole rise]
  const last = keyed([
    [-p.heel - 0.014, 0.004, 0.05, 0.022],
    [-p.heel - 0.011, 0.018, 0.064, 0.006],
    [-p.heel, 0.028, 0.078, 0],
    [-0.02, 0.034, 0.096, 0],
    [0.025, 0.035, 0.092, 0],
    [0.06 * f, 0.037, 0.074, 0],
    [p.ball, 0.043, 0.056, 0],
    [p.ball + 0.035 * f, 0.041, 0.047, 0],
    [p.toe - 0.012, 0.031, 0.037, 0.001],
    [p.toe - 0.002, 0.016, 0.028, 0.004],
    [p.toe + 0.002, 0.003, 0.018, 0.01],
  ]);

  return (leg: LegPose) => {
    const l1 = leg.hip.distanceTo(leg.knee);
    const l2 = leg.knee.distanceTo(leg.ankle);
    const total = l1 + l2 - 0.018;
    // Hinge of the knee, from the leg plane; falls back to the foot's axis.
    const foot = new Vector3(-1, 0, 0).applyQuaternion(leg.foot);
    const thigh = leg.knee.clone().sub(leg.hip).normalize();
    const shin = leg.ankle.clone().sub(leg.knee).normalize();
    const hinge = shin.clone().cross(thigh);
    if (hinge.dot(foot) < 0) hinge.negate();
    hinge.addScaledVector(foot, 0.12).normalize();
    const frameAt = (distance: number) => {
      const { point, tangent } = limbPoint(
        leg.hip,
        leg.knee,
        leg.ankle,
        0.055,
        distance,
      );
      const a = hinge
        .clone()
        .addScaledVector(tangent, -hinge.dot(tangent))
        .normalize();
      return { point, a, b: tangent.clone().cross(a) };
    };
    for (let r = 0; r < rings; r++) {
      const end = r === rings - 1;
      const t = Math.min(1, r / (rings - 2));
      const distance = lerp(look.legTop, total, t) - (end ? 0.006 : 0);
      const [ra, rb] = radii(distance / total);
      const frame = frameAt(distance);
      const k = end ? 0.86 : 1;
      trousers.ellipse(r, frame.point, frame.a, frame.b, ra * k, rb * k);
    }
    trousers.finish();

    for (let r = 0; r < 6; r++) {
      const center = leg.ankle.clone().addScaledVector(shin, 0.03 - r * 0.026);
      const a = hinge
        .clone()
        .addScaledVector(shin, -hinge.dot(shin))
        .normalize();
      const up = shin.clone().negate();
      shaft.ellipse(
        r,
        center,
        a,
        up.clone().cross(a),
        0.034 * f ** 0.5,
        0.04 * f ** 0.5,
      );
    }
    shaft.finish();

    const point = new Vector3();
    for (let r = 0; r < 20; r++) {
      const u = r / 19;
      // Denser stations at both rounded ends
      const z = lerp(
        -p.heel - 0.014,
        p.toe + 0.002,
        u - 0.11 * Math.sin(u * Math.PI * 2) * 0.9,
      );
      const [w, height, rise] = last(z);
      const top = Math.max(rise + 0.004, height);
      const mid = (top + rise) / 2;
      const half = (top - rise) / 2;
      const flex = -leg.toeBend * smooth(p.ball - 0.02, p.ball + 0.014, z);
      for (let s = 0; s < 24; s++) {
        const a = (s / 24) * Math.PI * 2;
        const c = Math.cos(a);
        // Flat sole, rounded upper
        const y = mid + half * superPow(c, c < 0 ? 0.35 : 0.9);
        const x = -w * superPow(Math.sin(a), c < 0 ? 0.6 : 0.85);
        const dz = z - p.ball;
        const by = y * Math.cos(flex) - dz * Math.sin(flex);
        const bz = y * Math.sin(flex) + dz * Math.cos(flex);
        point
          .set(
            x,
            (z > p.ball - 0.02 ? by : y) - p.ankle,
            z > p.ball - 0.02 ? bz + p.ball : z,
          )
          .applyQuaternion(leg.foot)
          .add(leg.ankle);
        shoe.set(r, s, point.x, point.y, point.z);
      }
    }
    shoe.finish();
  };
};

const createNeckwear = (root: Group, look: Look) => {
  const neck = new Loft(8, 24);
  addInked(
    root,
    neck.geometry,
    toon(look.skin, { rim: 0.2 }),
    look.ink,
    0.0026,
  );
  const updateNeck = (pose: Pose) => {
    const from = pose.neckBase
      .clone()
      .add(new Vector3(0, -0.04, 0).applyQuaternion(pose.chestQ));
    const to = pose.headJoint
      .clone()
      .add(new Vector3(0, 0.045, 0.004).applyQuaternion(pose.headQ));
    for (let r = 0; r < 8; r++) {
      const t = r / 7;
      const q = pose.chestQ.clone().slerp(pose.headQ, t);
      const x = new Vector3(1, 0, 0).applyQuaternion(q);
      const z = new Vector3(0, 0, 1).applyQuaternion(q);
      const k = look.neck * (1 + 0.12 * (1 - t) ** 2);
      neck.ellipse(r, from.clone().lerp(to, t), z, x, k, k * 0.95);
    }
    neck.finish();
  };

  if (!look.scarf) {
    // Shirt collar standing off the neck, with a gap at the front
    const collar = new Loft(6, 40);
    addInked(
      root,
      collar.geometry,
      toon(look.collar ?? "#f1ead9", { doubleSided: true }),
      look.ink,
      0.0024,
    );
    return (pose: Pose) => {
      updateNeck(pose);
      const q = pose.chestQ;
      const rows = [
        [-0.004, 0.0775],
        [0.012, 0.074],
        [0.03, 0.068],
        [0.032, 0.0635],
        [0.02, 0.0625],
        [-0.022, 0.066],
      ];
      rows.forEach(([y, radius], r) => {
        for (let s = 0; s < 40; s++) {
          const a = (s / 40) * Math.PI * 2;
          const front = Math.max(0, Math.cos(a)) ** 6;
          const v = new Vector3(
            Math.sin(a) * radius,
            y - 0.022 * front - (r < 2 ? 0.018 * front : 0),
            Math.cos(a) * radius + 0.004 + 0.012 * front,
          )
            .applyQuaternion(q)
            .add(pose.neckBase);
          collar.set(r, s, v.x, v.y, v.z);
        }
      });
      collar.finish();
    };
  }

  const { base, stripe } = look.scarf;
  const wool = foldTexture(base, "#7f2529", [
    [0.1, 0.1, 0.5, 0.06],
    [0.4, 0.3, 0.4, -0.05],
    [0.0, 0.5, 0.5, 0.07],
    [0.5, 0.7, 0.45, 0.05],
    [0.2, 0.88, 0.4, -0.05],
  ]);
  const wraps = [0, 1].map(() => {
    const loft = new Loft(45, 16);
    addInked(
      root,
      loft.geometry,
      toon(base, { map: wool, rim: 0.6 }),
      look.ink,
      0.003,
    );
    return loft;
  });
  const tailPaint = paintedTexture(256);
  tailPaint.context.fillStyle = base;
  tailPaint.context.fillRect(0, 0, 256, 256);
  tailPaint.context.fillStyle = stripe;
  for (const y of [28, 46, 64]) tailPaint.context.fillRect(0, y, 256, 8);
  tailPaint.context.fillStyle = "#7f2529";
  for (let x = 0; x < 256; x += 16) tailPaint.context.fillRect(x, 0, 6, 14);
  const tail = new Loft(26, 16);
  addInked(
    root,
    tail.geometry,
    toon(base, { map: tailPaint.texture, rim: 0.5 }),
    look.ink,
    0.003,
  );

  return (pose: Pose) => {
    updateNeck(pose);
    wraps.forEach((loft, k) => {
      const q = pose.chestQ.clone().slerp(pose.headQ, k * 0.22);
      for (let r = 0; r < 45; r++) {
        const a = (r / 44) * Math.PI * 2 + 2.5;
        const front = Math.max(0, Math.cos(a));
        const out = new Vector3(Math.sin(a), 0, Math.cos(a));
        const bulk = 1 + 0.12 * Math.sin(a * 3 + k * 2);
        const center = out
          .clone()
          .multiplyScalar((k ? 0.053 : 0.064) + 0.012 * front)
          .add(
            new Vector3(
              0,
              (k ? 0.03 : -0.004) - 0.026 * front + 0.006 * Math.sin(a * 2 + k),
              0.006,
            ),
          );
        const up = new Vector3(0, 1, 0).addScaledVector(out, -0.35).normalize();
        // T is the direction of travel around the neck; B = T x A
        const tangent = new Vector3(Math.cos(a), 0, -Math.sin(a));
        center.applyQuaternion(q).add(pose.neckBase);
        up.applyQuaternion(q);
        tangent.applyQuaternion(q);
        const axisA = up.addScaledVector(tangent, -up.dot(tangent)).normalize();
        loft.ellipse(
          r,
          center,
          axisA,
          tangent.clone().cross(axisA),
          0.029 * bulk,
          0.024 * bulk,
        );
      }
      loft.finish();
    });
    const links = pose.scarf;
    const across = new Vector3(1, 0, 0).applyQuaternion(pose.chestQ);
    for (let r = 0; r < 26; r++) {
      const t = (r / 25) * (links.length - 1);
      const i = Math.min(links.length - 2, Math.floor(t));
      const u = t - i;
      // Catmull-Rom through the simulated links
      const p0 = links[Math.max(0, i - 1)];
      const p1 = links[i];
      const p2 = links[i + 1];
      const p3 = links[Math.min(links.length - 1, i + 2)];
      const at = (axis: "x" | "y" | "z") =>
        0.5 *
        (2 * p1[axis] +
          (p2[axis] - p0[axis]) * u +
          (2 * p0[axis] - 5 * p1[axis] + 4 * p2[axis] - p3[axis]) * u * u +
          (3 * p1[axis] - p0[axis] - 3 * p2[axis] + p3[axis]) * u * u * u);
      const center = new Vector3(at("x"), at("y"), at("z"));
      const tangent = p2.clone().sub(p1).normalize();
      const a = across
        .clone()
        .addScaledVector(tangent, -across.dot(tangent))
        .normalize();
      const end = r === 0 || r === 25;
      const width = lerp(0.026, 0.038, r / 25) * (end ? 0.9 : 1);
      loft4(
        tail,
        r,
        center,
        a,
        tangent.clone().cross(a),
        width,
        end ? 0.002 : 0.009,
      );
    }
    tail.finish();
  };
};

/** Flattened ribbon cross-section. */
const loft4 = (
  loft: Loft,
  ring: number,
  center: Vector3,
  a: Vector3,
  b: Vector3,
  width: number,
  depth: number,
) => {
  for (let s = 0; s < loft.segments; s++) {
    const angle = (s / loft.segments) * Math.PI * 2;
    const ca = superPow(Math.cos(angle), 0.6) * width;
    const cb = superPow(Math.sin(angle), 0.6) * depth;
    loft.set(
      ring,
      s,
      center.x + a.x * ca + b.x * cb,
      center.y + a.y * ca + b.y * cb,
      center.z + a.z * ca + b.z * cb,
    );
  }
};

/** Builds a drawable character. `update` accepts any solved pose. */
export const createFigure = (look: Look, proportions: Proportions) => {
  const root = new Group();
  const torso = createTorso(root, look, proportions);
  const legs = SIDES.map(() => createLeg(root, look, proportions));
  const arms = SIDES.map((side) => createArm(root, look, side));
  const neckwear = createNeckwear(root, look);
  const head = createHead(look);
  root.add(head.root);

  let catalogue: Group | null = null;
  if (look.catalogue) {
    catalogue = new Group();
    const { context: ctx, texture } = paintedTexture(256);
    ctx.fillStyle = "#c8553d";
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = "#f3dfb8";
    ctx.fillRect(28, 28, 200, 128);
    ctx.fillStyle = "#3f7f86";
    ctx.fillRect(28, 104, 200, 52);
    ctx.fillStyle = "#e39a4b";
    ctx.beginPath();
    ctx.arc(150, 100, 26, 0, 7);
    ctx.fill();
    ctx.fillStyle = "#f3dfb8";
    ctx.fillRect(28, 178, 150, 14);
    ctx.fillRect(28, 204, 96, 10);
    addInked(
      catalogue,
      new BoxGeometry(0.145, 0.2, 0.012),
      toon("#c8553d", { map: texture }),
      look.ink,
      0.0026,
    );
    root.add(catalogue);
  }

  return {
    root,
    update: (pose: Pose) => {
      torso(pose);
      SIDES.forEach((side, i) => {
        legs[i](pose.legs[side]);
        arms[i](pose.arms[side]);
      });
      neckwear(pose);
      head.update(pose);
      if (catalogue) {
        // Pinched between thumb and palm of the left hand
        const arm = pose.arms.L;
        const up = arm.palm.clone().cross(arm.fingersDir).normalize();
        const face = arm.palm.clone().negate();
        const right = up.clone().cross(face).normalize();
        catalogue.quaternion.setFromRotationMatrix(
          new Matrix4().makeBasis(right, up, face),
        );
        catalogue.position
          .copy(arm.wrist)
          .addScaledVector(arm.fingersDir, 0.1)
          .addScaledVector(arm.palm, 0.026)
          .addScaledVector(up, 0.035);
      }
    },
  };
};
export type Figure = ReturnType<typeof createFigure>;
