-- ============================================================================
-- RUMAH EMBUN — Data Awal Contoh (DEMO Seed)
-- ============================================================================

insert into public.villa_units (id, slug, name_id, name_en, category, bedrooms, bathrooms, max_guests, area_sqm, base_rate, min_nights, image_url)
values
  ('u1', 'villa-kabut-pagi', 'Villa Kabut Pagi', 'Morning Mist Villa', 'pasangan', 1, 1, 2, 145, 3200000, 1, '01-hero-villa-embun.webp'),
  ('u2', 'villa-lembah-pakis', 'Villa Lembah Pakis', 'Fern Valley Villa', 'pasangan', 1, 1, 3, 165, 3650000, 1, '02-paviliun-kamar-utama.webp'),
  ('u3', 'villa-teras-batu', 'Villa Teras Batu', 'Stone Terrace Villa', 'keluarga', 2, 2, 4, 210, 4850000, 2, '04-ruang-tamu-terbuka.webp'),
  ('u4', 'villa-langit-utara', 'Villa Langit Utara', 'Northern Sky Residence', 'keluarga', 3, 3, 6, 265, 6900000, 2, '03-kolam-renang-taman.webp')
on conflict (id) do nothing;

insert into public.seasonal_rates (id, name_id, name_en, months_label, multiplier, min_nights)
values
  ('low', 'Musim Tenang', 'Calm Season', 'Feb – Mei & Okt – Nov', 1.00, 1),
  ('high', 'Musim Libur', 'High Season', 'Jun – Sep & Akhir Pekan', 1.20, 2),
  ('peak', 'Puncak Akhir Tahun', 'Peak Festive Season', '20 Des – 5 Jan', 1.40, 3)
on conflict (id) do nothing;

insert into public.addon_services (id, name_id, name_en, unit_label_id, price)
values
  ('a1', 'Floating Breakfast / Sarapan Teras', 'Floating or Terrace Breakfast', 'per 2 tamu', 350000),
  ('a2', 'Antar-Jemput Bandara (Mobil Privat)', 'Private Airport Transfer', 'per perjalanan', 650000),
  ('a3', 'Makan Malam Chef Privat (3 Hidangan)', 'Private Chef 3-Course Dinner', 'per pasangan', 1450000),
  ('a4', 'Sesi Pijat Tropis 90 Menit', '90-Min Tropical Massage', 'per orang', 520000),
  ('a5', 'Housekeeping & Turndown Tambahan', 'Extra Housekeeping & Turndown', 'per sesi', 250000),
  ('a6', 'Tur Kebun & Air Terjun Lokal', 'Guided Garden & Waterfall Excursion', 'per grup (maks. 4)', 780000)
on conflict (id) do nothing;

insert into public.site_media (filename, room_category, alt_id, alt_en)
values
  ('01-hero-villa-embun.webp', 'eksterior', 'Fasad kayu jati dan kolam infinity Rumah Embun', 'Teakwood pavilion and infinity pool at Rumah Embun'),
  ('02-paviliun-kamar-utama.webp', 'kamar', 'Suite kamar tidur utama dengan pintu kaca menuju dek', 'Master bedroom suite opening onto garden deck'),
  ('03-kolam-renang-taman.webp', 'kolam', 'Kolam batu hijau Sukabumi dan kursi santai kayu', 'Green Sukabumi stone pool and timber loungers'),
  ('04-ruang-tamu-terbuka.webp', 'ruang-tamu', 'Ruang keluarga dan makan terbuka beratap bambu', 'Open-air living and dining pavilion'),
  ('05-kamar-mandi-terbuka.webp', 'kamar-mandi', 'Bak rendam batu sungai di halaman taman pakis', 'River-stone soaking tub in fern courtyard'),
  ('06-sarapan-teras-senja.webp', 'kuliner', 'Meja sarapan dan lentera senja di teras kayu', 'Morning breakfast and lantern table on terrace')
on conflict (filename) do nothing;
