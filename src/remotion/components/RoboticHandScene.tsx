import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { RoboticHand } from "./RoboticHand";

export function RoboticHandScene() {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const loop = frame / durationInFrames;
  const curl = interpolate(
    Math.sin(loop * Math.PI * 2),
    [-1, 1],
    [0.38, 0.72]
  );
  const rotY = interpolate(loop, [0, 1], [-0.08, 0.12]);
  const rotX = 0.22 + Math.sin(loop * Math.PI * 2) * 0.03;
  const floatY = Math.sin(loop * Math.PI * 2) * 0.04;

  return (
    <>
      <color attach="background" args={["#ffffff"]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 8, 10]} intensity={1.6} color="#ffffff" />
      <directionalLight position={[-6, 4, 2]} intensity={0.45} color="#c8d0d8" />
      <directionalLight position={[0, -2, 6]} intensity={0.25} color="#ffffff" />
      <pointLight position={[2, 3, 4]} intensity={0.6} color="#ffffff" />

      <group position={[0.15, -1.65 + floatY, 0]} rotation={[rotX, rotY, 0]} scale={1.35}>
        <RoboticHand curl={curl} />
      </group>
    </>
  );
}
