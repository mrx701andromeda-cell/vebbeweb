-- =====================================================================
-- ORBIT MOBILITY — Database Schema (100% Rental Mobil · PostgreSQL/Supabase)
-- =====================================================================
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('mpv','suv','ev','sedan','city')),
  year INT NOT NULL,
  transmission TEXT NOT NULL,
  fuel TEXT NOT NULL,
  seats INT NOT NULL DEFAULT 5,
  daily_rate BIGINT NOT NULL,
  weekly_rate BIGINT NOT NULL,
  monthly_rate BIGINT NOT NULL,
  driver_addon_per_day BIGINT NOT NULL DEFAULT 250000,
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available','rented','maintenance','reserved')),
  published BOOLEAN NOT NULL DEFAULT TRUE,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INT NOT NULL DEFAULT 1,
  image_url TEXT NOT NULL,
  plate_masked TEXT,
  next_service_date DATE,
  tax_due_date DATE,
  description_id TEXT,
  description_en TEXT,
  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  vehicle_id UUID REFERENCES vehicles(id) ON DELETE RESTRICT,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,
  package_code TEXT NOT NULL DEFAULT 'harian',
  with_driver BOOLEAN NOT NULL DEFAULT FALSE,
  delivery_zone TEXT,
  pickup_address TEXT,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  promo_code TEXT,
  estimated_total BIGINT NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','active','completed','cancelled')),
  notes TEXT,
  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS seo_pages (
  page_path TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  keywords TEXT,
  canonical_url TEXT,
  og_image TEXT,
  robots TEXT DEFAULT 'index,follow',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  target TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Pencegahan double-booking otomatis di level database
CREATE OR REPLACE FUNCTION check_booking_overlap()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status IN ('confirmed', 'active') AND NEW.deleted_at IS NULL THEN
    IF EXISTS (
      SELECT 1 FROM bookings b
      WHERE b.vehicle_id = NEW.vehicle_id
        AND b.id <> COALESCE(NEW.id, gen_random_uuid())
        AND b.deleted_at IS NULL
        AND b.status IN ('confirmed', 'active')
        AND daterange(b.start_date, b.end_date, '[]') && daterange(NEW.start_date, NEW.end_date, '[]')
    ) THEN
      RAISE EXCEPTION 'Jadwal mobil bentrok dengan pesanan aktif/terkonfirmasi lain.';
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_check_booking_overlap ON bookings;
CREATE TRIGGER trg_check_booking_overlap
  BEFORE INSERT OR UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION check_booking_overlap();
