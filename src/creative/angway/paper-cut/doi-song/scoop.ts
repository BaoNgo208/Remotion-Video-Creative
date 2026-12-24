import {
  CylinderGeometry,
  Group,
  IcosahedronGeometry,
  CircleGeometry,
} from "three";
import { addInked, toon } from "../../../../characters/human";

const INK = "#2c1c29";

/** Where ice leaves the scoop, in prop space. */
export const MOUTH = 0.21;

/** An ice scoop: handle through the fist, round open cup beyond the thumb. */
export const createScoop = () => {
  const root = new Group();
  const steel = toon("#c3ced9", { doubleSided: true });
  const handle = new CylinderGeometry(0.012, 0.012, 0.13, 14);
  handle.rotateZ(Math.PI / 2);
  handle.translate(0.02, 0, 0);
  addInked(root, handle, toon("#8a5d41"), INK, 0.0022);
  const cup = new CylinderGeometry(0.052, 0.038, 0.12, 20, 1, true);
  cup.rotateZ(-Math.PI / 2);
  cup.translate(0.14, 0, 0);
  addInked(root, cup, steel, INK, 0);
  const back = new CircleGeometry(0.038, 20);
  back.rotateY(Math.PI / 2);
  back.translate(0.08, 0, 0);
  addInked(root, back, steel, INK, 0);

  const ice = new Group();
  const cube = toon("#f4fbfd");
  [
    [0.17, 0, 0],
    [0.19, 0.022, 0.012],
    [0.19, -0.018, -0.016],
    [0.21, 0.004, -0.004],
    [0.2, -0.006, 0.024],
  ].forEach(([x, y, z], i) => {
    const lump = new IcosahedronGeometry(0.026, 0);
    lump.rotateX(i);
    lump.rotateY(i * 2);
    lump.translate(x, y, z);
    addInked(ice, lump, cube, "#7fa7ba", 0);
  });
  root.add(ice);
  return { root, ice };
};
