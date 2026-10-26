// One continuous scroll-driven camera journey (see components/webgl/Journey.tsx).
// Each stage is a % of total scroll. Camera dolly/focus are Catmull-Rom curves sampled
// at scroll.p; color/fog and text opacity are lerped between the stage boundaries below.
import * as THREE from "three";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const stages = [
  { p: 0.00, label: "dark",     bg: "#050203", fog: "#050203", dof: 0.02 },
  { p: 0.15, label: "necklace", bg: "#0E0509", fog: "#0E0509", dof: 0.015 },
  { p: 0.35, label: "gemstone", bg: "#2A0508", fog: "#2A0508", dof: 0.05 },
  { p: 0.55, label: "earrings", bg: "#0B0508", fog: "#0B0508", dof: 0.02 },
  { p: 0.75, label: "bangles",  bg: "#160A0E", fog: "#160A0E", dof: 0.02 },
  { p: 0.90, label: "gifts",    bg: "#5A1020", fog: "#5A1020", dof: 0.015 },
  { p: 1.00, label: "showroom", bg: "#FBF6EC", fog: "#FBF6EC", dof: 0 },
] as const;
// Camera moves forward through one long corridor; each stage owns a stretch of z.
export const dolly = new THREE.CatmullRomCurve3([
  V(0, 1.1, 14), V(0, 1.15, 9), V(0.4, 1.2, 5.5), V(-0.5, 1.3, 2), V(0.3, 1.35, -1.5),
  V(-0.3, 1.4, -5), V(0.2, 1.45, -8.5), V(0, 1.5, -12), V(0, 1.55, -16),
]);
export const focus = new THREE.CatmullRomCurve3([
  V(0, 1, 9), V(0, 1.05, 5), V(0, 1.1, 2), V(0, 1.15, -1), V(0, 1.2, -3.5),
  V(0, 1.25, -7), V(0, 1.3, -10.5), V(0, 1.35, -14), V(0, 1.4, -18),
]);
export function lerpColor(a: string, b: string, t: number) { return new THREE.Color(a).lerp(new THREE.Color(b), t).getStyle(); }
export function stageAt(p: number) {
  for (let i = 1; i < stages.length; i++) if (p <= stages[i].p) {
    const s0 = stages[i - 1], s1 = stages[i], t = (p - s0.p) / (s1.p - s0.p || 1);
    return { s0, s1, t };
  }
  const last = stages[stages.length - 1]; return { s0: last, s1: last, t: 0 };
}
