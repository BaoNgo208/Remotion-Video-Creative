import { Composition, Folder } from "remotion";
import {
  StoryboardVideo,
  storyboardMetadata,
} from "./compositions/StoryboardVideo";
import educational from "./storyboards/educational.json";
import historical from "./storyboards/historical.json";
import { MuseumVisit } from "./creative/museum-visit/MuseumVisit";
import { MusicAndMemory } from "./creative/music-and-memory/MusicAndMemory";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Storyboard-Demos">
        <Composition
          id="EducationalMotionGraphics"
          component={StoryboardVideo}
          fps={30}
          width={720}
          height={1280}
          defaultProps={{ storyboard: educational.storyboard }}
          calculateMetadata={storyboardMetadata}
        />
        <Composition
          id="HistoricalStorytelling"
          component={StoryboardVideo}
          fps={30}
          width={720}
          height={1280}
          defaultProps={{ storyboard: historical.storyboard }}
          calculateMetadata={storyboardMetadata}
        />
      </Folder>
      <Composition
        id="MusicAndMemory"
        component={MusicAndMemory}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          closingQuestion: "Bài hát nào đưa bạn về một kỷ niệm?",
        }}
      />
      <Composition
        id="MuseumVisit"
        component={MuseumVisit}
        durationInFrames={450}
        fps={30}
        width={720}
        height={1280}
      />
    </>
  );
};
