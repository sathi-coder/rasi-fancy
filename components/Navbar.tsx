"use client";
import { useState } from "react";
const links = [["Home", "#top"], ["Collections", "#collections"], ["New Arrivals", "#new"], ["About", "#about"], ["Visit Us", "#visit"], ["Contact", "#visit"]];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (<header className="fixed top-0 inset-x-0 z-[60] flex justify-between items-center px-6 md:px-16 h-16 text-white mix-blend-difference">
    <a href="#top" className="font-serif uppercase tracking-[0.25em]" aria-label="Rasi Fancy home">Rasi Fancy</a>
    <button aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)} data-cursor="MENU" className="text-sm tracking-widest">{open ? "CLOSE" : "MENU"}</button>
    <nav id="menu" aria-label="Main" className={`fixed inset-0 -z-10 bg-wine flex flex-col justify-center px-6 md:px-16 transition-[clip-path] duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${open ? "[clip-path:inset(0)]" : "[clip-path:inset(0_0_100%_0)] invisible delay-700 [transition-property:clip-path,visibility]"}`}>
      <ul>{links.map(([l, h], i) => <li key={l} className="overflow-hidden"><a href={h} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} style={{ transitionDelay: open ? `${250 + i * 70}ms` : "0ms" }}
        className={`block font-serif uppercase text-[11vw] md:text-[6vw] leading-[1.05] text-ivory transition-transform duration-700 ${open ? "translate-y-0" : "translate-y-full"}`}>{l}</a></li>)}</ul></nav></header>);
}
