import { categories, products, offers } from "@/lib/data"; import { store } from "@/lib/store"; import { productWa } from "@/lib/whatsapp";
import { Directions, Call, WhatsApp } from "./Actions"; import SafeImg from "./SafeImg"; import { ArrowUpRight } from "lucide-react";
const H = ({ children }: { children: React.ReactNode }) => <h2 className="font-serif text-4xl md:text-5xl text-wine mb-8">{children}</h2>;
const W = ({ id, children, cls = "" }: { id?: string; children: React.ReactNode; cls?: string }) => <section id={id} className={`mx-auto max-w-6xl px-5 py-16 scroll-mt-16 ${cls}`}>{children}</section>;
function Card({ p }: { p: (typeof products)[number] }) {
  const wa = productWa(p.name);
  return (<article className="group w-64 shrink-0 md:w-auto">
    <div className="aspect-[4/5] overflow-hidden rounded-2xl relative"><SafeImg src={p.image} alt={p.name} />
      {p.isNew && <span className="absolute top-3 left-3 bg-wine text-ivory text-xs rounded-full px-3 py-1">New</span>}
      {p.isOffer && <span className="absolute top-3 right-3 bg-gold text-white text-xs rounded-full px-3 py-1">Offer</span>}</div>
    <h3 className="mt-3 font-serif text-xl">{p.name}</h3><p className="text-sm text-ink/70">{p.category}{p.price ? ` · ${p.price}` : ""}</p>
    {wa ? <a href={wa} target="_blank" rel="noopener noreferrer" className="text-wine text-sm underline">Enquire on WhatsApp</a> : <a href="#visit" className="text-wine text-sm underline">Ask in store</a>}</article>);
}
export default function Sections() {
  const fresh = products.filter(p => p.isNew);
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY;
  return (<>
    <W id="new"><H>New Arrivals</H><div className="flex gap-5 overflow-x-auto snap-x pb-3">{fresh.map(p => <Card key={p.id} p={p} />)}</div></W>
    <W><H>Something Special Awaits</H><div className="grid grid-cols-2 md:grid-cols-4 gap-4">{offers.map(o => <div key={o} className="rounded-2xl bg-wine text-ivory p-6 min-h-32 font-serif text-2xl">{o}</div>)}</div></W>
    <W id="about"><H>Step Into Rasi Fancy</H>
      <p className="max-w-xl text-lg mb-6">Find something special, discover something unexpected, and explore a wide range of accessories and lifestyle favourites in person.</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{["Store exterior", "Store interior", "Product displays", "Accessories"].map(t => <div key={t} className="aspect-[4/5] rounded-2xl overflow-hidden"><SafeImg alt={t} /><span className="sr-only">[ADD STORE PHOTOS] {t}</span></div>)}</div></W>
    <W id="visit" cls="bg-white/50 rounded-3xl"><H>Visit Rasi Fancy</H>
      <div className="grid md:grid-cols-2 gap-8"><div><address className="not-italic text-lg leading-relaxed">{store.address.map(l => <div key={l}>{l}</div>)}</address>
        <p className="mt-4"><strong>Opening hours:</strong> {store.hours}</p>
        <div className="mt-6 flex flex-wrap gap-3"><Directions /><Call /><WhatsApp /></div></div>
        <div className="aspect-video rounded-2xl overflow-hidden bg-blush/40 grid place-items-center">
          {key ? <iframe title="Rasi Fancy on Google Maps" loading="lazy" className="w-full h-full border-0" src={`https://www.google.com/maps/embed/v1/place?key=${key}&q=${encodeURIComponent("Rasi Fancy, 2W9C+2G4 Marudhamalai Rd, Coimbatore")}`} />
            : <a href={store.mapsUrl} target="_blank" rel="noopener noreferrer" className="bg-wine text-ivory rounded-full px-6 py-3">Open in Google Maps</a>}</div></div></W>
  </>);
}
