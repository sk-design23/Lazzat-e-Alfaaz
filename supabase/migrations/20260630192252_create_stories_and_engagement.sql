/*
# Create stories table and engagement tracking

1. New Tables
- `stories` — competition submissions. Each row is one writer's story.
  - id (uuid, primary key)
  - slug (text, unique) — used in /stories/[slug] route
  - writer_name (text, not null)
  - age (int)
  - instagram_handle (text)
  - contact_number (text)
  - city (text)
  - years_writing (int)
  - writing_origin (text) — how they began writing
  - open_mic_experience (boolean)
  - published_link (text)
  - language (text) — Hindi / English / Mixed
  - format (text) — Short Story
  - performance_style (text) — write / record / perform
  - topic (text) — selected topic title
  - story_text (text, not null) — the story body
  - word_count (int)
  - ai_confirmed (boolean, not null) — writer confirmed not AI-generated
  - views (int, default 0)
  - likes (int, default 0)
  - shares (int, default 0)
  - community_pick (boolean, default false)
  - created_at (timestamptz, default now())
- `story_likes` — dedup likes by writer slug + a client-side id stored in localStorage
  - id (uuid, primary key)
  - story_id (uuid, references stories)
  - liker_id (text) — anonymous client id
  - created_at (timestamptz, default now())
  - unique on (story_id, liker_id)

2. Security
- Enable RLS on both tables.
- This is a no-auth public competition app: anon + authenticated can read all stories and insert new ones.
- Likes: anon can insert their own like (one per liker_id per story) and read all.
- Updates to views/likes/shares counters allowed for anon (increment via RPC-style update).
*/

CREATE TABLE IF NOT EXISTS stories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  writer_name text NOT NULL,
  age int,
  instagram_handle text,
  contact_number text,
  city text,
  years_writing int,
  writing_origin text,
  open_mic_experience boolean DEFAULT false,
  published_link text,
  language text,
  format text DEFAULT 'Short Story',
  performance_style text,
  topic text,
  story_text text NOT NULL,
  word_count int DEFAULT 0,
  ai_confirmed boolean NOT NULL DEFAULT false,
  views int NOT NULL DEFAULT 0,
  likes int NOT NULL DEFAULT 0,
  shares int NOT NULL DEFAULT 0,
  community_pick boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE stories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_stories" ON stories;
CREATE POLICY "anon_select_stories" ON stories FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_stories" ON stories;
CREATE POLICY "anon_insert_stories" ON stories FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_stories" ON stories;
CREATE POLICY "anon_update_stories" ON stories FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS story_likes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  story_id uuid NOT NULL REFERENCES stories(id) ON DELETE CASCADE,
  liker_id text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (story_id, liker_id)
);

ALTER TABLE story_likes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_likes" ON story_likes;
CREATE POLICY "anon_select_likes" ON story_likes FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_likes" ON story_likes;
CREATE POLICY "anon_insert_likes" ON story_likes FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_likes" ON story_likes;
CREATE POLICY "anon_delete_likes" ON story_likes FOR DELETE
  TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_stories_slug ON stories(slug);
CREATE INDEX IF NOT EXISTS idx_stories_created_at ON stories(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_story_likes_story_id ON story_likes(story_id);
