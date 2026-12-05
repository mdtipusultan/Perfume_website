import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/fragrances';

interface NavbarProps {
  isLightHero: boolean;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'FRAGRANCES', href: '#collection' },
  { label: 'OUR STORY', href: '#story' },
  { label: 'DISCOVER YOUR SCENT', href: '#scent-finder' },
  { label: 'GIFT SETS', href: '#gift-sets' },
  { label: 'CONTACT', href: '#contact' },
];

export function Navbar({ isLightHero, cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const useDarkText = isLightHero && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#090607]/85 backdrop-blur-xl border-b border-white/10 py-3.5'
            : 'bg-transparent py-5 md:py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Wordmark */}
          <a
            href="#hero"
            className={`group flex items-baseline gap-2 transition-colors duration-500 ${
              useDarkText ? 'text-[#1c150f]' : 'text-[#fbf7f0]'
            }`}
          >
            <span className="font-display-luxury text-base sm:text-xl tracking-[0.32em] sm:tracking-[0.38em] font-medium">
              {BRAND_INFO.name}
            </span>
            <span
              className={`text-[10px] sm:text-[11px] tracking-[0.26em] uppercase font-medium opacity-80 transition-opacity group-hover:opacity-100 ${
                useDarkText ? 'text-[#7c5c26]' : 'text-[#e3c27e]'
              }`}
            >
              {BRAND_INFO.subName}
            </span>
          </a>

          {/* Center Links */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-[10.5px] tracking-[0.24em] font-medium transition-all duration-300 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                  useDarkText
                    ? 'text-[#1c150f]/75 hover:text-[#1c150f] after:bg-[#8a662b]'
                    : 'text-white/75 hover:text-white after:bg-[#e5c17b]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
                'Assalamu Alaikum Sultans Aroma! I would like to inquire about your fragrances.'
              )}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp Concierge"
              className={`hidden sm:inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[10px] tracking-[0.2em] uppercase transition-all duration-300 ${
                useDarkText
                  ? 'border-[#1c150f]/20 text-[#1c150f]/80 hover:border-[#1c150f]/50 hover:bg-[#1c150f]/5'
                  : 'border-white/20 text-white/80 hover:border-[#e5c17b]/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Concierge</span>
            </a>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open Shopping Bag"
              className={`relative inline-flex items-center gap-2 rounded-full border px-3.5 py-2 transition-all duration-300 cursor-pointer ${
                useDarkText
                  ? 'border-[#1c150f]/25 bg-[#1c150f]/5 text-[#1c150f] hover:bg-[#1c150f]/10'
                  : 'border-white/20 bg-white/5 text-white hover:border-[#e5c17b]/60 hover:bg-white/10'
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="text-[10.5px] tracking-[0.18em] uppercase hidden sm:inline">
                Bag
              </span>
              {cartCount > 0 && (
                <span
                  className={`flex h-4.5 min-w-4.5 items-center justify-center rounded-full px-1 text-[10px] font-semibold ${
                    useDarkText
                      ? 'bg-[#1c150f] text-[#f5efe6]'
                      : 'bg-[#e5c17b] text-[#140d07]'
                  }`}
                >
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open Menu"
              className={`lg:hidden p-2 rounded-full border transition-colors cursor-pointer ${
                useDarkText
                  ? 'border-[#1c150f]/25 text-[#1c150f]'
                  : 'border-white/20 text-white'
              }`}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-[#0d090a] border-l border-white/10 p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <span className="font-display-luxury text-sm tracking-[0.3em] text-[#fbf7f0]">
                  SULTANS AROMA
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-white/70 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="mt-8 flex flex-col gap-5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-xs tracking-[0.26em] text-white/80 hover:text-[#e5c17b] transition-colors py-1"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="border-t border-white/10 pt-5 space-y-3 text-xs text-white/60">
              <a
                href={`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Assalamu Alaikum Sultans Aroma! I would like to inquire about your fragrances.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 border border-[#e5c17b]/40 bg-[#e5c17b]/10 py-2.5 text-[10px] tracking-[0.22em] uppercase text-[#e5c17b]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Concierge</span>
              </a>
              <p className="font-serif-luxury italic text-sm text-[#e5c17b]">
                "{BRAND_INFO.tagline}"
              </p>
              <p>{BRAND_INFO.location}</p>
              <p>{BRAND_INFO.phoneDisplay}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
