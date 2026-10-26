"use client";
// HTML text layer for the cinematic journey. Each line's opacity is driven by the
// same scroll.p used for the camera (lib/journey.ts stage %), so text emerges and
// clears as the camera passes through each jewellery scene — no hard section cuts.
import dynamic from "next/dynamic"; import { Suspense, useEffect, useRef, Component, type ReactNode } from "react";
import { gsap } from "gsap"; import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTier } from "@/lib/perf"; import { scroll } from "@/lib/scroll";
const JourneyWorld = dynamic(() => import("./webgl/Journey"), { ssr: false });
const Still = () => <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#5A1020,#050203_75%)]" />;
class Boundary extends Component<{ children: ReactNode }, { e: boolean }> { state = { e: false }; static getDerivedStateFromError() { return { e: true }; } render() { return this.state.e ? <Still /> : this.props.children; } }
// [stage start%, label className, headline]
const lines: [number, string, string][] = [
  [0.00, "j-mark", "RASI FANCY"], [0.06, "j-h1", "Discover your"], [0.10, "j-h1b", "little luxury."],
  [0.30, "j-jewel", "EVERY DETAIL MATTERS."], [0.52, "j-ear", "MAKE AN ENTRANCE."],
  [0.72, "j-bangle", "ADD A LITTLE SOMETHING."], [0.87, "j-gift", "FIND SOMETHING SPECIAL."],
  [0.97, "j-store", "COME SEE IT IN PERSON."],
];
export default function Journey() {
  const root = useRef<HTMLElement>(null), tier = useTier();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true, onUpdate: (s) => (scroll.p = s.progress) } });
      lines.forEach(([start, cls], i) => { const end = lines[i + 1] ? lines[i + 1][0] : 1; const span = Math.max(end - start, 0.05);
        tl.fromTo(`.${cls}`, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: span * 0.3 }, start)
          .to(`.${cls}`, { opacity: 0, y: -24, duration: span * 0.3 }, start + span * 0.65); });
    }, root); return () => ctx.revert();
  }, []);
  const cls = "absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 opacity-0 text-center pointer-events-none font-serif uppercase text-ivory";
  return (<section ref={root} className="relative h-[700vh] bg-[#050203]">
    <div className="sticky top-0 h-screen overflow-hidden">
      {tier === "static" || tier === null ? <Still /> : <Boundary><Suspense fallback={<Still />}><JourneyWorld tier={tier} /></Suspense></Boundary>}
      <div className="absolute inset-0">
        <p className={`j-mark ${cls} text-sm tracking-[0.4em] -translate-y-[38vh]`}>Rasi Fancy</p>
        <h2 className={`j-h1 ${cls} text-[11vw] md:text-[6vw] leading-none`}>Discover your</h2>
        <h2 className={`j-h1b ${cls} text-[11vw] md:text-[6vw] leading-none translate-y-[6vw]`}>little luxury.</h2>
        <h2 className={`j-jewel ${cls} text-[10vw] md:text-6xl`}>Every detail matters.</h2>
        <h2 className={`j-ear ${cls} text-[10vw] md:text-6xl`}>Make an entrance.</h2>
        <h2 className={`j-bangle ${cls} text-[10vw] md:text-6xl`}>Add a little something.</h2>
        <h2 className={`j-gift ${cls} text-[9vw] md:text-5xl text-wine`}>Find something special.</h2>
        <h2 className={`j-store ${cls} text-[9vw] md:text-5xl text-wine`}>Come see it in person.</h2>
      </div>
      <a href="#collections" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ivory/60 text-xs tracking-widest">SCROLL ↓</a>
    </div></section>);
}
