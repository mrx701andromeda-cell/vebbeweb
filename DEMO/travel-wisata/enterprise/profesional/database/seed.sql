-- NUSA LANGKAH — Data Awal Contoh (Seed SQL)
-- Catatan: Seluruh harga, kontak, dan testimoni bersifat CONTOH (DEMO).

INSERT INTO site_settings (id, brand_name, whatsapp, phone, email, address, announcement_active, announcement_id, announcement_en)
VALUES (
  1,
  'Nusa Langkah',
  '6281234567890',
  '+62 812-3456-7890',
  'halo@contoh-nusalangkah.com',
  'Jl. Raya Labuan Bajo No. 18 (Contoh), Manggarai Barat, NTT',
  true,
  'Contoh Promo Terjadwal: Keberangkatan Musim Kemarau Komodo & Raja Ampat 2027 kini terbuka.',
  'Sample Scheduled Notice: 2027 Dry-Season Komodo & Raja Ampat departures are now open.'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO destinations (id, name_id, name_en, region_id, region_en, category, coords, best_season_id, best_season_en, image_file, summary_id, summary_en, sort_order) VALUES
('komodo-flores','Komodo & Flores','Komodo & Flores','Nusa Tenggara Timur','East Nusa Tenggara','bahari','8°39''S 119°35''E','April – November','April – November','01-komodo-padar-dawn.jpg','Perpaduan bukit sabana Pulau Padar dan pelayaran phinisi kayu.','Padar Island savanna ridges and wooden phinisi cruising.',1),
('raja-ampat','Raja Ampat (Wayag & Misool)','Raja Ampat (Wayag & Misool)','Papua Barat Daya','Southwest Papua','bahari','0°09''N 130°02''E','Oktober – April','October – April','02-raja-ampat-wayag.jpg','Gugusan karst zamrud dan laguna sunyi berair kristal.','Emerald karst labyrinths and tranquil crystalline lagoons.',2),
('bromo-ijen','Kaldera Bromo & Tengger','Bromo & Tengger Caldera','Jawa Timur','East Java','pegunungan','7°56''S 112°57''E','Mei – Oktober','May – October','03-bromo-caldera-sunrise.jpg','Ekspedisi darat lautan pasir vulkanik dan kabut pagi keemasan.','Overland volcanic expedition across the sea of sand.',3),
('ubud-bali','Ubud & Bali Tengah','Ubud & Central Highlands','Bali','Bali','budaya','8°30''S 115°15''E','April – Oktober','April – October','04-ubud-heritage-pavilion.jpg','Retret arsitektur kayu jati dan tradisi subak yang tenang.','Serene heritage teak pavilions and ancestral subak terraces.',4)
ON CONFLICT (id) DO NOTHING;

INSERT INTO packages (id, code, destination_id, title_id, title_en, duration_days, price_per_pax, min_pax, max_pax, summary_id, summary_en, image_file, status) VALUES
('komodo-voyage-4d3n','NL-KMD-4D','komodo-flores','Ekspedisi Layar Komodo & Padar','Komodo & Padar Sailing Expedition',4,8500000,2,12,'Berlayar 4H3M di atas phinisi kayu jati.','Sail 4D3N aboard a handcrafted teak phinisi.','01-komodo-padar-dawn.jpg','published'),
('raja-ampat-5d4n','NL-RJA-5D','raja-ampat','Jejak Karst Wayag & Piaynemo','Wayag & Piaynemo Karst Voyage',5,14800000,2,10,'Pelayaran intim melintasi karst Papua Barat Daya.','Intimate voyage across Southwest Papua karst islets.','02-raja-ampat-wayag.jpg','published'),
('bromo-overland-3d2n','NL-BRM-3D','bromo-ijen','Jejak Vulkanik Bromo & Tengger','Bromo & Tengger Highland Crossing',3,4200000,2,14,'Ekspedisi darat 4x4 dan fajar kaldera bebas keramaian.','Private 4x4 overland crossing and quiet caldera dawn.','03-bromo-caldera-sunrise.jpg','published'),
('ubud-sanctuary-4d3n','NL-UBD-4D','ubud-bali','Retret Budaya & Subak Ubud','Ubud Heritage & Subak Sanctuary',4,6800000,2,8,'Retret paviliun kayu jati dan lokakarya kerajinan lokal.','Teak pavilion retreat with private artisan studios.','04-ubud-heritage-pavilion.jpg','published')
ON CONFLICT (id) DO NOTHING;

INSERT INTO departures (id, package_id, departure_date, quota_total, quota_left) VALUES
('DEP-01','komodo-voyage-4d3n','2027-04-16',12,5),
('DEP-02','komodo-voyage-4d3n','2027-05-07',12,2),
('DEP-03','raja-ampat-5d4n','2027-04-22',10,6),
('DEP-04','bromo-overland-3d2n','2027-05-14',14,8),
('DEP-05','ubud-sanctuary-4d3n','2027-06-03',8,4)
ON CONFLICT (id) DO NOTHING;

INSERT INTO pickup_points (id, city_id, city_en, region_id, coords, hours_id, maps_url) VALUES
('PK-LBJ','Labuan Bajo (Bandara LBJ & Dermaga VIP)','Labuan Bajo (LBJ Airport & VIP Pier)','Nusa Tenggara Timur','-8.4867, 119.8891','07.30 – 17.00 WITA','https://maps.google.com/?q=-8.4867,119.8891'),
('PK-DPS','Denpasar & Ubud (Bandara Ngurah Rai DPS)','Denpasar & Ubud (Ngurah Rai DPS)','Bali','-8.7482, 115.1672','06.00 – 21.00 WITA','https://maps.google.com/?q=-8.7482,115.1672'),
('PK-SUB','Surabaya (Juanda SUB) & Stasiun Malang','Surabaya (Juanda SUB) & Malang Station','Jawa Timur','-7.3798, 112.7875','08.00 – 18.00 WIB','https://maps.google.com/?q=-7.3798,112.7875'),
('PK-SOQ','Sorong (Bandara Domine Eduard Osok SOQ)','Sorong (SOQ Airport)','Papua Barat Daya','-0.8920, 131.2870','06.30 – 16.00 WIT','https://maps.google.com/?q=-0.8920,131.2870')
ON CONFLICT (id) DO NOTHING;
