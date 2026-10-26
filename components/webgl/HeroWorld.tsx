"use client";
// Cinematic camera journey through real Rasi Fancy products.
// Scroll-progress choreography (scroll.p, 0..1):
//  0.00 dark  0.10 hero product silhouette appears  0.20 light sweep
//  0.30 camera approaches  0.40 camera passes hero product  0.50 second product appears
//  0.60 typography transitions (handled in Hero.tsx)  0.70 camera moves toward collection world
//  0.80 products recede  1.00 collection section begins
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, MeshReflectorMaterial } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { useRef } from "react"; import * as THREE from "three";
import { scroll } from "@/lib/scroll"; import { quality, type Tier } from "@/lib/perf";
import { heroProducts } from "@/lib/products"; import ProductAsset from "./ProductAsset";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const dolly = new THREE.CatmullRomCurve3([V(0, 1.3, 8), V(0.15, 1.25, 4.6), V(-0.3, 1.2, 1.6), V(0.1, 1.3, -1.8), V(-0.2, 1.35, -5), V(0, 1.5, -10)]);
const focus = new THREE.CatmullRomCurve3([V(0, 1, 3.5), V(0, 1.1, 1), V(0, 1.15, -1), V(0, 1.2, -3.5), V(0, 1.3, -7), V(0, 1.4, -14)]);
const tmp = V(0, 0, 0);
function Rig({ spot }: { spot: React.RefObject<THREE.SpotLight> }) {
  useFrame(({ camera, pointer }) => {
    const t = scroll.p, p = dolly.getPoint(t), f = focus.getPoint(t);
    camera.position.lerp(tmp.set(p.x + pointer.x * 0.35, p.y + pointer.y * 0.18, p.z), 0.06); camera.lookAt(f);
    if (spot.current) { // light sweep across the hero product, strongest around 10-30% scroll
      const sweep = THREE.MathUtils.clamp(1 - Math.abs(t - 0.2) / 0.25, 0, 1);
      spot.current.intensity = 15 + sweep * 90;
      spot.current.position.x = -2 + t * 5;
    }
  }); return null;
}
export default function HeroWorld({ tier }: { tier: Tier }) {
  const q = quality[tier]; const spot = useRef<THREE.SpotLight>(null!);
  return (<Canvas dpr={q.dpr} camera={{ position: [0, 1.3, 8], fov: 34 }} gl={{ antialias: tier === "desktop" }} aria-hidden>
    <color attach="background" args={["#0E0509"]} /><fog attach="fog" args={["#0E0509", 7, 22]} />
    <Environment resolution={256} frames={1}>
      <Lightformer form="rect" intensity={4} color="#FFE7C2" position={[-4, 4, 2]} scale={[5, 1.2, 1]} rotation-y={Math.PI / 3} />
      <Lightformer form="rect" intensity={2.5} color="#E58BA0" position={[4, 2, -5]} scale={[6, 1, 1]} rotation-y={-Math.PI / 2} />
    </Environment>
    <spotLight ref={spot} position={[-2, 5, 3]} angle={0.35} penumbra={0.8} intensity={15} color="#FFE7C2" target-position={[0, 1, 3.5]} />
    <mesh rotation-x={-Math.PI / 2}><planeGeometry args={[50, 50]} />
      {q.reflect ? <MeshReflectorMaterial blur={[250, 70]} resolution={512} mixStrength={4} mirror={0.5} color="#160A0E" roughness={0.9} depthScale={0.5} />
        : <meshStandardMaterial color="#160A0E" roughness={0.6} />}</mesh>
    {/* Hero product: on its own plinth, first thing revealed by the light sweep */}
    <mesh position={[0, 0.35, 3.5]}><cylinderGeometry args={[0.55, 0.6, 0.7, 48]} /><meshStandardMaterial color="#4A0E1B" roughness={0.5} /></mesh>
    <group position={[0, 1.15, 3.5]}><ProductAsset product={heroProducts[0]} scale={0.9} /></group>
    {/* Secondary products revealed deeper in the scene as the camera moves through it */}
    <group position={[-1.1, 1, -1]}><ProductAsset product={heroProducts[1]} scale={0.8} /></group>
    <group position={[1, 0.9, -3.5]}><ProductAsset product={heroProducts[2]} scale={0.7} /></group>
    {tier === "desktop" && <group position={[-0.6, 1, -7]}><ProductAsset product={heroProducts[3]} scale={0.6} /></group>}
    <Rig spot={spot} />
    {q.post && <EffectComposer><Bloom intensity={0.5} luminanceThreshold={0.82} mipmapBlur /><Vignette darkness={0.65} offset={0.3} /></EffectComposer>}
  </Canvas>);
}
