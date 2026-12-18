import { MapPin, Clock, Phone, MessageCircle, Navigation } from "lucide-react";
import { store } from "@/lib/store";
import { waLink } from "@/lib/whatsapp";
import Reveal from "./Reveal";

export default function VisitStore() {
  const whatsappUrl = waLink();

  return (
    <section id="contact" className="py-20 sm:py-28 bg-surface border-t border-borderSoft">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left: Store Details */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
              <div>
                <span className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
                  Visit Our Store
                </span>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-charcoal leading-tight">
                  Come Experience It in Person
                </h2>
                <p className="mt-4 text-warmGray text-base leading-relaxed">
                  Drop by our store on Marudhamalai Road to see our latest bangles, earrings, cosmetics, and bridal sets up close.
                </p>
              </div>

              <div className="space-y-5 rounded-2xl bg-ivory border border-borderSoft p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface border border-borderSoft flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-warmGray font-medium">
                      Store Address
                    </p>
                    <address className="mt-1 not-italic text-sm sm:text-base text-charcoal leading-relaxed">
                      {store.address.join(", ")}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface border border-borderSoft flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-warmGray font-medium">
                      Opening Hours
                    </p>
                    <p className="mt-1 text-sm sm:text-base text-charcoal">
                      {store.hours}
                    </p>
                  </div>
                </div>

                {store.phone && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-surface border border-borderSoft flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-warmGray font-medium">
                        Phone
                      </p>
                      <a
                        href={`tel:${store.phone}`}
                        className="mt-1 inline-block text-sm sm:text-base text-charcoal hover:text-plum transition-colors"
                      >
                        {store.phone}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={store.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-plum px-7 py-3.5 text-sm font-medium text-white hover:bg-plum/90 transition-all shadow-soft hover:-translate-y-0.5"
                >
                  <Navigation className="w-4 h-4 text-gold" />
                  <span>Open in Google Maps</span>
                </a>

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full bg-surface border border-borderSoft px-7 py-3.5 text-sm font-medium text-charcoal hover:border-gold hover:text-plum transition-all hover:-translate-y-0.5"
                  >
                    <MessageCircle className="w-4 h-4 text-gold" />
                    <span>WhatsApp Us</span>
                  </a>
                )}
              </div>
            </div>

            {/* Right: Embedded Google Map */}
            <div className="lg:col-span-7">
              <div className="h-full min-h-[340px] sm:min-h-[420px] rounded-3xl overflow-hidden bg-ivory border border-borderSoft shadow-soft p-2">
                <iframe
                  title="Rasi Fancy Store Location on Google Maps"
                  src="https://www.google.com/maps?q=Rasi+Fancy,+Marudhamalai+Rd,+P+N+Pudur,+Coimbatore,+Tamil+Nadu+641041&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[324px] sm:min-h-[404px] rounded-2xl border-0"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
