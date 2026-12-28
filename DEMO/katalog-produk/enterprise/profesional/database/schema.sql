-- =====================================================================
-- RUPA PILIHAN — SUPABASE POSTGRESQL SCHEMA (KATALOG PRODUK D117)
-- Jalankan di SQL Editor Supabase sebelum kebijakan policies.sql.
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  collection_no TEXT NOT NULL,
  name_id TEXT NOT NULL,
  name_en TEXT NOT NULL,
  desc_id TEXT,
  desc_en TEXT,
  image_path TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_no TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  sku TEXT UNIQUE NOT NULL,
  category_id TEXT REFERENCES categories(id) ON DELETE SET NULL,
  name_id TEXT NOT NULL,
  name_en TEXT NOT NULL,
  short_id TEXT,
  short_en TEXT,
  desc_id TEXT,
  desc_en TEXT,
  price NUMERIC(12,0) NOT NULL CHECK (price >= 0),
  compare_price NUMERIC(12,0),
  stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
  low_stock_threshold INT NOT NULL DEFAULT 5,
  featured BOOLEAN DEFAULT false,
  status TEXT NOT NULL DEFAULT 'terbit' CHECK (status IN ('draft','terbit','jadwal','sampah')),
  published_at TIMESTAMPTZ DEFAULT now(),
  material_id TEXT,
  material_en TEXT,
  dimensions TEXT,
  weight TEXT,
  care_id TEXT,
  care_en TEXT,
  images JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  sku TEXT UNIQUE NOT NULL,
  color_hex TEXT,
  price_delta NUMERIC(12,0) DEFAULT 0,
  stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0)
);

CREATE TABLE IF NOT EXISTS promos (
  code TEXT PRIMARY KEY,
  title_id TEXT NOT NULL,
  title_en TEXT NOT NULL,
  discount_type TEXT NOT NULL CHECK (discount_type IN ('percent','fixed')),
  discount_value NUMERIC(12,2) NOT NULL CHECK (discount_value > 0),
  min_subtotal NUMERIC(12,0) DEFAULT 0,
  starts_at TIMESTAMPTZ,
  ends_at TIMESTAMPTZ,
  active BOOLEAN DEFAULT true
);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_code TEXT UNIQUE NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT,
  shipping_city TEXT NOT NULL,
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  subtotal NUMERIC(12,0) NOT NULL,
  discount NUMERIC(12,0) DEFAULT 0,
  total NUMERIC(12,0) NOT NULL,
  promo_code TEXT REFERENCES promos(code) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'Pesanan'
    CHECK (status IN ('Pesanan','Konfirmasi','Dikemas','Dikirim','Selesai','Dibatalkan')),
  courier TEXT,
  tracking_number TEXT,
  admin_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS activity_logs (
  id BIGSERIAL PRIMARY KEY,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Fungsi aman untuk cek status resi publik (hanya mengembalikan status & resi, tanpa data pribadi lengkap)
CREATE OR REPLACE FUNCTION lookup_order_status(p_code TEXT)
RETURNS TABLE(order_code TEXT, status TEXT, courier TEXT, tracking_number TEXT, total NUMERIC)
LANGUAGE sql SECURITY DEFINER AS $$
  SELECT o.order_code, o.status, o.courier, o.tracking_number, o.total
  FROM orders o
  WHERE upper(o.order_code) = upper(trim(p_code))
  LIMIT 1;
$$;
