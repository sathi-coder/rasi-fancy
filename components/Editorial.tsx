"use client";
import { useEffect } from "react"; import { gsap } from "gsap"; import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Directions, Call, WhatsApp } from "./Actions"; import { store } from "@/lib/store"; import { waLink } from "@/lib/whatsapp";
export function BrandReveal() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger); if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".rv-line").forEach((el, i) => gsap.fromTo(el, { xPercent: i % 2 ? -18 : 18 }, { xPercent: i % 2 ? 8 : -8, ease: "none", scrollTrigger: { trigger: el, scrub: true, start: "top bottom", end: "bottom top" } }));
      ScrollTrigger.create({ onUpdate: (s) => gsap.to(".rv-line", { skewX: gsap.utils.clamp(-10, 10, s.getVelocity() / -300), duration: 0.4, overwrite: true }) });
      gsap.utils.toArray<HTMLElement>(".st-line").forEach((el) => gsap.fromTo(el, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top 45%", scrub: true } }));
    }); return () => ctx.revert();
  }, []);
  return (<>
    <section aria-label="Style is in the details" className="bg-ivory overflow-hidden py-24 md:py-40 font-serif uppercase text-wine leading-[0.95]">
      {["Style is", "in the", "details."].map((t) => <p key={t} className="rv-line text-[18vw] md:text-[12vw] whitespace-nowrap text-center">{t}</p>)}</section>
    <section aria-label="Editorial" className="bg-ivory px-6 md:px-16 pb-32 space-y-24 md:space-y-40 font-serif text-wine">
      {["Find something beautiful.", "For every day.", "For every occasion."].map((t, i) => <p key={t} className={`st-line text-[11vw] md:text-[7vw] leading-none ${i === 1 ? "text-right" : ""}`}>{t}</p>)}</section>
    <section aria-label="Gifts" className="bg-wine text-ivory px-6 md:px-16 py-28 text-center">
      <h2 className="font-serif text-5xl md:text-7xl">Looking for something special?</h2>
      <a href="#featured" data-cursor="OPEN" className="mt-10 inline-block bg-ivory text-wine rounded-full px-8 py-4">Explore gift ideas →</a></section></>);
}
export function Contact() {
  return (<section aria-label="Contact" className="bg-ivory px-6 md:px-16 py-28 text-center">
    <h2 className="font-serif text-5xl md:text-7xl text-wine max-w-4xl mx-auto leading-tight">Come discover something special.</h2>
    <div className="mt-10 flex flex-wrap gap-3 justify-center"><Directions /><Call /><WhatsApp href={waLink()} /></div></section>);
}
export function Footer() {
  return (<footer className="bg-[#14070C] text-ivory px-6 md:px-16 pt-20 pb-28 md:pb-10">
    <p className="font-serif uppercase text-[14vw] leading-none">Rasi Fancy</p>
    <p className="mt-3 text-ivory/70">Coimbatore, Tamil Nadu</p>
    <nav aria-label="Footer" className="mt-8 flex flex-wrap gap-6 text-sm"><a href="#collections">Collections</a><a href="#new">New Arrivals</a><a href="#visit">Visit Us</a><a href={store.mapsUrl} target="_blank" rel="noopener noreferrer">Google Maps</a>{store.phone && <a href={`tel:${store.phone}`}>Phone</a>}{waLink() && <a href={waLink()!}>WhatsApp</a>}</nav>
    <p className="mt-10 text-xs text-ivory/50">© Rasi Fancy</p></footer>);
}
