import { motion } from 'framer-motion';
import { Check, Gift, MessageCircle, Plus } from 'lucide-react';
import { BRAND_INFO, GIFT_COFFRET } from '../data/fragrances';

interface GiftSectionProps {
  onAddCoffret: () => void;
}

export function GiftSection({ onAddCoffret }: GiftSectionProps) {
  const whatsappGiftLink = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Assalamu Alaikum Sultans Aroma! I would like to order "${GIFT_COFFRET.name}" (৳${GIFT_COFFRET.price.toLocaleString()}) with gift packaging.`,
  )}`;

  return (
    <section
      id="gift-sets"
      className="relative bg-[#0d090a] py-24 sm:py-32 border-t border-white/10 overflow-hidden"
    >
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center border border-white/12 bg-[#110c0d] overflow-hidden">
          {/* Coffret Photography */}
          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 relative h-full min-h-[340px] sm:min-h-[460px]"
          >
            <img
              src={GIFT_COFFRET.image}
              alt={GIFT_COFFRET.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#110c0d]/85 hidden lg:block" />
            <div className="absolute top-5 left-5 inline-flex items-center gap-2 bg-black/70 backdrop-blur-md border border-[#e5c17b]/40 px-3.5 py-1.5 text-[10px] tracking-[0.24em] uppercase text-[#e5c17b]">
              <Gift className="h-3.5 w-3.5" />
              <span>LIMITED PRESENTATION EDITION</span>
            </div>
          </motion.div>

          {/* Coffret Details */}
          <div className="lg:col-span-5 p-7 sm:p-10 lg:pr-12 space-y-6">
            <div className="space-y-3">
              <p className="text-[10.5px] tracking-[0.28em] uppercase text-[#e5c17b]">
                THE ART OF SUNNAH GIFTING
              </p>
              <h2 className="font-serif-luxury text-4xl sm:text-5xl font-light text-[#fbf7f0] leading-[1.06]">
                {GIFT_COFFRET.name}
              </h2>
              <p className="font-serif-luxury italic text-lg text-white/70">
                {GIFT_COFFRET.subtitle}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-white/65 leading-relaxed font-light">
              {GIFT_COFFRET.description}
            </p>

            {/* Included Vials */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-white/10">
              {GIFT_COFFRET.includes.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2 text-xs text-white/75"
                >
                  <Check className="h-3.5 w-3.5 text-[#e5c17b] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            {/* Pricing */}
            <div className="flex items-baseline gap-4 pt-2">
              <span className="font-serif-luxury text-4xl text-[#fbf7f0]">
                ৳ {GIFT_COFFRET.price.toLocaleString()}
              </span>
              <span className="text-sm text-white/40 line-through">
                ৳ {GIFT_COFFRET.originalPrice.toLocaleString()}
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#e5c17b] border border-[#e5c17b]/35 px-2 py-0.5">
                FREE DELIVERY
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={onAddCoffret}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#e5c17b] px-6 py-3.5 text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#140d07] hover:bg-[#f0d295] transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>ADD COFFRET TO BAG</span>
              </button>
              <a
                href={whatsappGiftLink}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 border border-white/25 px-5 py-3.5 text-[10.5px] tracking-[0.22em] uppercase text-white hover:border-[#e5c17b] hover:text-[#e5c17b] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>ORDER VIA WHATSAPP</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
