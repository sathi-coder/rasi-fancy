"use client";
// Clearly-marked placeholder used only when a product has neither a model nor a photo yet.
import type { HeroProduct } from "@/lib/products";
const gold = { color: "#D6B06A", metalness: 1, roughness: 0.18 } as const;
export default function DemoJewel({ kind }: { kind: HeroProduct["kind"] }) {
  if (kind === "necklace") return <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.5, 0.02, 16, 64, Math.PI * 1.3]} /><meshPhysicalMaterial {...gold} /></mesh>;
  if (kind === "bangle") return <mesh><torusGeometry args={[0.35, 0.045, 24, 64]} /><meshPhysicalMaterial {...gold} /></mesh>;
  if (kind === "hair") return <mesh><capsuleGeometry args={[0.06, 0.5, 8, 16]} /><meshPhysicalMaterial color="#F3D9D6" roughness={0.3} /></mesh>;
  return (<group><mesh position={[0, 0.3, 0]}><torusGeometry args={[0.22, 0.018, 16, 48]} /><meshPhysicalMaterial {...gold} /></mesh>
    <mesh position={[0, 0.05, 0]}><sphereGeometry args={[0.07, 32, 32]} /><meshPhysicalMaterial color="#F6EEE6" clearcoat={1} /></mesh></group>);
}
