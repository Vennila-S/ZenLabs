import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { brand, publicAssets } from "@/lib/brand";

const { fontFamily: playfair } = loadPlayfair("normal", {
  weights: ["700", "900"],
  subsets: ["latin"],
});

export const SceneLogo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({ frame, fps, config: { damping: 12, stiffness: 100 } });
  const scale = interpolate(s, [0, 1], [0.6, 1]);
  const pulse = 1 + Math.sin(frame / 8) * 0.015;

  // wordmark pop
  const w = spring({ frame: frame - 10, fps, config: { damping: 14, stiffness: 160 } });
  const wordScale = interpolate(w, [0, 1], [1.4, 1]);
  const wordOpacity = interpolate(w, [0, 1], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 50% 50%, #e94747 0%, #c72c2c 60%, #a41f1f 100%)",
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
            position: "relative",
            width: 320,
            height: 320,
            transform: `scale(${scale * pulse})`,
          }}
        >
          <Img
            src={staticFile(publicAssets.logo)}
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 56,
              boxShadow: "0 20px 60px rgba(0,0,0,0.35), inset 0 2px 0 rgba(255,255,255,0.25)",
              filter: "saturate(0.9) contrast(1.05)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: -90,
              transform: `scale(${wordScale})`,
              opacity: wordOpacity,
              textAlign: "center",
              fontFamily: playfair,
              fontWeight: 900,
              fontSize: 64,
              color: "#fff",
              textShadow: "0 4px 0 rgba(0,0,0,0.35), 0 8px 24px rgba(0,0,0,0.4)",
              letterSpacing: 2,
            }}
          >
            {brand.name}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
