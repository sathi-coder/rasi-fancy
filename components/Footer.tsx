import { Instagram, Facebook } from "lucide-react";
import { store } from "@/lib/store";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Collections", href: "#collections" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-ivory border-t border-borderSoft py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-borderSoft">
          {/* Store Name */}
          <div className="text-center md:text-left">
            <a href="#home" className="font-serif text-2xl font-semibold text-plum">
              {store.name}
            </a>
            <p className="mt-1.5 text-sm text-warmGray">
              Imitation Jewellery, Bangles, Cosmetics &amp; Bridal Accessories • Coimbatore
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-warmGray hover:text-plum transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Rasi Fancy on Instagram"
              className="w-10 h-10 rounded-full bg-surface border border-borderSoft flex items-center justify-center text-charcoal hover:border-gold hover:text-plum transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Rasi Fancy on Facebook"
              className="w-10 h-10 rounded-full bg-surface border border-borderSoft flex items-center justify-center text-charcoal hover:border-gold hover:text-plum transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-warmGray">
          <p>© {new Date().getFullYear()} {store.name}. All rights reserved.</p>
          <p>2W9C+2G4, Marudhamalai Rd, P N Pudur, Coimbatore</p>
        </div>
      </div>
    </footer>
  );
}
