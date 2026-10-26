"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, X, Sparkles, ShoppingBag, MapPin, MessageCircle } from "lucide-react";
import { productWa } from "@/lib/whatsapp";
import { store } from "@/lib/store";

export type FeaturedItem = {
  id: string;
  category: string;
  headline: string;
  tagline: string;
  description: string;
  src: string;
  aspect: string;
  gridArea: string;
  mobileOrder: number;
  waQuery: string;
  highlights: string[];
};

const FEATURED_ITEMS: FeaturedItem[] = [
  {
    id: "item-earrings",
    category: "Earrings",
    headline: "Jhumka & Traditional Drops",
    tagline: "Visual Anchor & Hero Selection",
    description:
      "Crafted with intricate heritage detailing, vibrant enamelling, and pearl drops. Staged on rich silk fabrics to highlight their authentic craftsmanship.",
    src: "/images/featured/jhumka-earrings.jpg",
    aspect: "aspect-[4/3] md:aspect-[16/10]",
    gridArea: "hero",
    mobileOrder: 1,
    waQuery: "Traditional Gold Jhumka Earrings Collection",
    highlights: ["Heritage Gold Finish", "Pearl & Emerald Tone Inlays", "Festive & Bridal Wear"],
  },
  {
    id: "item-hair",
    category: "Hair Accessories",
    headline: "Amber Tortoiseshell Claw Clips",
    tagline: "Effortless Modern Elegance",
    description:
      "Sleek, ergonomic hair claw clips in warm amber and marbled resin. Designed for a comfortable hold with a subtle luxury sheen.",
    src: "/images/featured/hair-clip.jpg",
    aspect: "aspect-[3/4]",
    gridArea: "top-right",
    mobileOrder: 2,
    waQuery: "Amber Claw Clip Hair Accessories",
    highlights: ["Durable Acetate Finish", "Strong Grip Springs", "Daily & Casual Chic"],
  },
  {
    id: "item-gifts",
    category: "Gifts",
    headline: "Curated Festive Packages",
    tagline: "Thoughtfully Packaged Delights",
    description:
      "Artisanal gift box wrapping complete with satin ribbons and festive accents. Perfect for birthdays, celebrations, and special surprises.",
    src: "/images/featured/gifts.jpg",
    aspect: "aspect-[3/4]",
    gridArea: "mid-left",
    mobileOrder: 3,
    waQuery: "Gift Packaging & Special Gift Hampers",
    highlights: ["Custom Gift Wrapping", "Personalized Cards", "Celebration Bundles"],
  },
  {
    id: "item-fashion",
    category: "Fashion Accessories",
    headline: "Contemporary Lifestyle & Jewellery",
    tagline: "Vibrant Palette & Modern Accents",
    description:
      "A playful array of colorful pastel rings, hoop earrings, tinted eyewear, and daily statement pieces that elevate any ensemble.",
    src: "/images/featured/fashion-acc.jpg",
    aspect: "aspect-[4/3] md:aspect-[16/11]",
    gridArea: "mid-right",
    mobileOrder: 4,
    waQuery: "Fashion Accessories & Pastel Rings Collection",
    highlights: ["Pastel Enamel Rings", "Statement Hoops", "Trendsetting Lifestyle Essentials"],
  },
];

export default function FeaturedFavourites() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const hairRef = useRef<HTMLDivElement>(null);
  const giftsRef = useRef<HTMLDivElement>(null);
  const fashionRef = useRef<HTMLDivElement>(null);

  const [activeModal, setActiveModal] = useState<FeaturedItem | null>(null);
  const [mousePos, setMousePos] = useState<{ [key: string]: { x: number; y: number } }>({});

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const matchReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (matchReduceMotion) return;

    const ctx = gsap.context(() => {
      const isDesktop = window.innerWidth >= 768;

      if (isDesktop) {
        // Desktop Pin & Staggered Reveal Timeline
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=220%",
            scrub: 1.1,
            pin: true,
            anticipatePin: 1,
          },
        });

        // Initial States
        gsap.set(titleRef.current, { opacity: 0, y: 40 });
        gsap.set(heroRef.current, {
          opacity: 0,
          scale: 1.18,
          clipPath: "inset(15% 15% 15% 15% round 24px)",
        });
        gsap.set(hairRef.current, { opacity: 0, x: 80, scale: 1.08 });
        gsap.set(giftsRef.current, { opacity: 0, y: 100, scale: 0.94 });
        gsap.set(fashionRef.current, { opacity: 0, x: -80, scale: 0.92 });

        // 0% - 20%: Section title appears
        tl.to(titleRef.current, { opacity: 1, y: 0, duration: 0.2 }, 0);

        // 20% - 45%: Hero Earrings reveal with clip-path + breathing pull-back
        tl.to(
          heroRef.current,
          {
            opacity: 1,
            scale: 1.0,
            clipPath: "inset(0% 0% 0% 0% round 24px)",
            duration: 0.25,
            ease: "power2.out",
          },
          0.18
        );

        // Hero breathing zoom effect (pull back then subtle zoom in)
        tl.to(
          heroRef.current?.querySelector(".hero-img") || heroRef.current,
          {
            scale: 1.04,
            duration: 0.35,
            ease: "sine.inOut",
          },
          0.45
        );

        // 40% - 65%: Hair accessory enters from side with slow zoom
        tl.to(
          hairRef.current,
          {
            opacity: 1,
            x: 0,
            scale: 1.0,
            duration: 0.25,
            ease: "power2.out",
          },
          0.38
        );

        // 60% - 80%: Gifts appears through soft vertical reveal
        tl.to(
          giftsRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1.0,
            duration: 0.22,
            ease: "power2.out",
          },
          0.58
        );

        // 75% - 100%: Fashion Accessories enters horizontally with depth transition
        tl.to(
          fashionRef.current,
          {
            opacity: 1,
            x: 0,
            scale: 1.0,
            duration: 0.25,
            ease: "power2.out",
          },
          0.72
        );

        // Parallax speed variations during scroll
        tl.to(giftsRef.current?.querySelector(".parallax-target") || giftsRef.current, { y: -25 }, 0.6);
        tl.to(hairRef.current?.querySelector(".parallax-target") || hairRef.current, { y: 15 }, 0.4);
        tl.to(fashionRef.current?.querySelector(".parallax-target") || fashionRef.current, { y: -15 }, 0.7);
      } else {
        // Mobile lightweight scroll animations targeting mobile cards
        const mobileCards = sectionRef.current?.querySelectorAll(".mobile-featured-card");
        mobileCards?.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 30, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Mouse Parallax Handler for Desktop
  const handleMouseMove = (id: string, e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePos((prev) => ({ ...prev, [id]: { x, y } }));
  };

  const handleMouseLeave = (id: string) => {
    setMousePos((prev) => ({ ...prev, [id]: { x: 0, y: 0 } }));
  };

  const heroItem = FEATURED_ITEMS.find((i) => i.id === "item-earrings")!;
  const hairItem = FEATURED_ITEMS.find((i) => i.id === "item-hair")!;
  const giftsItem = FEATURED_ITEMS.find((i) => i.id === "item-gifts")!;
  const fashionItem = FEATURED_ITEMS.find((i) => i.id === "item-fashion")!;

  return (
    <>
      <section
        ref={sectionRef}
        id="featured"
        className="relative bg-[#0F080A] text-[#FBF6EC] py-20 md:py-0 min-h-screen flex flex-col justify-center overflow-hidden border-t border-[#2A141A]"
      >
        {/* Subtle Luxury Background Lights */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-wine/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-[#B8924A]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 py-12 relative z-10 flex flex-col h-full justify-between">
          {/* Header Copy */}
          <div ref={titleRef} className="mb-10 md:mb-12 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-[#D6B06A] text-xs uppercase tracking-[0.3em] font-sans mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Curated Selection</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-3">
              <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-[#FBF6EC] leading-[1.05]">
                FEATURED <span className="font-serif italic text-[#D6B06A]">FAVOURITES</span>
              </h2>
              <p className="text-base sm:text-lg text-[#D8C7B8]/80 font-sans max-w-md font-light">
                A few pieces worth discovering.
              </p>
            </div>
          </div>

          {/* DESKTOP ASYMMETRIC EDITORIAL GRID (Hidden on mobile) */}
          <div className="hidden md:grid grid-cols-12 gap-8 items-center relative min-h-[580px] lg:min-h-[640px]">
            {/* ITEM 02: GIFTS (Mid-Left) */}
            <div
              ref={giftsRef}
              className="col-span-3 self-end mb-6 group cursor-pointer"
              onClick={() => setActiveModal(giftsItem)}
              onMouseMove={(e) => handleMouseMove(giftsItem.id, e)}
              onMouseLeave={() => handleMouseLeave(giftsItem.id)}
            >
              <div
                className="parallax-target relative rounded-2xl overflow-hidden bg-[#1A0D11] border border-white/10 shadow-2xl transition-transform duration-500 ease-out"
                style={{
                  transform: mousePos[giftsItem.id]
                    ? `translate3d(${mousePos[giftsItem.id].x * 10}px, ${mousePos[giftsItem.id].y * 10}px, 0) rotateY(${mousePos[giftsItem.id].x * 3}deg) rotateX(${-mousePos[giftsItem.id].y * 3}deg)`
                    : "translate3d(0,0,0)",
                }}
              >
                <div className="aspect-[3/4] relative overflow-hidden">
                  <img
                    src={giftsItem.src}
                    alt={giftsItem.headline}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F080A]/90 via-[#0F080A]/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

                  {/* Card Editorial Info */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                    <span className="inline-block self-start text-[11px] font-sans tracking-[0.25em] text-[#D6B06A] uppercase bg-[#0F080A]/70 backdrop-blur-md px-3 py-1 rounded-full border border-[#D6B06A]/30">
                      {giftsItem.category}
                    </span>

                    <div className="transform transition-transform duration-500 group-hover:-translate-y-1">
                      <h3 className="font-serif text-2xl text-white mb-1 leading-snug">
                        {giftsItem.category}
                      </h3>
                      <div className="inline-flex items-center gap-1.5 text-xs text-[#D6B06A] font-sans uppercase tracking-widest group-hover:underline">
                        <span>Discover</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ITEM 04: HERO EARRINGS (Center Primary Anchor) */}
            <div
              ref={heroRef}
              className="col-span-6 group cursor-pointer relative z-20"
              onClick={() => setActiveModal(heroItem)}
              onMouseMove={(e) => handleMouseMove(heroItem.id, e)}
              onMouseLeave={() => handleMouseLeave(heroItem.id)}
            >
              <div
                className="relative rounded-3xl overflow-hidden bg-[#1A0D11] border-2 border-[#D6B06A]/40 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] transition-transform duration-500 ease-out"
                style={{
                  transform: mousePos[heroItem.id]
                    ? `translate3d(${mousePos[heroItem.id].x * 12}px, ${mousePos[heroItem.id].y * 12}px, 0) rotateY(${mousePos[heroItem.id].x * 4}deg) rotateX(${-mousePos[heroItem.id].y * 4}deg)`
                    : "translate3d(0,0,0)",
                }}
              >
                <div className="aspect-[16/11] relative overflow-hidden">
                  <img
                    src={heroItem.src}
                    alt={heroItem.headline}
                    className="hero-img w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F080A] via-[#0F080A]/20 to-transparent opacity-85 group-hover:opacity-65 transition-opacity duration-500" />

                  {/* Hero Badge & Copy */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                    <div className="flex justify-between items-center">
                      <span className="inline-flex items-center gap-2 text-xs font-sans tracking-[0.25em] text-[#0F080A] uppercase bg-[#D6B06A] font-semibold px-4 py-1.5 rounded-full shadow-lg">
                        <Sparkles className="w-3.5 h-3.5" />
                        PRIMARY FEATURE · {heroItem.category}
                      </span>
                    </div>

                    <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
                      <p className="text-xs uppercase tracking-[0.3em] text-[#D6B06A] mb-1 font-sans">
                        {heroItem.tagline}
                      </p>
                      <h3 className="font-serif text-3xl lg:text-4xl text-white mb-2 leading-tight">
                        {heroItem.headline}
                      </h3>
                      <p className="text-sm text-[#D8C7B8]/90 font-sans line-clamp-2 max-w-lg mb-4 font-light">
                        {heroItem.description}
                      </p>
                      <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D6B06A] text-[#0F080A] font-sans text-xs uppercase tracking-widest font-semibold group-hover:bg-white transition-colors duration-300 shadow-md">
                        <span>EXPLORE COLLECTION</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: ITEM 01 & ITEM 03 */}
            <div className="col-span-3 flex flex-col gap-6">
              {/* ITEM 01: HAIR ACCESSORIES (Top Right) */}
              <div
                ref={hairRef}
                className="group cursor-pointer"
                onClick={() => setActiveModal(hairItem)}
                onMouseMove={(e) => handleMouseMove(hairItem.id, e)}
                onMouseLeave={() => handleMouseLeave(hairItem.id)}
              >
                <div
                  className="parallax-target relative rounded-2xl overflow-hidden bg-[#1A0D11] border border-white/10 shadow-xl transition-transform duration-500 ease-out"
                  style={{
                    transform: mousePos[hairItem.id]
                      ? `translate3d(${mousePos[hairItem.id].x * 10}px, ${mousePos[hairItem.id].y * 10}px, 0) rotateY(${mousePos[hairItem.id].x * 3}deg) rotateX(${-mousePos[hairItem.id].y * 3}deg)`
                      : "translate3d(0,0,0)",
                  }}
                >
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img
                      src={hairItem.src}
                      alt={hairItem.headline}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F080A]/90 via-[#0F080A]/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

                    <div className="absolute inset-0 p-5 flex flex-col justify-between z-10">
                      <span className="inline-block self-start text-[11px] font-sans tracking-[0.25em] text-[#D6B06A] uppercase bg-[#0F080A]/70 backdrop-blur-md px-3 py-1 rounded-full border border-[#D6B06A]/30">
                        {hairItem.category}
                      </span>

                      <div className="transform transition-transform duration-500 group-hover:-translate-y-1">
                        <h3 className="font-serif text-xl text-white mb-1">
                          {hairItem.category}
                        </h3>
                        <div className="inline-flex items-center gap-1 text-xs text-[#D6B06A] font-sans uppercase tracking-widest group-hover:underline">
                          <span>Discover</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ITEM 03: FASHION ACCESSORIES (Mid-Right) */}
              <div
                ref={fashionRef}
                className="group cursor-pointer"
                onClick={() => setActiveModal(fashionItem)}
                onMouseMove={(e) => handleMouseMove(fashionItem.id, e)}
                onMouseLeave={() => handleMouseLeave(fashionItem.id)}
              >
                <div
                  className="parallax-target relative rounded-2xl overflow-hidden bg-[#1A0D11] border border-white/10 shadow-xl transition-transform duration-500 ease-out"
                  style={{
                    transform: mousePos[fashionItem.id]
                      ? `translate3d(${mousePos[fashionItem.id].x * 10}px, ${mousePos[fashionItem.id].y * 10}px, 0) rotateY(${mousePos[fashionItem.id].x * 3}deg) rotateX(${-mousePos[fashionItem.id].y * 3}deg)`
                      : "translate3d(0,0,0)",
                  }}
                >
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img
                      src={fashionItem.src}
                      alt={fashionItem.headline}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F080A]/90 via-[#0F080A]/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

                    <div className="absolute inset-0 p-5 flex flex-col justify-between z-10">
                      <span className="inline-block self-start text-[11px] font-sans tracking-[0.25em] text-[#D6B06A] uppercase bg-[#0F080A]/70 backdrop-blur-md px-3 py-1 rounded-full border border-[#D6B06A]/30">
                        {fashionItem.category}
                      </span>

                      <div className="transform transition-transform duration-500 group-hover:-translate-y-1">
                        <h3 className="font-serif text-xl text-white mb-1">
                          {fashionItem.category}
                        </h3>
                        <div className="inline-flex items-center gap-1 text-xs text-[#D6B06A] font-sans uppercase tracking-widest group-hover:underline">
                          <span>Discover</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* MOBILE EDITORIAL SEQUENTIAL LAYOUT (Visible on mobile screens) */}
          <div className="flex md:hidden flex-col gap-6">
            {FEATURED_ITEMS.sort((a, b) => a.mobileOrder - b.mobileOrder).map((item) => (
              <div
                key={item.id}
                className={`mobile-featured-card rounded-2xl overflow-hidden bg-[#1A0D11] border ${
                  item.id === "item-earrings"
                    ? "border-[#D6B06A] shadow-[0_10px_30px_rgba(214,176,106,0.15)]"
                    : "border-white/10 shadow-lg"
                }`}
              >
                <div
                  className={`${item.id === "item-earrings" ? "aspect-[16/11]" : "aspect-[4/3]"} relative overflow-hidden cursor-pointer`}
                  onClick={() => setActiveModal(item)}
                >
                  <img
                    src={item.src}
                    alt={item.headline}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F080A] via-[#0F080A]/30 to-transparent" />

                  <div className="absolute top-3 left-3 z-10">
                    <span className={`inline-block text-[11px] font-sans tracking-widest uppercase px-3 py-1 rounded-full ${
                      item.id === "item-earrings"
                        ? "bg-[#D6B06A] text-[#0F080A] font-semibold"
                        : "bg-[#0F080A]/80 text-[#D6B06A] border border-[#D6B06A]/30"
                    }`}>
                      {item.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 z-10">
                    <p className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#D6B06A] mb-0.5">
                      {item.tagline}
                    </p>
                    <h3 className="font-serif text-xl sm:text-2xl text-white font-medium leading-snug">
                      {item.headline}
                    </h3>
                  </div>
                </div>

                {/* Mobile Card Bottom Content & Actions */}
                <div className="p-4 bg-[#140A0D]">
                  <p className="text-xs text-[#D8C7B8]/80 font-sans line-clamp-2 mb-3 font-light leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                    <button
                      onClick={() => setActiveModal(item)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 text-white font-sans text-xs tracking-wider uppercase active:scale-95 transition-all"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#D6B06A]" />
                    </button>

                    <a
                      href={productWa(item.waQuery) || "#visit"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] font-sans text-xs font-medium tracking-wide active:scale-95 transition-all"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LUXURY EXPANDED EDITORIAL DETAIL MODAL */}
      {activeModal && (
        <div 
          className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-6 md:p-10 bg-black/85 backdrop-blur-xl animate-in fade-in duration-300"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#140A0D] text-[#FBF6EC] border border-[#D6B06A]/40 rounded-3xl overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.95)] grid md:grid-cols-2 max-h-[90vh] md:max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0F080A]/90 border border-white/20 text-white flex items-center justify-center hover:bg-[#D6B06A] hover:text-[#0F080A] active:scale-90 transition-all"
              aria-label="Close detail modal"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Left Image Column */}
            <div className="relative min-h-[220px] sm:min-h-[280px] md:min-h-[460px] bg-black">
              <img
                src={activeModal.src}
                alt={activeModal.headline}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#140A0D] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#140A0D]" />
            </div>

            {/* Right Content Column */}
            <div className="p-5 sm:p-8 md:p-10 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-sans uppercase tracking-[0.25em] text-[#D6B06A] mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  {activeModal.category} COLLECTION
                </span>

                <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-white mb-2 leading-tight">
                  {activeModal.headline}
                </h3>

                <p className="text-xs sm:text-sm text-[#D8C7B8]/90 font-sans font-light leading-relaxed mb-5">
                  {activeModal.description}
                </p>

                {/* Collection Highlights */}
                <div className="mb-6">
                  <h4 className="text-[11px] font-sans uppercase tracking-widest text-[#D6B06A] mb-2.5 font-semibold">
                    Highlights
                  </h4>
                  <ul className="space-y-1.5">
                    {activeModal.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-[#E5D7CC] font-sans">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D6B06A] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={productWa(activeModal.waQuery) || "#visit"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#25D366] text-white font-sans text-xs font-semibold uppercase tracking-widest hover:bg-[#1ebd59] active:scale-95 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <a
                  href="#visit"
                  onClick={() => setActiveModal(null)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#D6B06A] text-[#0F080A] font-sans text-xs font-semibold uppercase tracking-widest hover:bg-white active:scale-95 transition-all"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Visit Store</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
