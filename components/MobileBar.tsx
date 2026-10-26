import { Phone, MessageCircle, Navigation } from "lucide-react";
import { store } from "@/lib/store"; import { waLink } from "@/lib/whatsapp";
export default function MobileBar() {
  const it = "flex-1 flex flex-col items-center gap-1 py-2 text-xs text-wine";
  return (<div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-ivory border-t border-blush flex">
    {store.phone && <a href={`tel:${store.phone}`} className={it}><Phone size={20} />Call</a>}
    {waLink() && <a href={waLink()!} className={it}><MessageCircle size={20} />WhatsApp</a>}
    <a href={store.mapsUrl} target="_blank" rel="noopener noreferrer" className={it}><Navigation size={20} />Directions</a></div>);
}
