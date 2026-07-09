import { Link } from 'react-router-dom';
import {
  InstagramLogo,
  YoutubeLogo,
  WhatsappLogo,
  XLogo,
} from '@phosphor-icons/react';

const COLS = [
  {
    title: 'Community',
    links: [
      { label: 'Events', href: '#gallery' },
      { label: 'Gallery', href: '#gallery' },
      { label: 'About', href: '#about' },
    ],
  },
  {
    title: 'Competition',
    links: [
      { label: 'Leaderboard', href: '/leaderboard' },
      { label: 'Submit a story', href: '/' },
      { label: 'Rules', href: '/' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Instagram', href: 'https://instagram.com' },
      { label: 'YouTube', href: 'https://youtube.com' },
      { label: 'WhatsApp', href: 'https://whatsapp.com' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden pt-24 pb-10" style={{ backgroundColor: '#0A0A0A' }}>
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none select-none font-gulzar leading-none text-gold"
        style={{ fontSize: 'clamp(160px, 24vw, 260px)', opacity: 0.035 }}
      >
        الفاظ
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-16">
          <h3 className="font-playfair text-ink text-2xl mb-2" style={{ fontWeight: 500 }}>
            Lazzat-e-Alfaaz
          </h3>
          <p className="font-cormorant italic text-ink-muted text-sm">
            Est. 2019 · Bihar · West Bengal · Chandigarh · Hyderabad
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {COLS.map((col) => (
            <div key={col.title}>
              <p className="font-dm text-ink text-sm mb-4" style={{ fontWeight: 500 }}>
                {col.title}
              </p>
              <ul className="space-y-3">
                {col.links.map((l) =>
                  l.href.startsWith('#') ? (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="font-dm text-ink-muted text-[13px] hover:text-gold transition-colors"
                      >
                        {l.label}
                      </a>
                    </li>
                  ) : (
                    <li key={l.label}>
                      <Link
                        to={l.href}
                        className="font-dm text-ink-muted text-[13px] hover:text-gold transition-colors"
                      >
                        {l.label}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-6 mb-10">
          {[InstagramLogo, YoutubeLogo, WhatsappLogo, XLogo].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="text-gold hover:opacity-80 transition-opacity"
              aria-label="social"
            >
              <Icon size={28} weight="regular" />
            </a>
          ))}
        </div>

        <div className="h-px bg-edge mb-6" />
        <p className="font-dm text-ink-muted text-[13px]">
          © {new Date().getFullYear()} Lazzat-e-Alfaaz · Built for writers, by writers
        </p>
      </div>
    </footer>
  );
}
