"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Lenis from "lenis"; import { gsap } from "gsap"; import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function Experience({ children }: { children: ReactNode }) {
  const [intro, setIntro] = useState(true), dot = useRef<HTMLDivElement>(null), label = useRef<HTMLSpanElement>(null), bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null, tick: ((t: number) => void) | null = null;
    if (!reduce) { lenis = new Lenis({ lerp: 0.09 }); lenis.on("scroll", ScrollTrigger.update); tick = (t) => lenis!.raf(t * 1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0); }
    const t = setTimeout(() => setIntro(false), reduce ? 200 : 1600);
    const fine = matchMedia("(pointer: fine)").matches; let off = () => {};
    if (fine && dot.current) {
      const x = gsap.quickTo(dot.current, "x", { duration: 0.25 }), y = gsap.quickTo(dot.current, "y", { duration: 0.25 });
      const mv = (e: MouseEvent) => { x(e.clientX); y(e.clientY); const el = (e.target as HTMLElement).closest("[data-cursor],a,button"); const l = el?.getAttribute("data-cursor") || ""; if (label.current) label.current.textContent = l; dot.current!.style.setProperty("--s", el ? (l ? "4.5" : "2.5") : "1"); };
      addEventListener("mousemove", mv); off = () => removeEventListener("mousemove", mv);
    }
    // Scroll progress bar
    if (!reduce && bar.current) {
      gsap.to(bar.current, { scaleX: 1, ease: "none", scrollTrigger: { start: "top top", end: "bottom bottom", scrub: 0 } });
    }
    return () => { clearTimeout(t); off(); if (tick) gsap.ticker.remove(tick); lenis?.destroy(); };
  }, []);
  return (<>
    <div aria-hidden={!intro} className={`fixed inset-0 z-[100] bg-[#14070C] grid place-items-center transition-opacity duration-700 ${intro ? "" : "opacity-0 pointer-events-none"}`}>
      <div className="text-center text-ivory"><p className={`font-serif uppercase tracking-[0.3em] text-2xl transition-transform duration-[1600ms] ${intro ? "scale-100" : "scale-110"}`}>Rasi Fancy</p>
        <div className="mt-5 h-px w-32 mx-auto bg-ivory/20 overflow-hidden"><div className="h-full bg-gold animate-[bar_1.4s_ease-out_forwards]" /></div></div></div>
    {/* Scroll progress indicator */}
    <div ref={bar} aria-hidden className="scroll-line w-full origin-left scale-x-0" style={{ height: "2px" }} />
    <div ref={dot} aria-hidden style={{ ["--s" as any]: 1 }} className="hidden [@media(pointer:fine)]:grid fixed top-0 left-0 z-[90] pointer-events-none -ml-2 -mt-2 w-4 h-4 rounded-full bg-white mix-blend-difference place-items-center transition-[scale] duration-300 [scale:var(--s)]"><span ref={label} className="text-[3px] text-black" /></div>
    {children}
  </>);
}
