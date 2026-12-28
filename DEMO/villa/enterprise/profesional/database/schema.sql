-- ============================================================================
-- RUMAH EMBUN (Villa) — Skema Database PostgreSQL / Supabase
-- Mencakup pencegahan jadwal ganda (no overlapping active stays per unit)
-- ============================================================================

create extension if not exists btree_gist;

create table if not exists public.villa_units (
  id text primary key,
  slug text unique not null,
  name_id text not null,
  name_en text not null,
  category text not null check (category in ('pasangan', 'keluarga')),
  bedrooms int not null default 1,
  bathrooms int not null default 1,
  max_guests int not null default 2,
  area_sqm int not null default 120,
  base_rate bigint not null,
  min_nights int not null default 1,
  status text not null default 'published' check (status in ('draft', 'published')),
  image_url text,
  updated_at timestamptz not null default now()
);

create table if not exists public.seasonal_rates (
  id text primary key,
  name_id text not null,
  name_en text not null,
  months_label text not null,
  multiplier numeric(4,2) not null default 1.00,
  min_nights int not null default 1
);

create table if not exists public.addon_services (
  id text primary key,
  name_id text not null,
  name_en text not null,
  unit_label_id text not null,
  price bigint not null,
  is_active boolean not null default true
);

create table if not exists public.reservations (
  id text primary key,
  unit_id text not null references public.villa_units(id) on delete restrict,
  guest_name text not null,
  guest_email text not null,
  guest_phone text not null,
  check_in date not null,
  check_out date not null,
  guests int not null check (guests >= 1),
  addons jsonb not null default '[]'::jsonb,
  estimate_total bigint not null,
  status text not null default 'permintaan'
    check (status in ('permintaan', 'konfirmasi', 'menginap', 'pembersihan', 'batal')),
  notes text default '',
  created_at timestamptz not null default now(),
  constraint valid_dates check (check_out > check_in),
  -- Pencegahan jadwal ganda di level database untuk reservasi aktif
  constraint no_double_booking exclude using gist (
    unit_id with =,
    daterange(check_in, check_out, '[)') with &&
  ) where (status <> 'batal')
);

create table if not exists public.cleaning_schedules (
  id uuid primary key default gen_random_uuid(),
  unit_id text not null references public.villa_units(id) on delete cascade,
  scheduled_date date not null,
  task_type text not null,
  pic_name text not null,
  status text not null default 'terjadwal' check (status in ('terjadwal', 'berlangsung', 'selesai')),
  created_at timestamptz not null default now()
);

create table if not exists public.site_media (
  id uuid primary key default gen_random_uuid(),
  filename text unique not null,
  room_category text not null,
  alt_id text not null,
  alt_en text not null,
  uploaded_at timestamptz not null default now()
);
