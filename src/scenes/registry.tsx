import type { ComponentType } from "react";
import type { SceneType } from "../storyboard/schema";
import {
  ComparisonScene,
  ConclusionScene,
  ExplanationScene,
  QuestionScene,
  StatisticScene,
  TimelineScene,
  TitleScene,
} from "./GraphicsScenes";
import {
  CharacterScene,
  EnvironmentScene,
  ImageCinematicScene,
} from "./IllustratedScenes";
import type { SceneProps } from "./types";

const registry: { [K in SceneType]: ComponentType<SceneProps<K>> } = {
  title: TitleScene,
  question: QuestionScene,
  statistic: StatisticScene,
  comparison: ComparisonScene,
  timeline: TimelineScene,
  explanation: ExplanationScene,
  character: CharacterScene,
  environment: EnvironmentScene,
  "image-cinematic": ImageCinematicScene,
  conclusion: ConclusionScene,
};

export function SceneRenderer<K extends SceneType>(props: SceneProps<K>) {
  const Renderer: ComponentType<SceneProps<K>> =
    registry[props.scene.type as K];
  return <Renderer {...props} />;
}
