"use client";
/**
 * ImageStory.tsx — Cinematic scroll-driven visual journey
 * ========================================================
 * 7 real Rasi Fancy jewellery photographs, each with its own distinct
 * camera-movement / transition archetype using GSAP + ScrollTrigger.
 *
 * Section scroll budgets (sticky panels):
 *   01 – Bangle Close-up      300vh  zoom + push-in + reveal text
 *   02 – Bangles Worn          280vh  horizontal pan + depth parallax
 *   03 – Red / Gold            320vh  push-in + contrast bloom + particle warmth
 *   04 – Colourful Bangles     280vh  vertical camera-rise + depth
 *   05 – Traditional Necklace  300vh  pull-back reveal
 *   06 – Statement Earrings    280vh  focus-shift + editorial slide
 *   07 – Pearl Elegance        260vh  soft focus + horizontal drift
 *   Transition bridge          100vh  momentum connector (no pin)
 */

import { useEffect, useRef, type FC } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Sparkles, MessageCircle } from "lucide-react";
import { productWa } from "@/lib/whatsapp";

// ─── helpers ────────────────────────────────────────────────────────────────

const IMG = (name: string) => `/images/story/${name}`;

function useGSAP(
  cb: (ctx: gsap.Context) => void,
  root: React.RefObject<HTMLElement | null>
) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    if (typeof window !== "undefined" && window.innerWidth < 768) return;
    const ctx = gsap.context(cb, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

// ─── Scene 01 – Luxury Bangle Introduction ──────────────────────────────────

const Scene01: FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP((ctx) => {
    ctx.add(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=300%",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Initial cinematic reveal
      gsap.set(".s01-img", {
        scale: 1.18,
        filter: "blur(10px) brightness(0.55)",
        opacity: 0.55,
        x: "3%",
        y: "2%",
      });

      tl
        // 0–20%: image sharpens and comes forward
        .to(".s01-img", { opacity: 1, filter: "blur(0px) brightness(1)", scale: 1.1, x: "0%", y: "0%", duration: 0.22 }, 0)
        // 15–35%: eyebrow text fades in from below
        .from(".s01-eyebrow", { opacity: 0, y: 18, letterSpacing: "0.6em", duration: 0.15 }, 0.12)
        // 25–55%: headline letters rise
        .from(".s01-line1", { opacity: 0, yPercent: 105, duration: 0.18 }, 0.24)
        .from(".s01-line2", { opacity: 0, yPercent: 105, duration: 0.18 }, 0.30)
        // 40–70%: camera pushes deeper – image enlarges, moves slightly
        .to(".s01-img", { scale: 1.28, x: "-2%", y: "-3%", duration: 0.40 }, 0.38)
        // Clear text
        .to(".s01-eyebrow, .s01-line1, .s01-line2", { opacity: 0, y: -22, duration: 0.12 }, 0.65)
        // 75–100%: final zoom-blur into transition
        .to(".s01-img", { scale: 1.45, filter: "blur(12px) brightness(1.18)", duration: 0.30 }, 0.72)
        // BG parallax (slower)
        .to(".s01-bg", { yPercent: -14, duration: 1 }, 0)
        // Overlay fades away early to let image shine
        .to(".s01-overlay", { opacity: 0, duration: 0.25 }, 0.08);
    });
  }, root);

  return (
    <section
      ref={root}
      id="s01"
      aria-label="Luxury bangle introduction"
      className="relative overflow-hidden bg-[#0A0404]"
      style={{ height: "400vh" }}
    >
      <div className="sticky top-0 h-screen overflow-hidden" style={{ perspective: "900px" }}>
        {/* BG layer (moves slower – parallax) */}
        <div className="s01-bg absolute -inset-16 will-change-transform">
          <img
            src={IMG("img01-bangles-closeup.jpg")}
            alt=""
            aria-hidden
            className="w-full h-full object-cover opacity-20 blur-sm"
            loading="eager"
          />
        </div>

        {/* Main image */}
        <div className="s01-img absolute inset-0 will-change-transform">
          <img
            src={IMG("img01-bangles-closeup.jpg")}
            alt="Close-up of ornate gold bangles at Rasi Fancy"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>

        {/* Dark vignette overlay */}
        <div className="s01-overlay absolute inset-0 bg-gradient-to-b from-[#0A0404]/70 via-transparent to-[#0A0404]/80" />

        {/* Typography */}
        <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-20 pointer-events-none z-10">
          <span className="s01-eyebrow block text-[#B8924A] text-xs md:text-sm tracking-[0.55em] uppercase mb-5 font-light">
            The Art of Detail
          </span>
          <div className="overflow-hidden">
            <h2 className="s01-line1 font-serif uppercase text-ivory text-[12vw] md:text-[7vw] leading-none tracking-tighter">
              RASI
            </h2>
          </div>
          <div className="overflow-hidden">
            <h2 className="s01-line2 font-serif uppercase text-[#B8924A] text-[12vw] md:text-[7vw] leading-none tracking-tighter">
              FANCY
            </h2>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ivory/40 z-20">
          <span className="text-[10px] tracking-[0.4em] uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-ivory/40 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
};

// ─── Transition 01→02 ───────────────────────────────────────────────────────

const Bridge01: FC = () => (
  <div className="h-0 bg-[#0A0404]" aria-hidden />
);

// ─── Scene 02 – Jewellery in Real Life ──────────────────────────────────────

const Scene02: FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP((ctx) => {
    ctx.add(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=280%",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      });

      gsap.set(".s02-img", { scale: 1.12, x: "6%", filter: "blur(8px) brightness(0.6)", opacity: 0.7 });

      tl
        // Image emerges
        .to(".s02-img", { opacity: 1, filter: "blur(0px) brightness(1)", scale: 1.05, x: "0%", duration: 0.25 }, 0)
        // BG parallax (slower than main)
        .to(".s02-bg", { xPercent: -8, duration: 1 }, 0)
        // FG element moves faster
        .to(".s02-fg", { xPercent: 4, yPercent: -5, duration: 1 }, 0)
        // Text
        .from(".s02-txt1", { opacity: 0, x: -30, duration: 0.15 }, 0.18)
        .from(".s02-txt2", { opacity: 0, x: -30, duration: 0.15 }, 0.26)
        // Horizontal camera pan
        .to(".s02-img", { x: "-7%", scale: 1.18, duration: 0.50 }, 0.28)
        // Exit text
        .to(".s02-txt1, .s02-txt2", { opacity: 0, x: -40, duration: 0.12 }, 0.64)
        // Zoom blur for transition
        .to(".s02-img", { scale: 1.38, filter: "blur(14px) brightness(1.1)", duration: 0.30 }, 0.72);
    });
  }, root);

  return (
    <section
      ref={root}
      id="s02"
      aria-label="Bangles being worn"
      className="relative overflow-hidden bg-[#0C0708]"
      style={{ height: "380vh" }}
    >
      <div className="sticky top-0 h-screen overflow-hidden" style={{ perspective: "900px" }}>
        {/* BG layer */}
        <div className="s02-bg absolute -inset-16 will-change-transform">
          <img
            src={IMG("img02-bangles-worn.jpg")}
            alt=""
            aria-hidden
            className="w-full h-full object-cover opacity-15 blur-lg scale-110"
          />
        </div>

        {/* Main image */}
        <div className="s02-img absolute inset-0 will-change-transform">
          <img
            src={IMG("img02-bangles-worn.jpg")}
            alt="Woman wearing gold and colourful bangles with mehndi"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Depth vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C0708]/65 via-transparent to-[#0C0708]/55" />

        {/* FG accent */}
        <div className="s02-fg absolute inset-0 bg-gradient-to-t from-[#0C0708]/50 via-transparent to-transparent will-change-transform" />

        {/* Typography */}
        <div className="absolute inset-0 flex flex-col justify-end px-8 md:px-20 pb-24 pointer-events-none z-10">
          <div className="overflow-hidden mb-2">
            <p className="s02-txt1 font-serif text-ivory text-[8vw] md:text-[4.5vw] leading-none">
              Wear your moment.
            </p>
          </div>
          <div className="overflow-hidden">
            <p className="s02-txt2 font-serif text-[#B8924A] text-[5.5vw] md:text-[3vw] leading-snug mt-3">
              Style that feels like you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── Scene 03 – Red / Gold Luxury ───────────────────────────────────────────

const Scene03: FC = () => {
  const root = useRef<HTMLElement>(null);
  const particleRef = useRef<HTMLCanvasElement>(null);

  useGSAP((ctx) => {
    ctx.add(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=320%",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
          onUpdate: (s) => {
            // Animate warm light particles intensity with progress
            if (particleRef.current) {
              particleRef.current.style.opacity = String(
                Math.min(0.65, s.progress * 1.4)
              );
            }
          },
        },
      });

      gsap.set(".s03-img", { scale: 1.08, filter: "blur(8px) brightness(0.65) saturate(0.8)", opacity: 0.65 });

      tl
        .to(".s03-img", { opacity: 1, scale: 1.05, filter: "blur(0px) brightness(1) saturate(1.15)", duration: 0.22 }, 0)
        .to(".s03-bg", { yPercent: -10, duration: 1 }, 0)
        .from(".s03-txt1", { opacity: 0, y: 26, duration: 0.15 }, 0.20)
        .from(".s03-txt2", { opacity: 0, y: 26, duration: 0.15 }, 0.28)
        // Camera push deepens
        .to(".s03-img", { scale: 1.26, duration: 0.55 }, 0.30)
        // Contrast / drama increase
        .to(".s03-img", { filter: "blur(0px) brightness(1.06) contrast(1.08) saturate(1.3)", duration: 0.40 }, 0.25)
        .to(".s03-txt1, .s03-txt2", { opacity: 0, y: -22, duration: 0.12 }, 0.62)
        // Exit blur
        .to(".s03-img", { scale: 1.44, filter: "blur(13px) brightness(1.2)", duration: 0.32 }, 0.70);
    });
  }, root);

  // Light particle canvas
  useEffect(() => {
    const canvas = particleRef.current;
    if (!canvas) return;
    const W = canvas.width = canvas.offsetWidth;
    const H = canvas.height = canvas.offsetHeight;
    const ctx = canvas.getContext("2d")!;
    type P = { x: number; y: number; r: number; a: number; da: number; dx: number; dy: number; hue: number };
    const pts: P[] = Array.from({ length: 38 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: 1.2 + Math.random() * 2.5,
      a: Math.random(), da: 0.003 + Math.random() * 0.006,
      dx: (Math.random() - 0.5) * 0.35, dy: -(0.08 + Math.random() * 0.22),
      hue: 38 + Math.random() * 22,
    }));
    let raf: number;
    function draw() {
      ctx.clearRect(0, 0, W, H);
      pts.forEach((p) => {
        p.x += p.dx; p.y += p.dy; p.a = Math.abs(Math.sin(p.a + p.da));
        if (p.y < -10) { p.y = H + 5; p.x = Math.random() * W; }
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.5);
        g.addColorStop(0, `hsla(${p.hue},88%,68%,${p.a * 0.7})`);
        g.addColorStop(1, "transparent");
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = g; ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      ref={root}
      id="s03"
      aria-label="Red and gold luxury bangles"
      className="relative overflow-hidden bg-[#1A0406]"
      style={{ height: "420vh" }}
    >
      <div className="sticky top-0 h-screen overflow-hidden" style={{ perspective: "900px" }}>
        {/* BG parallax */}
        <div className="s03-bg absolute -inset-16 will-change-transform">
          <img
            src={IMG("img03-red-gold.jpg")}
            alt=""
            aria-hidden
            className="w-full h-full object-cover opacity-20 blur-md scale-110"
          />
        </div>

        {/* Main image */}
        <div className="s03-img absolute inset-0 will-change-transform">
          <img
            src={IMG("img03-red-gold.jpg")}
            alt="Gold bangles resting on deep red embroidered fabric"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Deep red vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A0406]/50 via-transparent to-[#1A0406]/70" />

        {/* Warm particle canvas */}
        <canvas
          ref={particleRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-0 will-change-opacity"
          style={{ mixBlendMode: "screen" }}
          aria-hidden
        />

        {/* Typography – centred */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none z-20 px-6">
          <p className="s03-txt1 font-serif text-ivory text-[9vw] md:text-[5.5vw] leading-none tracking-tight drop-shadow-lg">
            Make it memorable.
          </p>
          <p className="s03-txt2 font-serif text-[#D6B06A] text-[6vw] md:text-[3.5vw] leading-snug mt-4 drop-shadow">
            Make it yours.
          </p>
        </div>
      </div>
    </section>
  );
};

// ─── Scene 04 – Colour ───────────────────────────────────────────────────────

const Scene04: FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP((ctx) => {
    ctx.add(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=280%",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Start: image vertically offset (camera is below, looking up)
      gsap.set(".s04-img", {
        scale: 1.15,
        y: "8%",
        filter: "blur(7px) brightness(0.6) saturate(0.7)",
        opacity: 0.65,
      });

      tl
        .to(".s04-img", { opacity: 1, filter: "blur(0px) brightness(1) saturate(1.2)", y: "0%", scale: 1.08, duration: 0.25 }, 0)
        // Camera rises – image moves up
        .to(".s04-img", { y: "-6%", scale: 1.22, duration: 0.55 }, 0.28)
        .to(".s04-bg", { yPercent: -12, duration: 1 }, 0)
        // Foreground element pops forward faster
        .to(".s04-fg", { yPercent: -18, scale: 1.04, duration: 1 }, 0)
        .from(".s04-txt1", { opacity: 0, y: 24, duration: 0.16 }, 0.22)
        .from(".s04-txt2", { opacity: 0, y: 24, duration: 0.16 }, 0.30)
        .to(".s04-txt1, .s04-txt2", { opacity: 0, y: -22, duration: 0.12 }, 0.65)
        // Mask-circle bangle transition out
        .to(".s04-img", {
          clipPath: "circle(0% at 50% 50%)",
          filter: "blur(16px)",
          duration: 0.30,
        }, 0.72);
    });
  }, root);

  return (
    <section
      ref={root}
      id="s04"
      aria-label="Colourful bangles"
      className="relative overflow-hidden bg-[#0D0610]"
      style={{ height: "380vh" }}
    >
      <div className="sticky top-0 h-screen overflow-hidden" style={{ perspective: "900px" }}>
        {/* BG */}
        <div className="s04-bg absolute -inset-16 will-change-transform">
          <img
            src={IMG("img04-colorful.jpg")}
            alt=""
            aria-hidden
            className="w-full h-full object-cover opacity-15 blur-xl scale-110"
          />
        </div>

        {/* Main image – start with circular reveal from bangle shape */}
        <div
          className="s04-img absolute inset-0 will-change-transform"
          style={{ clipPath: "circle(72% at 50% 50%)" }}
        >
          <img
            src={IMG("img04-colorful.jpg")}
            alt="Stacked pink and blue bangles with dramatic bokeh lighting"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Foreground glow layer */}
        <div className="s04-fg absolute inset-0 pointer-events-none will-change-transform">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(180,50,180,.12),transparent_65%)]" />
        </div>

        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0610]/65 via-transparent to-[#0D0610]/40" />

        {/* Typography */}
        <div className="absolute inset-0 flex flex-col justify-end px-8 md:px-20 pb-28 pointer-events-none z-10">
          <p className="s04-txt1 font-serif text-ivory text-[9vw] md:text-[5vw] leading-none">
            Colour your style.
          </p>
          <p className="s04-txt2 font-serif text-[#E86FC0] text-[6vw] md:text-[3.2vw] leading-snug mt-3">
            Find your shade.
          </p>
        </div>
      </div>
    </section>
  );
};

// ─── Scene 05 – Traditional Necklace ────────────────────────────────────────

const Scene05: FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP((ctx) => {
    ctx.add(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=300%",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Start zoomed in – necklace partially visible
      gsap.set(".s05-img", {
        scale: 1.35,
        y: "5%",
        filter: "blur(5px) brightness(0.55)",
        opacity: 0.65,
      });

      tl
        .to(".s05-img", { opacity: 1, filter: "blur(0px) brightness(1)", duration: 0.22 }, 0)
        // Camera pulls back – scale decreases, full jewellery revealed
        .to(".s05-img", { scale: 1.06, y: "0%", duration: 0.55, ease: "power1.out" }, 0.12)
        .to(".s05-bg", { yPercent: -10, duration: 1 }, 0)
        .from(".s05-txt1", { opacity: 0, y: 28, duration: 0.16 }, 0.28)
        .from(".s05-txt2", { opacity: 0, y: 28, duration: 0.16 }, 0.36)
        // Subtle parallax drift
        .to(".s05-img", { x: "1.5%", duration: 0.60 }, 0.30)
        .to(".s05-txt1, .s05-txt2", { opacity: 0, y: -22, duration: 0.12 }, 0.65)
        // Exit: zoom into earring detail
        .to(".s05-img", { scale: 1.55, x: "8%", filter: "blur(14px) brightness(1.15)", duration: 0.32 }, 0.70);
    });
  }, root);

  return (
    <section
      ref={root}
      id="s05"
      aria-label="Traditional necklace set"
      className="relative overflow-hidden bg-[#0B0907]"
      style={{ height: "400vh" }}
    >
      <div className="sticky top-0 h-screen overflow-hidden" style={{ perspective: "900px" }}>
        <div className="s05-bg absolute -inset-16 will-change-transform">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_50%_40%,#2A1A08,#050300_75%)]" />
        </div>

        {/* Main image – dramatic black reflective surface */}
        <div className="s05-img absolute inset-0 will-change-transform">
          <img
            src={IMG("img05-necklace.jpg")}
            alt="Gold necklace with ruby gemstones and matching earrings on black reflective surface"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Gold shimmer overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[#0B0907]/60 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/50 via-transparent to-[#0B0907]/30 pointer-events-none" />

        {/* Typography – upper right, offset from jewellery */}
        <div className="absolute right-6 md:right-14 top-1/2 -translate-y-1/2 text-right pointer-events-none z-10 max-w-xs">
          <p className="s05-txt1 font-serif text-ivory text-[9vw] md:text-[4.5vw] leading-tight">
            Timeless.
          </p>
          <p className="s05-txt2 font-serif text-[#B8924A] text-[5vw] md:text-[2.4vw] leading-snug mt-3">
            Tradition,<br />reimagined.
          </p>
        </div>
      </div>
    </section>
  );
};

// ─── Scene 06 – Statement Earrings ──────────────────────────────────────────

const Scene06: FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP((ctx) => {
    ctx.add(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=280%",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      });

      gsap.set(".s06-img", {
        scale: 1.22,
        filter: "blur(9px) brightness(0.5) saturate(0.6)",
        opacity: 0.6,
      });
      gsap.set(".s06-focus", { filter: "blur(6px)", opacity: 0 });

      tl
        // Image emerges – slightly zoomed out
        .to(".s06-img", { opacity: 1, filter: "blur(0px) brightness(1) saturate(1.1)", scale: 1.08, duration: 0.24 }, 0)
        // Focus shifts: earring detail sharpens
        .to(".s06-focus", { opacity: 1, filter: "blur(0px)", duration: 0.20 }, 0.18)
        // Camera moves toward ear
        .to(".s06-img", { scale: 1.22, x: "-3%", y: "-2%", duration: 0.50 }, 0.28)
        // BG moves slower
        .to(".s06-bg", { xPercent: -6, duration: 1 }, 0)
        .from(".s06-txt1", { opacity: 0, y: 24, duration: 0.16 }, 0.22)
        .from(".s06-txt2", { opacity: 0, y: 24, duration: 0.16 }, 0.30)
        // Shift toward second earring
        .to(".s06-img", { x: "4%", scale: 1.30, duration: 0.28 }, 0.55)
        .to(".s06-txt1, .s06-txt2", { opacity: 0, y: -24, duration: 0.12 }, 0.63)
        // Exit: zoom toward pearl earring
        .to(".s06-img", { scale: 1.52, filter: "blur(15px) brightness(1.2)", duration: 0.32 }, 0.70);
    });
  }, root);

  return (
    <section
      ref={root}
      id="s06"
      aria-label="Statement earrings"
      className="relative overflow-hidden bg-[#0E0B0A]"
      style={{ height: "380vh" }}
    >
      <div className="sticky top-0 h-screen overflow-hidden" style={{ perspective: "900px" }}>
        {/* BG layer */}
        <div className="s06-bg absolute -inset-16 will-change-transform">
          <img
            src={IMG("img06-earrings.jpg")}
            alt=""
            aria-hidden
            className="w-full h-full object-cover opacity-12 blur-xl scale-110"
          />
        </div>

        {/* Main image */}
        <div className="s06-img absolute inset-0 will-change-transform">
          <img
            src={IMG("img06-earrings.jpg")}
            alt="Pearl and crystal leaf earrings worn and held, editorial close-up"
            className="w-full h-full object-cover object-[center_30%]"
          />
        </div>

        {/* Focus layer – editorial sharp highlight */}
        <div className="s06-focus absolute inset-0 will-change-transform pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_60%_40%,rgba(220,190,120,.08),transparent)]" />
        </div>

        {/* Soft vignette for the lighter editorial image */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E0B0A]/40 via-transparent to-[#0E0B0A]/65 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E0B0A]/30 via-transparent to-transparent pointer-events-none" />

        {/* Typography – left */}
        <div className="absolute left-8 md:left-16 bottom-24 pointer-events-none z-10">
          <p className="s06-txt1 font-serif text-ivory text-[9vw] md:text-[4.8vw] leading-none">
            Make an entrance.
          </p>
          <p className="s06-txt2 font-serif text-[#B8924A] text-[5.5vw] md:text-[2.8vw] leading-snug mt-3">
            Let the details speak.
          </p>
        </div>
      </div>
    </section>
  );
};

// ─── Scene 07 – Pearl / Everyday Elegance ───────────────────────────────────

const Scene07: FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP((ctx) => {
    ctx.add(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=260%",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      });

      gsap.set(".s07-img", {
        scale: 1.1,
        filter: "blur(10px) brightness(0.6) saturate(0.5)",
        opacity: 0.6,
        x: "-3%",
      });

      tl
        .to(".s07-img", { opacity: 1, filter: "blur(0px) brightness(1) saturate(1.05)", scale: 1.04, x: "0%", duration: 0.28 }, 0)
        // Slow zoom
        .to(".s07-img", { scale: 1.14, duration: 0.55 }, 0.25)
        // Subtle horizontal drift
        .to(".s07-img", { x: "2%", duration: 0.70 }, 0.20)
        // Soft light sweep
        .to(".s07-sweep", { x: "100%", opacity: 0.6, duration: 0.45 }, 0.15)
        .to(".s07-bg", { xPercent: -6, duration: 1 }, 0)
        .from(".s07-txt1", { opacity: 0, y: 24, duration: 0.16 }, 0.25)
        .from(".s07-txt2", { opacity: 0, y: 24, duration: 0.16 }, 0.33)
        .to(".s07-txt1, .s07-txt2", { opacity: 0, y: -22, duration: 0.14 }, 0.70)
        // Gentle exit
        .to(".s07-img", { filter: "blur(8px) brightness(1.1)", duration: 0.25 }, 0.77);
    });
  }, root);

  return (
    <section
      ref={root}
      id="s07"
      aria-label="Pearl everyday elegance"
      className="relative overflow-hidden bg-[#F5F0E8]"
      style={{ height: "360vh" }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* BG soft layer */}
        <div className="s07-bg absolute -inset-16 will-change-transform">
          <img
            src={IMG("img07-pearl.jpg")}
            alt=""
            aria-hidden
            className="w-full h-full object-cover opacity-20 blur-2xl scale-110"
          />
        </div>

        {/* Main image */}
        <div className="s07-img absolute inset-0 will-change-transform">
          <img
            src={IMG("img07-pearl.jpg")}
            alt="Delicate pearl earrings on soft white satin fabric"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Soft light sweep */}
        <div
          className="s07-sweep absolute inset-0 pointer-events-none will-change-transform"
          style={{
            background:
              "linear-gradient(105deg, transparent 30%, rgba(255,248,235,.28) 50%, transparent 70%)",
            transform: "translateX(-100%)",
          }}
        />

        {/* Vignettes */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F5F0E8]/50 via-transparent to-[#F5F0E8]/65 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F5F0E8]/40 via-transparent to-[#F5F0E8]/40 pointer-events-none" />

        {/* Typography – soft, dark on light */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none z-10 px-8">
          <p className="s07-txt1 font-serif text-[#2A1A10] text-[8vw] md:text-[4.5vw] leading-tight">
            Small details.
          </p>
          <p className="s07-txt2 font-serif text-[#6B4A30] text-[5.5vw] md:text-[3vw] leading-snug mt-3">
            Big difference.
          </p>
        </div>
      </div>
    </section>
  );
};

// ─── Collection Bridge ────────────────────────────────────────────────────────

const CollectionBridge: FC = () => {
  const root = useRef<HTMLDivElement>(null);

  useGSAP((ctx) => {
    ctx.add(() => {
      gsap.from(".cb-line", {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power3.out",
        stagger: 0.14,
        scrollTrigger: { trigger: root.current, start: "top 75%", end: "top 35%", scrub: true },
      });
      gsap.from(".cb-bar", {
        scaleX: 0,
        transformOrigin: "left",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 70%", end: "top 40%", scrub: true },
      });
    });
  }, root);

  return (
    <div
      ref={root}
      className="bg-[#0A0505] text-ivory px-8 md:px-20 py-28 md:py-40 overflow-hidden"
      id="collections"
    >
      <div className="cb-bar h-px w-full bg-gradient-to-r from-transparent via-[#B8924A] to-transparent mb-16 will-change-transform" />
      <p className="cb-line text-[10px] md:text-xs tracking-[0.55em] text-[#B8924A] uppercase mb-6">
        Explore the Collection
      </p>
      <h2 className="cb-line font-serif text-[11vw] md:text-[6vw] leading-none tracking-tighter uppercase">
        Discover
      </h2>
      <h2 className="cb-line font-serif text-[11vw] md:text-[6vw] leading-none tracking-tighter uppercase text-[#B8924A]">
        Rasi Fancy.
      </h2>
      <p className="cb-line mt-8 text-ivory/65 max-w-lg text-lg leading-relaxed">
        Fashion accessories, traditional jewellery, gifts and everyday favourites — curated for every occasion.
      </p>
      <div className="cb-line mt-10 flex gap-4 flex-wrap">
        <a
          href="#featured"
          className="inline-block border border-[#B8924A] text-[#B8924A] rounded-full px-7 py-3 text-sm tracking-widest uppercase hover:bg-[#B8924A] hover:text-[#0A0505] transition-all duration-400"
        >
          Shop Now
        </a>
        <a
          href="#visit"
          className="inline-block border border-ivory/30 text-ivory/70 rounded-full px-7 py-3 text-sm tracking-widest uppercase hover:border-ivory hover:text-ivory transition-all duration-400"
        >
          Visit Store →
        </a>
      </div>
      <div className="cb-bar h-px w-full bg-gradient-to-r from-transparent via-[#B8924A]/40 to-transparent mt-16 will-change-transform" />
    </div>
  );
};

// ─── Category Grid ────────────────────────────────────────────────────────────

const CATS = [
  { label: "Jewellery", emoji: "💎", img: "img05b-necklace-crop.jpg", col: "from-[#0B0907] to-[#2A1A08]" },
  { label: "Earrings", emoji: "💫", img: "img06-earrings.jpg", col: "from-[#0E0B0A] to-[#1E1410]" },
  { label: "Bangles", emoji: "✨", img: "img01-bangles-closeup.jpg", col: "from-[#0A0404] to-[#251008]" },
  { label: "Colourful", emoji: "🎨", img: "img04-colorful.jpg", col: "from-[#0D0610] to-[#240828]" },
  { label: "Necklace Sets", emoji: "👑", img: "img09-necklace-product.jpg", col: "from-[#1A0A04] to-[#3A1A08]" },
  { label: "Pearl", emoji: "🤍", img: "img07-pearl.jpg", col: "from-[#1A1814] to-[#2E2A20]" },
  { label: "Gifts", emoji: "🎁", img: "img02-bangles-worn.jpg", col: "from-[#0A0404] to-[#201008]" },
  { label: "Lifestyle", emoji: "🌿", img: "img03-red-gold.jpg", col: "from-[#1A0406] to-[#300808]" },
];

const CategoryGrid: FC = () => {
  const root = useRef<HTMLDivElement>(null);

  useGSAP((ctx) => {
    ctx.add(() => {
      gsap.utils.toArray<HTMLElement>(".cat-card").forEach((el, i) => {
        gsap.from(el, {
          opacity: 0,
          y: 50,
          scale: 0.94,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "top 55%",
            scrub: true,
          },
        });
      });
    });
  }, root);

  return (
    <div ref={root} className="bg-[#0A0505] px-6 md:px-16 pb-24">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {CATS.map((c) => (
          <div
            key={c.label}
            className={`cat-card relative aspect-[3/4] rounded-sm overflow-hidden bg-gradient-to-b ${c.col} group cursor-pointer will-change-transform`}
          >
            {c.img && (
              <img
                src={IMG(c.img)}
                alt={c.label}
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-700 scale-105 group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
              <span className="text-xl md:text-2xl">{c.emoji}</span>
              <p className="font-serif text-ivory text-lg md:text-xl leading-tight mt-1">{c.label}</p>
            </div>
            <div className="absolute top-3 right-3 w-6 h-6 rounded-full border border-ivory/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-ivory text-xs">→</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Mobile Optimized Visual Feed ──────────────────────────────────────────

const MOBILE_STORIES = [
  {
    tag: "HERITAGE BANGLES",
    title: "Gold Detail & Artisan Filigree",
    desc: "Intricately embossed traditional bangles layered for celebrations and festive occasions.",
    img: "img01-bangles-closeup.jpg",
    waQuery: "Traditional Gold Bangles Collection",
  },
  {
    tag: "EVERYDAY ELEGANCE",
    title: "Grace in Every Movement",
    desc: "Lightweight, comfortable pieces designed for effortless daily wear and modern styling.",
    img: "img02-bangles-worn.jpg",
    waQuery: "Everyday Wear Bangles and Bracelets",
  },
  {
    tag: "FESTIVE TRADITIONS",
    title: "Crimson & Radiant Gold",
    desc: "Warm silk accents paired with rich heritage gold inlays for bridal and festive events.",
    img: "img03-red-gold.jpg",
    waQuery: "Festive Red and Gold Jewellery Collection",
  },
  {
    tag: "PLAYFUL ACCENTS",
    title: "Pastels & Contemporary Tones",
    desc: "Enamel bangles and pastel accessories that bring modern color to any attire.",
    img: "img04-colorful.jpg",
    waQuery: "Pastel Bangles and Modern Accessories",
  },
  {
    tag: "STATEMENT CHOKERS",
    title: "Royal Necklace Craftsmanship",
    desc: "Handcrafted choker and necklace ensembles with delicate emerald and ruby tone stones.",
    img: "img05-necklace.jpg",
    waQuery: "Traditional Necklace and Choker Sets",
  },
  {
    tag: "ARTISAN DROPS",
    title: "Jhumkas & Festive Earrings",
    desc: "Classic bells, filigree studs, and cascading pearl drops for statement charm.",
    img: "img06-earrings.jpg",
    waQuery: "Jhumkas and Hanging Earrings Collection",
  },
  {
    tag: "TIMELESS PEARLS",
    title: "Lustrous Pearl Creations",
    desc: "Subtle, iridescent pearl strands and accessories celebrating refined sophistication.",
    img: "img07-pearl.jpg",
    waQuery: "Pearl Jewellery and Accessories",
  },
];

const MobileStoryFeed: FC = () => {
  return (
    <section className="bg-[#0A0406] px-5 py-12 text-[#FBF6EC] border-t border-white/5">
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-1.5 text-xs font-sans uppercase tracking-[0.25em] text-[#D6B06A] mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          The Visual Journal
        </span>
        <h2 className="font-serif text-3xl text-white font-light">
          Crafted For <span className="italic text-[#D6B06A]">Celebration</span>
        </h2>
        <p className="text-xs text-[#D8C7B8]/80 font-sans mt-2 max-w-xs mx-auto">
          Swipe or scroll through our genuine in-store showcase.
        </p>
      </div>

      <div className="flex flex-col gap-6 max-w-md mx-auto">
        {MOBILE_STORIES.map((s, idx) => (
          <div
            key={idx}
            className="rounded-2xl overflow-hidden bg-[#160B0E] border border-white/10 shadow-xl"
          >
            <div className="aspect-[4/3] relative overflow-hidden">
              <img
                src={IMG(s.img)}
                alt={s.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F080A] via-[#0F080A]/20 to-transparent opacity-90" />
              <div className="absolute top-3 left-3">
                <span className="text-[10px] uppercase font-sans tracking-widest text-[#0F080A] bg-[#D6B06A] font-semibold px-2.5 py-1 rounded-full shadow-md">
                  {s.tag}
                </span>
              </div>
            </div>

            <div className="p-5">
              <h3 className="font-serif text-xl text-white mb-1.5">
                {s.title}
              </h3>
              <p className="text-xs text-[#D8C7B8]/80 font-sans font-light leading-relaxed mb-4">
                {s.desc}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <a
                  href={productWa(s.waQuery) || "#visit"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] text-xs font-sans font-medium hover:bg-[#25D366]/30 active:scale-95 transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Enquire Stock</span>
                </a>

                <a
                  href="#visit"
                  className="inline-flex items-center gap-1 text-xs text-[#D6B06A] font-sans uppercase tracking-wider hover:underline"
                >
                  <span>In Store</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// ─── Root export ──────────────────────────────────────────────────────────────

export default function ImageStory() {
  return (
    <div id="story" className="relative">
      {/* Desktop View: Full 7 Pinned Cinematic Scenes */}
      <div className="hidden md:block">
        <Scene01 />
        <Bridge01 />
        <Scene02 />
        <Scene03 />
        <Scene04 />
        <Scene05 />
        <Scene06 />
        <Scene07 />
        <CollectionBridge />
      </div>

      {/* Mobile View: High-Performance Portable Story Feed */}
      <div className="block md:hidden">
        <MobileStoryFeed />
      </div>

      <CategoryGrid />
    </div>
  );
}
