-- Sela Wellness — Row Level Security Policies (1 Admin Account Model)

ALTER TABLE treatments ENABLE ROW LEVEL SECURITY;
ALTER TABLE therapists ENABLE ROW LEVEL SECURITY;
ALTER TABLE vouchers ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Publik hanya boleh membaca menu, terapis, dan voucher aktif
CREATE POLICY public_read_treatments ON treatments FOR SELECT USING (active = true AND deleted_at IS NULL);
CREATE POLICY public_read_therapists ON therapists FOR SELECT USING (active = true);
CREATE POLICY public_read_vouchers ON vouchers FOR SELECT USING (active = true AND valid_until >= current_date);

-- Publik boleh membuat reservasi baru, namun tidak boleh membaca daftar tamu lain secara langsung
-- (Cek status publik melalui RPC lookup_booking_status)
CREATE POLICY public_insert_booking ON bookings FOR INSERT WITH CHECK (status = 'Booking');

-- Admin terautentikasi memiliki akses penuh (sesuaikan claim/email admin Anda)
CREATE POLICY admin_all_treatments ON treatments FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY admin_all_therapists ON therapists FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY admin_all_vouchers ON vouchers FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY admin_all_bookings ON bookings FOR ALL USING (auth.role() = 'authenticated');
