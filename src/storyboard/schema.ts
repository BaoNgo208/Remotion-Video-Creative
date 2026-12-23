import { z } from "zod";

const text = (max: number) => z.string().trim().min(1).max(max);
const id = z
  .string()
  .regex(/^[a-z][a-z0-9-]*$/)
  .max(64);
const frames = z.number().int().min(0).max(108_000);
const ratio = z.number().min(0).max(1);
const color = z.string().regex(/^#(?:[\da-f]{3}|[\da-f]{6})$/i);
const assetPath = z
  .string()
  .regex(/^(?:[a-z0-9_-]+\/)*[a-z0-9_-]+(?:\.[a-z0-9_-]+)+$/i);

export const themeNameSchema = z.enum([
  "dark-educational",
  "historical-illustration",
  "minimal-editorial",
]);

const cameraPose = z.strictObject({
  x: z.number().min(-120).max(120),
  y: z.number().min(-160).max(160),
  zoom: z.number().min(1).max(1.6),
});

const cueSchema = z.strictObject({
  from: frames,
  to: frames,
  text: text(110),
});

const common = {
  id,
  durationInFrames: frames.min(1),
  title: text(72),
  eyebrow: text(44).optional(),
  body: text(210).optional(),
  layout: z.enum(["center", "editorial"]).optional(),
  colors: z
    .strictObject({
      background: color.optional(),
      foreground: color.optional(),
      muted: color.optional(),
      accent: color.optional(),
      secondary: color.optional(),
      surface: color.optional(),
    })
    .optional(),
  animation: z
    .strictObject({
      entrance: z
        .enum(["none", "fade", "slide", "scale", "spring", "reveal"])
        .optional(),
      frames: frames.min(1).max(90).optional(),
      exit: z.enum(["none", "fade", "slide"]).optional(),
    })
    .optional(),
  // This is a JSON schema field. The animation itself runs on the Remotion frame.
  // eslint-disable-next-line @remotion/non-pure-animation
  transition: z
    .strictObject({
      kind: z.enum(["cut", "dip"]),
      frames: frames.min(1).max(45).optional(),
    })
    .optional(),
  camera: z
    .strictObject({
      from: cameraPose,
      to: cameraPose,
      parallax: ratio.optional(),
    })
    .optional(),
  narration: z
    .strictObject({
      script: text(3000).optional(),
      assetId: id.optional(),
      volume: ratio.optional(),
      from: frames.optional(),
    })
    .optional(),
  subtitles: z.array(cueSchema).max(100).optional(),
};

const metric = z.strictObject({
  label: text(28),
  value: z.number().min(0).max(999_999),
});
const unit = text(8).optional();
const decimals = z.number().int().min(0).max(2).optional();
const setting = z.enum(["dawn", "day", "dusk"]);

export const sceneSchema = z.discriminatedUnion("type", [
  z.strictObject({
    ...common,
    type: z.literal("title"),
    motif: z.enum(["orbit", "rings", "none"]).optional(),
  }),
  z.strictObject({
    ...common,
    type: z.literal("question"),
    prompt: text(80).optional(),
  }),
  z.strictObject({
    ...common,
    type: z.literal("statistic"),
    value: z.number().min(-999_999).max(999_999),
    unit,
    decimals,
    bars: z.array(metric).min(1).max(4).optional(),
  }),
  z.strictObject({
    ...common,
    type: z.literal("comparison"),
    unit,
    decimals,
    items: z.tuple([metric, metric]),
  }),
  z.strictObject({
    ...common,
    type: z.literal("timeline"),
    events: z
      .array(z.strictObject({ time: text(18), label: text(55) }))
      .min(1)
      .max(4),
  }),
  z.strictObject({
    ...common,
    type: z.literal("explanation"),
    points: z.array(text(75)).min(1).max(3),
  }),
  z.strictObject({
    ...common,
    type: z.literal("character"),
    setting,
    character: z.strictObject({
      motion: z.enum(["idle", "walk"]),
      fromX: z.number().min(0.12).max(0.88),
      toX: z.number().min(0.12).max(0.88).optional(),
      outfit: color.optional(),
    }),
  }),
  z.strictObject({ ...common, type: z.literal("environment"), setting }),
  z.strictObject({
    ...common,
    type: z.literal("image-cinematic"),
    assetId: id,
    fit: z.enum(["cover", "contain"]).optional(),
    alt: text(140),
  }),
  z.strictObject({
    ...common,
    type: z.literal("conclusion"),
    takeaway: text(90).optional(),
  }),
]);

export const storyboardSchema = z
  .strictObject({
    version: z.literal(1),
    theme: themeNameSchema,
    locale: z.enum(["vi-VN", "en-US"]).optional(),
    assets: z
      .record(
        id,
        z.strictObject({
          kind: z.enum(["image", "audio"]),
          path: assetPath,
        }),
      )
      .optional(),
    scenes: z.array(sceneSchema).min(1).max(200),
  })
  .superRefine(({ scenes, assets }, ctx) => {
    const ids = new Set<string>();
    scenes.forEach((scene, index) => {
      const issue = (path: (string | number)[], message: string) =>
        ctx.addIssue({
          code: "custom",
          path: ["scenes", index, ...path],
          message,
        });
      if (ids.has(scene.id)) issue(["id"], "Scene IDs must be unique");
      ids.add(scene.id);

      const checkAsset = (
        assetId: string,
        kind: "image" | "audio",
        path: string[],
      ) => {
        if (
          !assets ||
          !Object.hasOwn(assets, assetId) ||
          assets[assetId].kind !== kind
        ) {
          issue(path, `Expected a declared ${kind} asset for "${assetId}"`);
        }
      };
      if (scene.type === "image-cinematic")
        checkAsset(scene.assetId, "image", ["assetId"]);
      if (scene.narration?.assetId)
        checkAsset(scene.narration.assetId, "audio", ["narration", "assetId"]);
      if ((scene.narration?.from ?? 0) >= scene.durationInFrames) {
        issue(["narration", "from"], "Narration must start inside the scene");
      }
      let end = 0;
      scene.subtitles?.forEach((cue, cueIndex) => {
        if (
          cue.from < end ||
          cue.to <= cue.from ||
          cue.to > scene.durationInFrames
        ) {
          issue(
            ["subtitles", cueIndex],
            "Cues must be ordered, non-overlapping and inside the scene",
          );
        }
        end = cue.to;
      });
    });
  });

export type Storyboard = z.infer<typeof storyboardSchema>;
export type Scene = z.infer<typeof sceneSchema>;
export type SceneType = Scene["type"];
export type ThemeName = z.infer<typeof themeNameSchema>;
export type CameraSpec = NonNullable<Scene["camera"]>;
export type AssetManifest = NonNullable<Storyboard["assets"]>;

export const parseStoryboard = (input: unknown): Storyboard => {
  const result = storyboardSchema.safeParse(input);
  if (result.success) return result.data;

  const details = result.error.issues.map(
    ({ path, message }) => `${path.join(".") || "storyboard"} — ${message}`,
  );
  throw new Error(`Invalid storyboard\n${details.join("\n")}`);
};
