import { useEffect, useState } from 'react';
import { X, ArrowRight, Check, WarningCircle, Camera, PenNib, BookOpen, Microphone } from '@phosphor-icons/react';
import { supabase, TOPICS, makeSlug, countWords, type Story } from '../lib/supabase';
import SuccessScreen from './SuccessScreen';

const STORAGE_KEY = 'le_competition_form';
const EXPIRY_MS = 24 * 60 * 60 * 1000;

type FormData = {
  fullName: string;
  age: string;
  instagram: string;
  contact: string;
  city: string;
  yearsWriting: number;
  writingOrigin: string;
  openMic: boolean | null;
  publishedLink: string;
  language: string;
  performanceStyle: string;
  topic: string;
  storyText: string;
  aiConfirmed: boolean;
};

const EMPTY: FormData = {
  fullName: '',
  age: '',
  instagram: '',
  contact: '',
  city: '',
  yearsWriting: 0,
  writingOrigin: '',
  openMic: null,
  publishedLink: '',
  language: '',
  performanceStyle: '',
  topic: '',
  storyText: '',
  aiConfirmed: false,
};

const STEPS = [
  { hindi: 'परिचय', label: 'Who you are' },
  { hindi: 'सफर', label: 'Your writing journey' },
  { hindi: 'शैली', label: 'How you write' },
  { hindi: 'प्रस्तुति', label: 'Your story' },
];

function loadSaved(): FormData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const { data, ts } = JSON.parse(raw);
    if (Date.now() - ts > EXPIRY_MS) {
      localStorage.removeItem(STORAGE_KEY);
      return EMPTY;
    }
    return { ...EMPTY, ...data };
  } catch {
    return EMPTY;
  }
}

function save(data: FormData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ data, ts: Date.now() }));
}

export default function CompetitionModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(loadSaved);
  const [submitting, setSubmitting] = useState(false);
  const [submittedStory, setSubmittedStory] = useState<Story | null>(null);
  const [storyTab, setStoryTab] = useState<'type' | 'scan'>('type');
  const [ocrLoading, setOcrLoading] = useState(false);

  useEffect(() => {
    save(data);
  }, [data]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const update = (patch: Partial<FormData>) => setData((d) => ({ ...d, ...patch }));

  const canNext = () => {
    if (step === 0) return data.fullName && data.city;
    if (step === 1) return data.openMic !== null;
    if (step === 2) return data.language && data.performanceStyle;
    if (step === 3) return data.topic && data.storyText.trim().length > 0;
    return false;
  };

  const handleSubmit = async () => {
    if (!data.aiConfirmed) return;
    setSubmitting(true);
    const slug = makeSlug(data.fullName, data.topic);
    const wordCount = countWords(data.storyText);
    const payload = {
      slug,
      writer_name: data.fullName,
      age: data.age ? parseInt(data.age) : null,
      instagram_handle: data.instagram || null,
      contact_number: data.contact || null,
      city: data.city || null,
      years_writing: data.yearsWriting,
      writing_origin: data.writingOrigin || null,
      open_mic_experience: data.openMic === true,
      published_link: data.publishedLink || null,
      language: data.language,
      format: 'Short Story',
      performance_style: data.performanceStyle,
      topic: data.topic,
      story_text: data.storyText,
      word_count: wordCount,
      ai_confirmed: true,
    };
    const { data: row, error } = await supabase
      .from('stories')
      .insert(payload)
      .select()
      .maybeSingle();
    setSubmitting(false);
    if (error || !row) {
      alert('Submission failed. Please try again.');
      return;
    }
    localStorage.removeItem(STORAGE_KEY);
    setSubmittedStory(row as Story);
  };

  if (submittedStory) {
    return <SuccessScreen story={submittedStory} onClose={onClose} />;
  }

  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto paper-grain"
      style={{ backgroundColor: '#0D0D0D' }}
    >
      {/* Top bar */}
      <div className="sticky top-0 z-20 px-6 lg:px-10 py-5 flex items-center justify-between" style={{ backgroundColor: 'rgba(13,13,13,0.95)', borderBottom: '1px solid #2A2A2A' }}>
        <div className="flex items-center gap-6">
          {STEPS.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="flex items-center gap-3">
                <div
                  className="rounded-full transition-all duration-200"
                  style={{
                    width: i === step ? 14 : 10,
                    height: i === step ? 14 : 10,
                    backgroundColor: i <= step ? '#C9A84C' : 'transparent',
                    border: '1px solid #2A2A2A',
                    transform: i === step ? 'scale(1.2)' : 'scale(1)',
                  }}
                />
                {i < STEPS.length - 1 && <div className="w-6 h-px" style={{ backgroundColor: i < step ? '#C9A84C' : '#2A2A2A' }} />}
              </div>
              <div className="hidden md:block">
                <p className="font-gulzar text-ink text-base leading-none">{s.hindi}</p>
                <p className="font-dm text-ink-muted text-[11px] mt-0.5">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
        <button onClick={onClose} className="text-ink-muted hover:text-gold transition-colors p-2">
          <X size={24} weight="regular" />
        </button>
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-10 py-12">
        {/* Step 1 — Identity */}
        {step === 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="hidden lg:flex justify-center">
              <PenNib size={160} weight="regular" className="text-gold" style={{ opacity: 0.4 }} />
            </div>
            <div>
              <h2 className="font-playfair text-ink text-3xl mb-2" style={{ fontWeight: 400 }}>परिचय</h2>
              <p className="font-cormorant italic text-ink-muted text-base mb-10">Who you are</p>
              <div className="space-y-1">
                <FloatField label="Full Name" value={data.fullName} onChange={(v) => update({ fullName: v })} />
                <FloatField label="Age" value={data.age} onChange={(v) => update({ age: v })} type="number" />
                <FloatField label="Instagram Handle (@)" value={data.instagram} onChange={(v) => update({ instagram: v })} />
                <FloatField label="Contact Number" value={data.contact} onChange={(v) => update({ contact: v })} />
                <FloatField label="City" value={data.city} onChange={(v) => update({ city: v })} />
              </div>
            </div>
          </div>
        )}

        {/* Step 2 — Journey */}
        {step === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="hidden lg:flex justify-center">
              <BookOpen size={160} weight="regular" className="text-gold" style={{ opacity: 0.4 }} />
            </div>
            <div>
              <h2 className="font-playfair text-ink text-3xl mb-2" style={{ fontWeight: 400 }}>सफर</h2>
              <p className="font-cormorant italic text-ink-muted text-base mb-10">Your writing journey</p>

              <div className="mb-8">
                <div className="flex justify-between mb-3">
                  <p className="font-dm text-ink-muted text-sm">Years writing</p>
                  <p className="font-playfair text-gold text-lg">{data.yearsWriting}+ yrs</p>
                </div>
                <input
                  type="range"
                  min={0}
                  max={20}
                  value={data.yearsWriting}
                  onChange={(e) => update({ yearsWriting: parseInt(e.target.value) })}
                  className="gold-range"
                />
              </div>

              <div className="float-field mb-8">
                <textarea
                  rows={3}
                  placeholder=" "
                  value={data.writingOrigin}
                  onChange={(e) => update({ writingOrigin: e.target.value })}
                />
                <label>Tell us how you began writing...</label>
              </div>

              <div className="mb-8">
                <p className="font-dm text-ink-muted text-sm mb-3">Open mic experience</p>
                <div className="flex gap-3">
                  {[
                    { v: true, l: 'Yes' },
                    { v: false, l: 'No' },
                  ].map((o) => (
                    <button
                      key={o.l}
                      onClick={() => update({ openMic: o.v })}
                      className="font-dm text-sm px-6 py-2.5 rounded-full transition-all duration-150"
                      style={{
                        backgroundColor: data.openMic === o.v ? '#C9A84C' : 'transparent',
                        color: data.openMic === o.v ? '#0A0A0A' : '#6B6660',
                        border: '1px solid #2A2A2A',
                      }}
                    >
                      {o.l}
                    </button>
                  ))}
                </div>
              </div>

              <FloatField label="Published work link (optional)" value={data.publishedLink} onChange={(v) => update({ publishedLink: v })} />
            </div>
          </div>
        )}

        {/* Step 3 — Style */}
        {step === 2 && (
          <div className="max-w-2xl mx-auto">
            <h2 className="font-playfair text-ink text-3xl mb-2 text-center" style={{ fontWeight: 400 }}>शैली</h2>
            <p className="font-cormorant italic text-ink-muted text-base mb-10 text-center">How you write</p>

            <div className="mb-10">
              <p className="font-dm text-ink-muted text-sm mb-4">Language</p>
              <div className="flex flex-wrap gap-3">
                {['Hindi', 'English', 'Mixed'].map((l) => (
                  <button
                    key={l}
                    onClick={() => update({ language: l })}
                    className="font-dm text-sm px-6 py-2.5 rounded-full transition-all duration-150"
                    style={{
                      borderColor: data.language === l ? '#C9A84C' : '#2A2A2A',
                      color: data.language === l ? '#F0EBE0' : '#6B6660',
                      border: '1px solid',
                      backgroundColor: 'transparent',
                    }}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-10">
              <p className="font-dm text-ink-muted text-sm mb-4">Format</p>
              <div
                className="relative p-5 rounded-xl cursor-pointer transition-all duration-150"
                onClick={() => {}}
                style={{
                  border: '1px solid #C9A84C',
                  backgroundColor: 'rgba(201,168,76,0.05)',
                }}
              >
                <div className="flex items-center gap-3">
                  <BookOpen size={24} weight="regular" className="text-gold" />
                  <span className="font-playfair text-ink text-lg" style={{ fontWeight: 400 }}>Short Story</span>
                </div>
                <div className="absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: '#C9A84C' }}>
                  <Check size={14} weight="bold" className="text-[#0A0A0A]" />
                </div>
              </div>
            </div>

            <div>
              <p className="font-dm text-ink-muted text-sm mb-4">Performance style</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { v: 'write', l: 'I only write', icon: PenNib },
                  { v: 'record', l: 'I record videos', icon: Camera },
                  { v: 'perform', l: 'I perform live', icon: Microphone },
                ].map((o) => {
                  const Icon = o.icon;
                  const selected = data.performanceStyle === o.v;
                  return (
                    <button
                      key={o.v}
                      onClick={() => update({ performanceStyle: o.v })}
                      className="relative p-5 rounded-xl text-left transition-all duration-150"
                      style={{
                        border: `1px solid ${selected ? '#C9A84C' : '#2A2A2A'}`,
                        backgroundColor: selected ? 'rgba(201,168,76,0.05)' : '#161616',
                      }}
                    >
                      <Icon size={24} weight="regular" className="text-gold mb-3" />
                      <p className="font-dm text-ink text-sm">{o.l}</p>
                      {selected && (
                        <div className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: '#C9A84C' }}>
                          <Check size={12} weight="bold" className="text-[#0A0A0A]" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Step 4 — Story */}
        {step === 3 && (
          <div className="max-w-3xl mx-auto">
            <h2 className="font-playfair text-ink text-3xl mb-2" style={{ fontWeight: 400 }}>प्रस्तुति</h2>
            <p className="font-cormorant italic text-ink-muted text-base mb-10">Your story</p>

            <p className="font-dm text-ink-muted text-sm mb-4">Choose your topic</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
              {TOPICS.map((t) => {
                const selected = data.topic === t.title;
                return (
                  <button
                    key={t.title}
                    onClick={() => update({ topic: t.title })}
                    className="relative p-5 rounded-xl text-left transition-all duration-150"
                    style={{
                      border: `1px solid ${selected ? '#C9A84C' : '#2A2A2A'}`,
                      backgroundColor: selected ? 'rgba(201,168,76,0.05)' : '#161616',
                    }}
                  >
                    <p className="font-playfair text-ink text-lg mb-2" style={{ fontWeight: 400 }}>{t.title}</p>
                    <p className="font-dm text-ink-muted text-[13px]" style={{ lineHeight: 1.5 }}>{t.description}</p>
                    {selected && (
                      <div className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: '#C9A84C' }}>
                        <Check size={12} weight="bold" className="text-[#0A0A0A]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* AI Warning */}
            <div
              className="relative p-5 mb-10 rounded-lg flex items-start gap-3"
              style={{ backgroundColor: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.3)' }}
            >
              <WarningCircle size={24} weight="regular" className="text-gold flex-shrink-0 mt-0.5" />
              <p className="font-dm text-ink text-sm" style={{ lineHeight: 1.6 }}>
                This is your story. AI cannot feel what you felt. Do not submit AI-generated content. Detected AI submissions will be disqualified.
              </p>
            </div>

            {/* Story tabs */}
            <div className="flex gap-6 mb-4">
              {(['type', 'scan'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setStoryTab(t)}
                  className="font-dm text-sm pb-2 transition-colors"
                  style={{
                    color: storyTab === t ? '#C9A84C' : '#6B6660',
                    borderBottom: storyTab === t ? '1px solid #C9A84C' : '1px solid transparent',
                  }}
                >
                  {t === 'type' ? 'Type' : 'Scan Handwritten'}
                </button>
              ))}
            </div>

            {storyTab === 'type' && (
              <div>
                <textarea
                  rows={8}
                  value={data.storyText}
                  onChange={(e) => update({ storyText: e.target.value })}
                  placeholder="Begin your story..."
                  className="w-full bg-transparent border-b border-edge focus:border-gold outline-none px-1 py-3 font-dm text-ink text-base transition-colors"
                  style={{ resize: 'vertical', minHeight: '200px' }}
                />
                <p className="font-dm text-ink-muted text-[12px] text-right mt-2">
                  {countWords(data.storyText)} words · 300 minimum recommended
                </p>
              </div>
            )}

            {storyTab === 'scan' && (
              <div>
                <label
                  className="block w-full p-10 rounded-xl text-center cursor-pointer transition-all duration-150 hover:bg-gold/5"
                  style={{ border: '2px dashed #C9A84C' }}
                >
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      setOcrLoading(true);
                      setTimeout(() => {
                        update({ storyText: '[Scanned handwritten content would appear here after OCR processing. For this prototype, paste your story in the Type tab.]' });
                        setOcrLoading(false);
                        setStoryTab('type');
                      }, 1800);
                    }}
                  />
                  <Camera size={40} weight="regular" className="text-gold mx-auto mb-4" />
                  <p className="font-cormorant italic text-ink text-lg mb-2">Handwritten? We honor that.</p>
                  <p className="font-dm text-ink-muted text-sm">Drag or click to upload</p>
                </label>
                {ocrLoading && (
                  <p className="font-dm text-gold text-sm text-center mt-4 animate-pulse">Reading your handwriting...</p>
                )}
              </div>
            )}

            {/* Submission gate */}
            <div className="mt-12 p-6 rounded-xl" style={{ backgroundColor: '#161616' }}>
              <p className="font-dm text-ink text-sm mb-4">Recap</p>
              <div className="grid grid-cols-2 gap-3 mb-6 font-dm text-[13px]">
                <p className="text-ink-muted">Writer: <span className="text-ink">{data.fullName || '—'}</span></p>
                <p className="text-ink-muted">Topic: <span className="text-ink">{data.topic || '—'}</span></p>
                <p className="text-ink-muted">Words: <span className="text-ink">{countWords(data.storyText)}</span></p>
                <p className="text-ink-muted">Language: <span className="text-ink">{data.language || '—'}</span></p>
              </div>

              <label className="flex items-start gap-3 cursor-pointer mb-6">
                <button
                  type="button"
                  onClick={() => update({ aiConfirmed: !data.aiConfirmed })}
                  className="flex-shrink-0 w-6 h-6 rounded flex items-center justify-center transition-all duration-150"
                  style={{
                    border: `1px solid ${data.aiConfirmed ? '#C9A84C' : '#C9A84C'}`,
                    backgroundColor: data.aiConfirmed ? '#C9A84C' : 'transparent',
                  }}
                >
                  {data.aiConfirmed && <Check size={14} weight="bold" className="text-[#0A0A0A]" />}
                </button>
                <span className="font-dm text-ink text-sm" style={{ lineHeight: 1.6 }}>
                  This is my original writing. I confirm it is not AI-generated.
                </span>
              </label>

              <button
                onClick={handleSubmit}
                disabled={!data.aiConfirmed || submitting}
                className="font-dm text-ink px-7 py-3.5 rounded-lg border border-gold transition-all duration-150"
                style={{
                  opacity: !data.aiConfirmed || submitting ? 0.4 : 1,
                  cursor: !data.aiConfirmed || submitting ? 'not-allowed' : 'pointer',
                  fontWeight: 500,
                }}
              >
                {submitting ? 'Submitting...' : 'Submit My Story'}
              </button>
            </div>
          </div>
        )}

        {/* Bottom nav */}
        {step < 3 && (
          <div className="flex justify-between mt-12">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="font-dm text-ink-muted px-6 py-3 rounded-lg transition-all duration-150 disabled:opacity-30"
            >
              Back
            </button>
            <button
              onClick={() => canNext() && setStep((s) => Math.min(3, s + 1))}
              disabled={!canNext()}
              className="font-dm text-ink px-7 py-3 rounded-lg border border-gold hover:-translate-y-0.5 transition-all duration-150 disabled:opacity-40 disabled:hover:translate-y-0 flex items-center gap-2"
            >
              {step === 2 ? 'Preview & Submit' : 'Continue'}
              <ArrowRight size={16} weight="regular" />
            </button>
          </div>
        )}
        {step === 3 && (
          <div className="flex justify-between mt-12">
            <button
              onClick={() => setStep(2)}
              className="font-dm text-ink-muted px-6 py-3 rounded-lg transition-all duration-150"
            >
              Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function FloatField({
  label,
  value,
  onChange,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div className="float-field">
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder=" "
      />
      <label>{label}</label>
    </div>
  );
}
