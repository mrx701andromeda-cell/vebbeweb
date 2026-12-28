-- =====================================================================
-- PONDOK AKSARA — Row Level Security Policies (Supabase)
-- Data publik hanya untuk katalog kamar; data penghuni, tagihan & keluhan
-- hanya dapat dibaca/diubah oleh satu akun admin terautentikasi.
-- =====================================================================

ALTER TABLE room_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE complaints ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_logs ENABLE ROW LEVEL SECURITY;

-- Publik boleh membaca tipe kamar tayang, denah ketersediaan & SEO
CREATE POLICY "Public read published room types" ON room_types FOR SELECT USING (published = true);
CREATE POLICY "Public read room availability" ON rooms FOR SELECT USING (true);
CREATE POLICY "Public read seo pages" ON seo_pages FOR SELECT USING (true);

-- Publik boleh mengirim permintaan survei / pemesanan kamar (tanpa membaca data orang lain)
CREATE POLICY "Public insert booking request" ON bookings FOR INSERT WITH CHECK (status = 'pending');

-- Admin terautentikasi memiliki akses penuh (ganti email sesuai akun admin resmi)
CREATE POLICY "Admin full room_types" ON room_types FOR ALL USING (auth.jwt() ->> 'email' = 'admin@pondokaksara.id');
CREATE POLICY "Admin full rooms" ON rooms FOR ALL USING (auth.jwt() ->> 'email' = 'admin@pondokaksara.id');
CREATE POLICY "Admin full tenants" ON tenants FOR ALL USING (auth.jwt() ->> 'email' = 'admin@pondokaksara.id');
CREATE POLICY "Admin full bookings" ON bookings FOR ALL USING (auth.jwt() ->> 'email' = 'admin@pondokaksara.id');
CREATE POLICY "Admin full payments" ON payments FOR ALL USING (auth.jwt() ->> 'email' = 'admin@pondokaksara.id');
CREATE POLICY "Admin full complaints" ON complaints FOR ALL USING (auth.jwt() ->> 'email' = 'admin@pondokaksara.id');
CREATE POLICY "Admin full seo_pages" ON seo_pages FOR ALL USING (auth.jwt() ->> 'email' = 'admin@pondokaksara.id');
CREATE POLICY "Admin full admin_logs" ON admin_logs FOR ALL USING (auth.jwt() ->> 'email' = 'admin@pondokaksara.id');
