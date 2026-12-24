import { Euler, Quaternion, Vector3 } from "three";
import {
  clamp,
  DEG,
  drift,
  keyed,
  lerp,
  smoothChannel,
  splineC2,
  type Key,
} from "./curves";
import { solveTwoBone } from "./ik";
import { footAt, footQuaternion, gaitKeys } from "./locomotion";
import {
  SIDES,
  sideSign,
  type ArmPose,
  type LegPose,
  type Performance,
  type Pose,
  type Side,
} from "./types";

const quat = (yaw: number, pitch: number, roll: number) =>
  new Quaternion().setFromEuler(
    new Euler(pitch * DEG, yaw * DEG, roll * DEG, "YXZ"),
  );

const headingOf = (yaw: number) =>
  new Vector3(Math.sin(yaw * DEG), 0, Math.cos(yaw * DEG));

/** Damped follower driven by its anchor's acceleration (follow-through). */
const followThrough = (
  anchors: Vector3[],
  stiffness: number,
  damping: number,
  drag: number,
  limit: number,
) => {
  const offset = new Vector3();
  const velocity = new Vector3();
  const sub = 4;
  const h = 1 / 30 / sub;
  return anchors.map((_, i) => {
    const prev = anchors[Math.max(0, i - 1)];
    const next = anchors[Math.min(anchors.length - 1, i + 1)];
    const v = next.clone().sub(prev).multiplyScalar(15);
    const a =
      i === 0 || i === anchors.length - 1
        ? new Vector3()
        : next.clone().add(prev).addScaledVector(anchors[i], -2);
    a.multiplyScalar(900);
    for (let s = 0; s < sub; s++) {
      velocity
        .addScaledVector(a, -h)
        .addScaledVector(offset, -stiffness * h)
        .addScaledVector(velocity, -damping * h)
        .addScaledVector(v, -drag * h);
      offset.addScaledVector(velocity, h);
    }
    if (offset.length() > limit) offset.setLength(limit);
    return offset.clone();
  });
};

const lagAngle = (angles: number[], stiffness: number, damping: number) => {
  let value = angles[0];
  let velocity = 0;
  const h = 1 / 120;
  return angles.map((target) => {
    for (let s = 0; s < 4; s++) {
      velocity += ((target - value) * stiffness - velocity * damping) * h;
      value += velocity * h;
    }
    return value - target;
  });
};

const mergeKeys = (auto: Key[], authored: readonly Key[]) =>
  [...auto, ...authored].sort((a, b) => a[0] - b[0]);

/** Solves the whole performance once; every frame is then a lookup. */
export const bakePerformance = (perf: Performance): Pose[] => {
  const p = perf.proportions;
  const frames = Array.from({ length: perf.duration }, (_, i) => i);
  const gait = gaitKeys(perf.steps);
  const path = splineC2(mergeKeys(gait.path, perf.weight));
  const gaitHeight = splineC2(gait.height);
  const crouch = keyed(perf.crouch);
  const pelvisYaw = keyed(perf.pelvisYaw);
  const chestYaw = keyed(perf.chestYaw);
  const chestLean = keyed(perf.chestLean);
  const head = keyed(perf.head);
  const gaze = keyed(perf.gaze);
  const face = keyed(perf.face);

  const feet = frames.map((f) => ({
    L: footAt(perf.steps, "L", f, p),
    R: footAt(perf.steps, "R", f, p),
  }));

  // --- Horizontal pelvis path and leg loading -----------------------------
  const ground = frames.map((f) => path(f));
  const rawLoad = frames.map((_, i) => {
    const near = (side: Side) => {
      const foot = feet[i][side];
      const dx = foot.ankle.x - ground[i][0];
      const dz = foot.ankle.z - ground[i][1];
      return (foot.planted ? 1 : 0.02) * Math.exp(-(dx * dx + dz * dz) / 0.012);
    };
    const l = near("L") + 1e-6;
    const r = near("R") + 1e-6;
    return l / (l + r);
  });
  const load = smoothChannel(rawLoad, 2.4);

  // How far the left foot leads the right one, along the body heading.
  const lead = smoothChannel(
    frames.map((f, i) => {
      const forward = headingOf(pelvisYaw(f)[0]);
      return feet[i].L.ankle.clone().sub(feet[i].R.ankle).dot(forward) / 0.6;
    }),
    1.6,
  );

  // --- Pelvis orientation --------------------------------------------------
  const pelvisQ = frames.map((f, i) =>
    quat(
      pelvisYaw(f)[0] - 6.5 * lead[i],
      2 + 1.2 * Math.abs(lead[i]),
      (load[i] - 0.5) * 7,
    ),
  );

  // --- Pelvis height: authored rhythm, limited by what the legs can reach --
  const maxLeg = (p.thigh + p.shin) * 0.9975;
  const stand = p.ankle + (p.thigh + p.shin) * 1.001;
  const reachLimit = (i: number) => {
    let limit = Infinity;
    for (const side of SIDES) {
      const hip = new Vector3(sideSign(side) * p.hipHalf, 0, 0).applyQuaternion(
        pelvisQ[i],
      );
      const ankle = feet[i][side].ankle;
      const dx = ground[i][0] + hip.x - ankle.x;
      const dz = ground[i][1] + hip.z - ankle.z;
      const vertical = Math.sqrt(
        Math.max(0.01, maxLeg * maxLeg - dx * dx - dz * dz),
      );
      limit = Math.min(limit, ankle.y + vertical - hip.y);
    }
    return limit;
  };
  const wantedHeight = frames.map((f, i) =>
    Math.min(stand + gaitHeight(f)[0] + crouch(f)[0], reachLimit(i)),
  );
  // Any remaining over-reach is absorbed gradually, never as a sudden drop.
  let height = smoothChannel(wantedHeight, 1.5);
  for (let pass = 0; pass < 6; pass++) {
    const excess = height.map((y, i) => Math.max(0, y - reachLimit(i)));
    const eased = smoothChannel(excess, 2.2);
    height = height.map((y, i) => y - eased[i] * 1.6);
  }
  const pelvis = frames.map(
    (_, i) => new Vector3(ground[i][0], height[i], ground[i][1]),
  );

  // --- Spine: the chest counter-rotates and lags the pelvis ----------------
  const counter = smoothChannel(lead, 2);
  const chestQ = frames.map((f, i) => {
    const [pitch, roll] = chestLean(f);
    const lagged = counter[Math.max(0, i - 1)];
    return quat(
      chestYaw(f)[0] + 6 * lagged + 0.5 * drift(f, perf.seed),
      pitch + 0.5 * drift(f, perf.seed + 3),
      roll - (load[i] - 0.5) * 4,
    );
  });

  const headQ = frames.map((f, i) => {
    const [yaw, pitch, roll] = head(f);
    return quat(
      yaw + 1.2 * drift(f, perf.seed + 5) + 0.8 * counter[i],
      pitch + 0.9 * drift(f, perf.seed + 7),
      roll + 0.6 * drift(f, perf.seed + 9),
    );
  });

  const spine = frames.map((_, i) => {
    const spineQ = pelvisQ[i].clone().slerp(chestQ[i], 0.5);
    const waist = new Vector3(0, p.spine[0], 0)
      .applyQuaternion(pelvisQ[i])
      .add(pelvis[i]);
    const chest = new Vector3(0, p.spine[1], 0.004)
      .applyQuaternion(spineQ)
      .add(waist);
    const neckBase = new Vector3(0, p.spine[2], -0.012)
      .applyQuaternion(chestQ[i])
      .add(chest);
    const neckQ = chestQ[i].clone().slerp(headQ[i], 0.5);
    const headJoint = new Vector3(0, p.neck, 0.022)
      .applyQuaternion(neckQ)
      .add(neckBase);
    const headCenter = new Vector3(0, 0.062, 0.022)
      .applyQuaternion(headQ[i])
      .add(headJoint);
    return { spineQ, waist, chest, neckBase, headJoint, headCenter };
  });

  // --- Legs ----------------------------------------------------------------
  const solveLeg = (i: number, side: Side): LegPose => {
    const s = sideSign(side);
    const foot = feet[i][side];
    const hip = new Vector3(s * p.hipHalf, 0, 0)
      .applyQuaternion(pelvisQ[i])
      .add(pelvis[i]);
    const body = headingOf(pelvisYaw(i)[0]);
    const toes = new Vector3(Math.sin(foot.yaw), 0, Math.cos(foot.yaw));
    const pole = body.add(toes.multiplyScalar(1.3)).normalize();
    const ik = solveTwoBone(hip, foot.ankle, p.thigh, p.shin, pole);
    return {
      hip,
      knee: ik.joint,
      ankle: foot.ankle.clone(),
      foot: footQuaternion(foot.yaw, foot.pitch),
      footPitch: foot.pitch,
      toeBend: foot.toeBend,
      planted: foot.planted,
    };
  };

  // --- Arms: walking swing (FK) blended into authored hand paths, then IK --
  const swingPhase = {
    L: smoothChannel(
      lead.map((v) => -v),
      1.8,
    ),
    R: smoothChannel(lead, 1.8),
  };
  const armLength = p.upperArm + p.foreArm;
  const solveArms = (side: Side) => {
    const s = sideSign(side);
    const track = perf.arms[side];
    const hand = keyed(track.hand);
    const elbow = keyed(track.elbow);
    const palm = keyed(track.palm);
    const fingers = keyed(track.fingers);
    const swing = keyed(track.swing);
    const aim = track.aim ? keyed(track.aim) : null;
    const at = (channel: number[], i: number) => channel[Math.max(0, i)];

    const raw = frames.map((f, i) => {
      const chestSpace = (v: readonly number[]) =>
        new Vector3(v[0] * s, v[1], v[2]).applyQuaternion(chestQ[i]);
      // Upper arm lags the leg by a frame, the forearm by three more.
      const shoulderSwing =
        (at(swingPhase[side], i - 1) * 25 + 3) * track.swingGain * DEG;
      const flex =
        (17 +
          Math.max(0, at(swingPhase[side], i - 4)) * 20 * track.swingGain +
          at(swingPhase[side], i - 4) * 4) *
        DEG;
      const fk = [
        0.13 * p.upperArm + 0.1 * p.foreArm,
        -Math.cos(shoulderSwing) * p.upperArm -
          Math.cos(shoulderSwing + flex) * p.foreArm,
        Math.sin(shoulderSwing) * p.upperArm +
          Math.sin(shoulderSwing + flex) * p.foreArm,
      ];
      const w = swing(f)[0];
      const authored = hand(f).map((v) => v * armLength);
      const local = fk.map((v, k) => lerp(authored[k], v, w));

      // The shoulder girdle follows the arm: it rises past ~40 degrees.
      const raise = clamp((local[1] / armLength + 0.7) / 1.1);
      const forward = clamp(local[2] / armLength, -0.6, 1);
      const shoulder = new Vector3(
        s * (p.shoulderHalf - 0.012 * raise),
        p.shoulderUp + 0.034 * raise,
        -0.014 + 0.024 * forward,
      )
        .applyQuaternion(chestQ[i])
        .add(spine[i].chest);
      const target = chestSpace(local).add(shoulder);
      // Hands travel around the hips and coat, never through them.
      const hips = target
        .clone()
        .sub(pelvis[i])
        .applyQuaternion(pelvisQ[i].clone().invert());
      const inside = 1 - (hips.z / (p.hipHalf * 2.5)) ** 2;
      if (inside > 0 && hips.y < 0.16) {
        const clear = p.hipHalf * 2.72 * inside ** 0.75;
        const short = clear - hips.x * s;
        if (short > 0) {
          const near = clamp((0.16 - hips.y) / 0.1);
          target.add(
            new Vector3(s * short * near, 0, 0).applyQuaternion(pelvisQ[i]),
          );
        }
      }
      const ik = solveTwoBone(
        shoulder,
        target,
        p.upperArm,
        p.foreArm,
        chestSpace(elbow(f)),
      );
      return {
        shoulder,
        elbow: ik.joint,
        wrist: ik.end,
        hinge: ik.hinge,
        fore: ik.end.clone().sub(ik.joint).normalize(),
        palm: chestSpace(palm(f)),
        aim: aim ? new Vector3().fromArray(aim(f)) : null,
        curls: fingers(f),
        w,
      };
    });

    // Loose wrists drag behind the forearm and settle after it stops.
    const lagged = raw[0].fore.clone();
    const velocity = new Vector3();
    return raw.map((arm): ArmPose => {
      for (let k = 0; k < 4; k++) {
        velocity
          .addScaledVector(arm.fore.clone().sub(lagged), 260 / 120)
          .multiplyScalar(1 - 22 / 120);
        lagged.addScaledVector(velocity, 1 / 120);
      }
      const drag = lagged.clone().sub(arm.fore).clampLength(0, 0.4);
      const fingersDir = arm.fore.clone().addScaledVector(drag, 0.85);
      // Relaxed hands flex slightly toward the palm.
      fingersDir
        .addScaledVector(arm.palm, 0.1 * (1 - arm.curls[2]))
        .normalize();
      let wanted = arm.palm;
      if (arm.aim) {
        // Roll the forearm so the thumb side of the fist points along `aim`.
        const across = arm.aim
          .clone()
          .addScaledVector(fingersDir, -arm.aim.dot(fingersDir))
          .normalize();
        wanted =
          side === "L"
            ? fingersDir.clone().cross(across)
            : across.cross(fingersDir);
      }
      const palmDir = wanted
        .clone()
        .addScaledVector(fingersDir, -wanted.dot(fingersDir))
        .normalize();
      return {
        shoulder: arm.shoulder,
        elbow: arm.elbow,
        wrist: arm.wrist,
        hinge: arm.hinge,
        fingersDir,
        palm: palmDir,
        curls: arm.curls,
      };
    });
  };
  const arms = { L: solveArms("L"), R: solveArms("R") };

  // --- Follow-through ------------------------------------------------------
  const hem = followThrough(
    pelvis.map((v) => new Vector3(v.x, v.y * 0.4, v.z)),
    90,
    9,
    1.6,
    0.05,
  );
  const hemTwist = lagAngle(
    frames.map((f) => pelvisYaw(f)[0] * DEG),
    90,
    11,
  );
  const hair = followThrough(
    spine.map((s) => s.headCenter),
    170,
    11,
    1.4,
    0.022,
  );
  const hairTwist = lagAngle(
    frames.map((f) => head(f)[0] * DEG),
    230,
    17,
  );

  // Scarf tail: a verlet chain hanging down the chest, kept off the body.
  const links = 7;
  const linkLength = 0.043;
  const rootOf = (i: number) =>
    new Vector3(0.045, 0.165, 0.088)
      .applyQuaternion(chestQ[i])
      .add(spine[i].chest);
  let chain = Array.from({ length: links }, (_, k) =>
    rootOf(0).add(new Vector3(0, -k * linkLength, 0)),
  );
  let before = chain.map((v) => v.clone());
  const stepScarf = (i: number) => {
    const root = rootOf(i);
    const inverse = chestQ[i].clone().invert();
    const next = chain.map((v, k) =>
      k === 0
        ? root.clone()
        : v
            .clone()
            .addScaledVector(v.clone().sub(before[k]), 0.86)
            .add(new Vector3(0, -0.0085, 0)),
    );
    for (let pass = 0; pass < 14; pass++) {
      next[0].copy(root);
      for (let k = 1; k < links; k++) {
        const d = next[k].clone().sub(next[k - 1]);
        const error = d.length() - linkLength;
        d.normalize();
        if (k === 1) next[k].addScaledVector(d, -error);
        else {
          next[k].addScaledVector(d, -error / 2);
          next[k - 1].addScaledVector(d, error / 2);
        }
      }
      for (let k = 1; k < links; k++) {
        // Collide with an ellipsoidal rib cage in chest space.
        const local = next[k]
          .clone()
          .sub(spine[i].chest)
          .applyQuaternion(inverse);
        const depth = 0.128 - 0.12 * Math.max(0, local.y - 0.08);
        const front =
          depth * Math.sqrt(Math.max(0.1, 1 - (local.x / 0.2) ** 2));
        if (local.z < front) local.z = front;
        local.x = clamp(local.x, -0.05, 0.11);
        next[k].copy(local.applyQuaternion(chestQ[i]).add(spine[i].chest));
      }
    }
    before = chain;
    chain = next;
  };
  for (let warm = 0; warm < 60; warm++) stepScarf(0);

  return frames.map((f, i) => {
    stepScarf(i);
    const [brow, smile, mouth] = face(f);
    const [gx, gy] = gaze(f);
    const blink = perf.blinks.reduce((most, at) => {
      const d = f - at;
      // Lids close in two frames and reopen in four.
      return Math.max(most, d < 0 ? clamp(1 + d / 2.5) : clamp(1 - d / 4.5));
    }, 0);
    return {
      pelvis: pelvis[i],
      pelvisQ: pelvisQ[i],
      ...spine[i],
      chestQ: chestQ[i],
      headQ: headQ[i],
      legs: { L: solveLeg(i, "L"), R: solveLeg(i, "R") },
      arms: { L: arms.L[i], R: arms.R[i] },
      load: load[i],
      breath: Math.sin((f / 108) * Math.PI * 2 + perf.seed),
      gaze: [gx, gy],
      blink,
      brow,
      smile,
      mouth,
      hem: { offset: hem[i], twist: hemTwist[i] },
      hair: { offset: hair[i], twist: hairTwist[i] },
      scarf: chain.map((v) => v.clone()),
    };
  });
};
