export const SITE_VIDEOS = {
  intro: "/videos/kling_20260726_VIDEO_create_thi_5702_0_1%20(1).mp4",
  background: "/videos/PixVerse_V6_Image_Text_540P_sepatate_the_image%20(1).mp4",
} as const;

/** CSS crop to hide baked-in watermarks (percent of frame). */
export const VIDEO_CROPS = {
  intro: { left: 0, right: 0, top: 0, bottom: 0 },
  background: { left: 0, right: 0, top: 0, bottom: 0 },
} as const;

export const VIDEO_PLAYBACK = {
  /** Skip static opening frame */
  backgroundTrimStart: 1.1,
  /** Scroll delta → video time (lower = slower scrub) */
  scrollScrubFactor: 0.78,
  /** Loop background clip when scrolled past the end */
  backgroundLoop: true,
  /** Slightly smaller than full viewport (1 = native contain fit) */
  backgroundDisplayScale: 0.92,
  /** 3D crystal field zoom range from scroll (0–1 progress) */
  crystalScrollZoom: 0.55,
  /** Intro clip final size (0.5 = 50% zoom out, subject fully visible) */
  introDisplayScale: 0.5,
  /** Intro opening zoom multiplier (animates down to 1×) */
  introZoomStartScale: 2.8,
  /** Intro zoom-out animation length (ms) */
  introZoomDurationMs: 2000,
} as const;
