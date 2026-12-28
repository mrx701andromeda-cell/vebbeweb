-- =====================================================================
-- RUPA PILIHAN — SUPABASE ROW LEVEL SECURITY (1 AKUN ADMIN)
-- Data pelanggan (orders) hanya dapat dibaca penuh oleh admin terautentikasi.
-- =====================================================================

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE promos ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- Publik hanya boleh membaca katalog yang terbit
CREATE POLICY "public_read_categories" ON categories FOR SELECT USING (true);
CREATE POLICY "public_read_products" ON products FOR SELECT USING (status = 'terbit');
CREATE POLICY "public_read_variants" ON product_variants FOR SELECT USING (true);
CREATE POLICY "public_read_active_promos" ON promos FOR SELECT USING (active = true);
CREATE POLICY "public_read_settings" ON site_settings FOR SELECT USING (true);

-- Publik boleh mengirim pesanan baru (insert-only), TIDAK boleh membaca tabel orders milik orang lain
CREATE POLICY "public_insert_order" ON orders FOR INSERT WITH CHECK (total >= 0);

-- Admin tunggal (authenticated) memiliki akses penuh
CREATE POLICY "admin_all_categories" ON categories FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "admin_all_products" ON products FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "admin_all_variants" ON product_variants FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "admin_all_promos" ON promos FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "admin_all_orders" ON orders FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "admin_all_settings" ON site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "admin_all_logs" ON activity_logs FOR ALL TO authenticated USING (true) WITH CHECK (true);
