import { PenNib, Users, Star, Microphone } from '@phosphor-icons/react';

const CARDS = [
  {
    icon: PenNib,
    title: 'Craft-First Community',
    description:
      'We believe in the power of words crafted with intention. Our workshops, critiques, and mentorship programs help writers refine their voice.',
    footer: 'MONTHLY WORKSHOPS · 12+ MENTORS',
    watermark: 'कलम',
  },
  {
    icon: Users,
    title: 'Real Connections',
    description:
      'Beyond the digital — our events bring together writers face-to-face in Bihar, West Bengal, Chandigarh, Hyderabad, and Delhi NCR.',
    footer: '5 CITIES · 38+ LIVE EVENTS',
    watermark: 'समाज',
  },
  {
    icon: Star,
    title: 'Recognition Platform',
    description:
      'From your first poem to your published book, we amplify voices. Our competition winners have gone on to national literary acclaim.',
    footer: 'ANNUAL COMPETITION · CASH PRIZES',
    watermark: 'पहचान',
  },
  {
    icon: Microphone,
    title: 'Open Mic Stage',
    description:
      'Every writer deserves a stage. Our open mic events are intimate, supportive spaces where raw emotion finds its audience.',
    footer: '38+ EVENTS HOSTED SINCE 2019',
    watermark: 'मंच',
  },
];

export default function Trust() {
  return (
    <section id="why-us" className="py-24 border-t border-edge" style={{ backgroundColor: '#0A0A0A' }}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        
        {/* Introduction Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 items-start">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-[1px] bg-gold" />
              <span className="font-dm text-gold text-[11px] tracking-[0.25em] uppercase font-bold">
                WHY US
              </span>
            </div>
            <h2 className="font-playfair text-white text-[clamp(32px,5.5vw,52px)] font-normal leading-[1.1] select-none">
              More than a <br />
              <span className="text-gold italic">writing group</span>
            </h2>
          </div>
          <div className="md:pt-14 md:pl-10">
            <p className="font-dm text-ink-muted text-sm md:text-base leading-relaxed max-w-md">
              Lazzat-e-Alfaaz is a movement — committed to preserving and evolving the Hindi literary tradition for a new generation.
            </p>
          </div>
        </div>

        {/* 2x2 Cards Grid with Separator Borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-edge/40">
          {CARDS.map((card, i) => {
            const Icon = card.icon;
            // Determine border styles for 2x2 grid
            const borderClasses = 
              i === 0 ? 'border-b border-edge/40 md:border-r md:pr-10 lg:pr-14 md:pb-10 lg:pb-14 pt-10 md:pt-10' :
              i === 1 ? 'border-b border-edge/40 md:pl-10 lg:pl-14 md:pb-10 lg:pb-14 pt-10 md:pt-10' :
              i === 2 ? 'border-b border-edge/40 md:border-b-0 md:border-r md:pr-10 lg:pr-14 pt-10 lg:pt-14' :
              'md:pl-10 lg:pl-14 pt-10 lg:pt-14';

            return (
              <div
                key={card.title}
                className={`relative group overflow-hidden pb-10 ${borderClasses}`}
              >
                {/* Large Subtle Devanagari Watermark */}
                <div className="absolute right-4 bottom-14 pointer-events-none select-none font-deva text-[clamp(64px,9vw,110px)] text-white opacity-[0.03] font-bold leading-none">
                  {card.watermark}
                </div>

                <div className="relative z-10 flex flex-col justify-between h-full min-h-[220px]">
                  <div>
                    {/* Icon container */}
                    <div className="w-10 h-10 border border-edge bg-[#111] flex items-center justify-center rounded-lg mb-6 group-hover:border-gold/50 transition-colors duration-300">
                      <Icon size={20} weight="regular" className="text-gold" />
                    </div>
                    <h3 className="font-dm text-white text-[18px] md:text-xl font-bold mb-3 group-hover:text-gold transition-colors duration-200">
                      {card.title}
                    </h3>
                    <p className="font-dm text-ink-muted text-sm leading-relaxed max-w-lg">
                      {card.description}
                    </p>
                  </div>
                  <div className="font-dm text-gold text-[10.5px] font-bold tracking-[0.18em] mt-8 uppercase">
                    {card.footer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

