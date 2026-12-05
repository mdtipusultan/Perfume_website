import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  type PanInfo,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  MoveHorizontal,
  Plus,
  Sparkles,
} from 'lucide-react';
import { FRAGRANCES, type Fragrance, type FragranceSize } from '../data/fragrances';

interface HeroShowcaseProps {
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onDiscover: (fragrance: Fragrance) => void;
  onAddToCart: (fragrance: Fragrance, size: FragranceSize) => void;
}

const SWIPE_THRESHOLD = 55;

export function HeroShowcase({
  activeIndex,
  onChangeIndex,
  onDiscover,
  onAddToCart,
}: HeroShowcaseProps) {
  const [direction, setDirection] = useState(1);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const wheelLockRef = useRef(0);

  const fragrance = FRAGRANCES[activeIndex];
  const activeSize = fragrance.sizes[selectedSizeIdx] ?? fragrance.sizes[0];
  const isLight = fragrance.isLight;

  // Reset size index when fragrance changes cleanly if needed, keep user's chosen tier
  const goTo = useCallback(
    (nextIndex: number, dir?: number) => {
      const total = FRAGRANCES.length;
      const wrapped = ((nextIndex % total) + total) % total;
      if (wrapped === activeIndex) return;
      setDirection(dir ?? (nextIndex > activeIndex ? 1 : -1));
      onChangeIndex(wrapped);
    },
    [activeIndex, onChangeIndex],
  );

  const handleNext = useCallback(() => goTo(activeIndex + 1, 1), [activeIndex, goTo]);
  const handlePrev = useCallback(() => goTo(activeIndex - 1, -1), [activeIndex, goTo]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    setIsDragging(false);
    if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -350) {
      handleNext();
    } else if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > 350) {
      handlePrev();
    }
  };

  // Horizontal trackpad swipe support
  const handleWheel = (e: React.WheelEvent<HTMLElement>) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 25) {
      const now = Date.now();
      if (now - wheelLockRef.current < 650) return;
      wheelLockRef.current = now;
      if (e.deltaX > 0) handleNext();
      else handlePrev();
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx, y: ny });
  };

  const handleQuickAdd = () => {
    onAddToCart(fragrance, activeSize);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const textPrimary = isLight ? 'text-[#1c150f]' : 'text-[#fbf7f0]';
  const textSecondary = isLight ? 'text-[#1c150f]/70' : 'text-white/75';
  const textMuted = isLight ? 'text-[#1c150f]/50' : 'text-white/50';
  const hairline = isLight ? 'border-[#1c150f]/15' : 'border-white/15';

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onWheel={handleWheel}
      className="relative min-h-[100svh] w-full overflow-hidden select-none transition-colors duration-700"
      style={{
        background: `radial-gradient(circle at 50% 48%, ${fragrance.theme.bgFrom} 0%, ${fragrance.theme.bgVia} 52%, ${fragrance.theme.bgTo} 100%)`,
      }}
    >
      {/* Preload all 5 fragrance hero images invisibly for instant 0ms transitions */}
      <div className="hidden" aria-hidden="true">
        {FRAGRANCES.map((item) => (
          <img key={item.id} src={item.image} alt="" />
        ))}
      </div>

      {/* Giant Editorial Watermark Behind the Bottle */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden z-[1]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`wm-${fragrance.id}`}
            custom={direction}
            initial={{ opacity: 0, x: direction * 90, scale: 0.96 }}
            animate={{
              opacity: Number(fragrance.theme.watermarkOpacity),
              x: mouseOffset.x * -32,
              y: mouseOffset.y * -14,
              scale: 1,
            }}
            exit={{ opacity: 0, x: direction * -90, scale: 1.03 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className={`font-serif-luxury whitespace-nowrap text-[19vw] sm:text-[16vw] lg:text-[14.5vw] font-light tracking-[0.14em] leading-none uppercase ${
              isLight ? 'text-[#1c150f]' : 'text-white'
            }`}
          >
            {fragrance.watermark}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Full-bleed Studio Bottle Stage — Draggable */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={handleDragEnd}
        style={{ touchAction: 'pan-y' }}
        className={`absolute inset-x-0 top-0 h-[54svh] sm:h-[60svh] lg:inset-0 lg:h-full z-[2] ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={fragrance.id}
            custom={direction}
            initial={{
              opacity: 0,
              x: direction * 110,
              scale: 1.06,
              filter: 'blur(6px)',
            }}
            animate={{
              opacity: 1,
              x: mouseOffset.x * -18,
              y: mouseOffset.y * -10,
              scale: 1.02,
              filter: 'blur(0px)',
            }}
            exit={{
              opacity: 0,
              x: direction * -110,
              scale: 0.96,
              filter: 'blur(6px)',
            }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full w-full flex items-center justify-center"
          >
            <img
              src={fragrance.image}
              alt={`${fragrance.name} by Sultans Aroma`}
              draggable={false}
              className="h-full w-full object-cover object-center pointer-events-none"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Mobile smooth vertical fade beneath the bottle stage */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[34svh] sm:top-[40svh] h-[24svh] lg:hidden z-[3] transition-all duration-700"
        style={{
          background: isLight
            ? `linear-gradient(180deg, transparent 0%, ${fragrance.theme.bgVia} 88%, ${fragrance.theme.bgTo} 100%)`
            : `linear-gradient(180deg, transparent 0%, ${fragrance.theme.bgVia} 82%, ${fragrance.theme.bgTo} 100%)`,
        }}
      />

      {/* Atmospheric Edge Vignettes for Crisp Text Legibility (keeps center glowing & pure) */}
      <div
        className="pointer-events-none hidden lg:block absolute inset-0 z-[3] transition-all duration-700"
        style={{
          background: isLight
            ? `linear-gradient(90deg, ${fragrance.theme.edgeColor}e8 0%, ${fragrance.theme.edgeColor}88 26%, transparent 45%, transparent 57%, ${fragrance.theme.edgeColor}88 76%, ${fragrance.theme.edgeColor}e8 100%)`
            : `linear-gradient(90deg, ${fragrance.theme.bgTo}ee 0%, ${fragrance.theme.bgTo}99 26%, transparent 45%, transparent 57%, ${fragrance.theme.bgTo}99 76%, ${fragrance.theme.bgTo}ee 100%)`,
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32 z-[3] transition-all duration-700"
        style={{
          background: isLight
            ? `linear-gradient(180deg, ${fragrance.theme.edgeColor}bb 0%, transparent 100%)`
            : `linear-gradient(180deg, ${fragrance.theme.bgTo}cc 0%, transparent 100%)`,
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 z-[3] transition-all duration-700"
        style={{
          background: isLight
            ? `linear-gradient(0deg, ${fragrance.theme.edgeColor}dd 0%, transparent 100%)`
            : `linear-gradient(0deg, ${fragrance.theme.bgTo}e8 0%, transparent 100%)`,
        }}
      />

      {/* Ambient Floating Spotlight Aura */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[62vh] w-[62vh] rounded-full blur-[120px] opacity-40 z-[1] transition-colors duration-700"
        style={{ backgroundColor: fragrance.theme.glow }}
      />

      {/* Main Editorial Overlay Grid */}
      <div className="pointer-events-none relative z-10 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-between px-5 sm:px-8 lg:px-12 pt-24 pb-7 sm:pt-28 sm:pb-9">
        {/* Top Brand Micro-Tagline Pill */}
        <div className="flex items-center justify-center lg:justify-start">
          <div
            className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-full border px-3 sm:px-3.5 py-1 text-[8.5px] sm:text-[10px] tracking-[0.14em] sm:tracking-[0.26em] uppercase backdrop-blur-md transition-colors duration-500 ${
              isLight
                ? 'border-[#1c150f]/15 bg-[#f7f1e6]/70 text-[#6b4f1d]'
                : 'border-white/15 bg-black/30 text-[#e5c17b]'
            }`}
          >
            <Sparkles className="h-3 w-3 shrink-0" />
            <span>Inspired by Sunnah, Expressed in Fragrance</span>
          </div>
        </div>

        {/* Center 3-Column Editorial Layout (Left Copy | Open Center for Bottle | Right Notes & Price) */}
        <div className="my-auto grid grid-cols-1 lg:grid-cols-12 items-end lg:items-center gap-8 py-4 lg:py-6">
          {/* LEFT COLUMN: Fragrance Story & CTA */}
          <div className="pointer-events-auto lg:col-span-4 xl:col-span-4 mt-[35svh] sm:mt-[41svh] lg:mt-0">
            {/* Mobile-first above-the-fold switcher directly below bottle */}
            <div className="mb-5 flex items-center justify-between lg:hidden">
              <div className={`flex items-center gap-1.5 text-[9px] tracking-[0.22em] uppercase ${textMuted}`}>
                <MoveHorizontal className="h-3 w-3" />
                <span>SWIPE SCENTS</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous Fragrance"
                  className={`flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-colors cursor-pointer ${
                    isLight
                      ? 'border-[#1c150f]/25 bg-[#f7f1e6]/50 text-[#1c150f]'
                      : 'border-white/25 bg-black/35 text-white'
                  }`}
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <div className="flex items-center gap-1.5">
                  {FRAGRANCES.map((item, idx) => (
                    <button
                      key={`m-${item.id}`}
                      type="button"
                      onClick={() => goTo(idx)}
                      aria-label={`View ${item.name}`}
                      className="py-1 cursor-pointer"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all duration-300 ${
                          idx === activeIndex ? 'w-5' : 'w-1.5 opacity-45'
                        }`}
                        style={{
                          backgroundColor:
                            idx === activeIndex
                              ? fragrance.theme.accent
                              : isLight
                                ? '#1c150f'
                                : '#ffffff',
                        }}
                      />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next Fragrance"
                  className={`flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-colors cursor-pointer ${
                    isLight
                      ? 'border-[#1c150f]/25 bg-[#f7f1e6]/50 text-[#1c150f]'
                      : 'border-white/25 bg-black/35 text-white'
                  }`}
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`left-${fragrance.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4 sm:space-y-5"
              >
                {/* Eyebrow */}
                <div className="flex items-center gap-3">
                  <span
                    className="h-px w-6 transition-colors duration-500"
                    style={{ backgroundColor: fragrance.theme.accent }}
                  />
                  <span
                    className="text-[10.5px] font-medium tracking-[0.28em] uppercase"
                    style={{ color: fragrance.theme.accent }}
                  >
                    {fragrance.eyebrow}
                  </span>
                </div>

                {/* Title & Italic Subtitle */}
                <div>
                  <h1
                    className={`font-serif-luxury text-5xl sm:text-6xl xl:text-[74px] font-light tracking-tight leading-[0.98] ${textPrimary}`}
                  >
                    {fragrance.name}
                  </h1>
                  <p
                    className={`mt-2 font-serif-luxury italic text-xl sm:text-2xl font-light ${textSecondary}`}
                  >
                    {fragrance.subtitle}
                  </p>
                </div>

                {/* Poetic Description */}
                <p
                  className={`max-w-sm text-[13.5px] sm:text-sm leading-relaxed font-light ${textSecondary}`}
                >
                  {fragrance.description}
                </p>

                {/* Key Notes Strip */}
                <div
                  className={`flex flex-wrap items-center gap-2 text-[10px] tracking-[0.24em] uppercase font-medium ${textMuted}`}
                >
                  {fragrance.keyNotes.map((note, idx) => (
                    <span key={note} className="inline-flex items-center gap-2">
                      {idx > 0 && (
                        <span style={{ color: fragrance.theme.accent }}>•</span>
                      )}
                      <span>{note}</span>
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onDiscover(fragrance)}
                    className={`group inline-flex items-center justify-center gap-3 border px-6 py-3.5 text-[10.5px] font-medium tracking-[0.24em] uppercase backdrop-blur-md transition-all duration-300 cursor-pointer ${
                      isLight
                        ? 'border-[#1c150f]/45 bg-[#1c150f] text-[#f8f3eb] hover:bg-[#33271c]'
                        : 'border-white/35 bg-white/10 text-white hover:bg-white hover:text-[#120b0c]'
                    }`}
                  >
                    <span>DISCOVER THE SCENT</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>

                  <button
                    type="button"
                    onClick={handleQuickAdd}
                    className={`inline-flex items-center justify-center gap-2 border px-4 py-3.5 text-[10.5px] font-medium tracking-[0.22em] uppercase backdrop-blur-md transition-all duration-300 cursor-pointer ${
                      isLight
                        ? 'border-[#1c150f]/25 bg-white/40 text-[#1c150f] hover:border-[#1c150f]/60'
                        : 'border-white/20 bg-black/25 text-white/90 hover:border-[#e5c17b] hover:text-[#e5c17b]'
                    }`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{justAdded ? 'ADDED TO BAG' : `ADD • ৳${activeSize.price.toLocaleString()}`}</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* CENTER SPACER (Leaves the bottle completely unobstructed on desktop) */}
          <div className="hidden lg:block lg:col-span-4 xl:col-span-5" />

          {/* RIGHT COLUMN: Olfactory Pyramid, Sizes & Price (Directly inspired by reference video) */}
          <div className="pointer-events-auto lg:col-span-4 xl:col-span-3">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`right-${fragrance.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.52, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5 lg:ml-auto lg:max-w-[290px]"
              >
                {/* Notes Pyramid */}
                <div className={`border-t ${hairline}`}>
                  {[
                    { label: 'TOP', value: fragrance.notes.top },
                    { label: 'HEART', value: fragrance.notes.heart },
                    { label: 'BASE', value: fragrance.notes.base },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className={`flex items-baseline justify-between gap-4 border-b py-3 ${hairline}`}
                    >
                      <span
                        className={`text-[9.5px] tracking-[0.26em] uppercase font-medium shrink-0 ${textMuted}`}
                      >
                        {row.label}
                      </span>
                      <span
                        className={`font-serif-luxury text-base sm:text-[17px] text-right font-normal ${textPrimary}`}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Price & Volume Selector */}
                <div className="pt-1 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span
                        className={`font-serif-luxury text-3xl sm:text-4xl font-light ${textPrimary}`}
                      >
                        ৳ {activeSize.price.toLocaleString()}
                      </span>
                      <p className={`text-[10px] tracking-[0.2em] uppercase mt-0.5 ${textMuted}`}>
                        {activeSize.type} • Alcohol-Free
                      </p>
                    </div>
                    <span
                      className={`text-[10px] tracking-[0.22em] uppercase px-2.5 py-1 border ${hairline} ${textSecondary}`}
                    >
                      {fragrance.longevity}
                    </span>
                  </div>

                  {/* Size Pills */}
                  <div className="grid grid-cols-3 gap-2">
                    {fragrance.sizes.map((size, idx) => {
                      const active = idx === selectedSizeIdx;
                      return (
                        <button
                          key={size.label}
                          type="button"
                          onClick={() => setSelectedSizeIdx(idx)}
                          className={`py-2 text-[10px] tracking-[0.2em] uppercase border transition-all duration-300 cursor-pointer ${
                            active
                              ? isLight
                                ? 'border-[#1c150f] bg-[#1c150f] text-[#f9f4ec]'
                                : 'border-[#e5c17b] bg-[#e5c17b]/20 text-white'
                              : isLight
                                ? 'border-[#1c150f]/20 text-[#1c150f]/65 hover:border-[#1c150f]/50'
                                : 'border-white/15 text-white/60 hover:border-white/40 hover:text-white'
                          }`}
                        >
                          {size.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sillage & Longevity Mini Bars */}
                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div>
                    <p className={`text-[9px] tracking-[0.24em] uppercase mb-1.5 ${textMuted}`}>
                      LONGEVITY
                    </p>
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className="h-[2.5px] flex-1 rounded-full transition-colors duration-500"
                          style={{
                            backgroundColor:
                              i < fragrance.longevityScore
                                ? fragrance.theme.accent
                                : isLight
                                  ? 'rgba(28,21,15,0.15)'
                                  : 'rgba(255,255,255,0.18)',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className={`text-[9px] tracking-[0.24em] uppercase mb-1.5 ${textMuted}`}>
                      SILLAGE
                    </p>
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className="h-[2.5px] flex-1 rounded-full transition-colors duration-500"
                          style={{
                            backgroundColor:
                              i < fragrance.sillageScore
                                ? fragrance.theme.accent
                                : isLight
                                  ? 'rgba(28,21,15,0.15)'
                                  : 'rgba(255,255,255,0.18)',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* BOTTOM CONTROL BAR (Exact Reference Video Style) */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-4 pt-4">
          {/* Drag hint */}
          <div
            className={`hidden sm:flex items-center gap-2.5 text-[10px] tracking-[0.28em] uppercase ${textMuted}`}
          >
            <MoveHorizontal className="h-3.5 w-3.5" />
            <span>DRAG TO EXPLORE</span>
          </div>

          {/* Center Carousel Controls: Prev Arrow + Pagination Dots + Next Arrow */}
          <div className="mx-auto sm:mx-0 flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Fragrance"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 cursor-pointer ${
                isLight
                  ? 'border-[#1c150f]/25 text-[#1c150f] hover:bg-[#1c150f] hover:text-[#f8f3eb]'
                  : 'border-white/25 text-white hover:bg-white hover:text-[#110a0b]'
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>

            <div className="flex items-center gap-2.5">
              {FRAGRANCES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`View ${item.name}`}
                    title={item.name}
                    className="group relative py-2 cursor-pointer"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-500 ${
                        isActive ? 'w-7' : 'w-1.5 opacity-45 group-hover:opacity-90'
                      }`}
                      style={{
                        backgroundColor: isActive
                          ? fragrance.theme.accent
                          : isLight
                            ? '#1c150f'
                            : '#ffffff',
                      }}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Fragrance"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 cursor-pointer ${
                isLight
                  ? 'border-[#1c150f]/25 text-[#1c150f] hover:bg-[#1c150f] hover:text-[#f8f3eb]'
                  : 'border-white/25 text-white hover:bg-white hover:text-[#110a0b]'
              }`}
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Right Slide Counter & Scroll Cue */}
          <div className="hidden sm:flex items-center gap-5">
            <span className={`text-[11px] tracking-[0.26em] font-medium ${textSecondary}`}>
              {fragrance.index} <span className={textMuted}>/ 0{FRAGRANCES.length}</span>
            </span>
            <a
              href="#collection"
              className={`inline-flex items-center gap-1.5 text-[10px] tracking-[0.24em] uppercase transition-colors ${textMuted} ${
                isLight ? 'hover:text-[#1c150f]' : 'hover:text-[#fbf7f0]'
              }`}
            >
              <span>COLLECTION</span>
              <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
