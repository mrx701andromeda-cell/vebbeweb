-- Kaluna Hideaway — Data Contoh Awal (Semua harga & testimoni adalah contoh)
INSERT INTO rooms (id, slug, name_id, name_en, category, size_sqm, adults, children, inventory, price_normal, price_weekend, price_peak, sort_order) VALUES
  ('room-arch-suite', 'kaluna-arch-suite', 'Kaluna Arch Suite', 'Kaluna Arch Suite', 'suite', 48, 2, 1, 4, 1850000, 2350000, 2850000, 1),
  ('room-valley-villa', 'valley-mist-villa', 'Valley Mist Villa', 'Valley Mist Villa', 'villa', 76, 2, 2, 3, 2950000, 3550000, 4250000, 2),
  ('room-horizon-pool', 'horizon-pool-villa', 'Horizon Pool Villa', 'Horizon Pool Villa', 'villa', 95, 2, 2, 2, 3850000, 4450000, 4950000, 3),
  ('room-canopy-loft', 'canopy-loft', 'Canopy Loft', 'Canopy Loft', 'suite', 58, 2, 1, 3, 2150000, 2650000, 3150000, 4),
  ('room-garden-pavilion', 'garden-courtyard-pavilion', 'Garden Courtyard Pavilion', 'Garden Courtyard Pavilion', 'pavilion', 42, 2, 1, 5, 1650000, 1950000, 2450000, 5),
  ('room-family-sanctuary', 'family-sanctuary', 'Family Sanctuary', 'Family Sanctuary', 'villa', 110, 4, 2, 2, 4100000, 4700000, 4950000, 6)
ON CONFLICT (id) DO NOTHING;
