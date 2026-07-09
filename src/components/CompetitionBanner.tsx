import { Trophy } from '@phosphor-icons/react';

const REWARDS = [
  {
    rank: '१',
    title: '₹5,000 cash prize + community goodies',
    subtitle: 'Top winner',
  },
  {
    rank: '२',
    title: 'First 50 writers featured on the Lazzat-e-Alfaaz app',
    subtitle: 'For exposure',
  },
  {
    rank: '३',
    title: 'Top 10 stories published in a printed anthology',
    subtitle: 'A real book, your name on the spine',
  },
];

export default function CompetitionBanner({ onWrite }: { onWrite: () => void }) {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden paper-grain"
      style={{ backgroundColor: '#0A0A0A' }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/261907/pexels-photo-261907.jpeg?auto=compress&cs=tinysrgb&w=1920')",
          opacity: 0.3,
        }}
      />
      <div className="absolute inset-0" style={{ background: 'rgba(10,10,10,0.7)' }} />

      {/* Hindi watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none font-gulzar"
        style={{ fontSize: 'clamp(140px, 22vw, 280px)', color: '#F0EBE0', opacity: 0.06 }}
      >
        अलफ़ाज़
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center py-24">
        <p
          className="font-dm text-ink-muted text-[11px] mb-6"
          style={{ letterSpacing: '0.2em' }}
        >
          LAZZAT-E-ALFAAZ PRESENTS
        </p>

        <div className="inline-block mb-8">
          <span
            className="font-dm text-gold text-[13px] px-5 py-1.5 rounded-full border"
            style={{ borderColor: '#C9A84C' }}
          >
            Story Writing Competition 2025
          </span>
        </div>

        <h1
          className="font-playfair text-ink leading-[1.1] mb-8"
          style={{ fontSize: 'clamp(40px, 6vw, 68px)', fontWeight: 400 }}
        >
          Every scar has a story.
          <br />
          <span className="text-gold">Write yours before it fades.</span>
        </h1>

        <p className="font-cormorant italic text-gold text-xl md:text-2xl mb-4">
          Write what only you have lived.
        </p>
        <p className="font-gulzar text-ink mb-8" style={{ fontSize: 'clamp(20px, 2.5vw, 24px)', opacity: 0.85 }}>
          अपनी कहानी, अपनी आवाज़
        </p>

        <p className="font-dm text-ink-muted text-sm mb-10">
          Submissions open · Deadline: August 15, 2025
        </p>

        <button
          onClick={onWrite}
          className="font-playfair text-[#0A0A0A] px-9 py-4 rounded-lg hover:-translate-y-0.5 transition-all duration-150 mb-16"
          style={{ backgroundColor: '#C9A84C', fontWeight: 500, fontSize: 16 }}
        >
          Write Your Story
        </button>

        {/* Divider */}
        <div className="w-full h-px mb-16" style={{ backgroundColor: 'rgba(201,168,76,0.15)' }} />

        {/* 3-column rewards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 text-left">
          {REWARDS.map((reward, i) => (
            <div
              key={i}
              className="px-8 py-6"
              style={{
                borderTop: '1px solid rgba(201,168,76,0.2)',
                borderRight: i < 2 ? '1px solid rgba(201,168,76,0.12)' : 'none',
              }}
            >
              {/* Devanagari numeral */}
              <div
                className="font-gulzar text-gold mb-4 leading-none"
                style={{ fontSize: '2rem', opacity: 0.9 }}
              >
                {reward.rank}
              </div>
              <p
                className="font-playfair text-ink mb-2 leading-snug"
                style={{ fontSize: 'clamp(15px, 1.4vw, 18px)', fontWeight: 400 }}
              >
                {reward.title}
              </p>
              <p className="font-cormorant italic text-ink-muted text-base">
                {reward.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
