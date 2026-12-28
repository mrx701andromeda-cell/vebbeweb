-- ==========================================================================
-- ASTRA NUSA — DATA AWAL CONTOH (DEMO SEED)
-- Hapus atau ganti seluruh baris bertanda "(Contoh)" sebelum publikasi resmi.
-- ==========================================================================

insert into public.site_settings (
  id, brand_name, legal_name, tagline_id, tagline_en, whatsapp, phone, email,
  hours_id, hours_en, announcement_enabled, announcement_text_id, announcement_text_en,
  seo_default_desc_id, seo_default_desc_en
) values (
  1, 'Astra Nusa', 'PT Astra Nusa Persada (Contoh)',
  'Infrastruktur, Rekayasa & Solusi Strategis Nasional',
  'National Infrastructure, Engineering & Strategic Solutions',
  '6281234567890', '+62 21 5098 1200', 'sekretariat@contoh-astranusa.co.id',
  'Senin - Jumat, 08.00 - 17.30 WIB', 'Monday - Friday, 08:00 - 17:30 WIB',
  true,
  'Laporan Keberlanjutan & Profil Korporat 2026 (Contoh) kini tersedia.',
  'The 2026 Sustainability & Corporate Dossier (Sample) is now available.',
  'PT Astra Nusa Persada (Contoh) — Holding infrastruktur, energi bersih, dan kawasan industri.',
  'PT Astra Nusa Persada (Sample) — Integrated infrastructure, clean energy, and industrial estate holding.'
) on conflict (id) do nothing;

insert into public.services (slug, code, title_id, title_en, category_id, category_en, summary_id, summary_en, image_path, sort_order) values
('infrastruktur-konektivitas','01','Infrastruktur & Konektivitas','Infrastructure & Connectivity','Konstruksi & EPC','Construction & EPC','Perancangan dan konstruksi jembatan bentang panjang serta pelabuhan terpadu.','Design and construction of long-span bridges and integrated ports.','04-koridor-infrastruktur.webp',1),
('energi-transisi-bersih','02','Energi & Transisi Bersih','Energy & Clean Transition','Energi & Utilitas','Energy & Utilities','Pengembangan PLTS industri dan audit efisiensi daya kawasan.','Industrial solar PV development and estate power audits.','01-gedung-kantor-pusat.webp',2),
('pengembangan-kawasan-industri','03','Pengembangan Kawasan Industri','Industrial Estate Development','Kawasan & Properti','Estates & Property','Masterplan, utilitas terpadu, dan IPAL terpusat.','Masterplanning, underground utilities, and centralized WWTP.','05-studio-rekayasa-strategi.webp',3),
('konsultansi-tata-kelola','04','Konsultansi Strategi & Tata Kelola','Strategy & Governance Advisory','Strategi & GCG','Strategy & Governance','Uji tuntas proyek, skema KPBU, dan kerangka ESG.','Due diligence, PPP structuring, and ESG frameworks.','02-ruang-dewan-eksekutif.webp',4)
on conflict (slug) do nothing;

insert into public.leads (ref_code, name, company, email, phone, department, budget, message, status, internal_notes) values
('PRP-2026-001','Budi Santoso (Contoh)','PT Samudra Jaya Abadi','budi@contoh-samudra.co.id','081234560001','Infrastruktur & EPC','Rp5M - Rp20M','Permintaan diskusi awal rehabilitasi dermaga logistik Semarang.','baru','Jadwalkan panggilan pengenalan.'),
('PRP-2026-002','Maya Puspita (Contoh)','PT Energi Prima Sentosa','maya@contoh-energi.co.id','081234560002','Energi & Transisi Bersih','Rp2M - Rp5M','Audit efisiensi daya dan studi PLTS atap 6 MWp di Cikarang.','followup','Tagihan listrik 12 bulan diterima.')
on conflict (ref_code) do nothing;
