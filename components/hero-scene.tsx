"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function HologramKidney() {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = elapsed * 0.28;
      groupRef.current.position.y = Math.sin(elapsed * 1.2) * 0.08;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(elapsed) * 0.08;
      ringRef.current.rotation.z = elapsed * 0.55;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[-0.34, 0, 0]} scale={[0.8, 1.28, 0.46]}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          color="#67e8f9"
          emissive="#0ea5e9"
          emissiveIntensity={0.8}
          metalness={0.35}
          opacity={0.46}
          roughness={0.24}
          transparent
        />
      </mesh>
      <mesh position={[0.32, -0.06, 0.08]} scale={[0.62, 1.08, 0.42]}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#22d3ee"
          emissiveIntensity={0.55}
          metalness={0.2}
          opacity={0.38}
          roughness={0.28}
          transparent
        />
      </mesh>
      <mesh ref={ringRef}>
        <torusGeometry args={[1.65, 0.012, 16, 160]} />
        <meshStandardMaterial color="#a5f3fc" emissive="#22d3ee" emissiveIntensity={1.4} />
      </mesh>
      <mesh rotation={[Math.PI / 2.8, 0.2, -0.5]}>
        <torusGeometry args={[1.18, 0.01, 16, 128]} />
        <meshStandardMaterial color="#60a5fa" emissive="#38bdf8" emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[0.02, -0.1, 0.52]} rotation={[0.4, 0.15, 0]}>
        <torusKnotGeometry args={[0.32, 0.012, 120, 12]} />
        <meshStandardMaterial color="#bae6fd" emissive="#67e8f9" emissiveIntensity={1.5} />
      </mesh>
    </group>
  );
}

function FloatingParticles() {
  const groupRef = useRef<THREE.Group>(null);
  const particles = useMemo(
    () =>
      Array.from({ length: 95 }, (_, index) => ({
        id: index,
        position: [
          (Math.random() - 0.5) * 5,
          (Math.random() - 0.5) * 3.5,
          (Math.random() - 0.5) * 3,
        ] as [number, number, number],
        scale: 0.025 + Math.random() * 0.045,
      })),
    [],
  );

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {particles.map((particle) => (
        <mesh key={particle.id} position={particle.position} scale={particle.scale}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#7dd3fc" emissive="#22d3ee" emissiveIntensity={1.1} />
        </mesh>
      ))}
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="h-[420px] w-full md:h-[560px]">
      <Canvas camera={{ position: [0, 0.3, 5], fov: 42 }} dpr={[1, 1.75]}>
        <ambientLight intensity={0.55} />
        <pointLight color="#67e8f9" intensity={3} position={[2, 3, 4]} />
        <pointLight color="#2563eb" intensity={2.2} position={[-3, -2, 2]} />
        <HologramKidney />
        <FloatingParticles />
      </Canvas>
    </div>
  );
}
