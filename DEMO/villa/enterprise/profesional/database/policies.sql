-- ============================================================================
-- RUMAH EMBUN — Row Level Security (RLS) Policies untuk Supabase
-- 1 Akun Admin saja. Data pribadi tamu hanya dapat dibaca oleh Admin terautentikasi.
-- ============================================================================

alter table public.villa_units enable row level security;
alter table public.seasonal_rates enable row level security;
alter table public.addon_services enable row level security;
alter table public.reservations enable row level security;
alter table public.cleaning_schedules enable row level security;
alter table public.site_media enable row level security;

-- Katalog publik boleh dibaca siapa saja (tanpa data pribadi)
create policy "Public read published units"
  on public.villa_units for select using (status = 'published');

create policy "Public read seasonal rates"
  on public.seasonal_rates for select using (true);

create policy "Public read active addons"
  on public.addon_services for select using (is_active = true);

create policy "Public read gallery media"
  on public.site_media for select using (true);

-- Pengunjung publik boleh mengirim permintaan reservasi baru (insert only)
create policy "Public submit reservation request"
  on public.reservations for insert with check (status = 'permintaan');

-- Admin tunggal (email terdaftar) mendapat akses penuh kelola data & jadwal
-- GANTI 'admin@domain-villa-anda.com' dengan email admin Supabase asli Anda.
create policy "Admin full access units"
  on public.villa_units for all
  using (auth.jwt() ->> 'email' = 'admin@domain-villa-anda.com');

create policy "Admin full access seasonal rates"
  on public.seasonal_rates for all
  using (auth.jwt() ->> 'email' = 'admin@domain-villa-anda.com');

create policy "Admin full access addons"
  on public.addon_services for all
  using (auth.jwt() ->> 'email' = 'admin@domain-villa-anda.com');

create policy "Admin full access reservations"
  on public.reservations for all
  using (auth.jwt() ->> 'email' = 'admin@domain-villa-anda.com');

create policy "Admin full access cleaning"
  on public.cleaning_schedules for all
  using (auth.jwt() ->> 'email' = 'admin@domain-villa-anda.com');

create policy "Admin full access media"
  on public.site_media for all
  using (auth.jwt() ->> 'email' = 'admin@domain-villa-anda.com');
