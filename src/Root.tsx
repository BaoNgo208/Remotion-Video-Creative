import {
  DURATION as UKIYO_FRAMES,
  ScreenExample,
} from "./style/ukiyo/ScreenExample";
import { Composition, Folder } from "remotion";
import {
  StoryboardVideo,
  storyboardMetadata,
} from "./compositions/StoryboardVideo";
import educational from "./storyboards/educational.json";
import historical from "./storyboards/historical.json";
import { AngwayFishMarket } from "./creative/angway/paper-cut/doi-song/AngwayFishMarket";
import {
  AngwayOrientation,
  DURATION as ORIENTATION_FRAMES,
} from "./creative/angway/paper-cut/dinh-huong/AngwayOrientation";
import { AngwayCrowd } from "./creative/angway/paper-cut/thien-nguyen/AngwayCrowd";
import { DURATION as CROWD_FRAMES } from "./creative/angway/paper-cut/thien-nguyen/cast";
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
      <Composition
        id="UkiyoScreen"
        component={ScreenExample}
        durationInFrames={UKIYO_FRAMES}
        fps={30}
        width={720}
        height={1280}
      />
      <Folder name="Angway">
        <Folder name="Paper-Cut">
          <Composition
            id="AngwayFishMarket"
            component={AngwayFishMarket}
            durationInFrames={180}
            fps={30}
            width={720}
            height={1280}
          />
          <Composition
            id="AngwayOrientation"
            component={AngwayOrientation}
            durationInFrames={ORIENTATION_FRAMES}
            fps={30}
            width={720}
            height={1280}
          />
          <Composition
            id="AngwayCrowd"
            component={AngwayCrowd}
            durationInFrames={CROWD_FRAMES}
            fps={30}
            width={720}
            height={1280}
          />
        </Folder>
      </Folder>
    </>
  );
};
