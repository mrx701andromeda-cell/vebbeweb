-- =====================================================================
-- CUCI CERITA — Row Level Security Policies (Supabase)
-- =====================================================================
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE couriers ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE promos ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_pages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read services" ON services FOR SELECT USING (published = true);
CREATE POLICY "Public read promos" ON promos FOR SELECT USING (active = true);
CREATE POLICY "Public read seo_pages" ON seo_pages FOR SELECT USING (true);
CREATE POLICY "Public create order" ON orders FOR INSERT WITH CHECK (status = 'order');

CREATE POLICY "Admin full services" ON services FOR ALL USING (auth.jwt() ->> 'email' = 'admin@cucicerita.id');
CREATE POLICY "Admin full couriers" ON couriers FOR ALL USING (auth.jwt() ->> 'email' = 'admin@cucicerita.id');
CREATE POLICY "Admin full orders" ON orders FOR ALL USING (auth.jwt() ->> 'email' = 'admin@cucicerita.id');
CREATE POLICY "Admin full subscriptions" ON subscriptions FOR ALL USING (auth.jwt() ->> 'email' = 'admin@cucicerita.id');
CREATE POLICY "Admin full promos" ON promos FOR ALL USING (auth.jwt() ->> 'email' = 'admin@cucicerita.id');
CREATE POLICY "Admin full seo_pages" ON seo_pages FOR ALL USING (auth.jwt() ->> 'email' = 'admin@cucicerita.id');
