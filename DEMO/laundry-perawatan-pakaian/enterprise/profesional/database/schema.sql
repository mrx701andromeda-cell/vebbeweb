-- =====================================================================
-- CUCI CERITA — Database Schema (PostgreSQL / Supabase Ready)
-- Paket: Enterprise Professional | Laundry & Perawatan Pakaian
-- =====================================================================

CREATE TABLE IF NOT EXISTS services (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL, -- kiloan | satuan | dryclean | sepatu-tas | express
  unit TEXT NOT NULL,     -- kg | pcs | pasang
  price INT NOT NULL,
  min_qty NUMERIC(6,2) DEFAULT 1,
  eta_hours INT NOT NULL,
  desc_id TEXT,
  desc_en TEXT,
  image TEXT,
  featured BOOLEAN DEFAULT false,
  published BOOLEAN DEFAULT true
);

CREATE TABLE IF NOT EXISTS couriers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  zone TEXT NOT NULL,
  vehicle TEXT DEFAULT 'Armada Listrik',
  active BOOLEAN DEFAULT true
);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  service_id TEXT REFERENCES services(id) ON DELETE SET NULL,
  service_name TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  address TEXT NOT NULL,
  pickup_date DATE NOT NULL,
  pickup_slot TEXT NOT NULL,
  courier_name TEXT,
  est_qty NUMERIC(6,2) DEFAULT 3,
  actual_qty NUMERIC(6,2),
  est_total INT NOT NULL,
  final_total INT,
  is_express BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'order' CHECK (status IN ('order','dijemput','dicuci','disetrika','siap','diantar','selesai')),
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending','paid')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS uniq_courier_slot
  ON orders (courier_name, pickup_date, pickup_slot)
  WHERE status IN ('order','dijemput') AND courier_name IS NOT NULL;

CREATE TABLE IF NOT EXISTS subscriptions (
  id TEXT PRIMARY KEY,
  plan_name TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  quota_kg INT NOT NULL,
  used_kg NUMERIC(6,2) DEFAULT 0,
  monthly_fee INT NOT NULL,
  renewal_date DATE NOT NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active','paused','ended'))
);

CREATE TABLE IF NOT EXISTS promos (
  code TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  discount_percent INT DEFAULT 0,
  min_order INT DEFAULT 0,
  valid_until DATE,
  active BOOLEAN DEFAULT true
);

CREATE TABLE IF NOT EXISTS seo_pages (
  path TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  keywords TEXT,
  robots TEXT DEFAULT 'index,follow'
);
