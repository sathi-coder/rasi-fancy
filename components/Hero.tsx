"use client";
import dynamic from "next/dynamic"; import { Suspense, useEffect, useRef, Component, type ReactNode } from "react";
import { gsap } from "gsap"; import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTier } from "@/lib/perf"; import { scroll } from "@/lib/scroll";
const HeroWorld = dynamic(() => import("./webgl/HeroWorld"), { ssr: false });
const Still = () => <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,#5A1020,#14070C_70%)]" />;
class Boundary extends Component<{ children: ReactNode }, { e: boolean }> { state = { e: false }; static getDerivedStateFromError() { return { e: true }; } render() { return this.state.e ? <Still /> : this.props.children; } }
export default function Hero() {
  const root = useRef<HTMLElement>(null), tier = useTier();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) return;
      gsap.from(".h-line", { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.12, delay: 1.3 });
      gsap.from(".h-sub", { opacity: 0, y: 20, duration: 0.9, delay: 1.9 });
      // Typography synced to the camera choreography in HeroWorld.tsx (comment at top of that file).
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true, onUpdate: (s) => (scroll.p = s.progress) } })
        .to(".h-sub", { opacity: 0, y: -30, duration: 0.08 }, 0.05)   // ~10%: hero product appears, sub-copy clears
        .to(".h-head", { scale: 1.3, opacity: 0, filter: "blur(8px)", duration: 0.15 }, 0.22) // ~30%: camera approaches
        .from(".h-mid", { opacity: 0, y: 20, duration: 0.1 }, 0.45)   // ~50%: second product appears
        .to(".h-mid", { opacity: 0, y: -20, duration: 0.08 }, 0.6)    // ~60%: typography transitions away
        .from(".h-end", { opacity: 0, y: 40, duration: 0.15 }, 0.72); // ~70-80%: heading toward collection world
    }, root);
    return () => ctx.revert();
  }, []);
  return (<section id="top" ref={root} className="relative h-[300vh] bg-[#14070C] text-ivory">
    <div className="sticky top-0 h-screen overflow-hidden">
      {tier === "static" || tier === null ? <Still /> : <Boundary><Suspense fallback={<Still />}><HeroWorld tier={tier} /></Suspense></Boundary>}
      <div className="relative z-10 h-full flex flex-col justify-end md:justify-center px-6 md:px-16 pb-28 md:pb-0 pointer-events-none">
        <h1 className="h-head font-serif uppercase leading-[0.92] text-[13vw] md:text-[8vw] tracking-tight">
          <span className="block overflow-hidden"><span className="h-line block">Discover your</span></span>
          <span className="block overflow-hidden"><span className="h-line block">little luxury.</span></span></h1>
        <div className="h-sub mt-6 max-w-sm pointer-events-auto"><p className="text-lg">Fashion accessories, gifts and everyday favourites.</p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <a href="#collections" data-cursor="OPEN" className="bg-ivory text-wine rounded-full px-6 py-3">Explore collections →</a>
            <a href="#visit" data-cursor="OPEN" className="border border-ivory/60 rounded-full px-6 py-3">Visit Rasi Fancy →</a></div></div>
        <p className="h-mid absolute left-6 md:left-16 top-1/2 -translate-y-1/2 font-serif text-xl md:text-3xl max-w-xs pointer-events-none opacity-0">Crafted details, close up.</p>
        <p className="h-end absolute right-6 md:right-16 bottom-28 md:bottom-16 font-serif text-2xl md:text-4xl max-w-xs text-right">Everyday fashion, elevated.</p>
      </div></div></section>);
}
