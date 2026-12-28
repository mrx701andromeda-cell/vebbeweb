-- NUSA LANGKAH — Aturan Keamanan Row Level Security (RLS) Supabase
-- Tujuan: Data publik dapat dibaca pengunjung; data pelanggan (bookings) hanya bisa dibaca admin terautentikasi.

ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE package_itineraries ENABLE ROW LEVEL SECURITY;
ALTER TABLE departures ENABLE ROW LEVEL SECURITY;
ALTER TABLE pickup_points ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- Katalog Publik: Baca bebas untuk semua pengunjung
CREATE POLICY "Public read settings" ON site_settings FOR SELECT USING (true);
CREATE POLICY "Public read published destinations" ON destinations FOR SELECT USING (published = true);
CREATE POLICY "Public read published packages" ON packages FOR SELECT USING (status = 'published');
CREATE POLICY "Public read itineraries" ON package_itineraries FOR SELECT USING (true);
CREATE POLICY "Public read departures" ON departures FOR SELECT USING (true);
CREATE POLICY "Public read pickups" ON pickup_points FOR SELECT USING (true);
CREATE POLICY "Public read testimonials" ON testimonials FOR SELECT USING (true);
CREATE POLICY "Public read faqs" ON faqs FOR SELECT USING (true);

-- Formulir Pemesanan: Pengunjung hanya boleh INSERT (mengirim pesanan baru)
-- Data pelanggan TIDAK boleh di-SELECT publik agar privasi terjaga!
CREATE POLICY "Public insert booking" ON bookings
  FOR INSERT WITH CHECK (
    char_length(customer_name) >= 2
    AND char_length(customer_phone) >= 8
    AND pax > 0
  );

-- Hanya Admin terautentikasi (1 akun admin Supabase Auth) yang dapat membaca/mengubah seluruh data
CREATE POLICY "Admin full bookings" ON bookings FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full settings" ON site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full destinations" ON destinations FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full packages" ON packages FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full itineraries" ON package_itineraries FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full departures" ON departures FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full pickups" ON pickup_points FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full testimonials" ON testimonials FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full faqs" ON faqs FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full logs" ON activity_logs FOR ALL TO authenticated USING (true) WITH CHECK (true);
