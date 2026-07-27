import { Composition } from "remotion";
import {
  REMOTION_COMPOSITION_ID,
  REMOTION_FPS,
  REMOTION_HEIGHT,
  REMOTION_WIDTH,
  TOTAL_FRAMES,
} from "@/lib/remotion-config";
import {
  HERO_HAND_COMPOSITION_ID,
  HERO_HAND_DURATION_FRAMES,
  HERO_HAND_FPS,
  HERO_HAND_HEIGHT,
  HERO_HAND_WIDTH,
} from "@/lib/hero-hand-config";
import { MainVideo } from "./MainVideo";
import { HeroHandVideo } from "./HeroHandVideo";

export const RemotionRoot = () => (
  <>
    <Composition
      id={REMOTION_COMPOSITION_ID}
      component={MainVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={REMOTION_FPS}
      width={REMOTION_WIDTH}
      height={REMOTION_HEIGHT}
    />
    <Composition
      id={HERO_HAND_COMPOSITION_ID}
      component={HeroHandVideo}
      durationInFrames={HERO_HAND_DURATION_FRAMES}
      fps={HERO_HAND_FPS}
      width={HERO_HAND_WIDTH}
      height={HERO_HAND_HEIGHT}
    />
  </>
);
