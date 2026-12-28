-- =====================================================================
-- PONDOK AKSARA — Database Schema (PostgreSQL / Supabase Ready)
-- Paket: Enterprise Professional | Rumah Kos
-- =====================================================================

CREATE TABLE IF NOT EXISTS room_types (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  size_sqm INT NOT NULL,
  bathroom TEXT NOT NULL,
  capacity INT NOT NULL DEFAULT 1,
  monthly_rate INT NOT NULL,
  quarterly_rate INT NOT NULL,
  yearly_rate INT NOT NULL,
  deposit INT NOT NULL,
  facilities JSONB DEFAULT '[]'::jsonb,
  description_id TEXT,
  description_en TEXT,
  image TEXT,
  featured BOOLEAN DEFAULT false,
  published BOOLEAN DEFAULT true,
  sort_order INT DEFAULT 1
);

CREATE TABLE IF NOT EXISTS rooms (
  id TEXT PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  floor INT NOT NULL CHECK (floor IN (1, 2, 3)),
  type_id TEXT REFERENCES room_types(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'vacant' CHECK (status IN ('vacant','occupied','booked','maintenance')),
  orientation TEXT,
  note TEXT,
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS tenants (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  room_code TEXT REFERENCES rooms(code) ON DELETE SET NULL,
  check_in_date DATE NOT NULL,
  due_date DATE NOT NULL,
  monthly_fee INT NOT NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active','checkout_soon','moved_out')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bookings (
  id TEXT PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  request_type TEXT NOT NULL CHECK (request_type IN ('survey','booking')),
  room_code TEXT REFERENCES rooms(code) ON DELETE SET NULL,
  type_id TEXT REFERENCES room_types(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,
  survey_date DATE,
  survey_slot TEXT,
  move_in_date DATE,
  period TEXT DEFAULT 'bulanan',
  estimated_total INT DEFAULT 0,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','confirmed','active','completed','cancelled')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS uniq_active_survey_slot
  ON bookings (room_code, survey_date, survey_slot)
  WHERE status IN ('pending','confirmed') AND request_type = 'survey';

CREATE TABLE IF NOT EXISTS payments (
  id TEXT PRIMARY KEY,
  tenant_id TEXT REFERENCES tenants(id) ON DELETE CASCADE,
  room_code TEXT NOT NULL,
  month_label TEXT NOT NULL,
  amount INT NOT NULL,
  method TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('paid','pending','overdue')),
  paid_date DATE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS complaints (
  id TEXT PRIMARY KEY,
  ticket_code TEXT UNIQUE NOT NULL,
  room_code TEXT NOT NULL,
  tenant_name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  priority TEXT DEFAULT 'sedang' CHECK (priority IN ('rendah','sedang','tinggi')),
  status TEXT DEFAULT 'open' CHECK (status IN ('open','in_progress','resolved')),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS seo_pages (
  path TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  keywords TEXT,
  robots TEXT DEFAULT 'index,follow',
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS admin_logs (
  id TEXT PRIMARY KEY,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  target TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);
