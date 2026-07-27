import { AbsoluteFill } from "remotion";
import {
  TransitionSeries,
  linearTiming,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { brand } from "@/lib/brand";
import {
  SCENE_DURATIONS,
  TRANSITION_FRAMES,
} from "@/lib/remotion-config";
import { SceneMusicCards } from "./scenes/SceneMusicCards";
import { SceneLogo } from "./scenes/SceneLogo";
import { SceneToggle } from "./scenes/SceneToggle";
import { SceneEverything } from "./scenes/SceneEverything";
import { SceneChatBubble } from "./scenes/SceneChatBubble";

export { TOTAL_FRAMES } from "@/lib/remotion-config";

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: brand.colors.black }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.musicCardsIntro}>
          <SceneMusicCards showHeadline />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.logo}>
          <SceneLogo />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.toggle}>
          <SceneToggle />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.musicCardsMemoji}>
          <SceneMusicCards showMemoji />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.everything}>
          <SceneEverything />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.chatBubble}>
          <SceneChatBubble />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
