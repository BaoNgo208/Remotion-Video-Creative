import {
  DURATION as UKIYO_FRAMES,
  ScreenExample,
} from "./style/ukiyo/ScreenExample";
import { BacklitHandover } from "./style/backlit/example/HandoverExample";
import { DURATION as HANDOVER_FRAMES } from "./style/backlit/example/handover";
import { PosterScoop } from "./style/poster/example/ScoopExample";
import { DURATION as SCOOP_FRAMES } from "./style/poster/example/scooping";
import { DURATION as TENDING_FRAMES } from "./style/silk/example/tending";
import { SilkTending } from "./style/silk/example/TendingExample";
import {
  DURATION as FLOWER_FRAMES,
  WoolFlowers,
} from "./style/wool/example/FlowerExample";
import { Composition, Folder, Still } from "remotion";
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
import {
  AngwayVideoCall,
  DURATION as CALL_FRAMES,
} from "./creative/angway/pen-wash/doi-song/AngwayVideoCall";
import {
  AngwayWeekendStall,
  DURATION as STALL_FRAMES,
} from "./creative/angway/pen-wash/dinh-huong/AngwayWeekendStall";
import {
  AngwaySharedKitchen,
  DURATION as KITCHEN_FRAMES,
} from "./creative/angway/pen-wash/thien-nguyen/AngwaySharedKitchen";
import { LacquerTrial } from "./creative/angway/trials/LacquerTrial";
import { RisoTrial } from "./creative/angway/trials/RisoTrial";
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
      <Composition
        id="PosterScoop"
        component={PosterScoop}
        durationInFrames={SCOOP_FRAMES}
        fps={30}
        width={720}
        height={1280}
      />
      <Composition
        id="SilkTending"
        component={SilkTending}
        durationInFrames={TENDING_FRAMES}
        fps={30}
        width={720}
        height={1280}
      />
      <Composition
        id="WoolFlowers"
        component={WoolFlowers}
        durationInFrames={FLOWER_FRAMES}
        fps={30}
        width={720}
        height={1280}
      />
      <Composition
        id="BacklitHandover"
        component={BacklitHandover}
        durationInFrames={HANDOVER_FRAMES}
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
        <Folder name="Pen-Wash">
          <Composition
            id="AngwayVideoCall"
            component={AngwayVideoCall}
            durationInFrames={CALL_FRAMES}
            fps={30}
            width={720}
            height={1280}
          />
          <Composition
            id="AngwayWeekendStall"
            component={AngwayWeekendStall}
            durationInFrames={STALL_FRAMES}
            fps={30}
            width={720}
            height={1280}
          />
          <Composition
            id="AngwaySharedKitchen"
            component={AngwaySharedKitchen}
            durationInFrames={KITCHEN_FRAMES}
            fps={30}
            width={720}
            height={1280}
          />
        </Folder>
        <Folder name="Trials">
          <Still
            id="AngwayTrialLacquer"
            component={LacquerTrial}
            width={720}
            height={1280}
          />
          <Still
            id="AngwayTrialRiso"
            component={RisoTrial}
            width={720}
            height={1280}
          />
        </Folder>
      </Folder>
    </>
  );
};
