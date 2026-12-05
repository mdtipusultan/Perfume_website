import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Eye, Plus, Sparkles } from 'lucide-react';
import { FRAGRANCES, type Fragrance, type FragranceSize } from '../data/fragrances';

interface CollectionSectionProps {
  onSelectHero: (index: number) => void;
  onDiscover: (fragrance: Fragrance) => void;
  onAddToCart: (fragrance: Fragrance, size: FragranceSize) => void;
}

const CATEGORIES = [
  'All',
  'Floral Oud',
  'Fresh Aquatic',
  'Warm Gourmand',
  'Woody Aromatic',
  'Amber Oriental',
];

export function CollectionSection({
  onSelectHero,
  onDiscover,
  onAddToCart,
}: CollectionSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? FRAGRANCES
      : FRAGRANCES.filter((f) => f.category === selectedCategory);

  return (
    <section
      id="collection"
      className="relative bg-[#090607] py-24 sm:py-32 border-t border-white/10 overflow-hidden"
    >
      {/* Subtle gold radial backdrop */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-96 w-[80vw] rounded-full bg-[#d4af6a]/[0.04] blur-[140px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[10.5px] tracking-[0.28em] uppercase text-[#e5c17b]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>THE SIGNATURE ARCHIVE</span>
            </div>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-light text-[#fbf7f0] leading-[1.05]">
              Five Worlds of{' '}
              <span className="italic text-[#e5c17b]">Sunnah</span> Perfumery
            </h2>
            <p className="text-sm sm:text-[15px] text-white/65 font-light leading-relaxed max-w-xl">
              Each Sultans Aroma creation is blended in small artisanal batches with
              pure alcohol-free oils and rare resins — crafted for remarkable
              longevity in Dhaka’s climate.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-[10px] tracking-[0.22em] uppercase border transition-all duration-300 cursor-pointer ${
                    active
                      ? 'border-[#e5c17b] bg-[#e5c17b]/15 text-[#fbf7f0]'
                      : 'border-white/12 text-white/55 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fragrance Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item) => {
            const heroIdx = FRAGRANCES.findIndex((f) => f.id === item.id);
            const defaultSize = item.sizes[0];
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                className="group relative flex flex-col border border-white/10 bg-[#100b0c] overflow-hidden transition-all duration-500 hover:border-[#e5c17b]/45"
              >
                {/* Bottle Stage Thumbnail */}
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-black">
                  <img
                    src={item.image}
                    alt={`${item.name} — Sultans Aroma`}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#100b0c] via-transparent to-black/20" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-2.5 py-1 text-[9.5px] tracking-[0.24em] uppercase bg-black/55 backdrop-blur-md border border-white/15 text-white/85">
                      {item.index} • {item.category}
                    </span>
                    {item.badge && (
                      <span className="px-2.5 py-1 text-[9.5px] tracking-[0.22em] uppercase bg-[#e5c17b]/90 text-[#150e07] font-medium">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Quick Hover Preview in Hero */}
                  <button
                    type="button"
                    onClick={() => {
                      onSelectHero(heroIdx);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/20 px-3 py-1.5 text-[9.5px] tracking-[0.2em] uppercase text-white/90 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:border-[#e5c17b] hover:text-[#e5c17b] cursor-pointer"
                  >
                    <Eye className="h-3 w-3" />
                    <span>Stage View</span>
                  </button>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-serif-luxury text-3xl font-light text-[#fbf7f0]">
                        {item.name}
                      </h3>
                      <span className="font-serif-luxury text-xl text-[#e5c17b]">
                        ৳ {defaultSize.price.toLocaleString()}
                      </span>
                    </div>
                    <p className="font-serif-luxury italic text-base text-white/65">
                      {item.subtitle}
                    </p>
                    <p className="text-xs leading-relaxed text-white/55 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.keyNotes.map((note) => (
                        <span
                          key={note}
                          className="border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[9.5px] tracking-[0.18em] uppercase text-white/70"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-white/10 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onDiscover(item)}
                      className="flex-1 inline-flex items-center justify-center gap-2 border border-white/20 py-2.5 text-[10px] tracking-[0.22em] uppercase text-white/90 hover:border-[#e5c17b] hover:text-[#e5c17b] transition-colors cursor-pointer"
                    >
                      <span>NOTES & SIZES</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(item, defaultSize)}
                      className="inline-flex items-center justify-center gap-1.5 bg-[#e5c17b] px-4 py-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#140d07] hover:bg-[#f0d295] transition-colors cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>ADD</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
