-- ==============================================================================
-- Portfolio Database Schema & Migrations
-- Target: Supabase / PostgreSQL
-- ==============================================================================

-- 1. Ensure projects table has upcoming project metadata
ALTER TABLE IF EXISTS public.projects 
  ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'completed',
  ADD COLUMN IF NOT EXISTS target_date VARCHAR(50),
  ADD COLUMN IF NOT EXISTS architecture_preview TEXT;

-- 2. Create Interviewer & Peer Public Feedback Table
CREATE TABLE IF NOT EXISTS public.project_feedback (
  id BIGSERIAL PRIMARY KEY,
  project_slug VARCHAR(255) NOT NULL,
  author_name VARCHAR(120) NOT NULL,
  author_role VARCHAR(160) NOT NULL,
  feedback_type VARCHAR(60) DEFAULT 'General Feedback',
  content TEXT NOT NULL,
  is_approved BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for speedy retrieval on project case study pages
CREATE INDEX IF NOT EXISTS idx_project_feedback_slug_created 
  ON public.project_feedback (project_slug, created_at DESC);

-- Enable Row Level Security (RLS) if on Supabase
ALTER TABLE public.project_feedback ENABLE ROW LEVEL SECURITY;

-- Allow public read access to approved feedback
CREATE POLICY IF NOT EXISTS "Allow public read access to approved feedback" 
  ON public.project_feedback 
  FOR SELECT 
  USING (is_approved = TRUE);

-- Allow public inserts for feedback submission
CREATE POLICY IF NOT EXISTS "Allow public insert to feedback" 
  ON public.project_feedback 
  FOR INSERT 
  WITH CHECK (true);
