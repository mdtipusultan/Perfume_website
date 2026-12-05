import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, RotateCcw, Sparkles } from 'lucide-react';
import { FRAGRANCES, type Fragrance, type FragranceSize } from '../data/fragrances';

interface ScentFinderProps {
  onSelectHero: (index: number) => void;
  onDiscover: (fragrance: Fragrance) => void;
  onAddToCart: (fragrance: Fragrance, size: FragranceSize) => void;
}

const QUESTIONS = [
  {
    step: '01',
    title: 'When will you wear this fragrance most?',
    options: [
      { id: 'jummah', label: 'Jummah & Sacred Gatherings', desc: 'Graceful, dignified, unforgettable', mood: 'opulent' },
      { id: 'daily', label: 'Daily Wear & Office', desc: 'Crisp, clean, effortlessly refreshing', mood: 'fresh' },
      { id: 'intimate', label: 'Festive Eid & Intimate Evenings', desc: 'Warm, velvety, softly enveloping', mood: 'warm' },
      { id: 'executive', label: 'Daytime & Executive Presence', desc: 'Botanical, poised, grounded in nature', mood: 'earthy' },
      { id: 'night', label: 'Royal Weddings & After Dusk', desc: 'Deep, mysterious, commanding trail', mood: 'mysterious' },
    ],
  },
  {
    step: '02',
    title: 'Which olfactory aura draws you in?',
    options: [
      { id: 'rose', label: 'Taif Rose & Golden Saffron', desc: 'Lush floral warmth kissed with royal oud', mood: 'opulent' },
      { id: 'aqua', label: 'Bergamot & White Tahara Musk', desc: 'Pure sunlit citrus and crisp coastal mist', mood: 'fresh' },
      { id: 'vanilla', label: 'Madagascar Vanilla & Sandalwood', desc: 'Silky honeyed creaminess and soft wood', mood: 'warm' },
      { id: 'forest', label: 'Green Tea & Sylhet Vetiver', desc: 'Rain-washed foliage and noble agarwood', mood: 'earthy' },
      { id: 'oud', label: 'Black Orchid & Smoked Bakhoor', desc: 'Dark incense smoke and Cambodian oud', mood: 'mysterious' },
    ],
  },
  {
    step: '03',
    title: 'How bold should your scent trail be?',
    options: [
      { id: 'refined', label: 'Close & Refined Aura', desc: 'Inviting and serene within arm’s reach', mood: 'fresh' },
      { id: 'balanced', label: 'Balanced All-Day Presence', desc: 'Noticeable, polished, never overwhelming', mood: 'warm' },
      { id: 'commanding', label: 'Commanding Royal Trail', desc: 'Turns heads the moment you enter the room', mood: 'mysterious' },
    ],
  },
];

export function ScentFinder({
  onSelectHero,
  onDiscover,
  onAddToCart,
}: ScentFinderProps) {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [matched, setMatched] = useState<Fragrance | null>(null);

  const handleAnswer = (mood: string) => {
    const nextScores = {
      ...scores,
      [mood]: (scores[mood] ?? 0) + (step === 1 ? 2 : 1),
    };
    setScores(nextScores);

    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      // Determine highest scoring mood
      let bestMood = 'opulent';
      let bestScore = -1;
      for (const [m, s] of Object.entries(nextScores)) {
        if (s > bestScore) {
          bestScore = s;
          bestMood = m;
        }
      }
      const found =
        FRAGRANCES.find((f) => f.mood === bestMood) ?? FRAGRANCES[0];
      setMatched(found);
    }
  };

  const reset = () => {
    setStep(0);
    setScores({});
    setMatched(null);
  };

  const currentQ = QUESTIONS[step];

  return (
    <section
      id="scent-finder"
      className="relative bg-[#090607] py-24 sm:py-32 border-t border-white/10 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,193,123,0.06),transparent_65%)]" />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 text-[10.5px] tracking-[0.28em] uppercase text-[#e5c17b]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>BESPOKE CONSULTATION</span>
          </div>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl font-light text-[#fbf7f0]">
            Discover Your <span className="italic text-[#e5c17b]">Signature</span> Scent
          </h2>
          <p className="text-sm text-white/60 max-w-lg mx-auto font-light">
            Answer three quiet questions and our digital perfumer will pair you
            with the Sultans Aroma creation aligned to your spirit.
          </p>
        </div>

        <div className="border border-white/12 bg-[#110c0d]/90 backdrop-blur-md p-6 sm:p-10 lg:p-12">
          <AnimatePresence mode="wait">
            {!matched ? (
              <motion.div
                key={`step-${step}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                {/* Progress Indicator */}
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <span className="text-[10.5px] tracking-[0.26em] uppercase text-[#e5c17b]">
                    QUESTION {currentQ.step} OF 03
                  </span>
                  <div className="flex gap-2">
                    {QUESTIONS.map((q, i) => (
                      <span
                        key={q.step}
                        className={`h-1 w-8 rounded-full transition-colors duration-300 ${
                          i <= step ? 'bg-[#e5c17b]' : 'bg-white/15'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="font-serif-luxury text-2xl sm:text-3xl font-light text-[#fbf7f0]">
                  {currentQ.title}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {currentQ.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleAnswer(opt.mood)}
                      className="group text-left border border-white/12 bg-white/[0.02] p-5 transition-all duration-300 hover:border-[#e5c17b] hover:bg-[#e5c17b]/[0.06] cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif-luxury text-xl text-[#fbf7f0] group-hover:text-[#e5c17b] transition-colors">
                          {opt.label}
                        </span>
                        <ArrowRight className="h-4 w-4 text-white/30 group-hover:text-[#e5c17b] group-hover:translate-x-1 transition-all" />
                      </div>
                      <p className="mt-1.5 text-xs text-white/55 font-light">
                        {opt.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
              >
                <div className="md:col-span-6 overflow-hidden border border-white/15">
                  <img
                    src={matched.image}
                    alt={matched.name}
                    className="w-full aspect-[16/11] object-cover"
                  />
                </div>
                <div className="md:col-span-6 space-y-5">
                  <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.26em] uppercase text-[#e5c17b]">
                    <Check className="h-3.5 w-3.5" />
                    <span>YOUR SULTANS AROMA SIGNATURE MATCH</span>
                  </div>
                  <div>
                    <h3 className="font-serif-luxury text-4xl sm:text-5xl font-light text-[#fbf7f0]">
                      {matched.name}
                    </h3>
                    <p className="font-serif-luxury italic text-xl text-white/70 mt-1">
                      {matched.subtitle}
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm text-white/65 leading-relaxed font-light">
                    {matched.storyNote}
                  </p>
                  <div className="flex flex-wrap gap-2 text-[10px] tracking-[0.2em] uppercase text-[#e5c17b]">
                    {matched.keyNotes.map((n) => (
                      <span
                        key={n}
                        className="border border-[#e5c17b]/30 bg-[#e5c17b]/10 px-2.5 py-1"
                      >
                        {n}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onAddToCart(matched, matched.sizes[0])}
                      className="bg-[#e5c17b] px-5 py-3 text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#140d07] hover:bg-[#f0d295] transition-colors cursor-pointer"
                    >
                      ADD TO BAG • ৳ {matched.sizes[0].price.toLocaleString()}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDiscover(matched)}
                      className="border border-white/25 px-5 py-3 text-[10.5px] tracking-[0.22em] uppercase text-white hover:border-[#e5c17b] hover:text-[#e5c17b] transition-colors cursor-pointer"
                    >
                      EXPLORE NOTES
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const idx = FRAGRANCES.findIndex((f) => f.id === matched.id);
                        onSelectHero(idx);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="border border-white/15 px-4 py-3 text-[10.5px] tracking-[0.2em] uppercase text-white/70 hover:text-white transition-colors cursor-pointer"
                    >
                      VIEW ON STAGE
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase text-white/45 hover:text-[#e5c17b] transition-colors pt-1 cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>RETAKE CONSULTATION</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
