"use client";

import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  SITE_VIDEOS,
  VIDEO_PLAYBACK,
} from "@/lib/video-config";
import { VideoSessionContext } from "@/contexts/VideoSessionContext";
import "./VideoExperience.css";

const ScrollCrystalBackground = dynamic(
  () => import("@/components/ScrollCrystalBackground"),
  { ssr: false }
);

type IntroPhase = "playing" | "exiting" | "done";

const INTRO_EXIT_MS = VIDEO_PLAYBACK.introExitDurationMs;

function maxScrollHeight() {
  return Math.max(
    document.documentElement.scrollHeight - window.innerHeight,
    1
  );
}

function scrollProgressValue() {
  const max = maxScrollHeight();
  return Math.min(1, Math.max(0, window.scrollY / max));
}

export default function VideoExperience({ children }: { children: ReactNode }) {
  const [introPhase, setIntroPhase] = useState<IntroPhase>("playing");
  const [contentReady, setContentReady] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const introSplashRef = useRef<HTMLVideoElement>(null);
  const ambientRef = useRef<HTMLVideoElement>(null);
  const introFinished = useRef(false);
  const frozenTimeRef = useRef<number>(VIDEO_PLAYBACK.backgroundTrimStart);
  const lastScrollYRef = useRef(0);

  const showCrystalTunnel = introPhase !== "exiting";
  const showBackgroundVideo = hasScrolled && introPhase === "done";

  const finishIntro = useCallback(() => {
    if (introFinished.current) return;
    introFinished.current = true;
    setContentReady(true);
    setIntroPhase("exiting");
    window.setTimeout(() => {
      setIntroPhase("done");
    }, INTRO_EXIT_MS);
  }, []);

  useEffect(() => {
    const video = introSplashRef.current;
    if (!video) return;

    const startIntro = () => {
      video.playbackRate = VIDEO_PLAYBACK.introPlaybackRate;
      video.currentTime = 0;
      video.play().catch(() => {});
    };

    const onIntroEnded = () => {
      finishIntro();
    };

    video.addEventListener("loadedmetadata", startIntro);
    video.addEventListener("ended", onIntroEnded);
    if (video.readyState >= 1) startIntro();

    return () => {
      video.removeEventListener("loadedmetadata", startIntro);
      video.removeEventListener("ended", onIntroEnded);
    };
  }, [finishIntro]);

  useEffect(() => {
    if (introPhase !== "done") {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
    document.body.style.overflow = "";
  }, [introPhase]);

  useEffect(() => {
    let rafId = 0;

    const onScroll = () => {
      if (window.scrollY > 8) setHasScrolled(true);
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollProgress(scrollProgressValue());
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const ambient = ambientRef.current;
    if (!showBackgroundVideo || !ambient) {
      ambient?.pause();
      return;
    }

    const { backgroundTrimStart, scrollScrubFactor, backgroundLoop } =
      VIDEO_PLAYBACK;

    let videoReady = false;

    const clampTime = (time: number, duration: number) =>
      Math.min(duration - 0.05, Math.max(backgroundTrimStart, time));

    const seekTo = (time: number) => {
      if (!videoReady || !ambient.duration) return;
      frozenTimeRef.current = clampTime(time, ambient.duration);
      if (Math.abs(ambient.currentTime - frozenTimeRef.current) > 0.012) {
        ambient.currentTime = frozenTimeRef.current;
      }
      ambient.pause();
    };

    const initVideo = () => {
      videoReady = true;
      lastScrollYRef.current = window.scrollY;
      seekTo(backgroundTrimStart);
    };

    const onScrollScrub = () => {
      if (!videoReady || !ambient.duration) return;

      const scrollY = window.scrollY;
      const deltaY = scrollY - lastScrollYRef.current;
      lastScrollYRef.current = scrollY;

      if (Math.abs(deltaY) === 0) return;

      const playable = Math.max(
        ambient.duration - backgroundTrimStart - 0.05,
        0.001
      );
      const secondsPerPixel =
        (playable * scrollScrubFactor) / maxScrollHeight();

      let next = frozenTimeRef.current + deltaY * secondsPerPixel;

      if (backgroundLoop && next > ambient.duration - 0.05 && deltaY > 0) {
        next = backgroundTrimStart + ((next - backgroundTrimStart) % playable);
      } else {
        next = clampTime(next, ambient.duration);
      }

      seekTo(next);
    };

    ambient.addEventListener("loadeddata", initVideo);
    if (ambient.readyState >= 2) initVideo();

    window.addEventListener("scroll", onScrollScrub, { passive: true });
    window.addEventListener("wheel", onScrollScrub, { passive: true });
    window.addEventListener("touchmove", onScrollScrub, { passive: true });

    return () => {
      ambient.removeEventListener("loadeddata", initVideo);
      window.removeEventListener("scroll", onScrollScrub);
      window.removeEventListener("wheel", onScrollScrub);
      window.removeEventListener("touchmove", onScrollScrub);
      ambient.pause();
    };
  }, [showBackgroundVideo]);

  return (
    <>
      <div className="video-backdrop" aria-hidden>
        {/* 3D tunnel — deepest layer, visible around/behind the video frame */}
        <div
          className={`crystal-field-layer${showCrystalTunnel ? " is-active" : ""}`}
        >
          {showCrystalTunnel && (
            <ScrollCrystalBackground scrollProgress={scrollProgress} />
          )}
        </div>

        <div
          className={`video-layer video-layer--ambient${showBackgroundVideo ? " is-active" : ""}`}
        >
          <div
            className="video-crop video-crop--contain"
            style={
              {
                "--video-display-scale": VIDEO_PLAYBACK.backgroundDisplayScale,
                "--scroll-progress": scrollProgress,
              } as React.CSSProperties
            }
          >
            <video
              ref={ambientRef}
              src={SITE_VIDEOS.background}
              muted
              playsInline
              preload="auto"
            />
          </div>
        </div>
      </div>

      {introPhase !== "done" && (
        <div
          className={`intro-splash${introPhase === "exiting" ? " is-exiting" : ""}`}
          aria-hidden={introPhase === "exiting"}
        >
          <div
            className="intro-splash__frame"
            style={
              {
                "--intro-display-scale": VIDEO_PLAYBACK.introDisplayScale,
                "--intro-zoom-start": VIDEO_PLAYBACK.introZoomStartScale,
                "--intro-zoom-duration": `${VIDEO_PLAYBACK.introZoomDurationMs}ms`,
                "--intro-exit-duration": `${VIDEO_PLAYBACK.introExitDurationMs}ms`,
              } as React.CSSProperties
            }
          >
            <video
              ref={introSplashRef}
              src={SITE_VIDEOS.intro}
              muted
              playsInline
              preload="auto"
            />
          </div>
        </div>
      )}

      <VideoSessionContext.Provider value={{ contentReady }}>
        <div
          className={`site-content-layer${contentReady ? " is-ready" : ""}`}
          style={
            {
              "--intro-exit-duration": `${VIDEO_PLAYBACK.introExitDurationMs}ms`,
            } as React.CSSProperties
          }
        >
          {children}
        </div>
      </VideoSessionContext.Provider>
    </>
  );
}
