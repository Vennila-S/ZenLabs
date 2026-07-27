/** Shared Remotion composition settings. */
export const REMOTION_FPS = 30;
export const REMOTION_WIDTH = 1280;
export const REMOTION_HEIGHT = 720;
export const REMOTION_COMPOSITION_ID = "main";

/** Scene durations in frames @ 30fps */
export const SCENE_DURATIONS = {
  musicCardsIntro: 75,
  logo: 60,
  toggle: 75,
  musicCardsMemoji: 45,
  everything: 30,
  chatBubble: 60,
} as const;

export const TRANSITION_FRAMES = 12;

const sceneTotal =
  SCENE_DURATIONS.musicCardsIntro +
  SCENE_DURATIONS.logo +
  SCENE_DURATIONS.toggle +
  SCENE_DURATIONS.musicCardsMemoji +
  SCENE_DURATIONS.everything +
  SCENE_DURATIONS.chatBubble;

/** Five transitions overlap → subtract 5 × transition length */
export const TOTAL_FRAMES = sceneTotal - 5 * TRANSITION_FRAMES;
