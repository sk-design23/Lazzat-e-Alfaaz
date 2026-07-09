import { useState, useRef } from 'react'
import { motion } from 'framer-motion'

const STAGES = [
  {
    num: '01',
    en: 'Slate & Chalk',
    hi: 'स्लेट-चॉक',
    tagline: 'पहला अक्षर, पहली पहचान',
    trans: 'First letter, first identity',
    desc: 'The innocent beginning — every stroke a small wonder carved on stone. Writing was discovery.',
    accent: '#b8b4ac',
    glow: 'rgba(184,180,172,0.12)',
    icon: (
      <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
        <rect x="2" y="5" width="28" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
        <line x1="7" y1="11" x2="25" y2="11" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.6"/>
        <line x1="7" y1="16" x2="19" y2="16" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.6"/>
        <circle cx="27" cy="26" r="2" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    num: '02',
    en: 'Pencil',
    hi: 'पेंसिल की ग़लतियाँ',
    tagline: 'ग़लतियाँ भी थीं, और रबड़ भी — वो दिन कितने अच्छे थे',
    trans: 'Mistakes and erasers both — how beautiful those days were',
    desc: "Childhood's freedom to make mistakes and erase them. Imperfection was the lesson.",
    accent: '#a09878',
    glow: 'rgba(160,152,120,0.12)',
    icon: (
      <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
        <path d="M7 25L9 19L23 5L27 9L13 23L7 25Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M21 7L25 11" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.6"/>
      </svg>
    ),
  },
  {
    num: '03',
    en: 'Ink',
    hi: 'स्याही',
    tagline: 'सियाही से लिखा जो, मिटता नहीं — यही तो है असली लिखावट',
    trans: 'What is written in ink does not fade — this is true writing',
    desc: 'Permanence. The words that stayed. Experiences that carved themselves into us forever.',
    accent: '#c07828',
    glow: 'rgba(192,120,40,0.15)',
    icon: (
      <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
        <path d="M16 3C16 3 9 12 9 18C9 22.418 12.134 26 16 26C19.866 26 23 22.418 23 18C23 12 16 3 16 3Z" stroke="currentColor" strokeWidth="2"/>
        <line x1="16" y1="26" x2="16" y2="29" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.6"/>
      </svg>
    ),
  },
  {
    num: '04',
    en: "Today's Pen",
    hi: 'आज का क़लम',
    tagline: 'परंपरा और आधुनिकता के संगम पर — एक नया अध्याय',
    trans: 'At the confluence of tradition and modernity — a new chapter',
    desc: 'The community, the stage, the voice. Your pen joins thousands — together we write India.',
    accent: '#C9A84C',
    glow: 'rgba(201,168,76,0.18)',
    hasCTA: true,
    icon: (
      <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
        <path d="M9 23L12 9L20 7L26 13L24 21L9 23Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <circle cx="16.5" cy="15" r="1.5" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.65"/>
      </svg>
    ),
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
}

export default function JourneySection() {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ backgroundColor: '#090909' }}
      aria-label="Writer's Journey Roadmap"
    >
      {/* Background paper texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-6 h-px bg-gold/50" />
            <span className="font-dm text-gold/80 text-[11px] tracking-[0.25em] uppercase font-bold">
              The Roadmap
            </span>
            <div className="w-6 h-px bg-gold/50" />
          </div>
          <h2
            className="font-playfair text-white mb-3"
            style={{ fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 400, lineHeight: 1.15 }}
          >
            The Writer's Journey
          </h2>
          <p className="font-cormorant italic text-ink-muted text-lg max-w-md mx-auto">
            From the first chalk mark to the permanent ink of today.
          </p>
        </div>

        {/* ── DESKTOP TIMELINE TRACK CONNECTOR ── */}
        <div className="hidden lg:block relative h-12 mb-6">
          {/* Main solid track */}
          <div className="absolute top-1/2 left-[12.5%] right-[12.5%] h-[2px] bg-edge/40 -translate-y-1/2" />
          
          {/* Active illuminated path track segment */}
          <div
            className="absolute top-1/2 left-[12.5%] h-[2px] bg-gold transition-all duration-500 ease-out -translate-y-1/2"
            style={{
              width: hovered !== null ? `${(hovered / 3) * 75}%` : '0%',
              boxShadow: '0 0 10px rgba(201,168,76,0.6)',
            }}
          />

          {/* Interactive Stepper Nodes */}
          {STAGES.map((s, idx) => {
            const pos = 12.5 + idx * 25
            const isActive = hovered !== null ? idx <= hovered : false
            const isHoveredNode = hovered === idx

            return (
              <button
                key={idx}
                onClick={() => setHovered(idx)}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 focus:outline-none z-20 group"
                style={{ left: `${pos}%` }}
              >
                <div
                  className="rounded-full flex items-center justify-center transition-all duration-300"
                  style={{
                    width: isHoveredNode ? 32 : 18,
                    height: isHoveredNode ? 32 : 18,
                    backgroundColor: isActive ? s.accent : '#0A0A0A',
                    border: `2px solid ${isActive ? s.accent : 'rgba(255,255,255,0.15)'}`,
                    boxShadow: isHoveredNode ? `0 0 15px ${s.accent}` : 'none',
                  }}
                >
                  <div
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: isHoveredNode ? 8 : 6,
                      height: isHoveredNode ? 8 : 6,
                      backgroundColor: isHoveredNode ? '#090909' : isActive ? 'transparent' : 'rgba(255,255,255,0.3)',
                    }}
                  />
                </div>
                {/* Micro stage title above node */}
                <span
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 font-dm text-[9px] tracking-widest uppercase transition-all duration-300 opacity-0 group-hover:opacity-100 whitespace-nowrap"
                  style={{ color: s.accent }}
                >
                  {s.en}
                </span>
              </button>
            )
          })}
        </div>

        {/* ── ROADMAP CARDS GRID ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
          {STAGES.map((s, i) => {
            const isHovered = hovered === i
            return (
              <motion.div
                key={s.num}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="h-full"
              >
                {/* Connectors for mobile (shows as card timeline stem) */}
                <div className="lg:hidden flex items-center justify-center my-2 select-none">
                  {i > 0 && (
                    <div
                      className="w-[2px] h-6 bg-edge/40 transition-all duration-300"
                      style={{ backgroundColor: hovered !== null && i <= hovered ? STAGES[hovered].accent : 'rgba(255,255,255,0.06)' }}
                    />
                  )}
                </div>

                {/* Main Card View */}
                <div
                  className="h-full rounded-2xl p-6 flex flex-col transition-all duration-300 cursor-default"
                  style={{
                    background: isHovered
                      ? `radial-gradient(ellipse at 50% 0%, ${s.glow} 0%, transparent 70%), #121212`
                      : '#0d0d0d',
                    border: `1px solid ${isHovered ? s.accent + '60' : 'rgba(255,255,255,0.05)'}`,
                    boxShadow: isHovered ? `0 4px 30px ${s.glow}` : 'none',
                    transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                  }}
                >
                  {/* Step header */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
                      style={{
                        backgroundColor: isHovered ? s.accent + '22' : 'rgba(255,255,255,0.03)',
                        color: isHovered ? s.accent : 'rgba(240,235,224,0.5)',
                        border: `1px solid ${isHovered ? s.accent + '35' : 'rgba(255,255,255,0.05)'}`,
                      }}
                    >
                      {s.icon}
                    </div>
                    <span
                      className="font-dm text-[11px] font-semibold tracking-widest"
                      style={{ color: s.accent, opacity: 0.55 }}
                    >
                      {s.num} / 04
                    </span>
                  </div>

                  {/* Titles */}
                  <h3
                    className="font-devaSerif font-bold mb-1 leading-tight"
                    style={{ fontSize: '24px', color: s.accent }}
                  >
                    {s.hi}
                  </h3>
                  <p
                    className="font-playfair italic text-xs mb-4"
                    style={{ color: s.accent, opacity: 0.5 }}
                  >
                    {s.en}
                  </p>

                  <div className="w-8 h-[1px] bg-edge/80 mb-4" />

                  {/* Poetic tagging */}
                  <p
                    className="font-gulzar text-[13px] leading-relaxed mb-1"
                    style={{ color: s.accent }}
                  >
                    &ldquo;{s.tagline}&rdquo;
                  </p>
                  <p
                    className="font-cormorant italic text-[11px] mb-5"
                    style={{ color: 'rgba(240,235,224,0.3)', letterSpacing: '0.02em' }}
                  >
                    {s.trans}
                  </p>

                  {/* English description */}
                  <p
                    className="font-dm text-xs leading-relaxed mt-auto"
                    style={{ color: 'rgba(240,235,224,0.45)' }}
                  >
                    {s.desc}
                  </p>

                  {/* Action Link for last card */}
                  {s.hasCTA && (
                    <button
                      className="mt-5 font-dm text-[10px] tracking-widest font-semibold uppercase px-4 py-2 border transition-all duration-200 self-start"
                      style={{
                        borderColor: 'rgba(201,168,76,0.45)',
                        color: '#C9A84C',
                        backgroundColor: 'transparent',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(201,168,76,0.1)'
                        e.currentTarget.style.borderColor = '#C9A84C'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent'
                        e.currentTarget.style.borderColor = 'rgba(201,168,76,0.45)'
                      }}
                    >
                      Join Community →
                    </button>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
