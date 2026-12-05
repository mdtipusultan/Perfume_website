import { motion } from 'framer-motion';
import { Award, Droplets, Flame, ShieldCheck } from 'lucide-react';
import { BRAND_INFO } from '../data/fragrances';

const PILLARS = [
  {
    icon: Droplets,
    title: '100% Alcohol-Free Purity',
    detail:
      'Pure concentrated perfume oils and Sunnah-friendly attars formulated to be gentle on skin, prayer-ready, and rich in natural depth.',
  },
  {
    icon: Flame,
    title: '12 to 24 Hour Longevity',
    detail:
      'Macerated patiently in small batches so just two drops on pulse points or garments linger gracefully from Fajr through Isha.',
  },
  {
    icon: Award,
    title: 'Artisanal Noble Ingredients',
    detail:
      'Taif rose petals, aged Cambodian oud, Sylhet rain-kissed vetiver, Madagascar vanilla, and crystalline white tahara musk.',
  },
  {
    icon: ShieldCheck,
    title: 'Crafted & Delivered from Dhaka',
    detail:
      'Hand-packed in luxury presentation boxes with express nationwide Cash-on-Delivery across Dhaka and all 64 districts of Bangladesh.',
  },
];

export function StorySection() {
  return (
    <section
      id="story"
      className="relative bg-[#0d090a] py-24 sm:py-32 border-t border-white/10 overflow-hidden"
    >
      <div className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 h-[520px] w-[520px] rounded-full bg-[#e5c17b]/[0.05] blur-[140px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Editorial Quote & Brand Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-7"
          >
            <p className="text-[10.5px] tracking-[0.3em] uppercase text-[#e5c17b]">
              OUR PHILOSOPHY • {BRAND_INFO.fullName.toUpperCase()}
            </p>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-[56px] font-light text-[#fbf7f0] leading-[1.06]">
              Inspired by <span className="italic text-[#e5c17b]">Sunnah</span>,
              <br />
              Expressed in Fragrance.
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-white/70 font-light">
              Fragrance in our tradition is far more than adornment — it is a
              gesture of grace, serenity, and quiet dignity. Born in Dhaka,{' '}
              <span className="text-white font-normal">Sultans Aroma</span> bridges
              the sacred heritage of Eastern attar artistry with the crisp
              minimalism of modern haute parfumerie.
            </p>

            {/* Editorial Pull-Quote */}
            <blockquote className="border-l border-[#e5c17b]/60 pl-5 py-1 space-y-2">
              <p className="font-serif-luxury italic text-xl sm:text-2xl text-[#f5ebd8] leading-snug">
                “A noble scent speaks before a word is uttered — leaving warmth,
                calm, and remembrance wherever you walk.”
              </p>
              <footer className="text-[10px] tracking-[0.26em] uppercase text-[#e5c17b]/80">
                THE SULTANS AROMA ATELIER • DHAKA, BANGLADESH
              </footer>
            </blockquote>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-white/10">
              <div>
                <p className="font-serif-luxury text-3xl sm:text-4xl text-[#e5c17b]">
                  100%
                </p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-white/55 mt-1">
                  Alcohol-Free Oils
                </p>
              </div>
              <div>
                <p className="font-serif-luxury text-3xl sm:text-4xl text-[#e5c17b]">
                  18h+
                </p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-white/55 mt-1">
                  Lasting Sillage
                </p>
              </div>
              <div>
                <p className="font-serif-luxury text-3xl sm:text-4xl text-[#e5c17b]">
                  64
                </p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-white/55 mt-1">
                  Districts Delivery
                </p>
              </div>
            </div>
          </motion.div>

          {/* 4 Luxury Pillars Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="group border border-white/10 bg-[#120d0e]/90 p-7 sm:p-8 space-y-4 transition-all duration-400 hover:border-[#e5c17b]/40 hover:bg-[#171112]"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center border border-[#e5c17b]/30 bg-[#e5c17b]/10 text-[#e5c17b] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif-luxury text-2xl font-normal text-[#fbf7f0]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-[13.5px] leading-relaxed text-white/60 font-light">
                    {pillar.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
