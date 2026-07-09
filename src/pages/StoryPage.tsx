import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Eye, ShareNetwork, ArrowLeft, WhatsappLogo, InstagramLogo, Link as LinkIcon, Trophy, BookOpen, Users } from '@phosphor-icons/react';
import { supabase, getClientId, type Story } from '../lib/supabase';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const REWARDS = [
  { rank: '१', prize: '₹5,000 cash prize', note: 'Top winner' },
  { rank: '२', prize: 'Featured on Lazzat app', note: 'First 50 writers' },
  { rank: '३', prize: 'Printed anthology', note: 'Your name on the spine' },
];

export default function StoryPage({ onEnterCompetition }: { onEnterCompetition?: () => void }) {
  const { slug } = useParams<{ slug: string }>();
  const [story, setStory] = useState<Story | null>(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    (async () => {
      const { data } = await supabase
        .from('stories')
        .select('*')
        .eq('slug', slug)
        .eq('approved', true)
        .maybeSingle();
      if (data) {
        setStory(data as Story);
        await supabase.rpc('increment_view', { story_id: data.id }).then(() => {});
        const cid = getClientId();
        const { data: likeRow } = await supabase
          .from('story_likes')
          .select('id')
          .eq('story_id', data.id)
          .eq('liker_id', cid)
          .maybeSingle();
        setLiked(!!likeRow);
      }
      setLoading(false);
    })();
  }, [slug]);

  const toggleLike = async () => {
    if (!story) return;
    const cid = getClientId();
    if (liked) {
      await supabase.from('story_likes').delete().eq('story_id', story.id).eq('liker_id', cid);
      setLiked(false);
      setStory({ ...story, likes: Math.max(0, story.likes - 1) });
    } else {
      await supabase.from('story_likes').insert({ story_id: story.id, liker_id: cid });
      setLiked(true);
      setStory({ ...story, likes: story.likes + 1 });
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0A0A0A' }}>
        <p className="font-cormorant italic text-ink-muted">Loading the story...</p>
      </div>
    );
  }

  if (!story) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4" style={{ backgroundColor: '#0A0A0A' }}>
        <p className="font-playfair text-ink text-2xl">Story not found.</p>
        <Link to="/" className="font-dm text-gold text-sm hover:opacity-80">Back home</Link>
      </div>
    );
  }

  const score = story.views + story.likes * 3 + story.shares * 5;

  return (
    <div style={{ backgroundColor: '#0A0A0A' }}>
      <Navbar onJoin={onEnterCompetition || (() => (window.location.href = '/'))} />

      {/* ── TOP COMPETITION BANNER ── */}
      <div
        className="relative overflow-hidden pt-24 pb-10 border-b border-edge/30"
        style={{ background: 'linear-gradient(180deg, #0D0D0D 0%, #0A0A0A 100%)' }}
      >
        <div className="max-w-read mx-auto px-6 relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="font-dm text-gold/80 text-[10px] tracking-[0.25em] uppercase">
              Lazzat-e-Alfaaz Story Competition
            </span>
          </div>
          <h2 className="font-playfair text-white text-2xl md:text-3xl mb-3" style={{ fontWeight: 400 }}>
            Every scar has a story.
          </h2>
          <p className="font-cormorant italic text-gold text-base mb-6">अपनी कहानी, अपनी आवाज़</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center p-5 rounded-xl border border-gold/15 bg-surface-alt/40 mb-6">
            <div>
              <p className="font-dm text-ink text-xs mb-1.5 font-semibold">Prizes & Recognition:</p>
              <ul className="space-y-1">
                {REWARDS.map((r) => (
                  <li key={r.rank} className="font-dm text-ink-muted text-[11px] flex items-center gap-1.5">
                    <span className="text-gold font-gulzar">{r.rank}</span>
                    <span>{r.prize}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={onEnterCompetition}
                className="w-full font-dm text-canvas bg-gold hover:bg-gold/90 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-150 hover:-translate-y-0.5"
                style={{ backgroundColor: '#C9A84C', color: '#0A0A0A' }}
              >
                Participate Now
              </button>
              <p className="font-dm text-ink-muted text-[10px] text-center">
                Submissions close August 15, 2025
              </p>
            </div>
          </div>
        </div>
      </div>

      <article className="max-w-read mx-auto px-6 pt-12 pb-20">
        <Link to="/leaderboard" className="font-dm text-gold text-sm inline-flex items-center gap-2 hover:opacity-80 mb-10">
          <ArrowLeft size={16} weight="regular" /> Back to all stories
        </Link>

        <div className="mb-8">
          <span
            className="font-dm text-gold text-[12px] px-4 py-1.5 rounded-full border inline-block mb-6"
            style={{ borderColor: '#C9A84C' }}
          >
            {story.topic}
          </span>
          <h1 className="font-playfair text-ink mb-4" style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 400, lineHeight: 1.15 }}>
            {story.topic}
          </h1>
          <p className="font-playfair text-gold text-xl mb-2" style={{ fontWeight: 500 }}>
            {story.writer_name}
          </p>
          <p className="font-dm text-ink-muted text-[13px]">
            {story.city}
            {story.instagram_handle ? ` · @${story.instagram_handle.replace('@', '')}` : ''} · {new Date(story.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>

        <div className="h-px bg-edge mb-10" />

        <div
          className="font-playfair text-ink whitespace-pre-wrap"
          style={{ fontSize: 18, lineHeight: 1.7, fontWeight: 400 }}
        >
          {story.story_text}
        </div>

        <div className="h-px bg-edge my-10" />

        {/* Share buttons */}
        <div className="flex flex-wrap gap-4 mb-10">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`Read "${story.topic}" by ${story.writer_name} on Lazzat-e-Alfaaz — ${window.location.href}`)}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 font-dm text-ink text-sm hover:text-gold transition-colors"
          >
            <WhatsappLogo size={20} weight="regular" className="text-[#6FA37A]" /> WhatsApp
          </a>
          <button onClick={copyLink} className="flex items-center gap-2 font-dm text-ink text-sm hover:text-gold transition-colors">
            <InstagramLogo size={20} weight="regular" className="text-gold" /> Instagram Stories
          </button>
          <button onClick={copyLink} className="flex items-center gap-2 font-dm text-ink text-sm hover:text-gold transition-colors">
            <LinkIcon size={20} weight="regular" className="text-gold" /> {copied ? 'Copied!' : 'Copy Link'}
          </button>
        </div>

        {/* Engagement counter */}
        <div className="flex items-center justify-between p-6 rounded-xl" style={{ backgroundColor: '#161616' }}>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Eye size={20} weight="regular" className="text-gold" />
              <span className="font-playfair text-gold text-xl">{story.views}</span>
              <span className="font-dm text-ink-muted text-[12px]">Views</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart size={20} weight={liked ? 'fill' : 'regular'} className="text-gold" />
              <span className="font-playfair text-gold text-xl">{story.likes}</span>
              <span className="font-dm text-ink-muted text-[12px]">Likes</span>
            </div>
            <div className="flex items-center gap-2">
              <ShareNetwork size={20} weight="regular" className="text-gold" />
              <span className="font-playfair text-gold text-xl">{story.shares}</span>
              <span className="font-dm text-ink-muted text-[12px]">Shares</span>
            </div>
          </div>
          <button
            onClick={toggleLike}
            className="flex items-center gap-2 font-dm text-sm px-5 py-2.5 rounded-lg border transition-all duration-150 hover:-translate-y-0.5"
            style={{
              borderColor: liked ? '#C9A84C' : '#2A2A2A',
              color: liked ? '#C9A84C' : '#F0EBE0',
              backgroundColor: liked ? 'rgba(201,168,76,0.1)' : 'transparent',
            }}
          >
            <Heart size={18} weight={liked ? 'fill' : 'regular'} className={liked ? 'text-gold' : 'text-ink-muted'} />
            {liked ? 'Liked' : 'Like this story'}
          </button>
        </div>

        <p className="font-dm text-ink-muted text-[12px] text-center mt-4">
          Engagement score: <span className="text-gold font-playfair text-base">{score}</span>
        </p>
      </article>

      <Footer />
    </div>
  );
}
