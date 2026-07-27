import { useMemo } from "react";
import * as THREE from "three";

const METAL: THREE.MeshStandardMaterialParameters = {
  color: "#121212",
  metalness: 0.94,
  roughness: 0.14,
};
const METAL_SOFT: THREE.MeshStandardMaterialParameters = {
  color: "#1c1c1c",
  metalness: 0.9,
  roughness: 0.2,
};
const JOINT: THREE.MeshStandardMaterialParameters = {
  color: "#080808",
  metalness: 0.96,
  roughness: 0.1,
};

function Segment({
  length,
  radius,
  mat,
}: {
  length: number;
  radius: number;
  mat: THREE.MeshStandardMaterialParameters;
}) {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, length / 2]}>
      <capsuleGeometry args={[radius, length, 10, 20]} />
      <meshStandardMaterial {...mat} />
    </mesh>
  );
}

function Finger({
  lengths,
  radius,
  spread,
  curl,
}: {
  lengths: [number, number, number];
  radius: number;
  spread: number;
  curl: number;
}) {
  const j0 = curl * 0.55;
  const j1 = curl * 0.75;
  const j2 = curl * 0.6;

  return (
    <group rotation={[0, spread, 0]}>
      <group rotation={[j0, 0, 0]}>
        <Segment length={lengths[0]} radius={radius} mat={METAL} />
        <group position={[0, 0, lengths[0]]} rotation={[j1, 0, 0]}>
          <Segment length={lengths[1]} radius={radius * 0.92} mat={METAL_SOFT} />
          <group position={[0, 0, lengths[1]]} rotation={[j2, 0, 0]}>
            <Segment length={lengths[2]} radius={radius * 0.85} mat={METAL} />
          </group>
        </group>
      </group>
    </group>
  );
}

export function RoboticHand({ curl }: { curl: number }) {
  const palmMat = useMemo(() => new THREE.MeshStandardMaterial(METAL), []);
  const knuckleMat = useMemo(() => new THREE.MeshStandardMaterial(JOINT), []);

  const fingerData: [number, number, number][] = [
    [0.38, 0.3, 0.22],
    [0.44, 0.34, 0.26],
    [0.48, 0.36, 0.28],
    [0.44, 0.34, 0.26],
    [0.38, 0.3, 0.22],
  ];
  const fingerX = [-0.42, -0.21, 0, 0.21, 0.42];
  const spreads = [-0.12, -0.06, 0, 0.06, 0.12];

  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.95]}>
        <capsuleGeometry args={[0.32, 1.1, 12, 24]} />
        <meshStandardMaterial {...METAL_SOFT} />
      </mesh>

      <mesh position={[0, 0, -0.28]}>
        <torusGeometry args={[0.36, 0.05, 12, 32]} />
        <meshStandardMaterial {...JOINT} />
      </mesh>

      <mesh position={[0, 0, 0.08]} material={palmMat}>
        <boxGeometry args={[1.05, 0.28, 0.95]} />
      </mesh>
      <mesh position={[0, 0, 0.52]} material={knuckleMat}>
        <boxGeometry args={[1.02, 0.1, 0.12]} />
      </mesh>

      {fingerData.map((lengths, i) => (
        <group key={i} position={[fingerX[i], 0, 0.58]}>
          <Finger
            lengths={lengths}
            radius={0.085 - i * 0.002}
            spread={spreads[i]}
            curl={curl}
          />
        </group>
      ))}

      <group position={[-0.62, -0.05, 0.22]} rotation={[0, 0.75, -0.4]}>
        <group rotation={[curl * 0.45, 0, 0]}>
          <Segment length={0.36} radius={0.095} mat={METAL} />
          <group position={[0, 0, 0.36]} rotation={[curl * 0.55, 0, 0]}>
            <Segment length={0.28} radius={0.085} mat={METAL_SOFT} />
            <group position={[0, 0, 0.28]} rotation={[curl * 0.45, 0, 0]}>
              <Segment length={0.22} radius={0.075} mat={METAL} />
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
