import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, MapPin, Trophy, BookOpen, Users } from '@phosphor-icons/react';
import { supabase, getClientId, type Story } from '../lib/supabase';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// ── Competition banner data (from CompetitionBanner section) ──────────────
const REWARDS = [
  { rank: '१', prize: '₹5,000 cash prize', note: 'Top winner' },
  { rank: '२', prize: 'Featured on Lazzat app', note: 'First 50 writers' },
  { rank: '३', prize: 'Printed anthology', note: 'Your name on the spine' },
];

// ── Mock stories for preview when Supabase returns empty ─────────────────
const MOCK: Story[] = [
  { id: '1', slug: 'priya-identity', writer_name: 'Priya Sharma', age: 22, instagram_handle: '@priya.writes', contact_number: null, city: 'Patna', years_writing: 3, writing_origin: null, open_mic_experience: true, published_link: null, language: 'Hindi', format: 'Short Story', performance_style: null, topic: 'Identity & Self', story_text: 'जब मैंने पहली बार अपना नाम लिखा — सिर्फ़ तीन अक्षर — तो लगा जैसे दुनिया ने मुझे पहचान लिया...', word_count: 340, ai_confirmed: true, views: 1240, likes: 89, shares: 12, community_pick: true, created_at: '2025-07-01T10:00:00Z' },
  { id: '2', slug: 'arjun-relationship', writer_name: 'Arjun Mehta', age: 28, instagram_handle: '@arjunm', contact_number: null, city: 'Chandigarh', years_writing: 5, writing_origin: null, open_mic_experience: false, published_link: null, language: 'English', format: 'Poetry', performance_style: null, topic: 'Human Relationships', story_text: 'She left in the monsoon. The rain stayed. I stayed. But the room felt like it had never heard laughter...', word_count: 280, ai_confirmed: true, views: 980, likes: 134, shares: 28, community_pick: false, created_at: '2025-07-02T08:30:00Z' },
  { id: '3', slug: 'zara-society', writer_name: 'Zara Ali', age: 25, instagram_handle: '@zarali.pen', contact_number: null, city: 'Hyderabad', years_writing: 4, writing_origin: null, open_mic_experience: true, published_link: null, language: 'Urdu', format: 'Nazm', performance_style: null, topic: 'Society & Culture', story_text: 'मुशायरे में उस रात, शायर ने वो लफ़्ज़ कहे जो सबने महसूस किए थे — पर किसी ने कभी ज़ुबान पर नहीं लाए...', word_count: 310, ai_confirmed: true, views: 2134, likes: 213, shares: 45, community_pick: true, created_at: '2025-07-03T14:00:00Z' },
  { id: '4', slug: 'rohan-mind', writer_name: 'Rohan Das', age: 30, instagram_handle: null, contact_number: null, city: 'Kolkata', years_writing: 7, writing_origin: null, open_mic_experience: true, published_link: null, language: 'Bengali', format: 'Short Story', performance_style: null, topic: 'Mind & Psychology', story_text: 'The mind is not a house. It is a city — with abandoned buildings, new construction, and roads that lead nowhere after midnight...', word_count: 450, ai_confirmed: true, views: 780, likes: 67, shares: 9, community_pick: false, created_at: '2025-07-04T09:00:00Z' },
  { id: '5', slug: 'kavya-life', writer_name: 'Kavya Singh', age: 24, instagram_handle: '@kavyawrites', contact_number: null, city: 'Delhi', years_writing: 2, writing_origin: null, open_mic_experience: false, published_link: null, language: 'Hindi', format: 'Short Story', performance_style: null, topic: 'Life Experiences', story_text: 'वो पल जब दादी ने कहा — बेटा, कुछ रो लो — तो पहली बार समझ आया कि ताकत कहाँ होती है...', word_count: 290, ai_confirmed: true, views: 1540, likes: 178, shares: 34, community_pick: false, created_at: '2025-07-05T11:00:00Z' },
  { id: '6', slug: 'neil-dreams', writer_name: 'Neil Bose', age: 27, instagram_handle: '@neilbose', contact_number: null, city: 'Kolkata', years_writing: 6, writing_origin: null, open_mic_experience: true, published_link: null, language: 'English', format: 'Essay', performance_style: null, topic: 'Dreams & Purpose', story_text: 'I stopped dreaming the night I got the job I always wanted. Ambition, I learned, is a ladder — and ladders have nowhere to sit...', word_count: 380, ai_confirmed: true, views: 890, likes: 92, shares: 18, community_pick: false, created_at: '2025-07-06T16:30:00Z' },
];

// ── Bento size classes ────────────────────────────────────────────────────
const BENTO_SIZES = [
  'md:col-span-2 md:row-span-2', // 0 — featured large
  'md:col-span-1',               // 1 — normal
  'md:col-span-1',               // 2 — normal
  'md:col-span-1 md:row-span-2', // 3 — tall
  'md:col-span-1',               // 4 — normal
  'md:col-span-1',               // 5 — normal
];

const TOPIC_COLORS: Record<string, string> = {
  'Identity & Self': '#8B7355',
  'Human Relationships': '#5F7B6B',
  'Society & Culture': '#6B5B7B',
  'Mind & Psychology': '#5B6B7B',
  'Life Experiences': '#7B5B5B',
  'Dreams & Purpose': '#6B7B5B',
};

function StoryCard({
  story,
  size,
  rank,
}: {
  story: Story & { score: number };
  size: string;
  rank: number;
}) {
  const [liked, setLiked] = useState(false);
  const [localLikes, setLocalLikes] = useState(story.likes);
  const featured = rank === 1;
  const topicColor = TOPIC_COLORS[story.topic] || '#7B6B5B';
  const excerpt = story.story_text.slice(0, featured ? 220 : 110) + (story.story_text.length > (featured ? 220 : 110) ? '…' : '');

  const handleLike = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const cid = getClientId();
    if (liked) {
      await supabase.from('story_likes').delete().eq('story_id', story.id).eq('liker_id', cid);
      setLiked(false);
      setLocalLikes((v) => Math.max(0, v - 1));
    } else {
      await supabase.from('story_likes').insert({ story_id: story.id, liker_id: cid });
      setLiked(true);
      setLocalLikes((v) => v + 1);
    }
  };

  return (
    <Link
      to={`/stories/${story.slug}`}
      className={`group relative flex flex-col overflow-hidden rounded-2xl transition-all duration-300 ${size}`}
      style={{
        backgroundColor: '#0f0f0f',
        border: '1px solid rgba(255,255,255,0.07)',
        minHeight: featured ? 400 : 220,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.borderColor = `${topicColor}55`;
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = `0 0 30px ${topicColor}18, 0 8px 24px rgba(0,0,0,0.5)`;
        (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-3px)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.07)';
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
        (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
      }}
    >
      {/* Ambient glow top */}
      <div
        className="absolute top-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: `linear-gradient(to bottom, ${topicColor}12, transparent)` }}
      />

      <div className="relative z-10 flex flex-col h-full p-6">
        {/* Top row */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Rank badge for top 3 */}
            {rank <= 3 && (
              <span
                className="font-dm text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-full"
                style={{ backgroundColor: topicColor + '22', color: topicColor, border: `1px solid ${topicColor}40` }}
              >
                #{rank}
              </span>
            )}
            {story.community_pick && (
              <span className="font-dm text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-full" style={{ backgroundColor: 'rgba(201,168,76,0.12)', color: '#C9A84C', border: '1px solid rgba(201,168,76,0.35)' }}>
                Community Pick ✦
              </span>
            )}
          </div>
          {/* Like button */}
          <button
            onClick={handleLike}
            className="flex items-center gap-1.5 font-dm text-[12px] transition-all duration-150 hover:scale-110 focus:outline-none"
            style={{ color: liked ? '#C9A84C' : 'rgba(240,235,224,0.35)' }}
            aria-label={liked ? 'Unlike story' : 'Like story'}
          >
            <Heart size={16} weight={liked ? 'fill' : 'regular'} />
            <span>{localLikes}</span>
          </button>
        </div>

        {/* Topic label */}
        <p className="font-dm text-[10px] tracking-[0.18em] uppercase mb-2" style={{ color: topicColor, opacity: 0.75 }}>
          {story.topic}
        </p>

        {/* Story excerpt */}
        <p
          className={`font-playfair text-ink leading-relaxed mb-4 flex-1 ${featured ? 'text-base md:text-lg' : 'text-sm'}`}
          style={{ fontWeight: 400, opacity: 0.88 }}
        >
          {excerpt}
        </p>

        {/* Divider */}
        <div className="h-px mb-4" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }} />

        {/* Author row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Avatar initial */}
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center font-playfair text-sm flex-shrink-0"
              style={{ backgroundColor: topicColor + '22', color: topicColor, border: `1px solid ${topicColor}40` }}
            >
              {story.writer_name.charAt(0)}
            </div>
            <div>
              <p className="font-dm text-ink text-[13px] font-medium leading-tight">{story.writer_name}</p>
              <p className="font-dm text-ink-muted text-[11px] flex items-center gap-1">
                <MapPin size={10} weight="fill" />
                {story.city || 'India'}
                {story.instagram_handle ? ` · ${story.instagram_handle}` : ''}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-ink-muted">
            <span className="flex items-center gap-1 font-dm text-[11px]">
              <Eye size={12} weight="regular" />
              {story.views}
            </span>
            <span
              className="font-dm text-[11px] group-hover:text-gold transition-colors duration-200"
              style={{ color: 'rgba(201,168,76,0.5)' }}
            >
              Read →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function LeaderboardPage({ onEnterCompetition }: { onEnterCompetition?: () => void }) {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  const FILTERS = ['All', 'Identity & Self', 'Human Relationships', 'Society & Culture', 'Mind & Psychology', 'Life Experiences', 'Dreams & Purpose'];

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from('stories')
        .select('*')
        .eq('approved', true)
        .order('created_at', { ascending: false });
      const result = (data as Story[]) || [];
      setStories(result.length > 0 ? result : MOCK);
      setLoading(false);
    };
    load();
    const t = setInterval(load, 30000);
    return () => clearInterval(t);
  }, []);

  const scored = stories
    .filter((s) => filter === 'All' || s.topic === filter)
    .map((s) => ({ ...s, score: s.views + s.likes * 3 + s.shares * 5 }))
    .sort((a, b) => b.score - a.score);

  return (
    <div style={{ backgroundColor: '#0A0A0A' }}>
      <Navbar onJoin={onEnterCompetition || (() => (window.location.href = '/'))} />

      {/* ── COMPETITION BANNER ─────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden pt-24 pb-12"
        style={{ background: 'linear-gradient(180deg, #0D0D0D 0%, #0A0A0A 100%)' }}
      >
        {/* Subtle bg watermark */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none font-gulzar"
          style={{ fontSize: 'clamp(100px, 18vw, 200px)', color: '#F0EBE0', opacity: 0.03, lineHeight: 1 }}
        >
          लिखो
        </div>

        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 relative z-10">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-gold/60" />
            <span className="font-dm text-gold/70 text-[11px] tracking-[0.3em] uppercase">
              Story Writing Competition 2025
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <h1
                className="font-playfair text-white mb-4 leading-[1.1]"
                style={{ fontSize: 'clamp(28px, 4.5vw, 48px)', fontWeight: 400 }}
              >
                Every scar has a story.<br />
                <span className="text-gold">Write yours before it fades.</span>
              </h1>
              <p className="font-cormorant italic text-gold text-lg md:text-xl mb-3">
                Write what only you have lived.
              </p>
              <p className="font-gulzar text-ink/80 text-base mb-5">अपनी कहानी, अपनी आवाज़</p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
                <button
                  onClick={onEnterCompetition}
                  className="w-full sm:w-auto font-dm text-[#0A0A0A] bg-gold hover:bg-gold/90 px-6 py-2.5 rounded-lg transition-all duration-150 font-semibold text-sm hover:-translate-y-0.5"
                >
                  Submit Your Story
                </button>
                <p className="font-dm text-ink-muted text-xs">
                  Deadline: August 15, 2025
                </p>
              </div>
            </div>

            {/* Reward cards */}
            <div className="grid grid-cols-3 gap-3">
              {REWARDS.map((r) => (
                <div
                  key={r.rank}
                  className="p-4 rounded-xl flex flex-col items-start"
                  style={{
                    backgroundColor: '#111111',
                    border: '1px solid rgba(201,168,76,0.15)',
                  }}
                >
                  <span className="font-gulzar text-gold text-2xl mb-2 leading-none">{r.rank}</span>
                  <p className="font-playfair text-ink text-sm mb-1 leading-snug">{r.prize}</p>
                  <p className="font-cormorant italic text-ink-muted text-xs">{r.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats strip */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 py-5 border-t border-b border-edge/40">
            {[
              { icon: <BookOpen size={16} />, text: `${scored.length} Competition Entries` },
              { icon: <Users size={16} />, text: '4,200+ Community Members' },
              { icon: <Trophy size={16} />, text: '₹5,000 Prize Pool' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 font-dm text-ink-muted text-sm">
                <span className="text-gold">{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── STORY GRID ──────────────────────────────────────────────────── */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-16">
        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="font-dm text-[11px] tracking-widest uppercase px-4 py-2 transition-all duration-150"
              style={{
                borderColor: filter === f ? '#C9A84C' : 'rgba(255,255,255,0.1)',
                color: filter === f ? '#F0EBE0' : '#6B6660',
                backgroundColor: filter === f ? 'rgba(201,168,76,0.08)' : 'transparent',
                border: `1px solid ${filter === f ? '#C9A84C' : 'rgba(255,255,255,0.1)'}`,
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-32">
            <p className="font-cormorant italic text-ink-muted text-xl">Loading stories…</p>
          </div>
        ) : scored.length === 0 ? (
          <div className="text-center py-32">
            <p className="font-playfair text-ink text-2xl mb-4">No stories yet.</p>
            <p className="font-dm text-ink-muted text-sm mb-8">Be the first to share your truth.</p>
            <Link to="/" className="font-dm text-gold text-sm underline hover:opacity-80">
              Enter the competition
            </Link>
          </div>
        ) : (
          /* Bento grid */
          <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-4">
            {scored.map((s, i) => (
              <StoryCard
                key={s.id}
                story={s}
                size={BENTO_SIZES[i % BENTO_SIZES.length]}
                rank={i + 1}
              />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
