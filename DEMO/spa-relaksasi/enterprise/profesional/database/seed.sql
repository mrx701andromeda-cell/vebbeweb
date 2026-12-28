-- Sela Wellness — Seed Data (Demo)

INSERT INTO treatments (id, code, name, category, duration_min, price_idr, description, image_path, goal, intensity) VALUES
  ('balinese-stillness', 'TR-01', 'Balinese Stillness Massage', 'massage', 90, 780000, 'Tekanan lembut hingga sedang dengan minyak hangat sereh dan cendana.', 'assets/images/03-ritual-pijat-herbal.webp', 'tension', 'medium'),
  ('warm-basalt-ritual', 'TR-02', 'Volcanic Basalt Stone Ritual', 'herbal', 120, 1050000, 'Batu basal hangat dipadukan kompres rempah kukus.', 'assets/images/02-ruang-treatment-kayu.webp', 'sleep', 'medium'),
  ('botanical-clay-facial', 'TR-03', 'Botanical Clay & Gua Sha Facial', 'facial', 75, 690000, 'Masker tanah liat putih dan pijat limfatik giok.', 'assets/images/04-facial-botanical-glow.webp', 'glow', 'gentle'),
  ('kamboja-body-scrub', 'TR-04', 'Kamboja Rice & Sandalwood Polish', 'scrub', 90, 740000, 'Lulur tepung beras organik, kamboja, dan serbuk cendana.', 'assets/images/06-lounge-teh-herbal.webp', 'glow', 'medium'),
  ('sanctuary-couple-suite', 'TR-05', 'Sela Sanctuary Couple Ritual', 'couple', 150, 1980000, 'Sauna cedar privat, pijat dua tamu, dan teh taman.', 'assets/images/01-hero-sanctuary-pool.webp', 'sleep', 'gentle'),
  ('cedar-breath-reset', 'TR-06', 'Cedar Heat & Deep Breath Reset', 'herbal', 60, 520000, 'Terapi panas cedar dan pijat fokus leher–bahu.', 'assets/images/05-sauna-kayu-cedar.webp', 'tension', 'deep')
ON CONFLICT (id) DO NOTHING;

INSERT INTO therapists (id, name, role, specialty, location, shift_label) VALUES
  ('ayu-lestari', 'Ayu Lestari', 'Lead Holistic Therapist', 'Balinese Stillness, Herbal Compress', 'Ubud', '09.00 – 18.00'),
  ('raka-wijaya', 'Raka Wijaya', 'Senior Bodywork Specialist', 'Deep Tissue, Volcanic Basalt Stone', 'Ubud', '11.00 – 20.00'),
  ('dewi-kusuma', 'Dewi Kusuma', 'Botanical Esthetician', 'Botanical Clay Facial, Gua Sha', 'Kemang', '10.00 – 19.00'),
  ('nadia-santoso', 'Nadia Santoso', 'Ritual & Aromatherapy Curator', 'Couple Ritual, Body Polish', 'Kemang', '12.00 – 21.00')
ON CONFLICT (id) DO NOTHING;

INSERT INTO vouchers (code, title, discount_type, discount_value, min_spend_idr, quota, used_count, valid_until) VALUES
  ('SELA10', 'Potongan 10% Reservasi Pertama', 'percent', 10, 500000, 40, 14, '2026-12-31'),
  ('DAMAI150K', 'Potongan Rp 150.000 Paket Ritual', 'fixed', 150000, 1000000, 25, 9, '2026-09-30')
ON CONFLICT (code) DO NOTHING;

INSERT INTO bookings (code, guest_name, guest_phone, treatment_id, therapist_id, booking_date, start_time, duration_min, voucher_code, total_idr, status, notes) VALUES
  ('SW-2026-001', 'Rina Prameswari', '0812-3456-7801', 'balinese-stillness', 'ayu-lestari', '2026-12-26', '10:00', 90, 'SELA10', 837000, 'Konfirmasi', 'Preferensi tekanan sedang di area bahu kanan.'),
  ('SW-2026-002', 'Bagas Mahendra', '0811-2233-4402', 'warm-basalt-ritual', 'raka-wijaya', '2026-12-26', '13:00', 120, NULL, 1050000, 'Booking', 'Datang 15 menit lebih awal untuk teh penyambut.'),
  ('SW-2026-003', 'Citra Anindya', '0813-9900-5503', 'botanical-clay-facial', 'dewi-kusuma', '2026-12-26', '11:00', 75, NULL, 865000, 'Treatment', 'Kulit sensitif terhadap wewangian sitrus kuat.'),
  ('SW-2026-004', 'Dimas & Laras', '0815-6677-8804', 'sanctuary-couple-suite', 'nadia-santoso', '2026-12-26', '15:00', 150, 'DAMAI150K', 1830000, 'Konfirmasi', 'Perayaan ulang tahun pernikahan.'),
  ('SW-2026-005', 'Maya Wulandari', '0817-1234-5605', 'kamboja-body-scrub', 'ayu-lestari', '2026-12-25', '14:00', 90, NULL, 920000, 'Selesai', 'Selesai dengan ulasan positif.')
ON CONFLICT (code) DO NOTHING;
