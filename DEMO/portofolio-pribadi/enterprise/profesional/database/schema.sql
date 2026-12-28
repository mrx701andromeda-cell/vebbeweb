-- ============================================================================
-- RENDRA AJI (Enterprise Professional — Portofolio Pribadi)
-- Skema Database PostgreSQL / Supabase
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS public.site_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  brand_name TEXT NOT NULL DEFAULT 'Rendra Aji',
  role_id TEXT,
  role_en TEXT,
  whatsapp TEXT NOT NULL,
  phone_display TEXT NOT NULL,
  email TEXT NOT NULL,
  location_label TEXT,
  availability_code TEXT DEFAULT 'open' CHECK (availability_code IN ('open', 'limited', 'booked')),
  availability_label_id TEXT,
  availability_label_en TEXT,
  cv_title TEXT,
  cv_url TEXT,
  announcement_active BOOLEAN DEFAULT TRUE,
  announcement_id TEXT,
  announcement_en TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.admin_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role = 'admin'),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  index_num TEXT NOT NULL,
  year TEXT NOT NULL,
  client TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('branding', 'digital', 'packaging', 'exhibition')),
  title_id TEXT NOT NULL,
  title_en TEXT NOT NULL,
  summary_id TEXT,
  summary_en TEXT,
  role_id TEXT,
  duration_label TEXT,
  status TEXT DEFAULT 'terbit' CHECK (status IN ('terbit', 'draft')),
  image_file TEXT NOT NULL,
  metric_id TEXT,
  challenge_id TEXT,
  approach_id TEXT,
  before_note_id TEXT,
  after_note_id TEXT,
  sort_order INTEGER DEFAULT 0,
  is_deleted BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.skills (
  id TEXT PRIMARY KEY,
  skill_group TEXT NOT NULL,
  name TEXT NOT NULL,
  proficiency INTEGER CHECK (proficiency BETWEEN 0 AND 100),
  tools TEXT
);

CREATE TABLE IF NOT EXISTS public.experiences (
  id TEXT PRIMARY KEY,
  period TEXT NOT NULL,
  role_title TEXT NOT NULL,
  organization TEXT NOT NULL,
  summary_id TEXT,
  summary_en TEXT,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  company TEXT,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  service_name TEXT,
  budget_range TEXT,
  status TEXT DEFAULT 'masuk' CHECK (status IN ('masuk', 'dibalas', 'diskusi', 'kerjasama')),
  notes TEXT,
  is_deleted BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.testimonials (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role_label TEXT,
  quote_id TEXT NOT NULL,
  quote_en TEXT
);

CREATE TABLE IF NOT EXISTS public.articles (
  id TEXT PRIMARY KEY,
  published_date DATE DEFAULT CURRENT_DATE,
  category TEXT NOT NULL,
  image_file TEXT,
  title_id TEXT NOT NULL,
  title_en TEXT,
  excerpt_id TEXT,
  body_id TEXT,
  is_published BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS public.activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  action_text TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_projects_cat_status ON public.projects (category, status) WHERE is_deleted = FALSE;
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON public.inquiries (status) WHERE is_deleted = FALSE;
