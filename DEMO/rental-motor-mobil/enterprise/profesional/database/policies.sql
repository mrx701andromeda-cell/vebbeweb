-- =====================================================================
-- ORBIT MOBILITY — Row Level Security (RLS) Policies
-- =====================================================================
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public_read_vehicles" ON vehicles
  FOR SELECT USING (published = TRUE AND deleted_at IS NULL);
CREATE POLICY "public_read_seo" ON seo_pages FOR SELECT USING (TRUE);
CREATE POLICY "public_read_settings" ON site_settings FOR SELECT USING (key <> 'admin_secrets');
CREATE POLICY "public_insert_booking" ON bookings
  FOR INSERT WITH CHECK (status = 'pending');

CREATE POLICY "admin_all_vehicles" ON vehicles FOR ALL USING (auth.jwt() ->> 'role' = 'admin');
CREATE POLICY "admin_all_bookings" ON bookings FOR ALL USING (auth.jwt() ->> 'role' = 'admin');
CREATE POLICY "admin_all_seo" ON seo_pages FOR ALL USING (auth.jwt() ->> 'role' = 'admin');
CREATE POLICY "admin_all_settings" ON site_settings FOR ALL USING (auth.jwt() ->> 'role' = 'admin');
CREATE POLICY "admin_read_logs" ON audit_logs FOR SELECT USING (auth.jwt() ->> 'role' = 'admin');
