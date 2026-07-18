-- Run this in your Supabase SQL Editor to create the notify_signups table

CREATE TABLE notify_signups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  product TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (email, product)
);

-- Enable RLS; allow anonymous insert for signup form
ALTER TABLE notify_signups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous insert" ON notify_signups
  FOR INSERT TO anon WITH CHECK (true);

-- Used by GitHub Actions keep-alive workflow (runs a real DB query)
CREATE OR REPLACE FUNCTION public.keepalive()
RETURNS integer
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT 1;
$$;

GRANT EXECUTE ON FUNCTION public.keepalive() TO anon;
