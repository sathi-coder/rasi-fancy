"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import * as THREE from "three";

function JewelrySculpture() {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    // Gentle continuous rotation + smooth mouse parallax
    const targetX = -state.pointer.y * 0.25;
    const targetY = state.pointer.x * 0.35 + state.clock.elapsedTime * 0.18;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.05
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      0.05
    );

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.5}>
        {/* Primary Champagne Gold Bangle */}
        <mesh rotation={[0.45, 0.2, 0.1]}>
          <torusGeometry args={[1.32, 0.085, 32, 100]} />
          <meshStandardMaterial
            color="#C5A059"
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>

        {/* Secondary Interlocked Slim Gold Bangle */}
        <mesh ref={ringRef} rotation={[-0.55, 0.4, 0.3]} position={[0.08, -0.05, 0.05]}>
          <torusGeometry args={[1.08, 0.045, 28, 96]} />
          <meshStandardMaterial
            color="#D8BA7A"
            metalness={0.95}
            roughness={0.14}
          />
        </mesh>

        {/* Inner Delicate Ring */}
        <mesh rotation={[0.85, -0.35, 0.2]} position={[-0.08, 0.05, -0.05]}>
          <torusGeometry args={[0.84, 0.03, 24, 84]} />
          <meshStandardMaterial
            color="#C5A059"
            metalness={0.9}
            roughness={0.22}
          />
        </mesh>

        {/* Central Deep Plum Faceted Gem */}
        <mesh position={[0, 0, 0]} scale={[1, 1.18, 1]}>
          <octahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial
            color="#4A1C2F"
            metalness={0.25}
            roughness={0.15}
          />
        </mesh>

        {/* Accent Pearl Beads */}
        <mesh position={[0.92, 0.72, 0.32]}>
          <sphereGeometry args={[0.13, 28, 28]} />
          <meshStandardMaterial
            color="#FAF7F2"
            metalness={0.08}
            roughness={0.18}
          />
        </mesh>

        <mesh position={[-0.88, -0.68, -0.25]}>
          <sphereGeometry args={[0.1, 24, 24]} />
          <meshStandardMaterial
            color="#FAF7F2"
            metalness={0.08}
            roughness={0.18}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroShowcase3D() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-56 h-56 rounded-full border border-gold/30 bg-gradient-to-br from-white/80 to-gold/10 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full select-none" aria-label="Interactive 3D gold jewellery showcase">
      {/* Subtle warm radial glow behind the 3D piece */}
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full bg-gradient-to-tr from-gold/15 via-white/60 to-plum/5 blur-2xl pointer-events-none"
      />
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 4.6], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 5, 5]} intensity={1.8} color="#FFFDF8" />
        <directionalLight position={[-4, -3, 2]} intensity={0.7} color="#C5A059" />
        <Environment preset="studio" environmentIntensity={0.5} />
        <JewelrySculpture />
      </Canvas>
    </div>
  );
}
