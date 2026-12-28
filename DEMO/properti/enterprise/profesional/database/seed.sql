-- ============================================================================
-- TUMBUH ESTATE — Data Awal CONTOH (DEMO)
-- Jalankan SETELAH schema.sql dan policies.sql.
-- PENTING: Ganti seluruh harga, alamat, brosur, dan legalitas dengan data asli!
-- ============================================================================

INSERT INTO public.site_settings (
  id, brand_name, whatsapp, phone_display, email, address,
  hours_id, hours_en, announcement_active, announcement_id, announcement_en, announcement_link
) VALUES (
  1,
  'Tumbuh Estate',
  '6281234567890',
  '+62 812-3456-7890',
  'marketing@contoh-tumbuhestate.com',
  'Jl. Boulevard Hijau Kav. 08 (Contoh), Serpong, Tangerang Selatan',
  'Setiap Hari, 09.00 – 17.30 WIB (Galeri Pemasaran Contoh)',
  'Daily, 09:00 – 17:30 WIB (Sample Sales Gallery)',
  TRUE,
  'Contoh Pengumuman: Tahap 2 Klaster Rimba Selatan kini dibuka untuk kunjungan lokasi pribadi & simulasi KPR.',
  'Sample Notice: Phase 2 of South Grove Cluster is now open for private site visits & mortgage estimates.',
  'pages/jadwalkan-survei-kontak.html'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.properties (
  id, code, title_id, title_en, type, location, coords, price_idr,
  land_area_m2, building_area_m2, bedrooms, bathrooms, carport, floors,
  certificate, status, image_file, summary_id, summary_en
) VALUES
  ('canopy-180', 'TE-CNP-01', 'Tipe Canopy 180 — Courtyard House', 'Canopy 180 — Courtyard House', 'rumah', 'Serpong Selatan', '6°18''S 106°39''E', 3850000000, 180, 215, 4, 3, 2, 2, 'SHM (Contoh)', 'tersedia', '01-tumbuh-residence-hero.jpg', 'Hunian 2 lantai berfasad beton ekspos dan kayu jati dengan taman dalam pribadi.', 'Two-story exposed concrete and teak residence centered around a private green courtyard.'),
  ('veranda-120', 'TE-VRD-02', 'Tipe Veranda 120 — Garden Villa', 'Veranda 120 — Garden Villa', 'rumah', 'Serpong Selatan', '6°18''S 106°40''E', 2650000000, 120, 145, 3, 3, 2, 2, 'SHM (Contoh)', 'tersedia', '02-tumbuh-living-courtyard.jpg', 'Tata ruang terbuka dengan ruang keluarga double-height menghadap taman belakang.', 'Open-plan residence featuring a double-height living area opening onto a shaded garden.'),
  ('senja-plaza', 'TE-KMR-03', 'Paviliun Komersial Senja Corner', 'Senja Corner Commercial Pavilion', 'komersial', 'Koridor Utara', '6°17''S 106°41''E', 4950000000, 150, 280, 0, 3, 4, 2, 'HGB (Contoh)', 'dipesan', '04-tumbuh-commercial-plaza.jpg', 'Ruang usaha butik menghadap plaza pejalan kaki teduh.', 'Boutique retail pavilion fronting a shaded pedestrian courtyard.'),
  ('rimba-apt-78', 'TE-APT-04', 'Suite Rimba 78 — Low-Rise Living', 'Rimba 78 — Low-Rise Garden Suite', 'apartemen', 'Taman Barat', '6°19''S 106°39''E', 1680000000, 78, 78, 2, 2, 1, 1, 'Strata Title (Contoh)', 'tersedia', '05-tumbuh-master-suite.jpg', 'Unit hunian vertikal rendah 4 lantai menghadap koridor hijau.', 'Four-story low-rise suite overlooking landscaped canopy parks.'),
  ('kavling-danau', 'TE-KVL-05', 'Kavling Siap Bangun Tepian Danau', 'Lakeside Custom Build Plot', 'tanah', 'Danau Selatan', '6°19''S 106°40''E', 2900000000, 260, 0, 0, 0, 0, 0, 'SHM (Contoh)', 'terjual', '03-tumbuh-estate-aerial.jpg', 'Kavling sudut menghadap taman retensi air dengan kabel bawah tanah.', 'Corner custom-build plot facing the retention park with underground utilities.'),
  ('teak-240', 'TE-TEK-06', 'Tipe Teak 240 — Corner Sanctuary', 'Teak 240 — Corner Sanctuary', 'rumah', 'Taman Barat', '6°18''S 106°38''E', 4750000000, 240, 290, 4, 4, 3, 2, 'SHM (Contoh)', 'tersedia', '06-tumbuh-clubhouse-twilight.jpg', 'Edisi terbatas menghadap jalur hijau clubhouse dengan ruang kerja terpisah.', 'Limited corner residence facing the park spine with a detached study pavilion.')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.projects (id, name_id, name_en, phase_id, phase_en, area_label, units_label, progress_pct, image_file, desc_id, desc_en) VALUES
  ('prj-rimba', 'Klaster Rimba Selatan', 'South Grove Cluster', 'Tahap 2 · Pemasaran', 'Phase 2 · Selling', '8,4 Ha', '64 Unit', 68, '03-tumbuh-estate-aerial.jpg', 'Kawasan hunian berkepadatan rendah dengan 42% ruang terbuka hijau.', 'Low-density sanctuary dedicating 42% of its footprint to native greenery.'),
  ('prj-senja', 'Plaza Komersial Senja', 'Senja Commercial Courtyard', 'Tahap 1 · Hampir Selesai', 'Phase 1 · Near Handover', '1,6 Ha', '18 Paviliun', 91, '04-tumbuh-commercial-plaza.jpg', 'Destinasi gaya hidup harian penghuni berisi kafe lokal dan studio desain.', 'Neighborhood courtyard housing artisan cafés and design studios.'),
  ('prj-club', 'Paviliun Clubhouse Tumbuh', 'Tumbuh Resident Clubhouse', 'Beroperasi (Contoh)', 'Operational (Sample)', '0,5 Ha', 'Fasilitas Umum', 100, '06-tumbuh-clubhouse-twilight.jpg', 'Pusat kumpul warga dengan kolam renang 25 m batu basal dan lounge.', 'Community pavilion offering a 25m basalt lap pool and lounge.')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.brochures (id, title, size_label, file_url, updated_at) VALUES
  ('BR-01', 'Brosur Masterplan Tumbuh Estate 2027 (Contoh)', '4.2 MB · PDF', '#', '2026-12-10'),
  ('BR-02', 'Lembar Spesifikasi & Denah Tipe Canopy 180', '2.8 MB · PDF', '#', '2026-12-15'),
  ('BR-03', 'Panduan Skema KPR & Bank Rekanan (Contoh)', '1.9 MB · PDF', '#', '2026-12-18')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.leads (code, full_name, phone, email, property_id, property_title, visit_date, visit_time, scheme, stage, notes) VALUES
  ('TE-2026-3101', 'Reza Mahendra (Demo)', '081211112233', 'reza.demo@contoh.id', 'canopy-180', 'Tipe Canopy 180', '2027-01-12', '10:00', 'KPR', 'survei', 'Tertarik hadap selatan dekat taman.'),
  ('TE-2026-3102', 'Indira Putri (Demo)', '081244445566', 'indira.demo@contoh.id', 'veranda-120', 'Tipe Veranda 120', '2027-01-15', '14:00', 'Tunai Bertahap', 'calon', 'Minta simulasi DP 20%.'),
  ('TE-2026-3103', 'Fajar Nugroho (Demo)', '081277778899', 'fajar.demo@contoh.id', 'senja-plaza', 'Paviliun Komersial Senja', '2027-01-10', '11:00', 'KPR Komersial', 'dipesan', 'Booking fee manual terverifikasi.'),
  ('TE-2026-3104', 'Lestari Wibowo (Demo)', '081299990011', 'lestari.demo@contoh.id', 'kavling-danau', 'Kavling Siap Bangun', '2026-12-05', '09:30', 'Tunai Keras', 'terjual', 'AJB selesai dijadwalkan.')
ON CONFLICT (code) DO NOTHING;

INSERT INTO public.articles (id, published_date, category, image_file, title_id, title_en, excerpt_id, excerpt_en) VALUES
  ('ART-01', '2026-12-12', 'Arsitektur', '02-tumbuh-living-courtyard.jpg', 'Mengapa Ventilasi Silang Mengurangi Biaya Energi Hingga 30% (Contoh)', 'How Cross-Ventilation Reduces Cooling Demand (Sample)', 'Penempatan bukaan taman dalam membantu aliran udara alami.', 'Positioning internal courtyard openings allows natural airflow.'),
  ('ART-02', '2026-12-04', 'Legalitas', '01-tumbuh-residence-hero.jpg', 'Membedakan SHM, HGB, dan Strata Title Sebelum Membeli Properti', 'Understanding SHM, HGB, and Strata Title in Indonesia', 'Ringkasan praktis mengenai jenis sertifikat tanah dan bangunan.', 'A practical primer on land and building ownership certificates.'),
  ('ART-03', '2026-11-26', 'Keuangan', '05-tumbuh-master-suite.jpg', 'Strategi Menyiapkan DP & Biaya Awal KPR Secara Sehat', 'Preparing Down Payment & Closing Costs Wisely', 'Pastikan anggaran mencakup BPHTB, AJB, notaris, serta provisi bank.', 'Plan cleanly for BPHTB taxes, deed fees, notary, and bank charges.')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.faqs (category, question_id, question_en, answer_id, answer_en, sort_order) VALUES
  ('legalitas', 'Apa status sertifikat unit di Tumbuh Estate?', 'What certificate types are issued?', 'Pada data demo ini, unit rumah tapak tercantum SHM (Contoh), komersial HGB, dan apartemen Strata Title.', 'In this demo, landed homes show SHM (sample), commercial plots HGB, and suites Strata Title.', 1),
  ('pembelian', 'Bagaimana tahapan pembelian unit properti?', 'What are the purchase milestones?', 'Calon Pembeli → Survei Lokasi → Negosiasi → Dipesan (Booking Fee manual) → Terjual / Akad.', 'Inquiry → Site Visit → Negotiation → Reserved (manual booking fee) → Sold / Closing.', 2),
  ('kpr', 'Apakah simulasi KPR di website bersifat mengikat?', 'Is the website KPR calculator binding?', 'Tidak. Simulasi cicilan KPR bersifat estimasi awal (bunga anuitas contoh) dan angka final mengikuti persetujuan bank.', 'No. The mortgage simulator provides an indicative estimate only; final rates follow lender approval.', 3),
  ('survei', 'Bagaimana cara menjadwalkan survei privat?', 'How do I schedule a private site tour?', 'Isi formulir di halaman Jadwalkan Survei & Kontak untuk mendapatkan kode kunjungan dan konfirmasi WhatsApp.', 'Submit the Schedule Visit form to receive a visit code and confirm directly via WhatsApp.', 4);
