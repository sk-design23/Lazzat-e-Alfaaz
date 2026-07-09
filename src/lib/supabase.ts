import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(url, anonKey, {
  auth: { persistSession: false },
});

export type Story = {
  id: string;
  slug: string;
  writer_name: string;
  age: number | null;
  instagram_handle: string | null;
  contact_number: string | null;
  city: string | null;
  years_writing: number | null;
  writing_origin: string | null;
  open_mic_experience: boolean;
  published_link: string | null;
  language: string;
  format: string;
  performance_style: string | null;
  topic: string;
  story_text: string;
  word_count: number;
  ai_confirmed: boolean;
  views: number;
  likes: number;
  shares: number;
  community_pick: boolean;
  approved: boolean;
  created_at: string;
};

export const TOPICS = [
  {
    title: 'Identity & Self',
    description:
      'Discover who you are through stories of growth, doubt, and transformation.',
  },
  {
    title: 'Human Relationships',
    description:
      'Explore the people, emotions, and connections that shape our lives.',
  },
  {
    title: 'Society & Culture',
    description:
      'Reflect on the world around us, its values, challenges, and change.',
  },
  {
    title: 'Mind & Psychology',
    description:
      'Write about thoughts, emotions, memories, and the human mind.',
  },
  {
    title: 'Life Experiences',
    description:
      'Share defining moments that taught, challenged, or transformed you.',
  },
  {
    title: 'Dreams & Purpose',
    description:
      'Explore ambition, meaning, hope, and the journey toward fulfillment.',
  },
];

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function makeSlug(writerName: string, topic: string): string {
  return `${slugify(writerName)}-${slugify(topic)}`;
}

export function getClientId(): string {
  const KEY = 'le_client_id';
  let id = localStorage.getItem(KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(KEY, id);
  }
  return id;
}

export function countWords(text: string): number {
  const t = text.trim();
  if (!t) return 0;
  return t.split(/\s+/).length;
}
