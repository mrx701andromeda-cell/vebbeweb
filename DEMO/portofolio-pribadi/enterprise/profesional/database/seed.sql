-- ============================================================================
-- RENDRA AJI — Data Awal CONTOH (DEMO)
-- Jalankan SETELAH schema.sql dan policies.sql.
-- ============================================================================

INSERT INTO public.site_settings (
  id, brand_name, role_id, role_en, whatsapp, phone_display, email, location_label,
  availability_code, availability_label_id, availability_label_en,
  cv_title, cv_url, announcement_active, announcement_id, announcement_en
) VALUES (
  1, 'Rendra Aji',
  'Creative Director & Independent Product Designer',
  'Creative Director & Independent Product Designer',
  '6281234567890', '+62 812-3456-7890', 'halo@contoh-rendraaji.id',
  'Kemang, Jakarta Selatan (Contoh)',
  'open', 'Tersedia untuk proyek Q1 2027 (Contoh)', 'Open for Q1 2027 commissions (Sample)',
  'CV & Portofolio Ringkas — Rendra Aji (2027, Contoh)', '#cv-print',
  TRUE,
  'Info Demo: Slot kolaborasi Q1 2027 terbuka untuk identitas brand, web editorial, & desain produk digital.',
  'Sample Notice: Q1 2027 commission slots are open for brand systems, editorial web, & product design.'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.projects (id, index_num, year, client, category, title_id, title_en, summary_id, role_id, duration_label, status, image_file, metric_id) VALUES
  ('monograf-karsa', '01', '2026', 'Galeri Karsa (Contoh)', 'branding', 'Karsa Monograph & Identity System', 'Karsa Monograph & Identity System', 'Pembaruan total sistem identitas cetak, buku monograf tahunan, dan panduan tipografi.', 'Art Director & Lead Designer', '10 Minggu', 'terbit', '02-proyek-identitas-monograf.jpg', '+42% pengunjung katalog (Contoh)'),
  ('arsip-ruang-web', '02', '2026', 'Arsip Ruang (Contoh)', 'digital', 'Arsip Ruang — Platform Kurasi Web', 'Arsip Ruang — Curated Web Archive', 'Pengalaman katalog arsitektur berbasis tipografi besar dan pratinjau cepat.', 'Product Designer', '12 Minggu', 'terbit', '03-proyek-produk-digital.jpg', 'Durasi sesi 4m 18d (Contoh)'),
  ('senja-botanika', '03', '2025', 'Senja Botanika (Contoh)', 'packaging', 'Senja Botanika — Koleksi Parfum & Keramik', 'Senja Botanika — Apothecary & Stoneware', 'Arah kreatif kemasan berkelanjutan memakai kertas kapas dan kaca amber.', 'Creative Director', '8 Minggu', 'terbit', '04-proyek-kemasan-botani.jpg', 'Batch 1 habis 9 hari (Contoh)'),
  ('bentuk-pameran', '04', '2025', 'Ruang Bentuk Jakarta (Contoh)', 'exhibition', 'Biennale Bentuk — Tata Ruang Tipografi', 'Biennale Bentuk — Typographic Exhibition', 'Desain 18 poster geometris berskala besar dan penanda ruang pameran.', 'Exhibition Graphic Designer', '6 Minggu', 'terbit', '06-galeri-pameran-tipografi.jpg', '3.200+ pengunjung (Contoh)'),
  ('niskala-studio', '05', '2024', 'Niskala Architecture (Contoh)', 'digital', 'Niskala Studio — Web & Design System', 'Niskala Studio — Web & Design System', 'Sistem desain komponen web untuk biro arsitektur tropis.', 'UI/UX Director', '9 Minggu', 'terbit', '05-studio-ruang-kerja.jpg', 'Waktu terbit turun 60% (Contoh)'),
  ('edisi-monolog', '06', '2024', 'Monolog Press (Contoh)', 'branding', 'Monolog Press — Seri Esai & Profil Kreatif', 'Monolog Press — Creative Essay Series', 'Perancangan seri wawancara cetak dan digital pelaku desain Asia Tenggara.', 'Editorial Designer', '7 Minggu', 'draft', '01-rendra-aji-portrait.jpg', 'Draft perdana (Contoh)')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.skills (id, skill_group, name, proficiency, tools) VALUES
  ('sk-1', 'Strategi & Arah Kreatif', 'Art Direction & Brand Strategy', 96, 'Workshop, Positioning, Moodboard'),
  ('sk-2', 'Desain Grafis & Editorial', 'Typography & Editorial Grid Systems', 95, 'InDesign, Variable Fonts, Print Spec'),
  ('sk-3', 'Produk Digital & Web', 'UI/UX Architecture & Design Systems', 92, 'Figma, Tokens, Prototyping'),
  ('sk-4', 'Kemasan & Produksi', 'Tactile Packaging & Print Supervision', 88, 'Paper Selection, Emboss, Foil')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.experiences (id, period, role_title, organization, summary_id, sort_order) VALUES
  ('exp-1', '2022 – Sekarang', 'Founder & Independent Creative Director', 'Studio Rendra Aji (Contoh)', 'Memimpin proyek identitas brand, kemasan, dan produk digital.', 1),
  ('exp-2', '2019 – 2022', 'Design Director', 'Kala Visual Collective (Contoh)', 'Mengawasi tim 8 desainer lintas disiplin.', 2),
  ('exp-3', '2016 – 2019', 'Senior Brand & Editorial Designer', 'Aksara Lab (Contoh)', 'Merancang sistem tipografi dan publikasi cetak tahunan.', 3)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.inquiries (code, full_name, company, email, phone, service_name, budget_range, status, notes) VALUES
  ('RA-2026-4101', 'Citra Dewi (Demo)', 'Rumah Aksara', 'citra.demo@contoh.id', '081233334444', 'Identitas Brand', 'Rp 35 – 60 jt', 'diskusi', 'Minta jadwal Zoom Kamis pagi.'),
  ('RA-2026-4102', 'Dimas Arya (Demo)', 'Biro Svara', 'dimas.demo@contoh.id', '081255556666', 'Web Editorial & Produk Digital', 'Rp 55 – 90 jt', 'dibalas', 'Brief diterima, menunggu referensi.'),
  ('RA-2026-4103', 'Tania Wijaya (Demo)', 'Loka Ceramics', 'tania.demo@contoh.id', '081277778888', 'Retainer Creative Director', 'Rp 22 jt / bln', 'masuk', 'Tertarik arahan foto katalog.')
ON CONFLICT (code) DO NOTHING;
