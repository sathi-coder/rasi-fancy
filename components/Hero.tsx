"use client";

import { ArrowRight, MapPin, Clock } from "lucide-react";
import { store } from "@/lib/store";
import HeroShowcase3D from "./HeroShowcase3D";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-ivory pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* Left: Editorial Copy & CTAs */}
          <div className="lg:col-span-6 space-y-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-surface border border-borderSoft text-xs font-medium tracking-[0.18em] uppercase text-warmGray shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span>P N Pudur, Coimbatore</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-semibold text-charcoal leading-[1.12] tracking-tight">
              Timeless Elegance for{" "}
              <span className="text-plum italic font-normal">Every</span>{" "}
              Celebration
            </h1>

            <p className="text-warmGray text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
              Welcome to <strong className="font-medium text-charcoal">Rasi Fancy</strong> — your neighbourhood destination for handcrafted imitation jewellery, traditional bangles, statement earrings, cosmetics, bridal accessories, and thoughtful gifts.
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#collections"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-plum px-7 py-3.5 text-sm font-medium text-white hover:bg-plum/90 transition-all shadow-soft hover:-translate-y-0.5"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-4 h-4 text-gold" />
              </a>

              <a
                href={store.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-surface border border-borderSoft px-7 py-3.5 text-sm font-medium text-charcoal hover:border-gold hover:text-plum transition-all hover:-translate-y-0.5"
              >
                <MapPin className="w-4 h-4 text-gold" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Subtle Store Hours */}
            <div className="pt-3 flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm text-warmGray">
              <Clock className="w-4 h-4 text-gold shrink-0" />
              <span>Open {store.hours} • Walk in &amp; explore in person</span>
            </div>
          </div>

          {/* Right: 3D Floating Jewellery Showcase */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[500px] aspect-square rounded-full bg-surface/60 border border-borderSoft/80 shadow-soft p-4">
              <HeroShowcase3D />
              <p className="sr-only">
                Interactive 3D gold bangles and gemstone showcase — move your cursor to explore.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
