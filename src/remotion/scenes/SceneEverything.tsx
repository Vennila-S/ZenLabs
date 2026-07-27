import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const { fontFamily: inter } = loadInter("normal", {
  weights: ["400", "500"],
  subsets: ["latin"],
});

export const SceneEverything: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 18, stiffness: 130 } });
  const opacity = interpolate(s, [0, 1], [0, 1]);
  const y = interpolate(s, [0, 1], [20, 0]);
  const letter = Math.min(1, frame / 20);

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 30% 60%, #0b3418 0%, #030c06 60%, #000 100%)",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontFamily: inter,
            fontWeight: 500,
            fontSize: 92,
            color: "#c8e6d1",
            opacity,
            transform: `translateY(${y}px)`,
            letterSpacing: -1 - (1 - letter) * 4,
            textShadow: "0 0 40px rgba(34,197,94,0.3)",
          }}
        >
          <span style={{ color: "#22c55e" }}>Everything</span> is here
        </div>
      </div>
    </AbsoluteFill>
  );
};
