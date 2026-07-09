/*
# Create increment_view RPC function

1. Functions
- `increment_view(story_id uuid)` — atomically increments the views counter on a story row. Returns void.
2. Security
- SECURITY DEFINER so the anon role can call it without needing UPDATE policy (though one exists).
- Granted to anon, authenticated.
*/

CREATE OR REPLACE FUNCTION public.increment_view(story_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE public.stories SET views = views + 1 WHERE id = increment_view.story_id;
END;
$$;

GRANT EXECUTE ON FUNCTION public.increment_view(uuid) TO anon, authenticated;
