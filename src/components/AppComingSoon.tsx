import { useEffect, useState } from 'react';
import {
  BookOpen,
  Microphone,
  Trophy,
  Star,
  Bell,
} from '@phosphor-icons/react';

function useCountdown(target: number) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  return { days, hours, mins, secs };
}

const POINTERS = [
  { icon: BookOpen, text: 'Read competition entries live' },
  { icon: Microphone, text: 'Open mic schedules & tickets' },
  { icon: Trophy, text: 'Live leaderboard & rankings' },
  { icon: Star, text: 'Your story, your profile page' },
];

export default function AppComingSoon() {
  const target = useState(() => Date.now() + 30 * 86400000)[0];
  const { days, hours, mins, secs } = useCountdown(target);
  const [notifyOpen, setNotifyOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const units = [
    { v: days, l: 'DAYS' },
    { v: hours, l: 'HOURS' },
    { v: mins, l: 'MINUTES' },
    { v: secs, l: 'SECONDS' },
  ];

  return (
    <section id="about" className="py-24 border-t border-edge" style={{ backgroundColor: '#0A0A0A' }}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Custom Phone Mockup exactly matching Reference Image 3 */}
          <div className="flex justify-center order-2 lg:order-1">
            <div
              className="relative p-3.5"
              style={{
                width: 250,
                height: 480,
                borderRadius: 40,
                border: '2px solid rgba(201, 168, 76, 0.45)',
                boxShadow: '0 0 50px rgba(201, 168, 76, 0.1)',
                backgroundColor: '#0A0A0A',
              }}
            >
              {/* Notch */}
              <div
                className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-4 rounded-full z-20"
                style={{ backgroundColor: '#0A0A0A', border: '1px solid #222' }}
              />

              {/* Inner screen */}
              <div 
                className="w-full h-full rounded-[30px] p-4 flex flex-col justify-between relative overflow-hidden"
                style={{ backgroundColor: '#0f0f0f', border: '1px solid #1a1a1a' }}
              >
                {/* Screen Top Bar */}
                <div className="flex items-center justify-between mt-4">
                  <span className="font-playfair text-white text-[13px] font-semibold tracking-tight">Lazzat</span>
                  <div className="w-5 h-5 rounded-full bg-[#1e1e1e] border border-edge/50 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold/60" />
                  </div>
                </div>

                {/* Top Card Placeholder */}
                <div className="w-full h-14 bg-[#161616] border border-edge/60 rounded-xl p-3 flex flex-col gap-1.5 justify-center mt-6">
                  <div className="w-16 h-1.5 bg-gold/30 rounded-full" />
                  <div className="w-24 h-1 bg-ink-muted/30 rounded-full" />
                </div>

                {/* Left/Right Stats Cards */}
                <div className="grid grid-cols-2 gap-2 mt-4">
                  <div className="bg-[#161616] border border-edge/60 rounded-xl p-3 text-center">
                    <div className="font-playfair text-gold text-[15px] font-bold">4.2K</div>
                    <div className="font-dm text-ink-muted text-[9px] mt-0.5">Writers</div>
                  </div>
                  <div className="bg-[#161616] border border-edge/60 rounded-xl p-3 text-center">
                    <div className="font-playfair text-gold text-[15px] font-bold">38+</div>
                    <div className="font-dm text-ink-muted text-[9px] mt-0.5">Events</div>
                  </div>
                </div>

                {/* Spacer to push content */}
                <div className="flex-1" />

                {/* Screen Bottom Bar */}
                <div className="mt-auto">
                  <div className="h-[1px] bg-edge/40 w-full mb-3" />
                  <div className="flex items-center justify-around text-gold/40 px-2 pb-1">
                    <BookOpen size={16} />
                    <Microphone size={16} />
                    <Trophy size={16} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content column */}
          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-[1px] bg-gold" />
              <span className="font-dm text-gold text-[11px] tracking-[0.25em] uppercase font-bold">
                APP COMING SOON
              </span>
            </div>

            <h2 className="font-gulzar text-gold leading-[1.1] mb-4" style={{ fontSize: 'clamp(32px, 4.5vw, 52px)', fontWeight: 700 }}>
              आने वाला है
            </h2>

            <p className="font-playfair text-ink italic text-xl md:text-2xl mb-6">
              Carry the community in your pocket.
            </p>

            <p className="font-dm text-ink-muted text-sm md:text-base leading-relaxed mb-8 max-w-lg">
              The Lazzat-e-Alfaaz app launches on Republic Day 2025 — AI writing assistant, live event tickets, community feed, and a personal poetry journal. All your shabd, in one place.
            </p>

            {/* Pointers list with gold circled icons */}
            <div className="flex flex-col gap-4 mb-10 max-w-md">
              {POINTERS.map((pointer) => {
                const Icon = pointer.icon;
                return (
                  <div key={pointer.text} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full border border-gold/30 bg-gold/5 flex items-center justify-center text-gold shrink-0">
                      <Icon size={16} weight="regular" />
                    </div>
                    <span className="font-dm text-ink text-[14px] md:text-[15px]">{pointer.text}</span>
                  </div>
                );
              })}
            </div>

            {/* Styled Countdown Cards matching Image 1 */}
            <div className="flex gap-8 mb-10 max-w-md">
              {units.map((u) => (
                <div 
                  key={u.l} 
                  className="text-left"
                >
                  <div className="font-playfair text-[#F0EBE0] text-[clamp(36px,5vw,56px)] font-normal leading-none mb-1.5">
                    {String(u.v).padStart(2, '0')}
                  </div>
                  <div className="font-dm text-ink-muted text-[10px] tracking-[0.2em] font-semibold">
                    {u.l}
                  </div>
                </div>
              ))}
            </div>

            {/* Notify Action Form directly rendered */}
            <div className="mt-8">
              {!submitted ? (
                <div className="flex flex-col sm:flex-row items-stretch gap-0 max-w-md border border-edge/60 bg-[#121212] rounded-lg overflow-hidden">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="flex-1 bg-transparent outline-none px-4 py-3 font-dm text-ink text-sm"
                  />
                  <button
                    onClick={() => email.includes('@') && setSubmitted(true)}
                    className="font-dm text-[#0A0A0A] bg-gold hover:bg-gold/90 px-6 py-3 transition-colors flex items-center justify-center gap-2 text-xs font-bold tracking-widest uppercase shrink-0"
                    style={{ backgroundColor: '#C9A84C' }}
                  >
                    <Bell size={14} weight="fill" />
                    <span>Notify Me</span>
                  </button>
                </div>
              ) : (
                <p className="font-dm text-success text-sm font-semibold">You're on the list. We'll be in touch.</p>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

