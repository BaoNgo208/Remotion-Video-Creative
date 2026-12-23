import { z } from "zod";
import { storyboardSchema } from "../storyboard/schema";

export const compositionIds = [
  "EducationalMotionGraphics",
  "HistoricalStorytelling",
] as const;

export const createTaskSchema = z
  .strictObject({
    composition_id: z.enum(compositionIds).optional(),
    storyboard: storyboardSchema.optional(),
  })
  .refine(({ composition_id, storyboard }) => composition_id || storyboard, {
    message: "Supply composition_id, storyboard, or both",
  })
  .transform(({ composition_id, storyboard }) => ({
    compositionId: composition_id ?? compositionIds[0],
    storyboard,
  }));

export type CreateTask = z.output<typeof createTaskSchema>;

export const storyboardJsonSchema = z.toJSONSchema(storyboardSchema, {
  target: "draft-7",
  io: "input",
});

export const storyboardExample = storyboardSchema.parse({
  version: 1,
  theme: "minimal-editorial",
  locale: "vi-VN",
  scenes: [
    {
      id: "opening",
      type: "title",
      title: "Mưa rơi về đâu?",
      motif: "orbit",
      durationInFrames: 75,
    },
    {
      id: "answer",
      type: "conclusion",
      title: "Từ mái xuống bể",
      takeaway: "1 mm mưa trên 1 m² tương đương 1 lít.",
      durationInFrames: 90,
    },
  ],
});
