import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const STATS = [
  { value: 4200, suffix: '+', label: 'Writers & Poets', sublabel: 'Across India' },
  { value: 38, suffix: '+', label: 'Open Mic Events', sublabel: 'Hosted since 2019' },
  { value: 5, suffix: '', label: 'States Covered', sublabel: 'Bihar · WB · CHD · HYD · Delhi' },
  { value: 2019, suffix: '', label: 'Year Founded', sublabel: '5 Years of Literature' },
];

const HINDI_LETTERS = ['अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ए', 'ऐ', 'ओ', 'औ'];

function useCountUp(target: number, active: boolean, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration]);
  return val;
}

function Stat({ value, suffix, label, sublabel, active }: { value: number; suffix: string; label: string; sublabel: string; active: boolean }) {
  const v = useCountUp(value, active);
  return (
    <div className="text-left px-2 sm:px-6 md:px-8">
      <div className="font-playfair text-gold leading-none" style={{ fontSize: 'clamp(42px, 5vw, 64px)', fontWeight: 400 }}>
        {value === 2019 ? '2019' : v.toLocaleString('en-IN') + suffix}
      </div>
      <div className="font-dm text-ink text-[15px] font-semibold mt-3">
        {label}
      </div>
      <div className="font-dm text-ink-muted text-[12px] mt-1.5 leading-relaxed tracking-wide">
        {sublabel}
      </div>
    </div>
  );
}

export default function CommunityNumbers() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [letterIdx, setLetterIdx] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setActive(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Cycle the background Hindi letter every 3.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setLetterIdx((prev) => (prev + 1) % HINDI_LETTERS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="community"
      ref={ref}
      className="relative py-24 overflow-hidden border-t border-edge"
      style={{ backgroundColor: '#0A0A0A' }}
    >
      {/* Cycling Hindi letters watermark background with very low opacity */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
        <AnimatePresence mode="wait">
          <motion.span
            key={letterIdx}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 0.02, scale: 1 }}
            exit={{ opacity: 0, scale: 1.15 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="font-deva leading-none font-bold text-gold"
            style={{ fontSize: 'clamp(140px, 22vw, 320px)' }}
          >
            {HINDI_LETTERS[letterIdx]}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-14">
          <div className="w-8 h-[1px] bg-gold" />
          <span className="font-dm text-gold text-[11px] tracking-[0.25em] uppercase font-bold">
            OUR COMMUNITY
          </span>
        </div>

        {/* 4 Column Stats Grid with Dividers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-y-10 md:gap-y-0">
          {STATS.map((s, index) => (
            <div key={s.label} className={`relative ${index > 0 ? 'md:border-l md:border-edge/50' : ''}`}>
              <Stat {...s} active={active} />
            </div>
          ))}
        </div>

        {/* Bottom Taglines */}
        <div className="flex flex-row items-center justify-between mt-20 pt-10 border-t border-edge/30">
          <span className="font-deva text-gold text-[17px] md:text-xl font-medium tracking-wide">
            शब्दों में जादू है
          </span>
          <span className="font-playfair italic text-gold/60 text-sm md:text-base">
            "There is magic in words"
          </span>
        </div>
      </div>
    </section>
  );
}


