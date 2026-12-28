-- =====================================================================
-- RUPA PILIHAN — DATA CONTOH (SEED)
-- Seluruh data ini bersifat contoh demonstrasi.
-- =====================================================================

INSERT INTO categories (id, collection_no, name_id, name_en, desc_id, desc_en, image_path, sort_order) VALUES
  ('keramik', '01', 'Keramik & Meja', 'Ceramics & Tableware', 'Vas amfora dan perangkat teh stoneware.', 'Amphora vases and stoneware tea sets.', '02-vas-keramik-senja.webp', 1),
  ('kayu-kuningan', '02', 'Kayu & Kuningan', 'Teak & Brass', 'Nampan saji kayu jati dan kuningan satin.', 'Solid teak serving trays with brass.', '04-nampan-jati-kuningan.webp', 2),
  ('lampu-objek', '03', 'Lampu & Objek', 'Lighting & Objects', 'Lampu meja batu alabaster arsitektural.', 'Architectural alabaster stone lighting.', '07-lampu-meja-alabaster.webp', 3),
  ('aroma', '04', 'Aroma Ruang', 'Home Fragrance', 'Lilin nabati tuang tangan dalam kaca amber.', 'Hand-poured soy candles in amber glass.', '05-lilin-aroma-amber.webp', 4),
  ('tekstil', '05', 'Tekstil Linen', 'Woven Linen', 'Serbet meja tenun tangan serat alami.', 'Hand-woven natural flax linen napkins.', '06-tekstil-linen-tenun.webp', 5)
ON CONFLICT (id) DO NOTHING;

INSERT INTO promos (code, title_id, title_en, discount_type, discount_value, min_subtotal, active) VALUES
  ('RUPA10', 'Diskon Koleksi Musim 04 — 10%', 'Season 04 Collection — 10% Off', 'percent', 10, 500000, true),
  ('HAMPERS15', 'Paket Hadiah & Rumah Baru — 15%', 'Gift & Housewarming — 15% Off', 'percent', 15, 1500000, true)
ON CONFLICT (code) DO NOTHING;
