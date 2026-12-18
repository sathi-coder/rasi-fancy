"use client";

import { useState, type MouseEvent } from "react";
import { ArrowUpRight, X, MapPin, MessageCircle } from "lucide-react";
import { store } from "@/lib/store";
import { productWa } from "@/lib/whatsapp";
import Reveal from "./Reveal";

interface CategoryItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  cover: string;
  gallery: { src: string; caption: string }[];
}

const CATEGORIES: CategoryItem[] = [
  {
    id: "bangles",
    title: "Bangles",
    subtitle: "Gold-plated, Kemp & Silk Thread",
    description:
      "From intricate temple-inspired gold-plated kadas to vibrant silk-thread and glass bangles suited for weddings, festivals, and daily wear.",
    cover: "/images/story/img01-bangles-closeup.jpg",
    gallery: [
      { src: "/images/story/img01-bangles-closeup.jpg", caption: "Intricate Gold-Toned Bangle Stack" },
      { src: "/images/story/img02-bangles-worn.jpg", caption: "Everyday & Festive Wrist Styling" },
      { src: "/images/story/img03-red-gold.jpg", caption: "Bridal Red & Gold Bangle Set" },
      { src: "/images/story/img04-colorful.jpg", caption: "Vibrant Pink & Blue Fashion Bangles" },
    ],
  },
  {
    id: "earrings",
    title: "Earrings",
    subtitle: "Jhumkas, Chandbalis & Pearls",
    description:
      "Statement antique jhumkas, delicate pearl drops, and lightweight contemporary studs curated to complement both ethnic and modern outfits.",
    cover: "/images/story/img06-earrings.jpg",
    gallery: [
      { src: "/images/story/img06-earrings.jpg", caption: "Statement Festive Earrings" },
      { src: "/images/story/img07-pearl.jpg", caption: "Minimal Pearl Drop Earrings" },
      { src: "/images/featured/jhumka-earrings.jpg", caption: "Classic Carved Jhumkas" },
    ],
  },
  {
    id: "cosmetics",
    title: "Cosmetics",
    subtitle: "Everyday Beauty & Finishes",
    description:
      "Trusted everyday cosmetics, bindis, kajal, lip shades, and skincare essentials handpicked for effortless daily and festive grooming.",
    cover: "/images/featured/fashion-acc.jpg",
    gallery: [
      { src: "/images/featured/fashion-acc.jpg", caption: "Curated Beauty & Fashion Accents" },
      { src: "/images/story/img07-pearl.jpg", caption: "Soft Pearl & Everyday Elegance" },
    ],
  },
  {
    id: "bridal",
    title: "Bridal Accessories",
    subtitle: "Necklace Sets, Haram & Maang Tikka",
    description:
      "Regal imitation bridal sets, layered harams, chokers, and matching earrings designed to make weddings and receptions unforgettable.",
    cover: "/images/story/img05-necklace.jpg",
    gallery: [
      { src: "/images/story/img05-necklace.jpg", caption: "Traditional Bridal Necklace & Earrings" },
      { src: "/images/story/img05b-necklace-crop.jpg", caption: "Detailed Craftsmanship Close-Up" },
      { src: "/images/story/img08-premium-gold.jpg", caption: "Heritage Gold-Finish Haram Set" },
      { src: "/images/story/img09-necklace-product.jpg", caption: "Classic Festive Necklace Suite" },
    ],
  },
  {
    id: "hair",
    title: "Hair Accessories",
    subtitle: "Claws, Floral Pins & Brooches",
    description:
      "Pearl-studded hairpins, traditional jada pins, sleek claw clips, and festive hair bands for effortless updos and bridal braids.",
    cover: "/images/featured/hair-clip.jpg",
    gallery: [
      { src: "/images/featured/hair-clip.jpg", caption: "Embellished Hair Clips & Pins" },
      { src: "/images/story/img04-colorful.jpg", caption: "Colourful Festive Accents" },
    ],
  },
  {
    id: "gifts",
    title: "Gifts",
    subtitle: "Return Gifts & Keepsakes",
    description:
      "Thoughtful gift hampers, jewellery boxes, and charming keepsakes ideal for weddings, housewarmings, birthdays, and festive gifting.",
    cover: "/images/featured/gifts.jpg",
    gallery: [
      { src: "/images/featured/gifts.jpg", caption: "Curated Gift Boxes & Keepsakes" },
      { src: "/images/story/img03-red-gold.jpg", caption: "Festive Celebration Picks" },
    ],
  },
];

function TiltCollectionCard({
  item,
  onSelect,
}: {
  item: CategoryItem;
  onSelect: (item: CategoryItem) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 7,
      ry: (x - 0.5) * 7,
      mx: x * 100,
      my: y * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  };

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.active
          ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-6px)`
          : "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)",
      }}
      className="group relative w-full text-left rounded-2xl bg-surface border border-borderSoft p-4 sm:p-5 transition-all duration-300 ease-out hover:border-gold hover:shadow-card focus-visible:ring-2 focus-visible:ring-plum"
    >
      {/* Subtle Light Sheen */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(197, 160, 89, 0.14), transparent 60%)`,
          opacity: tilt.active ? 1 : 0,
        }}
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
      />

      {/* Image Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-ivory">
        <img
          src={item.cover}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      {/* Card Content */}
      <div className="pt-5 pb-1 px-1 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-xl sm:text-2xl font-medium text-charcoal group-hover:text-plum transition-colors">
            {item.title}
          </h3>
          <p className="mt-1 text-sm text-warmGray">{item.subtitle}</p>
        </div>
        <span className="mt-1 inline-flex items-center justify-center w-9 h-9 rounded-full border border-borderSoft text-warmGray group-hover:border-gold group-hover:bg-plum group-hover:text-white transition-all shrink-0">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </button>
  );
}

export default function Collections() {
  const [selected, setSelected] = useState<CategoryItem | null>(null);

  return (
    <section id="collections" className="py-20 sm:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <Reveal>
          <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
              Curated in Store
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-charcoal leading-tight">
              Our Collections
            </h2>
            <p className="mt-4 text-warmGray text-base sm:text-lg leading-relaxed">
              Explore our signature departments. Select any collection to preview pieces available in our Coimbatore store.
            </p>
          </div>
        </Reveal>

        {/* 6-Card Spacious Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-9">
          {CATEGORIES.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 3) * 80}>
              <TiltCollectionCard item={item} onSelect={setSelected} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Category Preview Modal (No Cart / No Checkout) */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-charcoal/50 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-surface border border-borderSoft p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-borderSoft">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-gold font-medium">
                  {selected.subtitle}
                </span>
                <h3 id="modal-title" className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                  {selected.title} Collection
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close preview"
                className="w-10 h-10 rounded-full border border-borderSoft flex items-center justify-center text-charcoal hover:border-gold hover:text-plum transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-5 text-warmGray text-sm sm:text-base leading-relaxed">
              {selected.description}
            </p>

            {/* Gallery Grid inside Modal */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {selected.gallery.map((img) => (
                <figure
                  key={img.src}
                  className="overflow-hidden rounded-2xl border border-borderSoft bg-ivory"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={img.src}
                      alt={img.caption}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-2.5 text-xs sm:text-sm text-charcoal font-medium">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>

            {/* Store Visit / Enquiry Actions */}
            <div className="mt-7 pt-5 border-t border-borderSoft flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-warmGray">
                Available to view &amp; try in person at our P N Pudur store.
              </p>
              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
                {productWa(selected.title) && (
                  <a
                    href={productWa(selected.title)!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-borderSoft px-5 py-2.5 text-sm font-medium text-charcoal hover:border-gold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-gold" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                )}
                <a
                  href={store.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-plum px-6 py-2.5 text-sm font-medium text-white hover:bg-plum/90 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-gold" />
                  <span>Visit Store</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
