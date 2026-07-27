import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { SongCard, Song } from "../components/SongCard";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const { fontFamily: inter } = loadInter("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
});

const SONGS: Song[] = [
  { title: "Midnight Drive", artist: "Nova Ray", avatar: "avatar-3.jpg", label: "ZL.2" },
  { title: "Paper Planes", artist: "Odd Lume", avatar: "avatar-1.jpg", label: "ZL.1" },
  { title: "Slow Bloom", artist: "Kite Fields", avatar: "avatar-3.jpg", label: "ZL.3" },
  { title: "Ferris Wheel", artist: "Sable & June", avatar: "avatar-1.jpg", label: "ZL.1" },
  { title: "Undertow", artist: "Halcyon Court", avatar: "avatar-2.jpg", label: "ZL.2" },
  { title: "Neon Bloom", artist: "Cass Miro", avatar: "avatar-3.jpg", label: "ZL.3" },
];

type CardPos = { x: number; y: number; rot: number; delay: number };

const POSITIONS: CardPos[] = [
  { x: -520, y: -200, rot: -6, delay: 0 },
  { x: 380, y: -240, rot: 5, delay: 4 },
  { x: -560, y: 120, rot: -3, delay: 8 },
  { x: 400, y: 40, rot: 4, delay: 12 },
  { x: 320, y: 240, rot: -2, delay: 16 },
  { x: -420, y: 260, rot: 6, delay: 20 },
];

export const SceneMusicCards: React.FC<{ showHeadline?: boolean; showMemoji?: boolean }> = ({
  showHeadline,
  showMemoji,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 45%, #0e3a1e 0%, #04140a 55%, #010805 100%)",
      }}
    >
      {/* subtle scanlines */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0 1px, transparent 1px 3px)",
          opacity: 0.6,
        }}
      />
      {/* Cards */}
      {SONGS.map((song, i) => {
        const pos = POSITIONS[i];
        const s = spring({
          frame: frame - pos.delay,
          fps,
          config: { damping: 18, stiffness: 90 },
        });
        const drift = Math.sin((frame + i * 20) / 40) * 8;
        const opacity = interpolate(s, [0, 1], [0, 1]);
        const scale = interpolate(s, [0, 1], [0.9, 1]);
        const translateY = interpolate(s, [0, 1], [40, 0]) + drift;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(-50%, -50%) translate(${pos.x}px, ${pos.y + translateY}px) rotate(${pos.rot}deg) scale(${scale})`,
              opacity,
            }}
          >
            <SongCard song={song} />
          </div>
        );
      })}

      {/* Headline: Need more music? */}
      {showHeadline && (() => {
        const s = spring({ frame: frame - 18, fps, config: { damping: 14, stiffness: 120 } });
        const opacity = interpolate(s, [0, 1], [0, 1]);
        const scale = interpolate(s, [0, 1], [0.85, 1]);
        return (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                fontFamily: inter,
                fontWeight: 600,
                fontSize: 88,
                color: "#22c55e",
                textShadow: "0 0 40px rgba(34,197,94,0.55), 0 0 100px rgba(34,197,94,0.35)",
                transform: `scale(${scale})`,
                opacity,
                letterSpacing: -1,
              }}
            >
              Need more music?
            </div>
          </div>
        );
      })()}

      {/* Memoji-style badge */}
      {showMemoji && (() => {
        const s = spring({ frame: frame - 6, fps, config: { damping: 12, stiffness: 140 } });
        const scale = interpolate(s, [0, 1], [0.4, 1]);
        const opacity = interpolate(s, [0, 1], [0, 1]);
        return (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(-50%, -50%) scale(${scale})`,
              opacity,
              width: 200,
              height: 200,
              borderRadius: 100,
              background: "radial-gradient(circle at 40% 35%, #2fbb5c, #0f5a2a)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.6), 0 0 60px rgba(34,197,94,0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* stylized face */}
            <div style={{ position: "relative", width: 140, height: 140 }}>
              {/* hair */}
              <div style={{
                position: "absolute", top: 0, left: 10, width: 120, height: 60,
                background: "#3b2416", borderRadius: "60px 60px 20px 20px",
              }} />
              {/* face */}
              <div style={{
                position: "absolute", top: 30, left: 20, width: 100, height: 90,
                background: "#f2c9a3", borderRadius: "50% 50% 45% 45%",
              }} />
              {/* glasses */}
              <div style={{
                position: "absolute", top: 60, left: 26, width: 32, height: 24,
                border: "3px solid #1a1a1a", borderRadius: 12, background: "rgba(255,255,255,0.15)",
              }} />
              <div style={{
                position: "absolute", top: 60, left: 82, width: 32, height: 24,
                border: "3px solid #1a1a1a", borderRadius: 12, background: "rgba(255,255,255,0.15)",
              }} />
              <div style={{
                position: "absolute", top: 71, left: 58, width: 24, height: 3,
                background: "#1a1a1a",
              }} />
              {/* censor bar */}
              <div style={{
                position: "absolute", top: 92, left: 18, width: 104, height: 22,
                background: "#111", color: "#fff", fontFamily: inter, fontWeight: 700,
                fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center",
                letterSpacing: 1,
              }}>&$!#%</div>
            </div>
          </div>
        );
      })()}
    </AbsoluteFill>
  );
};
