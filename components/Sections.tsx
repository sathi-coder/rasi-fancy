import { categories, products, offers } from "@/lib/data";
import { store } from "@/lib/store";
import { productWa } from "@/lib/whatsapp";
import { Directions, Call, WhatsApp } from "./Actions";
import SafeImg from "./SafeImg";
import { Sparkles, MapPin, Clock, MessageCircle, ArrowUpRight, Gift, Compass } from "lucide-react";

const H = ({ children, sub }: { children: React.ReactNode; sub?: string }) => (
  <div className="mb-8">
    {sub && (
      <span className="inline-flex items-center gap-1.5 text-xs font-sans uppercase tracking-[0.25em] text-[#B8924A] mb-2 font-medium">
        <Sparkles className="w-3.5 h-3.5" />
        {sub}
      </span>
    )}
    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-wine font-light tracking-tight">
      {children}
    </h2>
  </div>
);

const W = ({
  id,
  children,
  cls = "",
}: {
  id?: string;
  children: React.ReactNode;
  cls?: string;
}) => (
  <section
    id={id}
    className={`mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-20 scroll-mt-20 ${cls}`}
  >
    {children}
  </section>
);

function Card({ p }: { p: (typeof products)[number] }) {
  const wa = productWa(p.name);
  return (
    <article className="group w-[72vw] max-w-[260px] sm:w-64 shrink-0 snap-start bg-white/70 backdrop-blur-sm rounded-2xl p-3 border border-blush/60 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        <div className="aspect-[4/5] overflow-hidden rounded-xl relative bg-blush/20">
          <SafeImg src={p.image} alt={p.name} />
          {p.isNew && (
            <span className="absolute top-2.5 left-2.5 bg-wine text-ivory text-[10px] uppercase tracking-wider font-sans font-semibold rounded-full px-2.5 py-0.5 shadow-sm">
              New
            </span>
          )}
          {p.isOffer && (
            <span className="absolute top-2.5 right-2.5 bg-gold text-[#0F080A] text-[10px] uppercase tracking-wider font-sans font-semibold rounded-full px-2.5 py-0.5 shadow-sm">
              Featured
            </span>
          )}
        </div>
        <h3 className="mt-3 font-serif text-lg sm:text-xl text-wine font-medium leading-snug line-clamp-1">
          {p.name}
        </h3>
        <p className="text-xs text-ink/70 font-sans mt-0.5 mb-3">
          {p.category}
          {p.price ? ` · ${p.price}` : ""}
        </p>
      </div>

      <div className="pt-2 border-t border-blush/40 flex items-center justify-between">
        {wa ? (
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-wine hover:text-[#25D366] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Enquire</span>
          </a>
        ) : (
          <a href="#visit" className="text-wine text-xs font-sans underline">
            Ask in store
          </a>
        )}
        <span className="text-[11px] font-sans text-ink/50 uppercase tracking-wider">
          In Store
        </span>
      </div>
    </article>
  );
}

export default function Sections() {
  const fresh = products.filter((p) => p.isNew);
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY;

  return (
    <>
      {/* ─── NEW ARRIVALS ────────────────────────────────────────── */}
      <W id="new">
        <H sub="Fresh In-Store Arrivals">Latest Highlights</H>
        <div className="flex gap-4 sm:gap-5 overflow-x-auto snap-x pb-4 pt-1 scrollbar-none -mx-5 px-5 sm:mx-0 sm:px-0">
          {fresh.length > 0 ? (
            fresh.map((p) => <Card key={p.id} p={p} />)
          ) : (
            products.map((p) => <Card key={p.id} p={p} />)
          )}
        </div>
      </W>

      {/* ─── SPECIAL OFFERS & HIGHLIGHTS ────────────────────────── */}
      <W id="offers">
        <H sub="Discover In Person">Something Special Awaits</H>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
          {offers.map((o, idx) => (
            <div
              key={o}
              className="rounded-2xl bg-gradient-to-br from-wine to-[#3D0A14] text-ivory p-5 sm:p-6 min-h-[120px] sm:min-h-36 font-serif text-xl sm:text-2xl flex flex-col justify-between shadow-md hover:scale-[1.02] transition-transform"
            >
              <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-gold text-xs">
                {idx === 0 ? "✨" : idx === 1 ? "💎" : idx === 2 ? "🎁" : "💫"}
              </div>
              <p className="leading-snug">{o}</p>
            </div>
          ))}
        </div>
      </W>

      {/* ─── ABOUT STORE EXPERIENCE ──────────────────────────────── */}
      <W id="about">
        <H sub="P N Pudur, Coimbatore">Step Into Rasi Fancy</H>
        <p className="max-w-xl text-base sm:text-lg mb-8 text-ink/80 leading-relaxed font-light">
          Find something special, discover something unexpected, and explore a
          wide range of jewellery, bridal accessories, cosmetics, hair styling
          essentials, and lifestyle favourites in person.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
          {[
            {
              title: "Traditional Jewellery",
              sub: "Jhumkas & Bangles",
              img: "/images/story/img01-bangles-closeup.jpg",
            },
            {
              title: "Hair Styling",
              sub: "Claw Clips & Bands",
              img: "/images/featured/hair-clip.jpg",
            },
            {
              title: "Festive Gifts",
              sub: "Boxes & Packages",
              img: "/images/featured/gifts.jpg",
            },
            {
              title: "Lifestyle Accents",
              sub: "Everyday Favourites",
              img: "/images/featured/fashion-acc.jpg",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="group aspect-[4/5] rounded-2xl overflow-hidden relative shadow-sm border border-blush/60 bg-blush/20"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="text-[10px] uppercase font-sans tracking-widest text-[#D6B06A] block">
                  {item.sub}
                </span>
                <p className="font-serif text-base sm:text-lg leading-tight font-medium">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </W>

      {/* ─── VISIT US & LOCATION ─────────────────────────────────── */}
      <W id="visit" cls="bg-white/70 backdrop-blur-md rounded-3xl border border-blush/40 shadow-sm">
        <H sub="Find Us Easily">Visit Rasi Fancy</H>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="flex items-start gap-3 mb-4">
              <MapPin className="w-5 h-5 text-wine shrink-0 mt-1" />
              <address className="not-italic text-base sm:text-lg leading-relaxed text-ink/90 font-sans">
                {store.address.map((l) => (
                  <div key={l}>{l}</div>
                ))}
              </address>
            </div>

            <div className="flex items-center gap-3 mb-6 text-sm text-ink/80 font-sans">
              <Clock className="w-4 h-4 text-wine shrink-0" />
              <span>
                <strong>Opening Hours:</strong> {store.hours}
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              <Directions />
              <Call />
              <WhatsApp />
            </div>
          </div>

          <div className="aspect-video rounded-2xl overflow-hidden bg-blush/40 grid place-items-center shadow-inner relative border border-blush/50">
            {key ? (
              <iframe
                title="Rasi Fancy on Google Maps"
                loading="lazy"
                className="w-full h-full border-0"
                src={`https://www.google.com/maps/embed/v1/place?key=${key}&q=${encodeURIComponent(
                  "Rasi Fancy, 2W9C+2G4 Marudhamalai Rd, Coimbatore"
                )}`}
              />
            ) : (
              <div className="text-center p-6 flex flex-col items-center">
                <Compass className="w-8 h-8 text-wine mb-2" />
                <p className="font-serif text-lg text-wine mb-3">
                  Located on Marudhamalai Road, P N Pudur
                </p>
                <a
                  href={store.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-wine text-ivory rounded-full px-6 py-3 font-sans text-xs uppercase tracking-widest font-semibold hover:bg-wine/90 active:scale-95 transition-all shadow-md"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </W>
    </>
  );
}
