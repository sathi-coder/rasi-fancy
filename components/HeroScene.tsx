"use client";
import { Canvas, useFrame } from "@react-three/fiber"; import { Float } from "@react-three/drei"; import { useRef } from "react"; import * as THREE from "three";
const gold = <meshStandardMaterial color="#C9A45C" metalness={1} roughness={0.25} />;
const wine = <meshStandardMaterial color="#6B1526" metalness={0.3} roughness={0.35} />;
function Earring({ p }: { p: [number, number, number] }) { return (<Float speed={1.5} floatIntensity={0.6} position={p}>
  <mesh><torusGeometry args={[0.28, 0.035, 16, 48]} />{gold}</mesh>
  <mesh position={[0, -0.55, 0]} scale={[0.6, 1, 0.6]}><sphereGeometry args={[0.32, 32, 32]} />{wine}</mesh></Float>); }
function Rig({ mobile }: { mobile: boolean }) {
  const g = useRef<THREE.Group>(null!);
  useFrame(({ pointer }) => { const s = Math.min(window.scrollY / 800, 1);
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, pointer.x * 0.4 + s * 1.2, 0.05);
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, -pointer.y * 0.2, 0.05);
    g.current.position.y = s * 1.5; });
  return (<group ref={g}>
    <Earring p={[-0.9, 0.5, 0]} /><Earring p={[0.9, 0.3, -0.3]} />
    <Float speed={1} position={[0, -0.6, 0.4]}><mesh rotation={[1.1, 0, 0]}><torusGeometry args={[0.6, 0.09, 24, 64]} />{gold}</mesh>
      <mesh position={[0, 0.65, 0]}><octahedronGeometry args={[0.2]} /><meshStandardMaterial color="#E9C6C1" roughness={0.1} metalness={0.2} /></mesh></Float>
    {!mobile && <Float speed={2} position={[1.5, -1, 0.5]}><mesh><octahedronGeometry args={[0.18]} />{wine}</mesh></Float>}
  </group>);
}
export default function HeroScene({ mobile }: { mobile: boolean }) {
  return (<Canvas dpr={mobile ? 1 : [1, 1.75]} camera={{ position: [0, 0, 5], fov: 40 }} aria-label="Floating earrings and ring">
    <ambientLight intensity={0.9} /><directionalLight position={[3, 4, 5]} intensity={2} />
    {!mobile && <pointLight position={[-4, -2, 3]} intensity={30} color="#E9C6C1" />}
    <Rig mobile={mobile} /></Canvas>);
}
