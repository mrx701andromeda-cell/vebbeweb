-- NUSA LANGKAH — Skema Database PostgreSQL (Supabase Ready)
-- Paket: Enterprise Professional | Kategori: Travel & Wisata

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS site_settings (
  id INTEGER PRIMARY KEY DEFAULT 1,
  brand_name TEXT NOT NULL DEFAULT 'Nusa Langkah',
  whatsapp TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  address TEXT NOT NULL,
  announcement_active BOOLEAN DEFAULT TRUE,
  announcement_id TEXT,
  announcement_en TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT single_settings_row CHECK (id = 1)
);

CREATE TABLE IF NOT EXISTS destinations (
  id TEXT PRIMARY KEY,
  name_id TEXT NOT NULL,
  name_en TEXT NOT NULL,
  region_id TEXT NOT NULL,
  region_en TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('bahari','pegunungan','budaya')),
  coords TEXT,
  best_season_id TEXT,
  best_season_en TEXT,
  image_file TEXT,
  summary_id TEXT,
  summary_en TEXT,
  published BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS packages (
  id TEXT PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  destination_id TEXT REFERENCES destinations(id) ON DELETE SET NULL,
  title_id TEXT NOT NULL,
  title_en TEXT NOT NULL,
  duration_days INTEGER NOT NULL CHECK (duration_days > 0),
  price_per_pax BIGINT NOT NULL CHECK (price_per_pax >= 0),
  min_pax INTEGER DEFAULT 2,
  max_pax INTEGER DEFAULT 12,
  summary_id TEXT,
  summary_en TEXT,
  image_file TEXT,
  status TEXT DEFAULT 'published' CHECK (status IN ('draft','published','scheduled')),
  publish_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS package_itineraries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  package_id TEXT NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL,
  coords TEXT,
  title_id TEXT NOT NULL,
  title_en TEXT NOT NULL,
  desc_id TEXT,
  desc_en TEXT,
  stay_id TEXT,
  meals_id TEXT,
  UNIQUE (package_id, day_number)
);

CREATE TABLE IF NOT EXISTS departures (
  id TEXT PRIMARY KEY,
  package_id TEXT NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
  departure_date DATE NOT NULL,
  quota_total INTEGER NOT NULL CHECK (quota_total > 0),
  quota_left INTEGER NOT NULL CHECK (quota_left >= 0),
  -- Pencegahan jadwal ganda untuk paket dan tanggal yang sama
  UNIQUE (package_id, departure_date)
);

CREATE TABLE IF NOT EXISTS pickup_points (
  id TEXT PRIMARY KEY,
  city_id TEXT NOT NULL,
  city_en TEXT NOT NULL,
  region_id TEXT NOT NULL,
  coords TEXT,
  hours_id TEXT,
  maps_url TEXT
);

CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_code TEXT UNIQUE NOT NULL,
  package_id TEXT REFERENCES packages(id) ON DELETE SET NULL,
  pickup_id TEXT REFERENCES pickup_points(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  departure_date DATE NOT NULL,
  pax INTEGER NOT NULL CHECK (pax > 0),
  estimated_total BIGINT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pemesanan' CHECK (status IN ('pemesanan','dikonfirmasi','berangkat','selesai','batal')),
  notes TEXT,
  admin_notes TEXT,
  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  -- Pencegahan duplikasi pemesanan identik
  UNIQUE (package_id, departure_date, customer_phone)
);

CREATE TABLE IF NOT EXISTS testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  origin TEXT,
  trip TEXT,
  rating INTEGER DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  quote_id TEXT NOT NULL,
  quote_en TEXT,
  is_sample BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL,
  question_id TEXT NOT NULL,
  question_en TEXT,
  answer_id TEXT NOT NULL,
  answer_en TEXT,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_email TEXT,
  action_text TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
