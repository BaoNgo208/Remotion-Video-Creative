import {
  BufferAttribute,
  BufferGeometry,
  DynamicDrawUsage,
  Vector3,
} from "three";
import { clamp } from "./curves";

/**
 * A tube of `rings` cross-sections with `segments` points each. Rewriting the
 * rings from the solved skeleton every frame gives continuous limbs: there are
 * no separate pieces that could come apart at a joint.
 *
 * Winding: ring direction x length direction must point outward.
 */
export class Loft {
  readonly geometry = new BufferGeometry();
  readonly position: Float32Array;
  readonly normal: Float32Array;
  readonly uv: Float32Array;
  readonly stride: number;

  constructor(
    readonly rings: number,
    readonly segments: number,
  ) {
    this.stride = segments + 1;
    const count = rings * this.stride;
    this.position = new Float32Array(count * 3);
    this.normal = new Float32Array(count * 3);
    this.uv = new Float32Array(count * 2);
    const index: number[] = [];
    for (let r = 0; r < rings; r++) {
      for (let s = 0; s <= segments; s++) {
        const k = (r * this.stride + s) * 2;
        this.uv[k] = s / segments;
        this.uv[k + 1] = r / (rings - 1);
        if (r < rings - 1 && s < segments) {
          const a = r * this.stride + s;
          const b = a + 1;
          const c = a + this.stride;
          const d = c + 1;
          index.push(a, b, c, b, d, c);
        }
      }
    }
    this.geometry.setIndex(index);
    this.geometry.setAttribute(
      "position",
      new BufferAttribute(this.position, 3).setUsage(DynamicDrawUsage),
    );
    this.geometry.setAttribute(
      "normal",
      new BufferAttribute(this.normal, 3).setUsage(DynamicDrawUsage),
    );
    this.geometry.setAttribute("uv", new BufferAttribute(this.uv, 2));
  }

  set(ring: number, segment: number, x: number, y: number, z: number) {
    const k = (ring * this.stride + segment) * 3;
    this.position[k] = x;
    this.position[k + 1] = y;
    this.position[k + 2] = z;
    if (segment === 0) this.set(ring, this.segments, x, y, z);
  }

  /** Elliptical ring around `center` in the plane of the two unit axes. */
  ellipse(
    ring: number,
    center: Vector3,
    axisA: Vector3,
    axisB: Vector3,
    a: number,
    b: number,
  ) {
    for (let s = 0; s < this.segments; s++) {
      const angle = (s / this.segments) * Math.PI * 2;
      const ca = Math.cos(angle) * a;
      const cb = Math.sin(angle) * b;
      this.set(
        ring,
        s,
        center.x + axisA.x * ca + axisB.x * cb,
        center.y + axisA.y * ca + axisB.y * cb,
        center.z + axisA.z * ca + axisB.z * cb,
      );
    }
  }

  finish() {
    const { position: p, normal: n, rings, segments, stride } = this;
    const at = (r: number, s: number) =>
      (clamp(r, 0, rings - 1) * stride + ((s + segments) % segments)) * 3;
    for (let r = 0; r < rings; r++) {
      for (let s = 0; s <= segments; s++) {
        // Collapsed end rings borrow the ring direction of their neighbour.
        const rs = r === 0 ? 1 : r === rings - 1 ? rings - 2 : r;
        const a = at(rs, s + 1);
        const b = at(rs, s - 1);
        const c = at(r + 1, s);
        const d = at(r - 1, s);
        const ux = p[a] - p[b];
        const uy = p[a + 1] - p[b + 1];
        const uz = p[a + 2] - p[b + 2];
        const vx = p[c] - p[d];
        const vy = p[c + 1] - p[d + 1];
        const vz = p[c + 2] - p[d + 2];
        const nx = uy * vz - uz * vy;
        const ny = uz * vx - ux * vz;
        const nz = ux * vy - uy * vx;
        const l = Math.hypot(nx, ny, nz) || 1;
        const k = (r * stride + s) * 3;
        n[k] = nx / l;
        n[k + 1] = ny / l;
        n[k + 2] = nz / l;
      }
    }
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.normal.needsUpdate = true;
  }
}

/** Centreline of a two-bone limb with a rounded joint. */
export const limbPoint = (
  a: Vector3,
  b: Vector3,
  c: Vector3,
  bend: number,
  distance: number,
) => {
  const l1 = a.distanceTo(b);
  const l2 = b.distanceTo(c);
  const d1 = b.clone().sub(a).normalize();
  const d2 = c.clone().sub(b).normalize();
  if (distance <= l1 - bend) {
    return { point: a.clone().addScaledVector(d1, distance), tangent: d1 };
  }
  if (distance >= l1 + bend) {
    return {
      point: b.clone().addScaledVector(d2, Math.min(distance - l1, l2 + 0.2)),
      tangent: d2,
    };
  }
  const u = (distance - l1 + bend) / (2 * bend);
  const p0 = b.clone().addScaledVector(d1, -bend);
  const p2 = b.clone().addScaledVector(d2, bend);
  const point = p0
    .multiplyScalar((1 - u) ** 2)
    .addScaledVector(b, 2 * u * (1 - u))
    .addScaledVector(p2, u * u);
  return {
    point,
    tangent: d1
      .multiplyScalar(1 - u)
      .addScaledVector(d2, u)
      .normalize(),
  };
};

export const superPow = (v: number, e: number) =>
  Math.sign(v) * Math.abs(v) ** e;
