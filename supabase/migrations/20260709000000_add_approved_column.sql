-- Add approved column to stories table to support admin moderation
ALTER TABLE public.stories 
ADD COLUMN IF NOT EXISTS approved boolean NOT NULL DEFAULT false;

-- Re-create the policy to only allow select of approved stories for anon users,
-- but let's check what policy we want. The prompt says: "without the admin approval, it will not go live on landing page."
-- So anon SELECT should only see approved stories!
-- Let's drop the old SELECT policy and create one that filters by approved = true.
DROP POLICY IF EXISTS "anon_select_stories" ON public.stories;
CREATE POLICY "anon_select_stories" ON public.stories FOR SELECT
  TO anon, authenticated USING (approved = true);
