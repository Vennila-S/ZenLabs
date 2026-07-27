"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const TUNNEL_LEN = 62;
const START_Z = 9;
const END_Z = 7 - TUNNEL_LEN + 7;
const CAMERA_EASE = 0.055;
const STAR_COUNT = 1400;

const PALETTE = [
  new THREE.Color("#64cefb"),
  new THREE.Color("#35c7a5"),
  new THREE.Color("#f2a93b"),
  new THREE.Color("#ffffff"),
  new THREE.Color("#b794f6"),
];

function seededRandom(seed: number) {
  const x = Math.sin(seed * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

function buildStarField(count: number) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i += 1) {
    const angle = seededRandom(i + 11) * Math.PI * 2;
    const radius = seededRandom(i + 21) * 7.5;
    const z = -seededRandom(i + 31) * TUNNEL_LEN;

    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = (seededRandom(i + 41) - 0.5) * 9;
    positions[i * 3 + 2] = z;

    const c = PALETTE[Math.floor(seededRandom(i + 51) * PALETTE.length)]!;
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;

    sizes[i] = 0.018 + seededRandom(i + 61) * 0.055;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
  return geo;
}

function ScrollCamera({ scrollProgress }: { scrollProgress: number }) {
  const targetZ = useRef(START_Z);
  const currentZ = useRef(START_Z);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    targetZ.current = THREE.MathUtils.lerp(START_Z, END_Z, scrollProgress);
    currentZ.current += (targetZ.current - currentZ.current) * CAMERA_EASE;

    const cam = state.camera;
    cam.position.z = currentZ.current;
    cam.position.x =
      Math.sin(t * 0.07) * 0.24 + Math.sin(scrollProgress * Math.PI * 2) * 0.16;
    cam.position.y = Math.cos(t * 0.055) * 0.14;
    cam.lookAt(
      Math.sin(t * 0.045) * 0.36,
      Math.cos(t * 0.035) * 0.18,
      currentZ.current - 5
    );
  });

  return null;
}

function StarTunnel({ scrollProgress }: { scrollProgress: number }) {
  const mainRef = useRef<THREE.Points>(null);
  const glowRef = useRef<THREE.Points>(null);
  const mainGeo = useMemo(() => buildStarField(STAR_COUNT), []);
  const glowGeo = useMemo(() => buildStarField(Math.floor(STAR_COUNT * 0.35)), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const main = mainRef.current;
    const glow = glowRef.current;

    if (main) {
      main.rotation.z = t * 0.008;
      const mat = main.material as THREE.PointsMaterial;
      mat.opacity = 0.78 + Math.sin(t * 1.4) * 0.08;
      mat.size = 0.038 + scrollProgress * 0.012;
    }

    if (glow) {
      glow.rotation.z = -t * 0.005;
      const mat = glow.material as THREE.PointsMaterial;
      mat.opacity = 0.28 + Math.sin(t * 2.1 + 1) * 0.1;
      mat.size = 0.09 + scrollProgress * 0.02;
    }
  });

  return (
    <>
      <ScrollCamera scrollProgress={scrollProgress} />
      <ambientLight intensity={0.15} />
      <points ref={mainRef} geometry={mainGeo}>
        <pointsMaterial
          vertexColors
          size={0.04}
          transparent
          opacity={0.82}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>
      <points ref={glowRef} geometry={glowGeo}>
        <pointsMaterial
          vertexColors
          size={0.1}
          transparent
          opacity={0.3}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>
    </>
  );
}

export default function ScrollCrystalBackground({
  scrollProgress,
}: {
  scrollProgress: number;
}) {
  return (
    <div className="crystal-field" aria-hidden>
      <Canvas
        camera={{ fov: 62, near: 0.1, far: 200, position: [0, 0, START_Z] }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={["#000000", 10, 55]} />
        <StarTunnel scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
