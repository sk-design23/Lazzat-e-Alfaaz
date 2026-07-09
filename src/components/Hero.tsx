import { useEffect, useState, useRef } from 'react';

const STATS = ['5 States', '38+ Open Mics', '4,200+ Writers', '6+ Years'];
const TICKER =
  'Story Writing Competition 2025 · ₹5,000 Prize · Submit Before July 30, 2025 · Words that leave the heart, not the lips.';

export default function Hero({ onEnter }: { onEnter: () => void }) {
  const [scrollY, setScrollY] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // GPU-Accelerated Interactive Canvas Particle System
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      decay: number;
    }> = [];

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (Math.random() < 0.04 && particles.length < 50) {
        particles.push({
          x: Math.random() * canvas.width,
          y: canvas.height + 10,
          vx: (Math.random() - 0.5) * 0.4,
          vy: -Math.random() * 0.6 - 0.2,
          size: Math.random() * 2 + 1,
          alpha: Math.random() * 0.4 + 0.2,
          decay: Math.random() * 0.002 + 0.001,
        });
      }

      particles = particles.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        if (p.alpha <= 0) return false;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = '#C9A84C';
        ctx.shadowBlur = p.size * 3;
        ctx.shadowColor = '#C9A84C';
        ctx.fill();
        ctx.restore();
        return true;
      });

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mX = e.clientX - rect.left;
      const mY = e.clientY - rect.top;

      if (Math.random() < 0.4) {
        particles.push({
          x: mX,
          y: mY,
          vx: (Math.random() - 0.5) * 1.2,
          vy: (Math.random() - 0.5) * 1.2,
          size: Math.random() * 3 + 1.2,
          alpha: 0.9,
          decay: Math.random() * 0.015 + 0.012,
        });
      }
    };

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mX = e.clientX - rect.left;
      const mY = e.clientY - rect.top;

      for (let i = 0; i < 20; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2.5 + 0.8;
        particles.push({
          x: mX,
          y: mY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 4 + 2,
          alpha: 1,
          decay: Math.random() * 0.02 + 0.01,
        });
      }
    };

    const parent = canvas.parentElement;
    parent?.addEventListener('mousemove', handleMouseMove);
    parent?.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
      parent?.removeEventListener('mousemove', handleMouseMove);
      parent?.removeEventListener('click', handleClick);
    };
  }, []);

  // Track mouse position for 3D mic tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouse({ x, y });
  };

  const micRotateX = -mouse.y * 28;
  const micRotateY = mouse.x * 28;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden paper-grain pt-28 pb-24"
      style={{ backgroundColor: '#0A0A0A' }}
      onMouseMove={handleMouseMove}
    >
      {/* Interactive canvas particle background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0"
        style={{ mixBlendMode: 'screen' }}
      />

      {/* Ambient gold glow blobs */}
      <div
        className="absolute top-[20%] left-[18%] w-[280px] h-[280px] rounded-full blur-[120px] pointer-events-none opacity-20 animate-pulse"
        style={{
          background: 'radial-gradient(circle, rgba(201,168,76,0.3) 0%, transparent 70%)',
          animationDuration: '9s',
        }}
      />
      <div
        className="absolute bottom-[25%] right-[18%] w-[320px] h-[320px] rounded-full blur-[140px] pointer-events-none opacity-14 animate-pulse"
        style={{
          background: 'radial-gradient(circle, rgba(201,168,76,0.2) 0%, transparent 70%)',
          animationDuration: '13s',
        }}
      />

      {/* ────────────── 3D CSS MICROPHONE ────────────── */}
      <div
        className="absolute top-1/2 left-1/2 pointer-events-none z-0"
        style={{
          transform: 'translate(-50%, -50%)',
          perspective: '700px',
        }}
      >
        {/* Glow halo behind mic */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -55%)',
            width: 160,
            height: 200,
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(201,168,76,0.12) 0%, transparent 70%)',
            filter: 'blur(20px)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            transform: `rotateX(${micRotateX}deg) rotateY(${micRotateY}deg)`,
            transition: 'transform 0.1s ease-out',
            transformStyle: 'preserve-3d',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: 0.28,
          }}
        >
          {/* Mic grille / head */}
          <div
            style={{
              width: 110,
              height: 150,
              borderRadius: '50% 50% 32% 32% / 42% 42% 22% 22%',
              background: 'radial-gradient(ellipse at 32% 28%, #E8D080 0%, #B08828 50%, #6B5010 100%)',
              boxShadow:
                '0 0 60px rgba(201,168,76,0.6), inset -14px -16px 28px rgba(0,0,0,0.6), inset 8px 8px 18px rgba(255,240,180,0.2)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Grille horizontal lines */}
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: 12,
                  right: 12,
                  top: 18 + i * 15,
                  height: 1,
                  backgroundColor: 'rgba(0,0,0,0.3)',
                  borderRadius: 2,
                }}
              />
            ))}
            {/* Grille vertical lines */}
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  top: 14,
                  bottom: 14,
                  left: 18 + i * 22,
                  width: 1,
                  backgroundColor: 'rgba(0,0,0,0.15)',
                }}
              />
            ))}
            {/* Sheen highlight */}
            <div
              style={{
                position: 'absolute',
                top: 12,
                left: 18,
                width: 20,
                height: 50,
                borderRadius: '50%',
                background: 'rgba(255,245,200,0.12)',
                transform: 'rotate(-20deg)',
              }}
            />
          </div>

          {/* Neck connector ring */}
          <div
            style={{
              width: 30,
              height: 10,
              borderRadius: 5,
              background: 'linear-gradient(to right, #3a2800, #C9A84C, #3a2800)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.6)',
            }}
          />

          {/* Mic stem */}
          <div
            style={{
              width: 14,
              height: 90,
              background: 'linear-gradient(to right, #2a1e00, #C9A84C 50%, #2a1e00)',
              boxShadow: '0 0 16px rgba(201,168,76,0.3)',
            }}
          />

          {/* Base platform */}
          <div
            style={{
              width: 70,
              height: 14,
              borderRadius: 8,
              background: 'linear-gradient(to right, #1a1200, #8B6A14, #1a1200)',
              boxShadow: '0 6px 20px rgba(0,0,0,0.7)',
            }}
          />
          <div
            style={{
              width: 90,
              height: 8,
              borderRadius: 5,
              background: 'linear-gradient(to right, #100d00, #5a4310, #100d00)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.8)',
              marginTop: 5,
            }}
          />
        </div>
      </div>

      {/* ────────────── MAIN CONTENT ────────────── */}
      <div
        className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10 w-full flex flex-col items-center text-center transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${scrollY * 0.12}px)` }}
      >
        {/* Decorative gold mic icon */}
        <div className="flex items-center justify-center mb-8 opacity-70">
          <svg width="38" height="54" viewBox="0 0 38 54" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Mic head */}
            <rect x="9" y="1" width="20" height="30" rx="10" fill="none" stroke="#C9A84C" strokeWidth="2"/>
            {/* Mic grille lines */}
            <line x1="9" y1="12" x2="29" y2="12" stroke="#C9A84C" strokeWidth="0.8" strokeOpacity="0.5"/>
            <line x1="9" y1="18" x2="29" y2="18" stroke="#C9A84C" strokeWidth="0.8" strokeOpacity="0.5"/>
            <line x1="9" y1="24" x2="29" y2="24" stroke="#C9A84C" strokeWidth="0.8" strokeOpacity="0.5"/>
            {/* Mic stand arms */}
            <path d="M4 22 Q4 38 19 38 Q34 38 34 22" stroke="#C9A84C" strokeWidth="2" fill="none" strokeLinecap="round"/>
            {/* Stem */}
            <line x1="19" y1="38" x2="19" y2="50" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round"/>
            {/* Base */}
            <line x1="10" y1="50" x2="28" y2="50" stroke="#C9A84C" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
        </div>

        {/* Top tagline */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-10 h-px bg-gold/50" />
          <span className="font-dm text-gold text-[12px] tracking-[0.2em] uppercase font-medium">
            Est. 2019 · Literary Community
          </span>
          <div className="w-10 h-px bg-gold/50" />
        </div>

        {/* Main title — single line */}
        <h1
          className="font-playfair leading-[1.1] mb-6 select-none whitespace-nowrap group flex flex-row items-center justify-center gap-x-2 md:gap-x-4"
          style={{ fontSize: 'clamp(30px, 6.2vw, 82px)' }}
        >
          <span className="text-[#F0EBE0] font-normal tracking-tight group-hover:scale-[1.01] transition-transform duration-300">
            Lazzat-e-
          </span>
          <span className="text-[#C9A84C] font-normal tracking-tight group-hover:scale-[1.01] transition-transform duration-300">
            Alfaaz
          </span>
        </h1>

        {/* Hindi tagline */}
        <p className="font-gulzar text-gold text-xl md:text-2xl tracking-wide mb-6">
          जहाँ भावनाएं शब्द बनती हैं<span className="text-gold animate-pulse ml-0.5">|</span>
        </p>

        {/* Separator */}
        <div className="w-16 h-0.5 bg-[#C9A84C] opacity-80 mb-8" />

        {/* Description */}
        <p className="font-dm text-ink-muted text-base md:text-lg max-w-xl mb-12 leading-relaxed">
          A community of 4,200+ writers, poets, and storytellers
          <br className="hidden md:inline" /> across Bihar, West Bengal, Chandigarh &amp; Hyderabad
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mb-12">
          <button
            onClick={onEnter}
            className="w-full sm:w-auto font-dm text-canvas bg-gold hover:bg-gold/90 px-8 py-2.5 rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(201,168,76,0.45)] font-semibold tracking-wide text-sm shadow-md"
            style={{ backgroundColor: '#C9A84C', color: '#0A0A0A' }}
          >
            Enter the Competition
          </button>
          <a
            href="#gallery"
            className="w-full sm:w-auto font-dm text-ink border border-edge hover:border-gold hover:text-gold px-8 py-2.5 rounded-lg transition-all duration-200 hover:-translate-y-0.5 text-center font-semibold text-sm hover:shadow-[0_0_15px_rgba(201,168,76,0.15)]"
          >
            Explore Community
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="flex flex-col items-center gap-2 mb-10 pointer-events-none select-none">
          <span className="font-dm text-ink-muted text-[10px] tracking-[0.22em] uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-ink-muted to-transparent" />
        </div>

        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 font-dm text-[13px] text-gold/80 mb-12">
          {STATS.map((stat, index) => (
            <div key={stat} className="flex items-center gap-6">
              <span>{stat}</span>
              {index < STATS.length - 1 && <span className="w-1 h-1 rounded-full bg-gold/30" />}
            </div>
          ))}
        </div>
      </div>

      {/* Gold ticker bottom marquee */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden py-3 bg-[#C9A84C] select-none pointer-events-none z-20">
        <div className="flex whitespace-nowrap animate-marquee">
          {[0, 1].map((dup) => (
            <span
              key={dup}
              className="font-dm text-[13px] text-[#0A0A0A] font-semibold tracking-wider px-8 uppercase"
            >
              {TICKER} ·{' '}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
