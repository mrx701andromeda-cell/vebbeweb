-- Temu Rasa — Aturan Keamanan Row Level Security (RLS) Supabase
-- Jalankan setelah schema.sql agar data pelanggan hanya dapat dibaca admin.

ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE dining_tables ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE catering_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_metadata ENABLE ROW LEVEL SECURITY;

-- Publik hanya boleh membaca konten katalog & ulasan yang sudah disetujui
CREATE POLICY "public_read_menu" ON menu_items FOR SELECT USING (deleted_at IS NULL);
CREATE POLICY "public_read_tables" ON dining_tables FOR SELECT USING (true);
CREATE POLICY "public_read_testimonials" ON testimonials FOR SELECT USING (approved = true);
CREATE POLICY "public_read_seo" ON seo_metadata FOR SELECT USING (true);

-- Publik boleh mengirim formulir (tetapi TIDAK bisa membaca data pelanggan lain)
CREATE POLICY "public_insert_reservations" ON reservations FOR INSERT WITH CHECK (true);
CREATE POLICY "public_insert_orders" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "public_insert_catering" ON catering_requests FOR INSERT WITH CHECK (true);
CREATE POLICY "public_insert_messages" ON contact_messages FOR INSERT WITH CHECK (true);
CREATE POLICY "public_insert_testimonials" ON testimonials FOR INSERT WITH CHECK (approved = false);

-- Hanya admin terautentikasi yang dapat mengelola seluruh tabel operasional
CREATE POLICY "admin_all_menu" ON menu_items FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "admin_all_tables" ON dining_tables FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "admin_all_reservations" ON reservations FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "admin_all_orders" ON orders FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "admin_all_catering" ON catering_requests FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "admin_all_messages" ON contact_messages FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "admin_all_testimonials" ON testimonials FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "admin_all_seo" ON seo_metadata FOR ALL TO authenticated USING (true) WITH CHECK (true);
