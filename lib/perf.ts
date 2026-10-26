"use client";
import { useEffect, useState } from "react";
export type Tier = "static" | "mobile" | "tablet" | "desktop";
// PerformanceManager: one place that decides how much WebGL each device gets.
export function getTier(): Tier {
  try {
    const c = document.createElement("canvas");
    if (!(c.getContext("webgl2") || c.getContext("webgl")) || matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
    const n = navigator as any;
    if ((n.hardwareConcurrency || 4) <= 2 || (n.deviceMemory || 4) <= 2) return "static";
    return innerWidth < 768 ? "mobile" : innerWidth < 1200 ? "tablet" : "desktop";
  } catch { return "static"; }
}
export const quality: Record<Tier, { dpr: number | [number, number]; post: boolean; reflect: boolean; glass: boolean }> = {
  static: { dpr: 1, post: false, reflect: false, glass: false },
  mobile: { dpr: 1, post: false, reflect: false, glass: false },
  tablet: { dpr: 1.25, post: false, reflect: true, glass: false },
  desktop: { dpr: [1, 1.75], post: true, reflect: true, glass: true },
};
export function useTier() { const [t, s] = useState<Tier | null>(null); useEffect(() => s(getTier()), []); return t; }
