"use client";

import { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import Reveal from "./Reveal";

interface LookbookPiece {
  src: string;
  title: string;
  category: string;
  tall?: boolean;
}

const LOOKBOOK: LookbookPiece[] = [
  {
    src: "/images/story/img05-necklace.jpg",
    title: "Heritage Bridal Necklace Suite",
    category: "Bridal Accessories",
    tall: true,
  },
  {
    src: "/images/story/img01-bangles-closeup.jpg",
    title: "Sculpted Gold-Tone Bangles",
    category: "Bangles",
  },
  {
    src: "/images/story/img06-earrings.jpg",
    title: "Statement Festive Drops",
    category: "Earrings",
  },
  {
    src: "/images/story/img03-red-gold.jpg",
    title: "Crimson & Gold Bridal Stack",
    category: "Bangles",
    tall: true,
  },
  {
    src: "/images/story/img07-pearl.jpg",
    title: "Minimal Pearl Studs",
    category: "Everyday Elegance",
  },
  {
    src: "/images/story/img04-colorful.jpg",
    title: "Vibrant Silk & Fashion Bangles",
    category: "Bangles",
  },
  {
    src: "/images/story/img02-bangles-worn.jpg",
    title: "Classic Wrist Pairings",
    category: "Imitation Jewellery",
  },
  {
    src: "/images/featured/gifts.jpg",
    title: "Curated Keepsake Boxes",
    category: "Gifts",
  },
];

export default function LookbookGallery() {
  const [active, setActive] = useState<LookbookPiece | null>(null);

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-surface border-y border-borderSoft">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
            <div className="max-w-xl">
              <span className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
                Store Lookbook
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-charcoal leading-tight">
                Featured Store Highlights
              </h2>
            </div>
            <p className="text-warmGray text-sm sm:text-base max-w-md leading-relaxed">
              A glimpse of the finest imitation jewellery, bangles, and accessories waiting for you on our shelves.
            </p>
          </div>
        </Reveal>

        {/* Airy Masonry-Style Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 lg:gap-8 space-y-6 lg:space-y-8">
          {LOOKBOOK.map((piece, idx) => (
            <Reveal key={piece.src + idx} delay={(idx % 3) * 70}>
              <button
                type="button"
                onClick={() => setActive(piece)}
                className="group relative block w-full text-left break-inside-avoid rounded-2xl overflow-hidden bg-ivory border border-borderSoft hover:border-gold transition-all duration-300 hover:shadow-card"
              >
                <div className={`relative w-full overflow-hidden ${piece.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                  <img
                    src={piece.src}
                    alt={piece.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-surface/90 backdrop-blur-sm border border-borderSoft flex items-center justify-center text-charcoal opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ZoomIn className="w-4 h-4 text-plum" />
                  </span>
                </div>
                <div className="p-4 sm:p-5 bg-surface">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gold font-medium">
                    {piece.category}
                  </p>
                  <h3 className="mt-1 font-serif text-lg sm:text-xl text-charcoal group-hover:text-plum transition-colors">
                    {piece.title}
                  </h3>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Clean Lightbox Modal */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8 bg-charcoal/70 backdrop-blur-sm"
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-w-2xl w-full rounded-3xl overflow-hidden bg-surface border border-borderSoft shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close image"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-surface/90 border border-borderSoft flex items-center justify-center text-charcoal hover:border-gold transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[4/3] bg-ivory">
              <img
                src={active.src}
                alt={active.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-gold font-medium">
                  {active.category}
                </p>
                <h3 className="mt-1 font-serif text-2xl text-charcoal">{active.title}</h3>
              </div>
              <a
                href="#contact"
                onClick={() => setActive(null)}
                className="shrink-0 rounded-full bg-plum px-5 py-2.5 text-sm font-medium text-white hover:bg-plum/90 transition-colors"
              >
                View in Store
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
