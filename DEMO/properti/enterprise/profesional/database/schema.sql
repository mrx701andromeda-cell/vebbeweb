-- ============================================================================
-- TUMBUH ESTATE (Enterprise Professional — Properti)
-- Skema Database PostgreSQL / Supabase
-- Jalankan file ini pertama kali melalui Supabase SQL Editor.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Pengaturan Situs & Pengumuman
CREATE TABLE IF NOT EXISTS public.site_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  brand_name TEXT NOT NULL DEFAULT 'Tumbuh Estate',
  whatsapp TEXT NOT NULL,
  phone_display TEXT NOT NULL,
  email TEXT NOT NULL,
  address TEXT NOT NULL,
  hours_id TEXT,
  hours_en TEXT,
  announcement_active BOOLEAN DEFAULT TRUE,
  announcement_id TEXT,
  announcement_en TEXT,
  announcement_link TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Profil Peran Admin
CREATE TABLE IF NOT EXISTS public.admin_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'sales')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Inventori Unit Properti
CREATE TABLE IF NOT EXISTS public.properties (
  id TEXT PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  title_id TEXT NOT NULL,
  title_en TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('rumah', 'apartemen', 'tanah', 'komersial')),
  location TEXT NOT NULL,
  coords TEXT,
  price_idr BIGINT NOT NULL CHECK (price_idr >= 0),
  land_area_m2 NUMERIC(10, 2) DEFAULT 0,
  building_area_m2 NUMERIC(10, 2) DEFAULT 0,
  bedrooms INTEGER DEFAULT 0,
  bathrooms INTEGER DEFAULT 0,
  carport INTEGER DEFAULT 0,
  floors INTEGER DEFAULT 1,
  certificate TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'tersedia' CHECK (status IN ('tersedia', 'dipesan', 'terjual')),
  image_file TEXT NOT NULL,
  summary_id TEXT,
  summary_en TEXT,
  specs_id JSONB DEFAULT '[]'::jsonb,
  specs_en JSONB DEFAULT '[]'::jsonb,
  is_deleted BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Proyek & Kawasan
CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  name_id TEXT NOT NULL,
  name_en TEXT NOT NULL,
  phase_id TEXT NOT NULL,
  phase_en TEXT NOT NULL,
  area_label TEXT,
  units_label TEXT,
  progress_pct INTEGER DEFAULT 0 CHECK (progress_pct BETWEEN 0 AND 100),
  image_file TEXT,
  desc_id TEXT,
  desc_en TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. CRM Prospek & Jadwal Survei (dengan proteksi anti-bentrok)
CREATE TABLE IF NOT EXISTS public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  property_id TEXT REFERENCES public.properties(id) ON DELETE SET NULL,
  property_title TEXT,
  visit_date DATE,
  visit_time TIME,
  scheme TEXT,
  stage TEXT NOT NULL DEFAULT 'calon' CHECK (stage IN ('calon', 'survei', 'negosiasi', 'dipesan', 'terjual')),
  notes TEXT,
  is_deleted BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  -- Mencegah dua tamu menjadwalkan survei pada unit, tanggal, dan jam yang sama
  CONSTRAINT unique_property_survey_slot UNIQUE (property_id, visit_date, visit_time)
);

-- 6. Brosur PDF
CREATE TABLE IF NOT EXISTS public.brochures (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  size_label TEXT NOT NULL,
  file_url TEXT NOT NULL,
  updated_at DATE DEFAULT CURRENT_DATE
);

-- 7. Artikel Edukasi & SEO
CREATE TABLE IF NOT EXISTS public.articles (
  id TEXT PRIMARY KEY,
  published_date DATE NOT NULL DEFAULT CURRENT_DATE,
  category TEXT NOT NULL,
  image_file TEXT,
  title_id TEXT NOT NULL,
  title_en TEXT NOT NULL,
  excerpt_id TEXT,
  excerpt_en TEXT,
  body_id TEXT,
  body_en TEXT,
  is_published BOOLEAN DEFAULT TRUE
);

-- 8. FAQ & Legalitas
CREATE TABLE IF NOT EXISTS public.faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL DEFAULT 'umum',
  question_id TEXT NOT NULL,
  question_en TEXT NOT NULL,
  answer_id TEXT NOT NULL,
  answer_en TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0
);

-- 9. Log Aktivitas Admin
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  action_text TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indeks performa pencarian
CREATE INDEX IF NOT EXISTS idx_properties_type_status ON public.properties (type, status) WHERE is_deleted = FALSE;
CREATE INDEX IF NOT EXISTS idx_leads_stage ON public.leads (stage) WHERE is_deleted = FALSE;
CREATE INDEX IF NOT EXISTS idx_leads_visit_date ON public.leads (visit_date) WHERE visit_date IS NOT NULL;
