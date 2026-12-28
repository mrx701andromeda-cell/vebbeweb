-- =====================================================================
-- PONDOK AKSARA — Data Contoh (DEMO) Rumah Kos
-- Seluruh harga, penghuni, dan kode kamar adalah contoh simulasi.
-- =====================================================================

INSERT INTO room_types (id, slug, name, size_sqm, bathroom, capacity, monthly_rate, quarterly_rate, yearly_rate, deposit, featured)
VALUES
  ('rt-aksara-suite', 'aksara-suite-balkon', 'Aksara Suite Balkon', 24, 'Kamar Mandi Dalam + Water Heater', 2, 3400000, 9750000, 36720000, 1000000, true),
  ('rt-taman-deluxe', 'taman-deluxe', 'Taman Deluxe', 18, 'Kamar Mandi Dalam', 1, 2650000, 7600000, 28620000, 800000, true),
  ('rt-studio-tenang', 'studio-tenang', 'Studio Tenang', 15, 'Kamar Mandi Dalam', 1, 2250000, 6450000, 24300000, 750000, true),
  ('rt-loft-baca', 'loft-baca-atap', 'Loft Baca Atap', 21, 'Kamar Mandi Dalam + Balkon', 2, 3100000, 8900000, 33480000, 900000, true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO rooms (id, code, floor, type_id, status, orientation, note) VALUES
  ('rm-101','K-101',1,'rt-taman-deluxe','vacant','Timur · Taman Dalam','Dekat ruang baca'),
  ('rm-102','K-102',1,'rt-studio-tenang','occupied','Timur · Taman Dalam','Terisi aktif'),
  ('rm-103','K-103',1,'rt-studio-tenang','vacant','Barat · Koridor Tenang','Siap huni'),
  ('rm-201','K-201',2,'rt-aksara-suite','vacant','Selatan · Balkon Jati','Cahaya pagi terbaik'),
  ('rm-202','K-202',2,'rt-taman-deluxe','booked','Timur · Balkon','Menunggu check-in'),
  ('rm-203','K-203',2,'rt-aksara-suite','occupied','Selatan · Balkon Jati','Terisi aktif'),
  ('rm-301','K-301',3,'rt-loft-baca','vacant','Utara · Teras Atap','Dekat pergola senja'),
  ('rm-302','K-302',3,'rt-loft-baca','maintenance','Utara · Teras Atap','Servis AC rutin')
ON CONFLICT (id) DO NOTHING;
