"use client";

import dynamic from "next/dynamic";
import { Suspense, useEffect, useRef, Component, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTier } from "@/lib/perf";
import { scroll } from "@/lib/scroll";
import { store } from "@/lib/store";
import { waLink } from "@/lib/whatsapp";
import { Sparkles, Phone, MessageCircle, Navigation, ArrowRight } from "lucide-react";

const JourneyWorld = dynamic(() => import("./webgl/Journey"), { ssr: false });
const Still = () => (
  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#5A1020,#050203_75%)]" />
);

class Boundary extends Component<{ children: ReactNode }, { e: boolean }> {
  state = { e: false };
  static getDerivedStateFromError() {
    return { e: true };
  }
  render() {
    return this.state.e ? <Still /> : this.props.children;
  }
}

const lines: [number, string, string][] = [
  [0.0, "j-mark", "RASI FANCY"],
  [0.06, "j-h1", "Discover your"],
  [0.1, "j-h1b", "little luxury."],
  [0.3, "j-jewel", "EVERY DETAIL MATTERS."],
  [0.52, "j-ear", "MAKE AN ENTRANCE."],
  [0.72, "j-bangle", "ADD A LITTLE SOMETHING."],
  [0.87, "j-gift", "FIND SOMETHING SPECIAL."],
  [0.97, "j-store", "COME SEE IT IN PERSON."],
];

export default function Journey() {
  const root = useRef<HTMLElement>(null);
  const tier = useTier();

  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth < 768) return;
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (s) => (scroll.p = s.progress),
        },
      });

      lines.forEach(([start, cls], i) => {
        const end = lines[i + 1] ? lines[i + 1][0] : 1;
        const span = Math.max(end - start, 0.05);
        tl.fromTo(
          `.${cls}`,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: span * 0.3 },
          start
        ).to(
          `.${cls}`,
          { opacity: 0, y: -24, duration: span * 0.3 },
          start + span * 0.65
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const cls =
    "absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 opacity-0 text-center pointer-events-none font-serif uppercase text-ivory";

  return (
    <>
      {/* =========================================================================
          DESKTOP VIEW (>= 768px): Cinematic 3D WebGL Camera Journey
          ========================================================================= */}
      <section
        ref={root}
        id="top"
        className="hidden md:block relative h-[700vh] bg-[#050203]"
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          {tier === "static" || tier === null ? (
            <Still />
          ) : (
            <Boundary>
              <Suspense fallback={<Still />}>
                <JourneyWorld tier={tier} />
              </Suspense>
            </Boundary>
          )}

          <div className="absolute inset-0">
            <p className={`j-mark ${cls} text-sm tracking-[0.4em] -translate-y-[38vh]`}>
              Rasi Fancy
            </p>
            <h2 className={`j-h1 ${cls} text-[6vw] leading-none`}>Discover your</h2>
            <h2 className={`j-h1b ${cls} text-[6vw] leading-none translate-y-[6vw]`}>
              little luxury.
            </h2>
            <h2 className={`j-jewel ${cls} text-6xl`}>Every detail matters.</h2>
            <h2 className={`j-ear ${cls} text-6xl`}>Make an entrance.</h2>
            <h2 className={`j-bangle ${cls} text-6xl`}>Add a little something.</h2>
            <h2 className={`j-gift ${cls} text-5xl text-wine`}>Find something special.</h2>
            <h2 className={`j-store ${cls} text-5xl text-wine`}>Come see it in person.</h2>
          </div>

          <a
            href="#featured"
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ivory/60 text-xs tracking-widest hover:text-ivory transition-colors"
          >
            SCROLL TO EXPLORE ↓
          </a>
        </div>
      </section>

      {/* =========================================================================
          MOBILE VIEW (< 768px): Sleek, Fast, Portable Hero Section
          ========================================================================= */}
      <section
        id="top-mobile"
        className="block md:hidden relative bg-[#070305] text-[#FBF6EC] pt-24 pb-12 px-5 overflow-hidden"
      >
        {/* Ambient Warm Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-[#5A1020]/30 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute top-1/3 -right-20 w-60 h-60 bg-[#D6B06A]/15 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Brand & Status Pills */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-[#D6B06A] uppercase tracking-[0.2em] mb-4 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Rasi Fancy · Coimbatore</span>
          </div>

          <div className="inline-flex items-center gap-2 text-[11px] text-[#A69B97] font-sans mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Open Today · 10:00 AM – 10:00 PM</span>
          </div>

          {/* Mobile Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl text-white font-normal leading-[1.1] mb-3 tracking-tight">
            Discover your <br />
            <span className="italic text-[#D6B06A]">little luxury.</span>
          </h1>

          <p className="text-sm text-[#D8C7B8]/85 font-sans font-light max-w-sm mb-6 leading-relaxed">
            Handcrafted traditional jewellery, vibrant bangles, elegant hair
            accessories & curated festive gifts in P N Pudur.
          </p>

          {/* Hero Visual Card (Optimized for Mobile) */}
          <div className="w-full max-w-sm rounded-2xl overflow-hidden border border-[#D6B06A]/30 bg-[#160B0E] shadow-2xl relative mb-6">
            <div className="aspect-[16/10] relative overflow-hidden">
              <img
                src="/images/story/img08-premium-gold.jpg"
                alt="Rasi Fancy Jewellery"
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0608] via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-left">
                <div>
                  <span className="text-[10px] uppercase font-sans tracking-widest text-[#D6B06A] block">
                    Festive Heritage
                  </span>
                  <p className="font-serif text-base text-white font-medium">
                    New Season Arrivals
                  </p>
                </div>
                <a
                  href="#featured"
                  className="w-8 h-8 rounded-full bg-[#D6B06A] text-[#070305] flex items-center justify-center shrink-0 shadow-lg"
                  aria-label="View featured items"
                >
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Action Touch Targets (Min 44px for thumb accessibility) */}
          <div className="w-full max-w-sm grid grid-cols-3 gap-2.5 mb-6">
            {store.phone ? (
              <a
                href={`tel:${store.phone}`}
                className="flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 active:scale-95 transition-all text-xs"
              >
                <Phone className="w-4 h-4 text-[#D6B06A]" />
                <span className="font-sans font-medium text-[11px]">Call</span>
              </a>
            ) : (
              <a
                href="#visit"
                className="flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 active:scale-95 transition-all text-xs"
              >
                <Phone className="w-4 h-4 text-[#D6B06A]" />
                <span className="font-sans font-medium text-[11px]">Store Info</span>
              </a>
            )}

            {waLink() ? (
              <a
                href={waLink()!}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 text-emerald-300 hover:bg-[#25D366]/30 active:scale-95 transition-all text-xs"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span className="font-sans font-medium text-[11px]">WhatsApp</span>
              </a>
            ) : (
              <a
                href="#visit"
                className="flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 active:scale-95 transition-all text-xs"
              >
                <MessageCircle className="w-4 h-4 text-[#D6B06A]" />
                <span className="font-sans font-medium text-[11px]">WhatsApp</span>
              </a>
            )}

            <a
              href={store.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 active:scale-95 transition-all text-xs"
            >
              <Navigation className="w-4 h-4 text-[#D6B06A]" />
              <span className="font-sans font-medium text-[11px]">Directions</span>
            </a>
          </div>

          {/* Mobile Category Quick-Filter Bar */}
          <div className="w-full max-w-sm">
            <p className="text-[10px] uppercase font-sans tracking-[0.25em] text-[#A69B97] mb-2.5 text-left">
              Explore Collections
            </p>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none snap-x -mx-5 px-5">
              {[
                { name: "✨ Featured", href: "#featured" },
                { name: "💫 New Arrivals", href: "#new" },
                { name: "🎁 Gift Boxes", href: "#featured" },
                { name: "📍 Store Location", href: "#visit" },
                { name: "📖 About Rasi", href: "#about" },
              ].map((c) => (
                <a
                  key={c.name}
                  href={c.href}
                  className="whitespace-nowrap px-3.5 py-2 rounded-full text-xs font-sans bg-[#1B0F13] border border-white/10 text-[#E5D7CC] active:bg-[#D6B06A] active:text-[#070305] transition-colors shrink-0 snap-start"
                >
                  {c.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
