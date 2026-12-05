import {
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO, FRAGRANCES } from '../data/fragrances';

interface FooterProps {
  onSelectHero: (index: number) => void;
}

export function Footer({ onSelectHero }: FooterProps) {
  return (
    <footer
      id="contact"
      className="relative bg-[#070506] border-t border-white/10 pt-20 pb-10 text-white/70"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-baseline gap-2.5">
              <span className="font-display-luxury text-2xl tracking-[0.36em] text-[#fbf7f0]">
                {BRAND_INFO.name}
              </span>
              <span className="text-xs tracking-[0.28em] text-[#e5c17b]">
                {BRAND_INFO.subName}
              </span>
            </div>
            <p className="font-serif-luxury italic text-xl text-[#e5c17b]/90">
              “{BRAND_INFO.tagline}”
            </p>
            <p className="text-xs sm:text-sm leading-relaxed text-white/55 max-w-sm font-light">
              A Dhaka-based luxury fragrance house dedicated to pure,
              alcohol-free Sunnah-inspired attars, fine extraits, and timeless
              olfactory gifting across Bangladesh.
            </p>

            {/* Primary Contact Actions */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Assalamu Alaikum Sultans Aroma! I would like to inquire about your fragrances.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#e5c17b]/40 bg-[#e5c17b]/10 px-4 py-2.5 text-[10.5px] tracking-[0.2em] uppercase text-[#e5c17b] hover:bg-[#e5c17b] hover:text-[#140d07] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Direct</span>
              </a>
              <a
                href={`tel:${BRAND_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.03] px-4 py-2.5 text-[10.5px] tracking-[0.2em] uppercase text-white hover:border-[#e5c17b] hover:text-[#e5c17b] transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Signature Scents Quick Jump */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[10.5px] tracking-[0.28em] uppercase text-[#e5c17b]">
              SIGNATURE COLLECTION
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FRAGRANCES.map((f, idx) => (
                <li key={f.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectHero(idx);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="font-serif-luxury text-lg text-white/70 hover:text-[#e5c17b] transition-colors cursor-pointer"
                  >
                    {f.index} — {f.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[10.5px] tracking-[0.28em] uppercase text-[#e5c17b]">
              ATELIER & CONTACT
            </h3>
            <ul className="space-y-4 text-sm font-light">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#e5c17b] shrink-0 mt-0.5" />
                <div>
                  <p className="text-white/90">{BRAND_INFO.location}</p>
                  <p className="text-xs text-white/45 mt-0.5">
                    Express Home Delivery Inside Dhaka & Nationwide
                  </p>
                </div>
              </li>
              <li>
                <a
                  href={`tel:${BRAND_INFO.phoneRaw}`}
                  className="flex items-center gap-3 hover:text-[#e5c17b] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#e5c17b] shrink-0" />
                  <span>{BRAND_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${BRAND_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 hover:text-[#e5c17b] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#e5c17b] shrink-0" />
                  <span>WhatsApp: {BRAND_INFO.phoneDisplay}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Powered by Brainicx */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.16em] uppercase text-white/45">
          <p>© {new Date().getFullYear()} {BRAND_INFO.fullName}. All Rights Reserved.</p>
          <p className="inline-flex items-center gap-2 text-white/60">
            <Sparkles className="h-3 w-3 text-[#e5c17b]" />
            <span>
              Powered by{' '}
              <span className="font-semibold tracking-[0.22em] text-[#e5c17b]">
                {BRAND_INFO.poweredBy}
              </span>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
