import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { InstagramLogo } from '@phosphor-icons/react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Events', href: '#gallery' },
  { label: 'Stories', href: '/leaderboard' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
];

export default function Navbar({ onJoin }: { onJoin: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const id = href.slice(1);
      if (location.pathname !== '/') {
        // Navigate home first, then scroll after mount
        navigate('/');
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 200);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav
      className="fixed top-0 left-0 md:left-12 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(10,10,10,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(18px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(18px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(42,42,42,0.8)' : '1px solid transparent',
      }}
    >
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-10 h-14 md:h-16 flex items-center justify-between">
        {/* Logo — goes home on click */}
        <a
          href="/"
          onClick={handleLogoClick}
          className="font-playfair text-ink text-lg md:text-xl tracking-tight hover:text-gold transition-colors duration-200"
          style={{ fontWeight: 500 }}
        >
          Lazzat-e-Alfaaz
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((l) =>
            l.href.startsWith('#') ? (
              <a
                key={l.label}
                href={l.href}
                onClick={(e) => handleNavClick(e, l.href)}
                className="font-dm text-sm text-ink-muted hover:text-gold transition-colors duration-150"
              >
                {l.label}
              </a>
            ) : (
              <a
                key={l.label}
                href={l.href}
                onClick={(e) => { e.preventDefault(); navigate(l.href); }}
                className="font-dm text-sm text-ink-muted hover:text-gold transition-colors duration-150"
              >
                {l.label}
              </a>
            )
          )}
        </div>

        <div className="flex items-center gap-3 md:gap-5">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-gold hover:opacity-80 transition-opacity"
          >
            <div className="w-[20px] h-[20px] md:w-[26px] md:h-[26px] flex items-center justify-center">
              <InstagramLogo size="100%" weight="regular" />
            </div>
          </a>
          <button
            onClick={onJoin}
            className="font-dm text-xs md:text-sm text-ink px-3 py-1.5 md:px-5 md:py-2 rounded-md md:rounded-lg border border-gold/60 hover:border-gold hover:text-gold hover:-translate-y-0.5 transition-all duration-150"
          >
            Join Community
          </button>
        </div>
      </div>
    </nav>
  );
}
