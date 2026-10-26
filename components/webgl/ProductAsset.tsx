"use client";
// Renders a real product: tries a GLB model first, falls back to a 2.5D photo plane,
// and falls back again to a clearly-marked demo placeholder if neither asset exists.
import { Suspense, useState } from "react"; import { useGLTF } from "@react-three/drei";
import type { HeroProduct } from "@/lib/products"; import Photo25D from "./Photo25D"; import DemoJewel from "./DemoJewel";

function GLBModel({ src, onError }: { src: string; onError: () => void }) {
  try { const { scene } = useGLTF(src); return <primitive object={scene} />; }
  catch { onError(); return null; }
}
export default function ProductAsset({ product, scale = 1 }: { product: HeroProduct; scale?: number }) {
  const [modelFailed, setModelFailed] = useState(!product.model);
  if (!modelFailed) return (<Suspense fallback={null}><GLBModel src={product.model!} onError={() => setModelFailed(true)} /></Suspense>);
  if (product.image) return <Photo25D src={product.image} depthMap={product.depthMap} scale={scale} />;
  return <DemoJewel kind={product.kind} />;
}
