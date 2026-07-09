import { InstagramLogo, YoutubeLogo, Heart, ChatCircle } from '@phosphor-icons/react';

const FEATURED = {
  image: 'https://images.pexels.com/photos/4946515/pexels-photo-4946515.jpeg?auto=compress&cs=tinysrgb&w=900',
  hindiCaption: 'आज की शाम, पटना के नाम',
  event: 'Open Mic Bihar — August 2024',
  likes: '1,234',
  comments: '84',
};

const GRID_POSTS = [
  {
    label: 'POETRY BOOKS COLLECTION',
    caption: 'Words on paper, echoes in the heart',
    image: 'https://images.pexels.com/photos/5905902/pexels-photo-5905902.jpeg?auto=compress&cs=tinysrgb&w=600',
    showStats: false,
  },
  {
    label: 'SHAAM-E-ALFAAZ VOL.7',
    caption: 'Chandigarh ke alfaaz',
    image: 'https://images.pexels.com/photos/4709822/pexels-photo-4709822.jpeg?auto=compress&cs=tinysrgb&w=600',
    showStats: false,
  },
  {
    label: '',
    caption: 'When the candle burns and the pen flows',
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600',
    showStats: false,
  },
  {
    label: 'OPEN MIC HYDERABAD — 2024',
    caption: "Zara Ali's performance at Hyderabad Dakshin Sangam",
    image: 'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=600',
    likes: '3,400',
    comments: '217',
    showStats: true,
  },
];

export default function SocialStrip() {
  return (
    <section className="py-24 border-t border-edge" style={{ backgroundColor: '#0A0A0A' }}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">

        {/* Header Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 items-end">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-[1px] bg-gold" />
              <span className="font-dm text-gold text-[11px] tracking-[0.25em] uppercase font-bold">
                FOLLOW THE JOURNEY
              </span>
            </div>
            <h2
              className="font-playfair text-white leading-[1.1]"
              style={{ fontSize: 'clamp(32px, 5.5vw, 56px)', fontWeight: 400 }}
            >
              We live on{' '}
              <em className="text-gold" style={{ fontStyle: 'italic' }}>
                <br />Instagram
              </em>
            </h2>
          </div>

          <div className="flex flex-col gap-3 justify-end items-start md:items-end">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between w-full md:w-auto md:min-w-[260px] px-6 py-3 border border-gold text-gold font-dm text-xs font-bold tracking-widest uppercase rounded-none hover:bg-gold hover:text-[#0A0A0A] transition-all duration-300"
            >
              <span className="flex items-center gap-2">
                <InstagramLogo size={18} weight="bold" />
                @LAZZATEALFAAZ
              </span>
              <span>→</span>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between w-full md:w-auto md:min-w-[260px] px-6 py-3 border border-edge/60 text-ink-muted font-dm text-xs font-bold tracking-widest uppercase rounded-none hover:border-gold hover:text-gold transition-all duration-300"
            >
              <span className="flex items-center gap-2">
                <YoutubeLogo size={18} weight="bold" />
                YOUTUBE CHANNEL
              </span>
              <span>→</span>
            </a>
          </div>
        </div>

        {/* Main grid: large featured left + 2×2 right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">

          {/* Featured post — tall left */}
          <div
            className="md:col-span-5 group relative overflow-hidden cursor-pointer"
            style={{ minHeight: 480 }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url('${FEATURED.image}')` }}
            />
            {/* Gradient overlay */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, rgba(5,5,5,0.95) 0%, rgba(5,5,5,0.4) 45%, transparent 70%)',
              }}
            />
            {/* Gold left accent line */}
            <div
              className="absolute bottom-16 left-6"
              style={{ width: 32, height: 2, backgroundColor: '#C9A84C' }}
            />
            {/* Text */}
            <div className="absolute bottom-6 left-6 right-6">
              <p
                className="font-gulzar text-white mb-2 leading-tight"
                style={{ fontSize: 'clamp(20px, 2.8vw, 28px)' }}
              >
                {FEATURED.hindiCaption}
              </p>
              <p className="font-dm text-ink-muted text-[12px] mb-4">{FEATURED.event}</p>
              <div className="flex items-center gap-5">
                <span className="flex items-center gap-1.5 font-dm text-ink-muted text-[12px]">
                  <Heart size={13} weight="fill" className="text-gold/80" />
                  {FEATURED.likes}
                </span>
                <span className="flex items-center gap-1.5 font-dm text-ink-muted text-[12px]">
                  <ChatCircle size={13} weight="regular" />
                  {FEATURED.comments}
                </span>
              </div>
            </div>
          </div>

          {/* 2×2 grid right */}
          <div className="md:col-span-7 grid grid-cols-2 gap-3">
            {GRID_POSTS.map((post, i) => (
              <div key={i} className="group relative overflow-hidden cursor-pointer" style={{ minHeight: 230 }}>
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${post.image}')` }}
                />
                {/* Gradient */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(5,5,5,0.9) 0%, rgba(5,5,5,0.25) 50%, transparent 100%)',
                  }}
                />
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  {post.label && (
                    <p className="font-dm text-gold text-[9px] tracking-[0.15em] uppercase mb-1">
                      {post.label}
                    </p>
                  )}
                  <p
                    className="font-cormorant text-white leading-snug"
                    style={{ fontSize: '14px', fontStyle: 'italic' }}
                  >
                    {post.caption}
                  </p>
                  {post.showStats && (
                    <div className="flex items-center gap-4 mt-2">
                      <span className="flex items-center gap-1 font-dm text-ink-muted text-[11px]">
                        <Heart size={11} weight="fill" className="text-gold/70" />
                        {post.likes}
                      </span>
                      <span className="flex items-center gap-1 font-dm text-ink-muted text-[11px]">
                        <ChatCircle size={11} weight="regular" />
                        {post.comments}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
