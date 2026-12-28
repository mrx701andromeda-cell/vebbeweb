-- Temu Rasa — Contoh Data Awal (DEMO)
INSERT INTO menu_items (item_no, slug, type, category, name_id, name_en, desc_id, desc_en, price, spicy, vegetarian, popular, available, allergens)
VALUES
  ('No. 01', 'rendang-wagyu-asap', 'food', 'Hidangan Utama', 'Rendang Wagyu Asap', 'Smoked Wagyu Rendang', 'Daging wagyu dimasak delapan jam dengan asap batok kelapa.', 'Wagyu beef slow-braised eight hours with coconut-shell smoke.', 185000, 2, false, true, true, 'Kelapa'),
  ('No. 02', 'nasi-bakar-kecombrang', 'food', 'Hidangan Utama', 'Nasi Bakar Kecombrang', 'Torch Ginger Grilled Rice', 'Nasi wangi bunga kecombrang & jamur tiram asap.', 'Fragrant torch ginger rice & smoked oyster mushrooms.', 92000, 1, true, true, true, 'Bebas kacang'),
  ('No. 03', 'sate-lilit-ikan-laut', 'food', 'Pembuka', 'Sate Lilit Ikan Laut Bali', 'Balinese Sea Fish Sate Lilit', 'Ikan tenggiri panggang arang di batang serai.', 'Charcoal-grilled mackerel on lemongrass stalks.', 78000, 2, false, true, true, 'Ikan, kelapa'),
  ('No. 09', 'kopi-susu-gula-aren-asap', 'drink', 'Kopi Spesialti', 'Kopi Susu Gula Aren Asap', 'Smoked Palm Sugar Latte', 'Espresso Toraja berpadu sirup gula aren panggang.', 'Toraja espresso blended with roasted palm sugar.', 46000, 0, true, true, true, 'Susu')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO dining_tables (id, name, area_id, seats, status)
VALUES
  ('M-01', 'Meja 01', 'ruang-utama', 4, 'Aktif'),
  ('M-02', 'Meja 02', 'ruang-utama', 2, 'Aktif'),
  ('M-04', 'Meja 04', 'taman-dalam', 4, 'Aktif'),
  ('M-07', 'Meja Pendopo', 'ruang-privat', 14, 'Aktif')
ON CONFLICT (id) DO NOTHING;
