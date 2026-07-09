import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Trophy, WhatsappLogo, InstagramLogo, Link as LinkIcon, ArrowRight, X } from '@phosphor-icons/react';
import type { Story } from '../lib/supabase';

export default function SuccessScreen({ story, onClose }: { story: Story; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const storyUrl = `${window.location.origin}/stories/${story.slug}`;
  const shareText = `I just shared my story on Lazzat-e-Alfaaz — read it here: ${storyUrl}. Vote for it!`;

  const copyLink = () => {
    navigator.clipboard.writeText(storyUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto paper-grain flex flex-col items-center" style={{ backgroundColor: '#0D0D0D' }}>
      <button onClick={onClose} className="absolute top-5 right-6 text-ink-muted hover:text-gold transition-colors p-2 z-10">
        <X size={24} weight="regular" />
      </button>

      {/* Ink splash */}
      <div className="relative w-full flex justify-center pt-24 pb-8">
        <div
          className="rounded-full animate-inkSplash"
          style={{
            width: 200,
            height: 200,
            background: 'radial-gradient(circle, #0A0A0A 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute top-24 w-20 h-20 rounded-full flex items-center justify-center"
          style={{ border: '1px solid #C9A84C' }}
        >
          <Check size={36} weight="regular" className="text-gold" />
        </div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center pb-24">
        <h1 className="font-playfair text-ink mb-4" style={{ fontSize: 'clamp(36px, 5vw, 48px)', fontWeight: 400, animation: 'fadeUp 0.6s ease 0.3s forwards', opacity: 0 }}>
          Your story has found its home.
        </h1>
        <p className="font-dm text-ink-muted text-base mb-12" style={{ animation: 'fadeUp 0.6s ease 0.5s forwards', opacity: 0, lineHeight: 1.7 }}>
          It will be posted on our page under your name.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
          {/* Card 1 */}
          <div className="p-6 rounded-xl" style={{ backgroundColor: '#161616', animation: 'fadeUp 0.6s ease 0.7s forwards', opacity: 0 }}>
            <p className="font-dm text-ink text-sm mb-4" style={{ fontWeight: 500 }}>Your story goes live</p>
            <div className="p-4 rounded-lg mb-4" style={{ backgroundColor: '#1A1A1A' }}>
              <p className="font-playfair text-ink text-base mb-1" style={{ fontWeight: 400 }}>{story.writer_name}</p>
              <p className="font-dm text-ink-muted text-[12px]">{story.topic}</p>
            </div>
            <Link to={`/stories/${story.slug}`} className="font-dm text-gold text-sm inline-flex items-center gap-1 hover:opacity-80 transition-opacity">
              View your story page <ArrowRight size={14} weight="regular" />
            </Link>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-xl" style={{ backgroundColor: '#161616', animation: 'fadeUp 0.6s ease 0.9s forwards', opacity: 0 }}>
            <p className="font-dm text-ink text-sm mb-4" style={{ fontWeight: 500 }}>Share it</p>
            <div className="flex flex-col gap-3">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 font-dm text-ink text-[13px] hover:text-gold transition-colors"
              >
                <WhatsappLogo size={20} weight="regular" className="text-[#6FA37A]" /> WhatsApp
              </a>
              <button
                onClick={copyLink}
                className="flex items-center gap-2 font-dm text-ink text-[13px] hover:text-gold transition-colors"
              >
                <InstagramLogo size={20} weight="regular" className="text-gold" /> Instagram Stories
              </button>
              <button
                onClick={copyLink}
                className="flex items-center gap-2 font-dm text-ink text-[13px] hover:text-gold transition-colors"
              >
                <LinkIcon size={20} weight="regular" className="text-gold" /> {copied ? 'Copied!' : 'Copy Link'}
              </button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-xl" style={{ backgroundColor: '#161616', animation: 'fadeUp 0.6s ease 1.1s forwards', opacity: 0 }}>
            <Trophy size={24} weight="regular" className="text-gold mb-3" />
            <p className="font-dm text-ink text-sm mb-3" style={{ fontWeight: 500 }}>Win the community vote</p>
            <p className="font-dm text-ink-muted text-[13px] mb-3" style={{ lineHeight: 1.6 }}>
              Views + Likes + Shares = your engagement score. The most-shared story wins ₹5,000.
            </p>
            <p className="font-dm text-ink-muted text-[12px] mb-3">
              Your story will also be featured in the Lazzat app at launch.
            </p>
            <button className="font-dm text-gold text-sm underline hover:opacity-80 transition-opacity">
              Notify me when app launches
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
