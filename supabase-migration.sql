-- Run this in your Supabase SQL Editor to create the notify_signups table

CREATE TABLE notify_signups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS; allow anonymous insert for signup form
ALTER TABLE notify_signups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous insert" ON notify_signups
  FOR INSERT TO anon WITH CHECK (true);
