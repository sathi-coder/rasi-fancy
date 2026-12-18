import { Sparkles, Gem, Crown, HeartHandshake } from "lucide-react";
import Reveal from "./Reveal";

const HIGHLIGHTS = [
  {
    icon: Sparkles,
    title: "Handpicked Collections",
    desc: "Every bangle, earring, and accessory is personally selected for finish, detail, and timeless appeal.",
  },
  {
    icon: Gem,
    title: "Affordable Luxury",
    desc: "Rich, gold-toned craftsmanship and festive elegance thoughtfully priced for everyday joy.",
  },
  {
    icon: Crown,
    title: "Bridal Styling Help",
    desc: "Warm, unhurried guidance to match jewellery, bangles, and hair pieces with your saree or lehenga.",
  },
  {
    icon: HeartHandshake,
    title: "Friendly Service",
    desc: "A welcoming neighbourhood store experience in P N Pudur where you can browse and try at your own pace.",
  },
];

export default function WhyVisit() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
              The Rasi Fancy Promise
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-charcoal leading-tight">
              Why Visit Rasi Fancy
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 80}>
                <div className="h-full rounded-2xl bg-surface border border-borderSoft p-7 sm:p-8 transition-all duration-300 hover:border-gold hover:-translate-y-1 hover:shadow-soft">
                  <div className="w-12 h-12 rounded-xl bg-ivory border border-borderSoft flex items-center justify-center text-plum mb-6">
                    <Icon className="w-5 h-5 text-gold" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-warmGray leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
