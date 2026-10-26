import { Phone, MessageCircle, Navigation, Sparkles } from "lucide-react";
import { store } from "@/lib/store";
import { waLink } from "@/lib/whatsapp";

export default function MobileBar() {
  const it =
    "flex-1 flex flex-col items-center justify-center gap-1 py-2 text-[11px] font-sans text-[#E5D7CC] hover:text-[#D6B06A] active:scale-95 transition-all";

  return (
    <aside
      aria-label="Mobile quick actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#12070A]/95 backdrop-blur-xl border-t border-[#D6B06A]/25 shadow-[0_-5px_20px_rgba(0,0,0,0.6)] flex items-center justify-around px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <a href="#featured" className={it}>
        <Sparkles size={18} className="text-[#D6B06A]" />
        <span>Featured</span>
      </a>

      {store.phone ? (
        <a href={`tel:${store.phone}`} className={it}>
          <Phone size={18} className="text-[#D6B06A]" />
          <span>Call</span>
        </a>
      ) : (
        <a href="#visit" className={it}>
          <Phone size={18} className="text-[#D6B06A]" />
          <span>Hours</span>
        </a>
      )}

      {waLink() ? (
        <a
          href={waLink()!}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center gap-1 py-2 text-[11px] font-sans font-medium text-emerald-400 hover:text-emerald-300 active:scale-95 transition-all"
        >
          <MessageCircle size={18} className="text-[#25D366]" />
          <span>WhatsApp</span>
        </a>
      ) : (
        <a href="#visit" className={it}>
          <MessageCircle size={18} className="text-[#D6B06A]" />
          <span>Inquire</span>
        </a>
      )}

      <a
        href={store.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={it}
      >
        <Navigation size={18} className="text-[#D6B06A]" />
        <span>Directions</span>
      </a>
    </aside>
  );
}
