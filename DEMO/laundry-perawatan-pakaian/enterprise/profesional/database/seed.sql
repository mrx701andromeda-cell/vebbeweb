-- =====================================================================
-- CUCI CERITA — Data Contoh (DEMO) Laundry & Perawatan Pakaian
-- =====================================================================
INSERT INTO services (id, slug, name, category, unit, price, min_qty, eta_hours, featured) VALUES
  ('sv-kiloan-rapi','cuci-lipat-kiloan','Cuci & Lipat Kiloan','kiloan','kg',11000,3,48,true),
  ('sv-cuci-setrika','cuci-setrika-uap','Cuci & Setrika Uap','kiloan','kg',15000,3,48,true),
  ('sv-dryclean-jas','dry-clean-blazer-jas','Dry Clean Blazer & Jas','dryclean','pcs',48000,1,72,true),
  ('sv-sepatu-tas','cuci-sepatu-dan-tas','Perawatan Sepatu & Tas','sepatu-tas','pasang',55000,1,72,true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO promos (code, title, discount_percent, min_order, valid_until, active) VALUES
  ('CERITA15','Diskon 15% Order Pertama',15,50000,'2027-03-31',true),
  ('KILAT10','Potongan 10% Layanan Express',10,80000,'2027-02-28',true)
ON CONFLICT (code) DO NOTHING;
