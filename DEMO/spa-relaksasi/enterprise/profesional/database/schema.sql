-- Sela Wellness — PostgreSQL / Supabase Schema
-- Termasuk pencegahan bentrok jadwal terapis (btree_gist exclusion constraint)
-- dan RPC lookup_booking_status() untuk cek kode booking publik tanpa ekspos data sensitif.

CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TABLE IF NOT EXISTS treatments (
  id text PRIMARY KEY,
  code text NOT NULL UNIQUE,
  name text NOT NULL,
  category text NOT NULL,
  duration_min integer NOT NULL CHECK (duration_min > 0),
  price_idr integer NOT NULL CHECK (price_idr >= 0),
  description text,
  image_path text,
  goal text,
  intensity text,
  active boolean NOT NULL DEFAULT true,
  deleted_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS therapists (
  id text PRIMARY KEY,
  name text NOT NULL,
  role text NOT NULL,
  specialty text,
  location text NOT NULL,
  shift_label text NOT NULL,
  active boolean NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS vouchers (
  code text PRIMARY KEY,
  title text NOT NULL,
  discount_type text NOT NULL CHECK (discount_type IN ('percent', 'fixed')),
  discount_value integer NOT NULL CHECK (discount_value > 0),
  min_spend_idr integer NOT NULL DEFAULT 0,
  quota integer NOT NULL DEFAULT 50,
  used_count integer NOT NULL DEFAULT 0,
  valid_until date NOT NULL,
  active boolean NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS bookings (
  code text PRIMARY KEY,
  guest_name text NOT NULL,
  guest_phone text NOT NULL,
  treatment_id text NOT NULL REFERENCES treatments(id),
  therapist_id text NOT NULL REFERENCES therapists(id),
  booking_date date NOT NULL,
  start_time time NOT NULL,
  duration_min integer NOT NULL CHECK (duration_min > 0),
  booking_range tsrange GENERATED ALWAYS AS (
    tsrange((booking_date + start_time), (booking_date + start_time) + make_interval(mins => duration_min), '[)')
  ) STORED,
  voucher_code text REFERENCES vouchers(code),
  total_idr integer NOT NULL CHECK (total_idr >= 0),
  status text NOT NULL DEFAULT 'Booking' CHECK (status IN ('Booking', 'Konfirmasi', 'Treatment', 'Selesai', 'Batal')),
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT no_therapist_double_booking
    EXCLUDE USING gist (therapist_id WITH =, booking_range WITH &&)
    WHERE (status IN ('Booking', 'Konfirmasi', 'Treatment'))
);

CREATE OR REPLACE FUNCTION lookup_booking_status(p_code text)
RETURNS TABLE (
  code text,
  treatment_id text,
  booking_date date,
  start_time time,
  duration_min integer,
  status text,
  total_idr integer
)
LANGUAGE sql
SECURITY DEFINER
AS $$
  SELECT b.code, b.treatment_id, b.booking_date, b.start_time, b.duration_min, b.status, b.total_idr
  FROM bookings b
  WHERE upper(b.code) = upper(trim(p_code))
  LIMIT 1;
$$;
