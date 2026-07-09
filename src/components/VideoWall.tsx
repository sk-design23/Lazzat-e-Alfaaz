import { useState, useRef } from 'react';
import { YoutubeLogo } from '@phosphor-icons/react';

const VIDEOS = [
  {
    id: 1,
    city: 'PATNA',
    title: 'Kavita Sandhya',
    writer: 'Priya Sharma',
    views: '12.4K views',
    event: 'Bihar Open Mic 2024',
    duration: '6:42',
    image: 'https://images.pexels.com/photos/4946515/pexels-photo-4946515.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    city: 'CHANDIGARH',
    title: 'Shaam-e-Alfaaz',
    writer: 'Arjun Mehta',
    views: '8.9K views',
    event: 'Vol. 7 Chandigarh Night',
    duration: '4:18',
    image: 'https://images.pexels.com/photos/4709822/pexels-photo-4709822.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    city: 'HYDERABAD',
    title: 'Kagaz Ki Kashti',
    writer: 'Zara Ali',
    views: '213K views',
    event: 'Annual Competition Highlight',
    duration: '7:05',
    image: 'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 4,
    city: 'KOLKATA',
    title: 'Dil Ke Dastaavez',
    writer: 'Rohan Das',
    views: '6.7K views',
    event: 'Open Mic Kolkata',
    duration: '5:30',
    image: 'https://images.pexels.com/photos/5905902/pexels-photo-5905902.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 5,
    city: 'DELHI',
    title: 'Dilli Darbar',
    writer: 'Kavya Singh',
    views: '9.2K views',
    event: 'Monsoon Open Mic Delhi',
    duration: '5:10',
    image: 'https://images.pexels.com/photos/7648408/pexels-photo-7648408.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const DOT_COUNT = 20;
const CARD_GAP = 16; // px gap between cards

export default function VideoWall() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    const ratio = scrollLeft / (scrollWidth - clientWidth);
    const idx = Math.round(ratio * (VIDEOS.length - 1));
    setActiveIdx(Math.max(0, Math.min(VIDEOS.length - 1, idx)));
  };

  const scrollToCard = (idx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(VIDEOS.length - 1, idx));
    // card width ≈ clamp(220px,22vw,280px) — read first child width
    const firstCard = el.firstElementChild as HTMLElement | null;
    const cardW = firstCard ? firstCard.offsetWidth + CARD_GAP : 296;
    el.scrollTo({ left: clamped * cardW, behavior: 'smooth' });
    setActiveIdx(clamped);
  };

  const atStart = activeIdx === 0;
  const atEnd = activeIdx === VIDEOS.length - 1;

  return (
    <section className="py-20 overflow-hidden" style={{ backgroundColor: '#0D0D0D' }}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">

        {/* Header row */}
        <div className="flex items-end justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[1px] bg-gold" />
              <span className="font-dm text-gold text-[11px] tracking-[0.25em] uppercase font-bold">
                FEATURED PERFORMANCES
              </span>
            </div>
            <h2
              className="font-playfair text-white leading-[1.1]"
              style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 400 }}
            >
              Voices that<br />
              <em className="text-gold not-italic" style={{ fontStyle: 'italic' }}>move the room</em>
            </h2>
          </div>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noreferrer"
            className="hidden md:flex items-center gap-2 font-dm text-ink-muted text-xs tracking-widest uppercase hover:text-gold transition-colors duration-200 pb-2"
          >
            <YoutubeLogo size={16} weight="fill" />
            ALL PERFORMANCES →
          </a>
        </div>

        {/* Dot row top */}
        <div className="flex items-center gap-1.5 mb-5 overflow-hidden">
          {Array.from({ length: DOT_COUNT }).map((_, i) => (
            <div
              key={i}
              className="rounded-full flex-shrink-0 transition-all duration-300"
              style={{
                width: i === activeIdx % DOT_COUNT ? 18 : 8,
                height: 8,
                backgroundColor: i === activeIdx % DOT_COUNT ? '#C9A84C' : 'rgba(201,168,76,0.25)',
              }}
            />
          ))}
        </div>

        {/* Carousel wrapper — relative for arrow positioning */}
        <div className="relative">

          {/* LEFT ARROW */}
          <button
            aria-label="Previous video"
            onClick={() => scrollToCard(activeIdx - 1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold/40"
            style={{
              borderColor: 'rgba(201,168,76,0.4)',
              background: 'rgba(10,10,10,0.85)',
              color: '#C9A84C',
              opacity: atStart ? 0.25 : 1,
              pointerEvents: atStart ? 'none' : 'auto',
              backdropFilter: 'blur(6px)',
              boxShadow: '0 0 16px rgba(0,0,0,0.5)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* RIGHT ARROW */}
          <button
            aria-label="Next video"
            onClick={() => scrollToCard(activeIdx + 1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold/40"
            style={{
              borderColor: 'rgba(201,168,76,0.4)',
              background: 'rgba(10,10,10,0.85)',
              color: '#C9A84C',
              opacity: atEnd ? 0.25 : 1,
              pointerEvents: atEnd ? 'none' : 'auto',
              backdropFilter: 'blur(6px)',
              boxShadow: '0 0 16px rgba(0,0,0,0.5)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Horizontal scrollable card strip */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-4 overflow-x-auto pb-2 no-scrollbar"
            style={{ scrollSnapType: 'x mandatory', cursor: 'grab' }}
          >
            {VIDEOS.map((v) => (
              <div
                key={v.id}
                className="group flex-shrink-0 cursor-pointer"
                style={{ width: 'clamp(220px, 22vw, 280px)', scrollSnapAlign: 'start' }}
              >
                {/* Thumbnail */}
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: '16/9', borderRadius: 4, backgroundColor: '#161616' }}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url('${v.image}')` }}
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.25)' }} />
                  {/* Duration badge */}
                  <div
                    className="absolute top-2 right-2 font-dm text-white text-[11px] font-semibold px-2 py-0.5 rounded"
                    style={{ backgroundColor: 'rgba(0,0,0,0.75)' }}
                  >
                    {v.duration}
                  </div>
                  {/* Bottom overlay text */}
                  <div
                    className="absolute bottom-0 left-0 right-0 px-3 pb-3 pt-8"
                    style={{
                      background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)',
                    }}
                  >
                    <p className="font-dm text-gold text-[9px] tracking-[0.18em] uppercase mb-0.5">{v.city}</p>
                    <p className="font-playfair text-white text-[15px] leading-tight" style={{ fontWeight: 500 }}>
                      {v.title}
                    </p>
                    <p className="font-dm text-white/70 text-[11px] mt-0.5">{v.writer}</p>
                  </div>
                </div>
                {/* Below card */}
                <div className="mt-3">
                  <p className="font-dm text-ink-muted text-[12px]">{v.event}</p>
                  <p className="font-dm text-ink-muted/60 text-[11px] mt-0.5">{v.views}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dot row bottom */}
        <div className="flex items-center gap-1.5 mt-5 overflow-hidden">
          {Array.from({ length: DOT_COUNT }).map((_, i) => (
            <div
              key={i}
              className="rounded-full flex-shrink-0 transition-all duration-300"
              style={{
                width: 8,
                height: 8,
                backgroundColor: 'rgba(201,168,76,0.18)',
              }}
            />
          ))}
        </div>

        {/* Mobile link */}
        <div className="flex md:hidden justify-center mt-8">
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3 border border-gold text-gold font-dm text-xs font-bold tracking-widest uppercase rounded-lg hover:bg-gold hover:text-[#0A0A0A] transition-all duration-300"
          >
            <YoutubeLogo size={16} weight="fill" />
            All Performances
          </a>
        </div>

      </div>
    </section>
  );
}
