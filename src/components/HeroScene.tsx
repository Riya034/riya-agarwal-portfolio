import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import type { Points } from "three";
import * as THREE from "three";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

function ParticleField() {
  const ref = useRef<Points>(null);
  const count = 1200;
  const positions = useMemo(() => {
    const rand = (seed: number) => {
      const x = Math.sin(seed * 127.1) * 43758.5453;
      return x - Math.floor(x);
    };
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + rand(i) * 6;
      const theta = rand(i + 1) * Math.PI * 2;
      const phi = Math.acos(2 * rand(i + 2) - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#5eead4" transparent opacity={0.65} depthWrite={false} />
    </points>
  );
}

function CoreOrb() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (mesh.current) mesh.current.rotation.y += delta * 0.25;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
      <Sphere ref={mesh} args={[1.1, 64, 64]}>
        <MeshDistortMaterial
          color="#a78bfa"
          emissive="#312e81"
          emissiveIntensity={0.35}
          roughness={0.2}
          metalness={0.6}
          distort={0.35}
          speed={1.5}
        />
      </Sphere>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 2]} intensity={1.2} color="#e0f2fe" />
      <pointLight position={[-3, -2, 4]} intensity={2} color="#fb7185" />
      <ParticleField />
      <CoreOrb />
    </>
  );
}

export function HeroScene() {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return <div className="hero__fallback" aria-hidden="true" />;
  }

  return (
    <div className="hero__canvas">
      <Suspense fallback={<div className="hero__fallback" />}>
        <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
          <Scene />
        </Canvas>
      </Suspense>
    </div>
  );
}
