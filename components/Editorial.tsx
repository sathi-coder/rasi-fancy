"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Directions, Call, WhatsApp } from "./Actions";
import { store } from "@/lib/store";
import { waLink } from "@/lib/whatsapp";
import { Sparkles, MapPin, Phone, MessageCircle } from "lucide-react";

export function BrandReveal() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".rv-line").forEach((el, i) =>
        gsap.fromTo(
          el,
          { xPercent: i % 2 ? -14 : 14 },
          {
            xPercent: i % 2 ? 6 : -6,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              scrub: true,
              start: "top bottom",
              end: "bottom top",
            },
          }
        )
      );

      gsap.utils.toArray<HTMLElement>(".st-line").forEach((el) =>
        gsap.fromTo(
          el,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              end: "top 45%",
              scrub: true,
            },
          }
        )
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        aria-label="Style is in the details"
        className="bg-ivory overflow-hidden py-16 sm:py-24 md:py-36 font-serif uppercase text-wine leading-[0.98] border-t border-blush/40"
      >
        {["Style is", "in the", "details."].map((t) => (
          <p
            key={t}
            className="rv-line text-4xl sm:text-6xl md:text-8xl lg:text-[10vw] whitespace-nowrap text-center font-normal tracking-tight"
          >
            {t}
          </p>
        ))}
      </section>

      <section
        aria-label="Editorial"
        className="bg-ivory px-5 sm:px-8 md:px-16 pb-20 sm:pb-28 space-y-14 sm:space-y-24 md:space-y-36 font-serif text-wine"
      >
        {[
          "Find something beautiful.",
          "For every day.",
          "For every occasion.",
        ].map((t, i) => (
          <p
            key={t}
            className={`st-line text-3xl sm:text-5xl md:text-7xl leading-tight ${
              i === 1 ? "text-right" : ""
            }`}
          >
            {t}
          </p>
        ))}
      </section>

      <section
        aria-label="Gifts"
        className="bg-wine text-ivory px-5 sm:px-8 md:px-16 py-16 sm:py-24 text-center relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-72 h-72 bg-gold/10 rounded-full blur-[90px] pointer-events-none" />
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl max-w-2xl mx-auto font-light leading-tight">
          Looking for something special?
        </h2>
        <p className="mt-3 text-sm sm:text-base text-ivory/80 max-w-md mx-auto font-sans font-light">
          Visit us today to discover curated gift boxes and custom gift wrapping.
        </p>
        <a
          href="#featured"
          className="mt-8 inline-block bg-ivory text-wine rounded-full px-7 py-3.5 text-xs sm:text-sm uppercase tracking-widest font-sans font-semibold hover:bg-gold hover:text-[#0F080A] active:scale-95 transition-all shadow-lg"
        >
          Explore Featured Gifts →
        </a>
      </section>
    </>
  );
}

export function Contact() {
  return (
    <section
      aria-label="Contact"
      className="bg-ivory px-5 sm:px-8 md:px-16 py-16 sm:py-24 text-center border-t border-blush/40"
    >
      <span className="inline-flex items-center gap-1.5 text-xs font-sans uppercase tracking-[0.25em] text-[#B8924A] mb-3 font-semibold">
        <Sparkles className="w-3.5 h-3.5" />
        Come Say Hello
      </span>
      <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl text-wine max-w-3xl mx-auto leading-tight font-light">
        Come discover something special in person.
      </h2>
      <p className="mt-3 text-sm text-ink/70 font-sans max-w-md mx-auto">
        Marudhamalai Road, P N Pudur, Coimbatore. Open every day 10 AM to 10 PM.
      </p>
      <div className="mt-8 flex flex-wrap gap-2.5 justify-center">
        <Directions />
        <Call />
        <WhatsApp href={waLink()} />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#12070A] text-ivory px-5 sm:px-8 md:px-16 pt-16 pb-28 md:pb-12 border-t border-white/10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10">
        <div>
          <p className="font-serif uppercase text-4xl sm:text-6xl md:text-7xl leading-none text-white font-light tracking-tight">
            Rasi Fancy
          </p>
          <p className="mt-2 text-sm text-ivory/70 font-sans">
            Coimbatore, Tamil Nadu · P N Pudur
          </p>
          <p className="mt-1 text-xs text-[#D6B06A] font-sans">
            Open Daily 10:00 AM – 10:00 PM
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap gap-4 sm:gap-6 text-xs sm:text-sm font-sans text-ivory/80"
        >
          <a href="#featured" className="hover:text-[#D6B06A] transition-colors">
            Featured
          </a>
          <a href="#new" className="hover:text-[#D6B06A] transition-colors">
            New Arrivals
          </a>
          <a href="#about" className="hover:text-[#D6B06A] transition-colors">
            About Us
          </a>
          <a href="#visit" className="hover:text-[#D6B06A] transition-colors">
            Visit Store
          </a>
          <a
            href={store.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#D6B06A] transition-colors"
          >
            Google Maps
          </a>
          {store.phone && (
            <a
              href={`tel:${store.phone}`}
              className="hover:text-[#D6B06A] transition-colors"
            >
              Call
            </a>
          )}
          {waLink() && (
            <a
              href={waLink()!}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#25D366] hover:underline"
            >
              WhatsApp
            </a>
          )}
        </nav>
      </div>

      <div className="max-w-6xl mx-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-ivory/50 font-sans">
        <p>© {new Date().getFullYear()} Rasi Fancy. All rights reserved.</p>
        <p>Premium Fashion Jewellery & Accessories</p>
      </div>
    </footer>
  );
}
