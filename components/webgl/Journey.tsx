"use client";
// The cinematic journey: one pinned canvas the camera travels through as the user
// scrolls. Real jewellery photos/GLBs (lib/products.ts) replace the procedural
// placeholders below without changing the camera or text choreography.
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, MeshReflectorMaterial } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, DepthOfField } from "@react-three/postprocessing";
import { useRef } from "react"; import * as THREE from "three";
import { scroll } from "@/lib/scroll"; import { quality, type Tier } from "@/lib/perf";
import { dolly, focus, stageAt } from "@/lib/journey";
import { heroProducts } from "@/lib/products"; import ProductAsset from "./ProductAsset";
const tmp = new THREE.Vector3(); const gold = { color: "#D6B06A", metalness: 1, roughness: 0.17 } as const;

function Rig({ spot, dof, bg }: { spot: React.RefObject<THREE.SpotLight>; dof: React.MutableRefObject<number>; bg: React.RefObject<THREE.Color> }) {
  const { s0, s1, t } = stageAt(0);
  useFrame(({ camera, pointer, scene }) => {
    const p = scroll.p, pos = dolly.getPoint(p), f = focus.getPoint(p);
    camera.position.lerp(tmp.set(pos.x + pointer.x * 0.3, pos.y + pointer.y * 0.15, pos.z), 0.07); camera.lookAt(f);
    const st = stageAt(p);
    dof.current = THREE.MathUtils.lerp(st.s0.dof, st.s1.dof, st.t);
    const col = new THREE.Color(st.s0.bg).lerp(new THREE.Color(st.s1.bg), st.t);
    if (scene.background instanceof THREE.Color) scene.background.lerp(col, 0.15);
    if (scene.fog) (scene.fog as THREE.Fog).color.lerp(col, 0.15);
    if (spot.current) { const sweep = THREE.MathUtils.clamp(1 - Math.abs(p - 0.12) / 0.15, 0, 1); spot.current.intensity = 8 + sweep * 120; }
  }); return null;
}
// A single "gemstone" that fills the screen around 35% scroll, acting as the
// necklace -> gemstone -> earring-world transition instead of a hard cut.
function GemstoneTunnel() { return (<mesh position={[0, 1.1, 2]}><icosahedronGeometry args={[1.4, 2]} />
  <meshPhysicalMaterial color="#8A1220" transmission={0.85} thickness={2} roughness={0.15} ior={1.8} attenuationColor="#C93B4E" attenuationDistance={1} /></mesh>); }
function Necklace() { return (<group position={[0, 1.1, 9]}>
  <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.9, 0.03, 16, 96, Math.PI * 1.4]} /><meshPhysicalMaterial {...gold} /></mesh>
  {Array.from({ length: 7 }).map((_, i) => { const a = -0.7 + i * 0.23; return <mesh key={i} position={[Math.sin(a) * 0.9, -Math.cos(a) * 0.3 - 0.1, 0]}><sphereGeometry args={[0.05, 16, 16]} /><meshPhysicalMaterial {...gold} /></mesh>; })}
  <mesh position={[0, -0.55, 0]}><octahedronGeometry args={[0.13]} /><meshPhysicalMaterial color="#C93B4E" transmission={0.7} roughness={0.1} ior={1.7} /></mesh></group>);
}
function EarringWorld({ tier }: { tier: Tier }) { return (<group position={[0, 1, -4]}>
  <group position={[0, 0, 1.5]} scale={1.1}><ProductAsset product={heroProducts[0]} /></group>
  <group position={[-1.3, -0.2, -1]} scale={0.7}><ProductAsset product={heroProducts[3]} /></group>
  {tier !== "mobile" && <group position={[1.2, 0.1, -2.5]} scale={0.6}><ProductAsset product={heroProducts[3]} /></group>}</group>); }
function Bangles() { return (<group position={[0, 1, -8]}>
  {[0, 1, 2].map(i => <mesh key={i} position={[0, i * 0.02, -i * 0.35]} rotation={[Math.PI / 2 - i * 0.05, 0, 0]}><torusGeometry args={[0.6, 0.05, 24, 64]} /><meshPhysicalMaterial {...gold} roughness={0.1 + i * 0.05} /></mesh>)}
  <group position={[0.6, 0, -1]} scale={0.5}><ProductAsset product={heroProducts[2]} /></group></group>); }
function GiftGlow() { return (<mesh position={[0, 1.2, -12]}><boxGeometry args={[0.9, 0.6, 0.9]} /><meshPhysicalMaterial color="#F3D9D6" emissive="#B8924A" emissiveIntensity={0.4} roughness={0.4} /></mesh>); }
function DoorwayLight() { return (<mesh position={[0, 1.4, -16]}><circleGeometry args={[1.6, 48]} /><meshBasicMaterial color="#FBF6EC" /></mesh>); }

export default function Journey({ tier }: { tier: Tier }) {
  const q = quality[tier]; const spot = useRef<THREE.SpotLight>(null!); const dof = useRef(0.02); const bg = useRef<THREE.Color>(null!);
  return (<Canvas dpr={q.dpr} camera={{ position: [0, 1.1, 14], fov: 32 }} gl={{ antialias: tier === "desktop" }} aria-hidden
    onCreated={({ scene }) => { scene.background = new THREE.Color("#050203"); scene.fog = new THREE.Fog("#050203", 6, 20); }}>
    <Environment resolution={256} frames={1}>
      <Lightformer form="rect" intensity={4} color="#FFE7C2" position={[-4, 4, 4]} scale={[5, 1.2, 1]} rotation-y={Math.PI / 3} />
      <Lightformer form="rect" intensity={2.2} color="#E58BA0" position={[4, 2, -6]} scale={[6, 1, 1]} rotation-y={-Math.PI / 2} />
    </Environment>
    <spotLight ref={spot} position={[-1.5, 4, 8]} angle={0.3} penumbra={0.9} intensity={8} color="#FFE7C2" target-position={[0, 1.1, 9]} />
    <mesh rotation-x={-Math.PI / 2} position={[0, -0.4, -3]}><planeGeometry args={[40, 40]} />
      {q.reflect ? <MeshReflectorMaterial blur={[200, 60]} resolution={512} mixStrength={4} mirror={0.4} color="#0A0405" roughness={0.9} depthScale={0.4} />
        : <meshStandardMaterial color="#0A0405" roughness={0.6} />}</mesh>
    <Necklace /><GemstoneTunnel /><EarringWorld tier={tier} /><Bangles /><GiftGlow /><DoorwayLight />
    <Rig spot={spot} dof={dof} bg={bg} />
    {q.post && <EffectComposer>
      <DepthOfField focusDistance={0.015} focalLength={dof.current} bokehScale={3} height={480} />
      <Bloom intensity={0.55} luminanceThreshold={0.8} mipmapBlur /><Vignette darkness={0.7} offset={0.25} /></EffectComposer>}
  </Canvas>);
}
