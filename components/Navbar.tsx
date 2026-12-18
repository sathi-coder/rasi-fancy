"use client";

import { useState, useEffect } from "react";
import { Menu, X, MapPin, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Collections", href: "#collections" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const whatsappUrl = waLink();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ivory/95 backdrop-blur-md border-b border-borderSoft shadow-soft"
          : "bg-ivory/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
        {/* Left: Brand Logo */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Rasi Fancy Home"
        >
          <span className="font-serif text-2xl sm:text-[26px] font-semibold tracking-tight text-plum group-hover:text-charcoal transition-colors">
            Rasi Fancy
          </span>
          <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-gold" />
        </a>

        {/* Center: Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-warmGray hover:text-plum transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-gold hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Single Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-sm font-medium text-white hover:bg-plum/90 transition-all shadow-sm hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4 text-gold" />
              <span>WhatsApp Us</span>
            </a>
          ) : (
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-sm font-medium text-white hover:bg-plum/90 transition-all shadow-sm hover:-translate-y-0.5"
            >
              <MapPin className="w-4 h-4 text-gold" />
              <span>Visit Us</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-borderSoft bg-surface text-charcoal hover:border-gold transition-colors"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className="md:hidden bg-surface border-b border-borderSoft px-6 py-6 space-y-4 shadow-soft"
        >
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-1.5 text-base font-medium text-charcoal hover:text-plum transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-3 border-t border-borderSoft">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-plum px-5 py-3 text-sm font-medium text-white"
              >
                <MessageCircle className="w-4 h-4 text-gold" />
                <span>WhatsApp Us</span>
              </a>
            ) : (
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-plum px-5 py-3 text-sm font-medium text-white"
              >
                <MapPin className="w-4 h-4 text-gold" />
                <span>Visit Us</span>
              </a>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
