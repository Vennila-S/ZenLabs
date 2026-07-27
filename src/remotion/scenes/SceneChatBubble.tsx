import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const { fontFamily: inter } = loadInter("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

const FULL = "Make this motion in fit.Zenlabs";

export const SceneChatBubble: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({ frame, fps, config: { damping: 16, stiffness: 110 } });
  const bubbleScale = interpolate(s, [0, 1], [0.85, 1]);
  const bubbleOpacity = interpolate(s, [0, 1], [0, 1]);

  // typewriter
  const chars = Math.floor(interpolate(frame, [8, 48], [0, FULL.length], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }));
  const typed = FULL.slice(0, chars);
  const rest = FULL.slice(chars);

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(135deg, #ffffff 0%, #eaf7ee 40%, #4ab567 100%)",
      }}
    >
      {/* soft glow */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 85% 15%, rgba(34,197,94,0.6), transparent 45%)",
          filter: "blur(30px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 60px",
        }}
      >
        <div
          style={{
            width: "100%",
            padding: "38px 60px",
            borderRadius: 80,
            background: "linear-gradient(180deg, #d6d6d6 0%, #b8b8b8 100%)",
            boxShadow: "0 20px 40px rgba(0,0,0,0.15), inset 0 2px 0 rgba(255,255,255,0.5)",
            transform: `scale(${bubbleScale})`,
            opacity: bubbleOpacity,
            fontFamily: inter,
            fontWeight: 500,
            fontSize: 62,
            color: "#0e3a1e",
            letterSpacing: -0.5,
            whiteSpace: "nowrap",
            overflow: "hidden",
          }}
        >
          <span>{typed}</span>
          <span style={{ color: "rgba(14,58,30,0.28)" }}>{rest}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
