import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef } from "react";
import type { Group, Mesh } from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skillCategories } from "../data/content";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const orbitSkills = ["React", "Node.js", "TypeScript", "PostgreSQL", "Redis", "Docker", "Python", "Next.js"];

function OrbitChip({ position, color }: { position: [number, number, number]; color: string }) {
  const mesh = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (mesh.current) mesh.current.rotation.y += delta * 0.5;
  });

  return (
    <Float speed={1.5} floatIntensity={0.4}>
      <mesh ref={mesh} position={position}>
        <icosahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial color={color} metalness={0.45} roughness={0.3} emissive={color} emissiveIntensity={0.2} />
      </mesh>
    </Float>
  );
}

function StackScene() {
  const group = useRef<Group>(null);
  const colors = useMemo(() => ["#5eead4", "#a78bfa", "#fb7185", "#fbbf24", "#38bdf8", "#f472b6", "#34d399", "#c4b5fd"], []);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.12;
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 4, 2]} intensity={2} />
      {orbitSkills.map((skill, i) => {
        const angle = (i / orbitSkills.length) * Math.PI * 2;
        const r = 2.2;
        return (
          <OrbitChip
            key={skill}
            position={[Math.cos(angle) * r, Math.sin(angle * 0.5) * 0.6, Math.sin(angle) * r]}
            color={colors[i % colors.length]}
          />
        );
      })}
    </group>
  );
}

export function TechStack() {
  const section = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const webglOk = (() => {
    if (typeof document === "undefined") return true;
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      return Boolean(gl);
    } catch {
      return false;
    }
  })();

  useEffect(() => {
    if (reduced || !section.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".stack-card", {
        scrollTrigger: { trigger: section.current, start: "top 72%" },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: "power2.out",
      });
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="stack" className="section stack" ref={section}>
      <div className="container stack__layout">
        <div>
          <p className="section-label">Tech Stack</p>
          <h2 className="section-title">Tools I reach for to ship reliable products</h2>
          <p className="section-desc">
            From interface polish to queues, search, and data stores — a stack shaped by real project work.
          </p>
        </div>

        <div className="stack__visual">
          {!reduced && webglOk ? (
            <Suspense fallback={<div className="stack__fallback" />}>
              <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} dpr={[1, 1.25]}>
                <StackScene />
              </Canvas>
            </Suspense>
          ) : (
            <div className="stack__fallback" aria-hidden="true" />
          )}
        </div>
      </div>

      <div className="container stack__grid">
        {skillCategories.map((cat) => (
          <div key={cat.name} className="stack-card" data-cursor="hover">
            <h3>{cat.name}</h3>
            <ul>
              {cat.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
