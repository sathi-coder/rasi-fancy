import { Phone, MessageCircle, Navigation } from "lucide-react";
import { store } from "@/lib/store"; import { waLink } from "@/lib/whatsapp";
const b = "inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium transition hover:-translate-y-0.5";
export function Directions({ cls = "" }) { return <a href={store.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${b} bg-wine text-ivory ${cls}`}><Navigation size={18} />Get Directions</a>; }
export function Call() { return store.phone ? <a href={`tel:${store.phone}`} className={`${b} border border-wine text-wine`}><Phone size={18} />Call the Store</a> : null; }
export function WhatsApp({ href = waLink() }: { href?: string | null }) { return href ? <a href={href} target="_blank" rel="noopener noreferrer" className={`${b} border border-wine text-wine`}><MessageCircle size={18} />WhatsApp Us</a> : null; }
