-- Temu Rasa — Skema Database PostgreSQL / Supabase (Referensi Produksi)
-- Jalankan file ini pertama di SQL Editor Supabase.

CREATE TABLE IF NOT EXISTS menu_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  item_no text,
  slug text UNIQUE NOT NULL,
  type text CHECK (type IN ('food','drink')) NOT NULL,
  category text NOT NULL,
  name_id text NOT NULL,
  name_en text NOT NULL,
  desc_id text NOT NULL,
  desc_en text NOT NULL,
  price integer NOT NULL CHECK (price >= 0),
  spicy smallint DEFAULT 0,
  vegetarian boolean DEFAULT false,
  popular boolean DEFAULT false,
  available boolean DEFAULT true,
  allergens text,
  image_url text,
  deleted_at timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS dining_tables (
  id text PRIMARY KEY,
  name text NOT NULL,
  area_id text NOT NULL,
  seats integer NOT NULL CHECK (seats >= 1),
  status text DEFAULT 'Aktif'
);

CREATE TABLE IF NOT EXISTS reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  customer_name text NOT NULL,
  phone text NOT NULL,
  email text,
  reserve_date date NOT NULL,
  reserve_time text NOT NULL,
  guests integer NOT NULL CHECK (guests >= 1),
  area_id text NOT NULL,
  status text DEFAULT 'Menunggu Konfirmasi',
  note text,
  created_at timestamptz DEFAULT now(),
  UNIQUE (reserve_date, reserve_time, area_id)
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  customer_name text NOT NULL,
  phone text NOT NULL,
  mode text NOT NULL,
  items jsonb NOT NULL,
  total integer NOT NULL,
  status text DEFAULT 'Menunggu Konfirmasi',
  note text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS catering_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  company text,
  phone text NOT NULL,
  event_date date NOT NULL,
  guests integer NOT NULL,
  package_name text NOT NULL,
  estimate integer,
  status text DEFAULT 'Baru',
  note text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  contact text NOT NULL,
  subject text,
  message text NOT NULL,
  status text DEFAULT 'Baru',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text,
  rating smallint CHECK (rating BETWEEN 1 AND 5),
  text_id text NOT NULL,
  text_en text,
  approved boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS seo_metadata (
  page_path text PRIMARY KEY,
  focus_keyword text,
  meta_title text NOT NULL,
  meta_description text NOT NULL,
  canonical_url text,
  og_image text,
  schema_type text,
  updated_at timestamptz DEFAULT now()
);
