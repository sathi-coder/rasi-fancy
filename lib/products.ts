// ===== REAL PRODUCT HERO CONFIG =====
// Put a real photo at the `image` path (transparent PNG/WEBP works best) and/or a real
// GLB at `model`. If `model` is missing/fails to load, the scene automatically falls
// back to the 2.5D photo. If neither exists, a demo placeholder is shown so nothing breaks.
export type HeroProduct = { id: string; name: string; model?: string; image?: string; depthMap?: string; kind: "earring" | "necklace" | "bangle" | "hair" | "accessory" };
export const heroProducts: HeroProduct[] = [
  { id: "hero-01", name: "Statement Earrings [ADD REAL PRODUCT]", model: "/models/products/hero-earring.glb", image: "/images/products/hero-earring.webp", kind: "earring" },
  { id: "hero-02", name: "Necklace [ADD REAL PRODUCT]", image: "/images/products/necklace.webp", kind: "necklace" },
  { id: "hero-03", name: "Bangles [ADD REAL PRODUCT]", image: "/images/products/bangles.webp", kind: "bangle" },
  { id: "hero-04", name: "Hair Accessory [ADD REAL PRODUCT]", image: "/images/products/hair.webp", kind: "hair" },
];
