-- Kaluna Hideaway — Supabase PostgreSQL Schema
-- Paket: Enterprise Professional | Hotel & Akomodasi

CREATE TABLE IF NOT EXISTS rooms (
  id text PRIMARY KEY,
  slug text UNIQUE NOT NULL,
  name_id text NOT NULL,
  name_en text NOT NULL,
  category text NOT NULL CHECK (category IN ('suite','villa','pavilion')),
  size_sqm integer NOT NULL,
  adults integer NOT NULL DEFAULT 2,
  children integer NOT NULL DEFAULT 1,
  bed_id text,
  bed_en text,
  view_id text,
  view_en text,
  inventory integer NOT NULL DEFAULT 1,
  price_normal integer NOT NULL,
  price_weekend integer NOT NULL,
  price_peak integer NOT NULL,
  status text NOT NULL DEFAULT 'published' CHECK (status IN ('published','draft','scheduled')),
  sort_order integer NOT NULL DEFAULT 1,
  deleted_at timestamptz
);

CREATE TABLE IF NOT EXISTS reservations (
  id text PRIMARY KEY,
  code text UNIQUE NOT NULL,
  room_id text REFERENCES rooms(id) ON DELETE RESTRICT,
  check_in date NOT NULL,
  check_out date NOT NULL CHECK (check_out > check_in),
  adults integer NOT NULL DEFAULT 2,
  children integer NOT NULL DEFAULT 0,
  guest_name text NOT NULL,
  guest_email text NOT NULL,
  guest_phone text NOT NULL,
  special_request text,
  estimated_total integer NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','checkin','checkout','cancelled')),
  admin_notes text DEFAULT '',
  is_new boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS blocked_dates (
  id text PRIMARY KEY,
  room_id text NOT NULL,
  start_date date NOT NULL,
  end_date date NOT NULL CHECK (end_date >= start_date),
  reason text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS seo_pages (
  route text PRIMARY KEY,
  meta_title_id text NOT NULL,
  meta_title_en text NOT NULL,
  meta_description_id text NOT NULL,
  meta_description_en text NOT NULL,
  focus_keyword text,
  schema_type text NOT NULL
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id bigserial PRIMARY KEY,
  actor text NOT NULL,
  action text NOT NULL,
  detail text,
  created_at timestamptz NOT NULL DEFAULT now()
);
