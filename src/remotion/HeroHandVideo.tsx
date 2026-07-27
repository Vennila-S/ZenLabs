import { AbsoluteFill, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { RoboticHandScene } from "./components/RoboticHandScene";

export const HeroHandVideo: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#ffffff" }}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ position: [0, 0.35, 5.2], fov: 36, near: 0.1, far: 100 }}
      >
        <RoboticHandScene />
      </ThreeCanvas>

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to top, #ffffff 0%, rgba(255,255,255,0.85) 18%, rgba(255,255,255,0.35) 40%, transparent 62%)",
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 55%, transparent 40%, rgba(0,0,0,0.04) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
