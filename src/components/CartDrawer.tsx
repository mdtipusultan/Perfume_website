import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { BRAND_INFO } from '../data/fragrances';

export interface CartItem {
  key: string;
  name: string;
  variant: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [zone, setZone] = useState<'dhaka' | 'outside'>('dhaka');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [copied, setCopied] = useState(false);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const freeShipping = subtotal >= BRAND_INFO.freeDeliveryThreshold;
  const deliveryFee =
    items.length === 0
      ? 0
      : freeShipping
        ? 0
        : zone === 'dhaka'
          ? BRAND_INFO.deliveryDhaka
          : BRAND_INFO.deliveryOutside;
  const total = subtotal + deliveryFee;

  const buildOrderMessage = () => {
    const lines = [
      'Assalamu Alaikum Sultans Aroma!',
      'I would like to confirm my fragrance order:',
      '',
      ...items.map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (${item.variant}) × ${item.quantity} — ৳${(
            item.price * item.quantity
          ).toLocaleString()}`,
      ),
      '',
      `Subtotal: ৳${subtotal.toLocaleString()}`,
      `Delivery (${zone === 'dhaka' ? 'Inside Dhaka' : 'Outside Dhaka'}): ${
        deliveryFee === 0 ? 'FREE' : `৳${deliveryFee}`
      }`,
      `Total Payable (Cash on Delivery): ৳${total.toLocaleString()}`,
      '',
      `Name: ${customerName || '[Your Name]'}`,
      `Phone: ${customerPhone || '[Your Phone]'}`,
      `Address: ${customerAddress || '[Your Delivery Address]'}`,
    ];
    return lines.join('\n');
  };

  const handleWhatsAppCheckout = () => {
    const url = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
      buildOrderMessage(),
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored gracefully
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-[#0c0809] border-l border-white/15 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#e5c17b]" />
                <h2 className="font-display-luxury text-sm tracking-[0.28em] uppercase text-[#fbf7f0]">
                  Your Fragrance Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close bag"
                className="p-2 text-white/60 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Delivery Progress Bar */}
            {items.length > 0 && (
              <div className="px-6 py-3 bg-[#150f10] border-b border-white/10 text-[11px] text-white/75">
                {freeShipping ? (
                  <span className="text-[#e5c17b]">
                    Complimentary Express Delivery across Bangladesh unlocked!
                  </span>
                ) : (
                  <span>
                    Add{' '}
                    <strong className="text-[#e5c17b]">
                      ৳ {(BRAND_INFO.freeDeliveryThreshold - subtotal).toLocaleString()}
                    </strong>{' '}
                    more for complimentary nationwide delivery.
                  </span>
                )}
              </div>
            )}

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
                  <div className="h-14 w-14 rounded-full border border-white/15 flex items-center justify-center text-white/40">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-serif-luxury text-2xl text-[#fbf7f0]">
                      Your bag is currently empty
                    </p>
                    <p className="text-xs text-white/50 mt-1">
                      Explore Sultans Aroma’s signature Sunnah-inspired fragrances.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="border border-[#e5c17b]/60 px-5 py-2.5 text-[10px] tracking-[0.24em] uppercase text-[#e5c17b] hover:bg-[#e5c17b] hover:text-[#140d07] transition-colors cursor-pointer"
                  >
                    EXPLORE SCENTS
                  </button>
                </div>
              ) : (
                <>
                  {/* Items List */}
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div
                        key={item.key}
                        className="flex gap-4 border border-white/10 bg-white/[0.02] p-3.5"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-20 w-20 object-cover border border-white/10 shrink-0"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-serif-luxury text-lg text-[#fbf7f0] leading-tight">
                                {item.name}
                              </h4>
                              <p className="text-[10px] tracking-[0.16em] uppercase text-white/50 mt-0.5">
                                {item.variant}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemove(item.key)}
                              aria-label={`Remove ${item.name}`}
                              className="text-white/35 hover:text-red-400 transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between pt-2">
                            <div className="inline-flex items-center border border-white/15">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, -1)}
                                className="px-2 py-1 text-white/70 hover:text-white cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-2.5 text-xs text-white">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, 1)}
                                className="px-2 py-1 text-white/70 hover:text-white cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="font-serif-luxury text-lg text-[#e5c17b]">
                              ৳ {(item.price * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Zone */}
                  <div className="space-y-2.5 pt-2 border-t border-white/10">
                    <p className="text-[10px] tracking-[0.24em] uppercase text-white/55">
                      DELIVERY AREA (CASH ON DELIVERY)
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setZone('dhaka')}
                        className={`p-3 border text-left transition-colors cursor-pointer ${
                          zone === 'dhaka'
                            ? 'border-[#e5c17b] bg-[#e5c17b]/12 text-white'
                            : 'border-white/12 text-white/60 hover:border-white/30'
                        }`}
                      >
                        <div className="text-xs font-medium">Inside Dhaka</div>
                        <div className="text-[10px] text-white/55 mt-0.5">
                          {freeShipping ? 'FREE' : `৳ ${BRAND_INFO.deliveryDhaka}`} • 24–48h
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setZone('outside')}
                        className={`p-3 border text-left transition-colors cursor-pointer ${
                          zone === 'outside'
                            ? 'border-[#e5c17b] bg-[#e5c17b]/12 text-white'
                            : 'border-white/12 text-white/60 hover:border-white/30'
                        }`}
                      >
                        <div className="text-xs font-medium">Outside Dhaka</div>
                        <div className="text-[10px] text-white/55 mt-0.5">
                          {freeShipping ? 'FREE' : `৳ ${BRAND_INFO.deliveryOutside}`} • 2–4 Days
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Express Customer Details */}
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <p className="text-[10px] tracking-[0.24em] uppercase text-white/55">
                      EXPRESS DELIVERY DETAILS
                    </p>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full border border-white/15 bg-white/[0.03] px-3.5 py-2.5 text-xs text-white placeholder:text-white/35 focus:border-[#e5c17b] focus:outline-none"
                    />
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Mobile Number (e.g. 017XX-XXXXXX)"
                      className="w-full border border-white/15 bg-white/[0.03] px-3.5 py-2.5 text-xs text-white placeholder:text-white/35 focus:border-[#e5c17b] focus:outline-none"
                    />
                    <textarea
                      rows={2}
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="Full Delivery Address (House, Road, Area, City)"
                      className="w-full border border-white/15 bg-white/[0.03] px-3.5 py-2.5 text-xs text-white placeholder:text-white/35 focus:border-[#e5c17b] focus:outline-none resize-none"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Footer Totals & Checkout */}
            {items.length > 0 && (
              <div className="border-t border-white/12 bg-[#110c0d] px-6 py-5 space-y-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-white/60">
                    <span>Subtotal</span>
                    <span>৳ {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span>Delivery</span>
                    <span>{deliveryFee === 0 ? 'FREE' : `৳ ${deliveryFee}`}</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-2 border-t border-white/10">
                    <span className="text-[11px] tracking-[0.22em] uppercase text-white/80">
                      Total Payable
                    </span>
                    <span className="font-serif-luxury text-2xl text-[#e5c17b]">
                      ৳ {total.toLocaleString()}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleWhatsAppCheckout}
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[#e5c17b] py-3.5 text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#140d07] hover:bg-[#f0d295] transition-colors cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>CONFIRM ORDER ON WHATSAPP</span>
                </button>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 border border-white/15 py-2 text-[10px] tracking-[0.2em] uppercase text-white/70 hover:text-white hover:border-white/35 transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#e5c17b]" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'COPIED SUMMARY' : 'COPY ORDER'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClear}
                    className="px-3 py-2 text-[10px] tracking-[0.2em] uppercase text-white/40 hover:text-red-400 transition-colors cursor-pointer"
                  >
                    CLEAR
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
