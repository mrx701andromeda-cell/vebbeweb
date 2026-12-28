-- Kaluna Hideaway — Row Level Security Policies (1 Akun Admin)
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE blocked_dates ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Publik hanya boleh membaca kamar terbit & SEO halaman
CREATE POLICY "Public read published rooms" ON rooms
  FOR SELECT USING (status = 'published' AND deleted_at IS NULL);

CREATE POLICY "Admin full access rooms" ON rooms
  FOR ALL USING (auth.role() = 'authenticated');

-- Data pelanggan di tabel reservations HANYA boleh dibaca admin!
-- Pengunjung publik hanya boleh INSERT permintaan baru.
CREATE POLICY "Public insert reservation" ON reservations
  FOR INSERT WITH CHECK (status = 'pending');

CREATE POLICY "Admin read/update reservations" ON reservations
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Admin manage blocked_dates" ON blocked_dates
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Public read seo_pages" ON seo_pages
  FOR SELECT USING (true);

CREATE POLICY "Admin edit seo_pages" ON seo_pages
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Admin read audit_logs" ON audit_logs
  FOR SELECT USING (auth.role() = 'authenticated');
