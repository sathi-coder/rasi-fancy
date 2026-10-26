"use client";
import { useState } from "react";
export default function SafeImg({ src, alt }: { src?: string; alt: string }) {
  const [bad, setBad] = useState(false);
  return src && !bad ? <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className="w-full h-full object-cover transition group-hover:scale-105" />
    : <div className="w-full h-full grid place-items-center bg-gradient-to-br from-blush/70 to-ivory text-wine/60 text-sm p-4 text-center">[ADD PHOTO]</div>;
}
