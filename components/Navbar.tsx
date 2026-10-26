"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, MessageCircle, MapPin, Sparkles } from "lucide-react";
import { store } from "@/lib/store";
import { waLink } from "@/lib/whatsapp";

const links = [
  ["Home", "#top"],
  ["Featured Favourites", "#featured"],
  ["Visual Journal", "#story"],
  ["New Arrivals", "#new"],
  ["Store Experience", "#about"],
  ["Visit & Contact", "#visit"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[60] flex justify-between items-center px-5 sm:px-8 md:px-16 h-16 transition-all duration-300 ${
          scrolled || open
            ? "bg-[#14080D]/90 backdrop-blur-xl border-b border-white/10 shadow-lg text-[#FBF6EC]"
            : "bg-transparent text-white"
        }`}
      >
        <a
          href="#top"
          className="group flex flex-col justify-center"
          aria-label="Rasi Fancy home"
        >
          <span className="font-serif uppercase tracking-[0.22em] text-base sm:text-lg font-medium text-white group-hover:text-[#D6B06A] transition-colors">
            Rasi Fancy
          </span>
          <span className="text-[9px] uppercase tracking-[0.3em] text-[#D6B06A]/80 font-sans -mt-0.5">
            Coimbatore
          </span>
        </a>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <a
            href="#visit"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-sans uppercase tracking-widest text-white hover:bg-[#D6B06A] hover:text-[#0F080A] transition-all"
          >
            <MapPin className="w-3.5 h-3.5 text-[#D6B06A]" />
            <span>Store</span>
          </a>

          <button
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 transition-all text-white border border-white/15"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Full-Screen Accessible Navigation Drawer */}
      <nav
        id="menu"
        aria-label="Main Navigation"
        className={`fixed inset-0 z-[55] bg-[#14080D] flex flex-col justify-between px-6 sm:px-12 md:px-20 pt-24 pb-12 transition-all duration-500 ease-out overflow-y-auto ${
          open
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-6"
        }`}
      >
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#D6B06A] font-sans mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Navigation</span>
          </div>

          <ul className="space-y-4 sm:space-y-6">
            {links.map(([label, href], i) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block font-serif text-3xl sm:text-5xl text-[#FBF6EC] hover:text-[#D6B06A] hover:translate-x-2 transition-all leading-tight"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Drawer Footer Information */}
        <div className="pt-8 mt-8 border-t border-white/10 max-w-xl">
          <div className="grid grid-cols-2 gap-4 text-xs font-sans text-[#D8C7B8]/80 mb-6">
            <div>
              <p className="uppercase tracking-widest text-[#D6B06A] font-semibold mb-1">
                Store Hours
              </p>
              <p>{store.hours}</p>
            </div>
            <div>
              <p className="uppercase tracking-widest text-[#D6B06A] font-semibold mb-1">
                Location
              </p>
              <p>P N Pudur, Coimbatore</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {store.phone && (
              <a
                href={`tel:${store.phone}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 text-white text-xs font-sans font-medium"
              >
                <Phone className="w-3.5 h-3.5 text-[#D6B06A]" />
                <span>Call Us</span>
              </a>
            )}
            {waLink() && (
              <a
                href={waLink()!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366]/20 text-emerald-300 border border-[#25D366]/40 text-xs font-sans font-medium"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            )}
            <a
              href={store.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D6B06A] text-[#0F080A] text-xs font-sans font-semibold uppercase tracking-wider"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Directions</span>
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
