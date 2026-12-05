import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, MessageCircle, Minus, Plus, Sparkles, X } from 'lucide-react';
import { BRAND_INFO, type Fragrance, type FragranceSize } from '../data/fragrances';

interface FragranceModalProps {
  fragrance: Fragrance | null;
  onClose: () => void;
  onAddToCart: (fragrance: Fragrance, size: FragranceSize, qty: number) => void;
}

export function FragranceModal({
  fragrance,
  onClose,
  onAddToCart,
}: FragranceModalProps) {
  const [sizeIdx, setSizeIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setSizeIdx(0);
    setQty(1);
    setAdded(false);
  }, [fragrance?.id]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [onClose]);

  if (!fragrance) return null;

  const activeSize = fragrance.sizes[sizeIdx] ?? fragrance.sizes[0];
  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Assalamu Alaikum Sultans Aroma! I would like to order:\n• ${fragrance.name} (${activeSize.label} ${activeSize.type}) × ${qty}\nTotal: ৳${(activeSize.price * qty).toLocaleString()}`,
  )}`;

  const handleAdd = () => {
    onAddToCart(fragrance, activeSize, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.97 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-4xl max-h-[90svh] overflow-y-auto border border-white/15 bg-[#0e0a0b] shadow-2xl"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white/80 hover:border-[#e5c17b] hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Image Showcase */}
            <div className="md:col-span-6 relative min-h-[280px] sm:min-h-[360px] bg-black">
              <img
                src={fragrance.image}
                alt={fragrance.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0a0b] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#0e0a0b]/50" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
                {fragrance.occasions.map((occ) => (
                  <span
                    key={occ}
                    className="bg-black/65 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[9.5px] tracking-[0.2em] uppercase text-white/85"
                  >
                    {occ}
                  </span>
                ))}
              </div>
            </div>

            {/* Olfactory Details & Order Controls */}
            <div className="md:col-span-6 p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#e5c17b]">
                  {fragrance.eyebrow}
                </p>
                <h3 className="mt-2 font-serif-luxury text-4xl font-light text-[#fbf7f0]">
                  {fragrance.name}
                </h3>
                <p className="font-serif-luxury italic text-lg text-white/70">
                  {fragrance.subtitle}
                </p>
              </div>

              <p className="text-xs sm:text-[13.5px] leading-relaxed text-white/70 font-light">
                {fragrance.storyNote}
              </p>

              {/* Notes Breakdown */}
              <div className="border-t border-white/10">
                {[
                  { label: 'TOP NOTES', value: fragrance.notes.top },
                  { label: 'HEART NOTES', value: fragrance.notes.heart },
                  { label: 'BASE NOTES', value: fragrance.notes.base },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 border-b border-white/10 py-2.5"
                  >
                    <span className="text-[9.5px] tracking-[0.24em] uppercase text-white/45">
                      {row.label}
                    </span>
                    <span className="font-serif-luxury text-base text-[#fbf7f0] text-right">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Performance Strip */}
              <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-white/60 bg-white/[0.03] border border-white/10 px-4 py-2.5">
                <span className="inline-flex items-center gap-1.5 text-[#e5c17b]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {fragrance.longevity}
                </span>
                <span>Sillage: {fragrance.sillage}</span>
              </div>

              {/* Size Selection */}
              <div className="space-y-2.5">
                <div className="flex items-baseline justify-between">
                  <span className="text-[10px] tracking-[0.24em] uppercase text-white/50">
                    SELECT VOLUME
                  </span>
                  <span className="font-serif-luxury text-2xl text-[#e5c17b]">
                    ৳ {(activeSize.price * qty).toLocaleString()}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {fragrance.sizes.map((s, idx) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setSizeIdx(idx)}
                      className={`p-2.5 border text-left transition-all cursor-pointer ${
                        idx === sizeIdx
                          ? 'border-[#e5c17b] bg-[#e5c17b]/15 text-white'
                          : 'border-white/12 text-white/60 hover:border-white/35'
                      }`}
                    >
                      <div className="text-[11px] font-medium tracking-[0.18em]">
                        {s.label}
                      </div>
                      <div className="text-[9.5px] text-white/55 mt-0.5 truncate">
                        {s.type}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Qty & CTAs */}
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-white/20">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="p-3 text-white/75 hover:text-white cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-medium text-white">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="p-3 text-white/75 hover:text-white cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#e5c17b] py-3.5 text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#140d07] hover:bg-[#f0d295] transition-colors cursor-pointer"
                >
                  {added ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>ADDED TO BAG</span>
                    </>
                  ) : (
                    <span>ADD TO BAG</span>
                  )}
                </button>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 border border-white/20 py-3 text-[10.5px] tracking-[0.22em] uppercase text-white/85 hover:border-[#e5c17b] hover:text-[#e5c17b] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>INSTANT WHATSAPP ORDER ({BRAND_INFO.phoneDisplay})</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
