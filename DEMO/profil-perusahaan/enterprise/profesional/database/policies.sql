-- ==========================================================================
-- ASTRA NUSA — ATURAN KEAMANAN DATABASE (ROW LEVEL SECURITY / RLS)
-- Paket Enterprise Professional: 1 akun admin (ganti email admin di bawah).
-- Prinsip: Data publik hanya yang berstatus 'published'. Data pelanggan & CV
-- HANYA dapat dibaca dan dikelola oleh akun admin terverifikasi.
-- ==========================================================================

-- Helper: periksa apakah user saat ini adalah admin terdaftar
create or replace function public.is_astra_admin()
returns boolean language sql stable security definer as $$
  select coalesce((auth.jwt() ->> 'email') = 'admin@domainanda.co.id', false);
$$;

-- Aktifkan RLS pada seluruh tabel
alter table public.site_settings enable row level security;
alter table public.services enable row level security;
alter table public.projects enable row level security;
alter table public.team_members enable row level security;
alter table public.clients enable row level security;
alter table public.certifications enable row level security;
alter table public.articles enable row level security;
alter table public.job_openings enable row level security;
alter table public.media_assets enable row level security;
alter table public.leads enable row level security;
alter table public.job_applicants enable row level security;
alter table public.activity_logs enable row level security;

-- Kebijakan BACA PUBLIK untuk konten tayang
create policy "Public read settings" on public.site_settings for select using (true);
create policy "Public read services" on public.services for select using (status = 'published' and deleted_at is null);
create policy "Public read projects" on public.projects for select using (status = 'published' and deleted_at is null);
create policy "Public read team" on public.team_members for select using (status = 'published' and deleted_at is null);
create policy "Public read clients" on public.clients for select using (deleted_at is null);
create policy "Public read certifications" on public.certifications for select using (deleted_at is null);
create policy "Public read articles" on public.articles for select using (status = 'published' and deleted_at is null);
create policy "Public read jobs" on public.job_openings for select using (status = 'published' and deleted_at is null);
create policy "Public read media" on public.media_assets for select using (true);

-- Kebijakan INSERT PUBLIK untuk formulir proposal & lamaran (dengan validasi dasar)
create policy "Public submit lead" on public.leads for insert with check (
  char_length(name) >= 2 and char_length(message) >= 10 and email like '%@%'
);
create policy "Public submit applicant" on public.job_applicants for insert with check (
  char_length(name) >= 2 and cv_filename ilike '%.pdf' and email like '%@%'
);

-- Kebijakan AKSES PENUH ADMIN (1 akun admin)
create policy "Admin full settings" on public.site_settings for all using (public.is_astra_admin()) with check (public.is_astra_admin());
create policy "Admin full services" on public.services for all using (public.is_astra_admin()) with check (public.is_astra_admin());
create policy "Admin full projects" on public.projects for all using (public.is_astra_admin()) with check (public.is_astra_admin());
create policy "Admin full team" on public.team_members for all using (public.is_astra_admin()) with check (public.is_astra_admin());
create policy "Admin full clients" on public.clients for all using (public.is_astra_admin()) with check (public.is_astra_admin());
create policy "Admin full certifications" on public.certifications for all using (public.is_astra_admin()) with check (public.is_astra_admin());
create policy "Admin full articles" on public.articles for all using (public.is_astra_admin()) with check (public.is_astra_admin());
create policy "Admin full jobs" on public.job_openings for all using (public.is_astra_admin()) with check (public.is_astra_admin());
create policy "Admin full media" on public.media_assets for all using (public.is_astra_admin()) with check (public.is_astra_admin());
create policy "Admin read/manage leads" on public.leads for all using (public.is_astra_admin()) with check (public.is_astra_admin());
create policy "Admin read/manage applicants" on public.job_applicants for all using (public.is_astra_admin()) with check (public.is_astra_admin());
create policy "Admin read/write logs" on public.activity_logs for all using (public.is_astra_admin()) with check (public.is_astra_admin());

-- Storage Bucket Policies (buat bucket 'astra-media' publik & 'astra-private-cv' privat)
-- create policy "Public upload CV" on storage.objects for insert with check (bucket_id = 'astra-private-cv' and lower(name) like '%.pdf');
-- create policy "Admin read CV" on storage.objects for select using (bucket_id = 'astra-private-cv' and public.is_astra_admin());
