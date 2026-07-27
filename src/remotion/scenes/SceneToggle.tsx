import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const { fontFamily: inter } = loadInter("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
});

export const SceneToggle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // toggle animates off -> on around frame 25
  const t = spring({ frame: frame - 22, fps, config: { damping: 15, stiffness: 120 } });
  const knobX = interpolate(t, [0, 1], [6, 154]); // within 240 track
  const trackR = interpolate(t, [0, 1], [70, 236]);
  const trackG = interpolate(t, [0, 1], [30, 78]);
  const trackB = interpolate(t, [0, 1], [80, 108]);

  const line1 = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const line2 = spring({ frame: frame - 30, fps, config: { damping: 16, stiffness: 120 } });
  const opac1 = interpolate(line1, [0, 1], [0, 1]);
  const y1 = interpolate(line1, [0, 1], [30, 0]);
  const opac2 = interpolate(line2, [0, 1], [0, 1]);
  const y2 = interpolate(line2, [0, 1], [30, 0]);

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 50% 50%, #0e5a2a 0%, #04220f 60%, #010805 100%)",
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0 1px, transparent 1px 3px)",
        }}
      />
      {/* "The vibe" line */}
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 130,
          fontFamily: inter,
          fontWeight: 500,
          fontSize: 110,
          color: "#a8d8b6",
          textShadow: "0 0 40px rgba(34,197,94,0.4)",
          opacity: opac1,
          transform: `translateY(${y1}px)`,
          letterSpacing: -1,
        }}
      >
        The vibe
      </div>
      {/* "is just..." line */}
      <div
        style={{
          position: "absolute",
          left: 380,
          bottom: 90,
          fontFamily: inter,
          fontWeight: 500,
          fontSize: 100,
          color: "#c8e6d1",
          textShadow: "0 0 40px rgba(34,197,94,0.35)",
          opacity: opac2,
          transform: `translateY(${y2}px)`,
          letterSpacing: -1,
        }}
      >
        is just…
      </div>

      {/* Toggle switch */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: 240,
          height: 110,
          borderRadius: 55,
          background: `linear-gradient(90deg, rgb(${trackR},${trackG},${trackB}) 0%, rgba(60,20,60,0.9) 100%)`,
          boxShadow: "inset 0 4px 12px rgba(0,0,0,0.5), 0 0 60px rgba(255,180,220,0.35)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 6,
            left: knobX - 6,
            width: 98,
            height: 98,
            borderRadius: 49,
            background: "radial-gradient(circle at 35% 30%, #ffffff, #f2c8d8 55%, #d68aa8 100%)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.4), 0 0 40px rgba(255,200,220,0.6)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
