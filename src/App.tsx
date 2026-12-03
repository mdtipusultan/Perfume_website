import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroShowcase } from './components/HeroShowcase';
import { CollectionSection } from './components/CollectionSection';
import { StorySection } from './components/StorySection';
import { ScentFinder } from './components/ScentFinder';
import { GiftSection } from './components/GiftSection';
import { FragranceModal } from './components/FragranceModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { Footer } from './components/Footer';
import {
  FRAGRANCES,
  GIFT_COFFRET,
  type Fragrance,
  type FragranceSize,
} from './data/fragrances';

export default function App() {
  const [activeHeroIdx, setActiveHeroIdx] = useState(0);
  const [modalFragrance, setModalFragrance] = useState<Fragrance | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const addFragranceToCart = (
    fragrance: Fragrance,
    size: FragranceSize,
    qty = 1,
  ) => {
    const key = `${fragrance.id}-${size.label}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + qty } : i,
        );
      }
      return [
        ...prev,
        {
          key,
          name: fragrance.name,
          variant: `${size.label} • ${size.type}`,
          price: size.price,
          image: fragrance.image,
          quantity: qty,
        },
      ];
    });
    showToast(`Added ${fragrance.name} (${size.label}) to your bag`);
  };

  const addCoffretToCart = () => {
    const key = GIFT_COFFRET.id;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [
        ...prev,
        {
          key,
          name: GIFT_COFFRET.name,
          variant: '5 × 6 ML Velvet Discovery Box',
          price: GIFT_COFFRET.price,
          image: GIFT_COFFRET.image,
          quantity: 1,
        },
      ];
    });
    setCartOpen(true);
  };

  const updateCartQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeCartItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const activeFragrance = FRAGRANCES[activeHeroIdx];

  return (
    <div className="min-h-screen bg-[#090607] text-[#fbf7f0]">
      <Navbar
        isLightHero={activeFragrance.isLight}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <HeroShowcase
          activeIndex={activeHeroIdx}
          onChangeIndex={setActiveHeroIdx}
          onDiscover={setModalFragrance}
          onAddToCart={(f, s) => addFragranceToCart(f, s, 1)}
        />

        <CollectionSection
          onSelectHero={setActiveHeroIdx}
          onDiscover={setModalFragrance}
          onAddToCart={(f, s) => addFragranceToCart(f, s, 1)}
        />

        <StorySection />

        <ScentFinder
          onSelectHero={setActiveHeroIdx}
          onDiscover={setModalFragrance}
          onAddToCart={(f, s) => addFragranceToCart(f, s, 1)}
        />

        <GiftSection onAddCoffret={addCoffretToCart} />
      </main>

      <Footer onSelectHero={setActiveHeroIdx} />

      <FragranceModal
        fragrance={modalFragrance}
        onClose={() => setModalFragrance(null)}
        onAddToCart={addFragranceToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemove={removeCartItem}
        onClear={() => setCartItems([])}
      />

      {/* Luxury Bottom Toast */}
      {toast && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 z-[95] flex items-center justify-between gap-4 border border-[#e5c17b]/45 bg-[#120d0e]/95 backdrop-blur-xl px-5 py-3.5 shadow-2xl">
          <span className="text-xs tracking-[0.08em] sm:tracking-[0.12em] text-[#fbf7f0]">
            {toast}
          </span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="shrink-0 text-[10px] tracking-[0.22em] uppercase text-[#e5c17b] hover:underline cursor-pointer"
          >
            VIEW BAG
          </button>
        </div>
      )}
    </div>
  );
}
