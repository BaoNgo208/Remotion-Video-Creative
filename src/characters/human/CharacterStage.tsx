import React, { useLayoutEffect, useMemo, useRef } from "react";
import {
  AmbientLight,
  DirectionalLight,
  Group,
  HemisphereLight,
  Matrix4,
  MeshBasicMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from "three";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { projector, type StageCamera } from "./camera";
import { createFigure, type Figure } from "./figure";
import { gripMatrix, wornMatrix, type HeldProp, type WornProp } from "./grip";
import type { Look } from "./look";
import { INK_LAYER } from "./materials";
import type { Pose, Proportions } from "./types";

export type StageCharacter = {
  look: Look;
  proportions: Proportions;
  pose: Pose;
  /** Props in this character's hands. The list is fixed like the cast. */
  held?: readonly HeldProp[];
  /** Hats and other things fixed to the head or chest. */
  worn?: readonly WornProp[];
};

type Stage = {
  renderer: WebGLRenderer;
  scene: Scene;
  camera: PerspectiveCamera;
  figures: Figure[];
  cast: Group;
  silhouette: MeshBasicMaterial;
};

const LIGHT = new Vector3(0.1, 1.1, 1.25).normalize();

const createStage = (
  looks: readonly Look[],
  sizes: readonly Proportions[],
  props: readonly (HeldProp | WornProp)[],
): Stage => {
  const renderer = new WebGLRenderer({
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const scene = new Scene();
  const cast = new Group();
  cast.matrixAutoUpdate = false;
  scene.add(cast);
  const figures = looks.map((look, i) => createFigure(look, sizes[i]));
  figures.forEach((f) => cast.add(f.root));
  props.forEach(({ object }) => {
    object.matrixAutoUpdate = false;
    cast.add(object);
  });

  scene.add(new AmbientLight("#9d8fb8", 1.15));
  scene.add(new HemisphereLight("#ffe7c4", "#7a5a5c", 0.75));
  const key = new DirectionalLight("#ffe9c9", 2.15);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.0012;
  key.shadow.normalBias = 0.012;
  key.shadow.radius = 1.6;
  Object.assign(key.shadow.camera, {
    left: -1.5,
    right: 1.5,
    top: 1.5,
    bottom: -1.5,
    near: 0.5,
    far: 9,
  });
  scene.add(key, key.target);
  scene.userData.key = key;
  return {
    renderer,
    scene,
    camera: new PerspectiveCamera(),
    figures,
    cast,
    silhouette: new MeshBasicMaterial({ color: "#000000" }),
  };
};

/**
 * Draws rigged characters as inked cel art on a transparent layer, with a cast
 * shadow and a polished-floor reflection that always meet the soles.
 */
export const CharacterStage: React.FC<{
  characters: readonly StageCharacter[];
  camera: StageCamera;
  shadowOpacity?: number;
  reflectionOpacity?: number;
}> = ({
  characters,
  camera,
  shadowOpacity = 0.42,
  reflectionOpacity = 0.2,
}) => {
  const { width, height } = useVideoConfig();
  const main = useRef<HTMLCanvasElement>(null);
  const shadow = useRef<HTMLCanvasElement>(null);
  const mirror = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<Stage | null>(null);
  const ratio =
    typeof window === "undefined" ? 1 : Math.max(1, window.devicePixelRatio);
  const w = Math.round(width * ratio);
  const h = Math.round(height * ratio);

  // Videos mount one stage per shot: release each WebGL context with its shot.
  useLayoutEffect(
    () => () => {
      const stage = stageRef.current;
      stageRef.current = null;
      stage?.renderer.dispose();
      stage?.renderer.forceContextLoss();
    },
    [],
  );

  useLayoutEffect(() => {
    if (!stageRef.current) {
      stageRef.current = createStage(
        characters.map((c) => c.look),
        characters.map((c) => c.proportions),
        characters.flatMap((c) => [...(c.held ?? []), ...(c.worn ?? [])]),
      );
    }
    const {
      renderer,
      scene,
      camera: lens,
      figures,
      cast,
      silhouette,
    } = stageRef.current;
    renderer.setPixelRatio(1);
    if (renderer.domElement.width !== w || renderer.domElement.height !== h) {
      renderer.setSize(w, h, false);
    }
    const near = 0.5;
    const k = near / camera.distance;
    const { top } = projector(camera, width, height);
    lens.position.set(camera.x, camera.y, camera.distance);
    lens.updateMatrixWorld();
    lens.projectionMatrix.makePerspective(
      (-camera.field / 2) * k,
      (camera.field / 2) * k,
      (top - camera.y) * k,
      (camera.floor - camera.y) * k,
      near,
      30,
    );
    lens.projectionMatrixInverse.copy(lens.projectionMatrix).invert();

    characters.forEach((c, i) => {
      figures[i].update(c.pose);
      c.held?.forEach(({ side, grip, object }) => {
        object.matrix.copy(
          gripMatrix(c.pose.arms[side], side, grip, c.look.handScale),
        );
        object.matrixWorldNeedsUpdate = true;
      });
      c.worn?.forEach(({ anchor, object }) => {
        object.matrix.copy(wornMatrix(c.pose, anchor));
        object.matrixWorldNeedsUpdate = true;
      });
    });
    const key = scene.userData.key as DirectionalLight;
    key.target.position.set(camera.x, 0.9, 0);
    key.position.copy(key.target.position).addScaledVector(LIGHT, 4.5);

    const draw = (target: HTMLCanvasElement | null) => {
      renderer.clear();
      renderer.render(scene, lens);
      const ctx = target?.getContext("2d");
      ctx?.clearRect(0, 0, w, h);
      ctx?.drawImage(renderer.domElement, 0, 0);
    };

    // 1. Full colour with ink
    lens.layers.enable(INK_LAYER);
    cast.matrix.identity();
    cast.matrixWorldNeedsUpdate = true;
    renderer.shadowMap.needsUpdate = true;
    draw(main.current);

    // 2. Reflection in the floor (Y mirrored)
    lens.layers.disable(INK_LAYER);
    cast.matrix.makeScale(1, -1, 1);
    cast.matrixWorldNeedsUpdate = true;
    draw(mirror.current);

    // 3. Planar shadow, projected along the gallery light
    scene.overrideMaterial = silhouette;
    const l = new Vector3(-0.3, 1.5, 0.75);
    cast.matrix.copy(
      new Matrix4().set(
        1,
        -l.x / l.y,
        0,
        0,
        0,
        0.0001,
        0,
        0.001,
        0,
        -l.z / l.y,
        1,
        0,
        0,
        0,
        0,
        1,
      ),
    );
    cast.matrixWorldNeedsUpdate = true;
    draw(shadow.current);
    scene.overrideMaterial = null;
  });

  const fill = useMemo<React.CSSProperties>(
    () => ({ position: "absolute", width: "100%", height: "100%" }),
    [],
  );
  return (
    <AbsoluteFill>
      <canvas
        ref={mirror}
        width={w}
        height={h}
        style={{ ...fill, opacity: reflectionOpacity, filter: "blur(1.5px)" }}
      />
      <canvas
        ref={shadow}
        width={w}
        height={h}
        style={{ ...fill, opacity: shadowOpacity, filter: "blur(5px)" }}
      />
      <canvas ref={main} width={w} height={h} style={fill} />
    </AbsoluteFill>
  );
};
