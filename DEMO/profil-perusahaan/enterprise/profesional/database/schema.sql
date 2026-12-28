-- ==========================================================================
-- ASTRA NUSA — ENTERPRISE PROFESSIONAL (PROFIL PERUSAHAAN)
-- SKEMA DATABASE POSTGRESQL / SUPABASE
-- Jalankan file ini pertama kali di SQL Editor Supabase.
-- ==========================================================================

create extension if not exists "pgcrypto";

-- 1. Pengaturan Situs & SEO
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  brand_name text not null default 'Astra Nusa',
  legal_name text not null,
  tagline_id text,
  tagline_en text,
  whatsapp text not null,
  phone text,
  email text,
  hours_id text,
  hours_en text,
  announcement_enabled boolean default true,
  announcement_text_id text,
  announcement_text_en text,
  announcement_start date,
  announcement_end date,
  seo_default_desc_id text,
  seo_default_desc_en text,
  updated_at timestamptz default now()
);

-- 2. Layanan Utama
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  code text not null,
  status text not null default 'published' check (status in ('draft','published','scheduled')),
  publish_at timestamptz,
  sort_order integer default 0,
  title_id text not null,
  title_en text not null,
  category_id text,
  category_en text,
  summary_id text,
  summary_en text,
  image_path text,
  deleted_at timestamptz,
  created_at timestamptz default now()
);

-- 3. Portofolio Proyek
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  status text not null default 'published' check (status in ('draft','published','scheduled')),
  category text not null,
  year integer not null,
  title_id text not null,
  title_en text not null,
  location_id text,
  location_en text,
  client_name text,
  role_id text,
  role_en text,
  value_label text,
  duration_label text,
  capacity_label text,
  summary_id text,
  summary_en text,
  result_id text,
  result_en text,
  image_path text,
  deleted_at timestamptz,
  created_at timestamptz default now()
);

-- 4. Tim & Manajemen
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  status text not null default 'published' check (status in ('draft','published')),
  sort_order integer default 0,
  name text not null,
  role_id text not null,
  role_en text not null,
  division_id text,
  division_en text,
  experience text,
  education text,
  bio_id text,
  bio_en text,
  image_path text,
  deleted_at timestamptz
);

-- 5. Klien & Mitra
create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  sector_id text,
  sector_en text,
  partnership_type_id text,
  partnership_type_en text,
  since_year text,
  deleted_at timestamptz
);

-- 6. Sertifikasi & Pencapaian
create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  title_id text not null,
  title_en text not null,
  issuer text,
  valid_until text,
  notes text,
  deleted_at timestamptz
);

-- 7. Artikel & Wawasan
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  status text not null default 'published' check (status in ('draft','published','scheduled')),
  published_at date default current_date,
  category text,
  author text,
  title_id text not null,
  title_en text not null,
  excerpt_id text,
  excerpt_en text,
  body_id jsonb default '[]'::jsonb,
  body_en jsonb default '[]'::jsonb,
  image_path text,
  deleted_at timestamptz
);

-- 8. Lowongan Kerja
create table if not exists public.job_openings (
  id uuid primary key default gen_random_uuid(),
  status text not null default 'published' check (status in ('draft','published')),
  title_id text not null,
  title_en text not null,
  department_id text,
  department_en text,
  location_id text,
  location_en text,
  deadline date,
  qualifications_id jsonb default '[]'::jsonb,
  qualifications_en jsonb default '[]'::jsonb,
  deleted_at timestamptz
);

-- 9. Media (Batas 30 Foto Unik di sisi aplikasi & trigger opsional)
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  filename text unique not null,
  storage_path text not null,
  alt_text text not null,
  size_kb integer,
  used_in text,
  created_at timestamptz default now()
);

-- 10. CRM Prospek & Proposal (PRIVAT: hanya admin yang boleh membaca!)
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  ref_code text unique not null,
  name text not null,
  company text not null,
  email text not null,
  phone text not null,
  department text not null,
  budget text,
  message text not null,
  status text not null default 'baru' check (status in ('baru','followup','penawaran','deal','gagal')),
  internal_notes text default '',
  created_at timestamptz default now()
);

-- 11. Pelamar Karier (PRIVAT: CV disimpan di bucket privat)
create table if not exists public.job_applicants (
  id uuid primary key default gen_random_uuid(),
  ref_code text unique not null,
  job_id uuid references public.job_openings(id) on delete set null,
  name text not null,
  email text not null,
  phone text not null,
  cv_storage_path text not null,
  cv_filename text not null,
  cv_size_kb integer,
  status text not null default 'baru' check (status in ('baru','followup','deal','gagal')),
  internal_notes text default '',
  created_at timestamptz default now()
);

-- 12. Riwayat Aktivitas Admin
create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_email text not null,
  action text not null,
  created_at timestamptz default now()
);
