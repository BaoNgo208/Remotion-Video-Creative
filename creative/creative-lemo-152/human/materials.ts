import {
  BackSide,
  CanvasTexture,
  Color,
  DataTexture,
  DoubleSide,
  FrontSide,
  LinearFilter,
  Mesh,
  MeshToonMaterial,
  RedFormat,
  ShaderMaterial,
  SRGBColorSpace,
  type BufferGeometry,
  type Object3D,
  type Texture,
} from "three";

/** Three painted tones with slightly soft edges, like gouache cel shading. */
let ramp: DataTexture | null = null;
const toneRamp = () => {
  if (ramp) return ramp;
  const n = 128;
  const data = new Uint8Array(n);
  const edge = (x: number, at: number, w: number) => {
    const u = Math.min(1, Math.max(0, (x - at + w) / (2 * w)));
    return u * u * (3 - 2 * u);
  };
  for (let i = 0; i < n; i++) {
    const x = i / (n - 1);
    data[i] = 255 * (0.62 * edge(x, 0.55, 0.025) + 0.38 * edge(x, 0.8, 0.04));
  }
  ramp = new DataTexture(data, n, 1, RedFormat);
  ramp.minFilter = LinearFilter;
  ramp.magFilter = LinearFilter;
  ramp.needsUpdate = true;
  return ramp;
};

export const toon = (
  color: string,
  options: { map?: Texture; rim?: number; doubleSided?: boolean } = {},
) => {
  const material = new MeshToonMaterial({
    color: options.map ? "#ffffff" : color,
    map: options.map ?? null,
    gradientMap: toneRamp(),
    side: options.doubleSided ? DoubleSide : FrontSide,
  });
  const rim = options.rim ?? 0.5;
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
      float facing = saturate(dot(normalize(normal), normalize(vViewPosition)));
      float side = smoothstep(0.1, 0.5, dot(normalize(normal), normalize(vec3(0.75, 0.55, -0.1))));
      float rimLine = smoothstep(0.6, 0.68, 1.0 - facing) * side;
      outgoingLight += rimLine * ${rim.toFixed(3)} * diffuseColor.rgb * vec3(1.0, 0.82, 0.55);
      #include <opaque_fragment>`,
    );
  };
  material.customProgramCacheKey = () => `rim${rim}`;
  return material;
};

/** Ink contour: the same surface pushed out along its normals, seen inside. */
const inkMaterials = new Map<string, ShaderMaterial>();
export const ink = (color: string, width: number) => {
  const key = `${color}/${width}`;
  const cached = inkMaterials.get(key);
  if (cached) return cached;
  const material = new ShaderMaterial({
    side: BackSide,
    uniforms: { color: { value: new Color(color) }, width: { value: width } },
    vertexShader: `
      uniform float width;
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position + normal * width, 1.0);
      }`,
    fragmentShader: `
      uniform vec3 color;
      void main() {
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  inkMaterials.set(key, material);
  return material;
};

export const INK_LAYER = 1;

/** Adds a shaded mesh together with its ink contour. */
export const addInked = (
  parent: Object3D,
  geometry: BufferGeometry,
  material: MeshToonMaterial,
  inkColor: string,
  width = 0.0034,
) => {
  const mesh = new Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  parent.add(mesh);
  if (width > 0) {
    const line = new Mesh(geometry, ink(inkColor, width));
    line.frustumCulled = false;
    line.layers.set(INK_LAYER);
    parent.add(line);
  }
  return mesh;
};

export const paintedTexture = (size: number) => {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("2D canvas is unavailable");
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return { canvas, context, texture };
};
