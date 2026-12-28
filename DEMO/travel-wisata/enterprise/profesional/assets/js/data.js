/**
 * NUSA LANGKAH — Data Contoh Bilingual (ID/EN) & Sinkronisasi Demo CMS
 * Catatan: Seluruh harga, testimoni, profil tim, jadwal, dan angka pencapaian
 * di bawah ini adalah DATA CONTOH (DEMO) untuk keperluan pratinjau paket.
 */
(function () {
  const DEFAULT_DATA = {
    meta: {
      brandName: "Nusa Langkah",
      tagline: {
        id: "Jurnal Perjalanan & Kurator Ekspedisi Nusantara",
        en: "Archipelago Expedition Curator & Travel Journal"
      },
      whatsapp: "6281234567890",
      phone: "+62 812-3456-7890",
      email: "halo@contoh-nusalangkah.com",
      address: "Jl. Raya Labuan Bajo No. 18 (Contoh), Manggarai Barat, NTT",
      hours: {
        id: "Senin–Sabtu, 08.30–18.00 WITA (Contoh)",
        en: "Monday–Saturday, 08:30–18:00 WITA (Sample)"
      },
      social: {
        instagram: "https://instagram.com",
        youtube: "https://youtube.com",
        tiktok: "https://tiktok.com"
      },
      announcement: {
        active: true,
        startDate: "2026-01-01",
        endDate: "2027-12-31",
        text: {
          id: "Contoh Promo Terjadwal: Keberangkatan Musim Kemarau Komodo & Raja Ampat 2027 kini terbuka dengan kuota terbatas.",
          en: "Sample Scheduled Notice: 2027 Dry-Season Komodo & Raja Ampat departures are now open with limited berths."
        },
        link: "pages/paket-perjalanan.html"
      }
    },

    images: [
      {
        id: "IMG-01",
        file: "01-komodo-padar-dawn.jpg",
        coords: "8°39'S 119°35'E",
        title: { id: "Fajar di Pulau Padar, Komodo", en: "Dawn over Padar Island, Komodo" },
        alt: {
          id: "Pemandangan udara Pulau Padar dan kapal phinisi kayu saat fajar di Taman Nasional Komodo",
          en: "Aerial view of Padar Island and a wooden phinisi schooner at dawn in Komodo National Park"
        },
        category: "destinasi",
        pages: "Beranda, Destinasi, Detail Destinasi, Paket, Galeri"
      },
      {
        id: "IMG-02",
        file: "02-raja-ampat-wayag.jpg",
        coords: "0°09'N 130°02'E",
        title: { id: "Laguna Karst Wayag, Raja Ampat", en: "Wayag Karst Lagoon, Raja Ampat" },
        alt: {
          id: "Gugusan pulau karst zamrud dan laguna biru jernih di Wayag, Raja Ampat, Papua Barat",
          en: "Emerald karst islets and crystalline turquoise lagoon in Wayag, Raja Ampat, West Papua"
        },
        category: "destinasi",
        pages: "Beranda, Destinasi, Detail Paket, Paket Privat, Galeri"
      },
      {
        id: "IMG-03",
        file: "03-bromo-caldera-sunrise.jpg",
        coords: "7°56'S 112°57'E",
        title: { id: "Matahari Terbit Kaldera Bromo", en: "Mount Bromo Caldera Sunrise" },
        alt: {
          id: "Matahari terbit dengan kabut keemasan di lautan pasir Kaldera Gunung Bromo, Jawa Timur",
          en: "Golden mist rising over Mount Bromo volcanic caldera and sea of sand in East Java"
        },
        category: "aktivitas",
        pages: "Beranda, Destinasi, Aktivitas, Panduan, Galeri"
      },
      {
        id: "IMG-04",
        file: "04-ubud-heritage-pavilion.jpg",
        coords: "8°30'S 115°15'E",
        title: { id: "Paviliun Jati & Sawah Ubud", en: "Ubud Teak Pavilion & Rice Terraces" },
        alt: {
          id: "Paviliun kayu jati terbuka menghadap terasering sawah berkabut pagi di Ubud, Bali",
          en: "Open-air teakwood sanctuary pavilion overlooking misty rice terraces in Ubud, Bali"
        },
        category: "akomodasi",
        pages: "Tentang, Transportasi & Akomodasi, Paket Privat, Galeri"
      },
      {
        id: "IMG-05",
        file: "05-nusantara-coral-reef.jpg",
        coords: "8°28'S 119°42'E",
        title: { id: "Taman Terumbu Karang Nusantara", en: "Archipelago Coral Reef Garden" },
        alt: {
          id: "Pemandangan bawah air terumbu karang sehat dengan sinar matahari pagi menembus air jernih",
          en: "Crystal clear underwater coral reef garden pierced by morning sunbeams"
        },
        category: "aktivitas",
        pages: "Aktivitas, Detail Destinasi, Panduan, Galeri"
      },
      {
        id: "IMG-06",
        file: "06-phinisi-twilight-deck.jpg",
        coords: "8°29'S 119°52'E",
        title: { id: "Dek Senja Kapal Phinisi", en: "Phinisi Yacht Twilight Deck" },
        alt: {
          id: "Dek atas kapal phinisi kayu jati berlampu lentera kuningan saat senja di laut Nusantara",
          en: "Handcrafted teakwood phinisi upper sun deck lit by brass lanterns at twilight"
        },
        category: "akomodasi",
        pages: "Beranda, Transportasi & Akomodasi, Paket Privat, Galeri"
      }
    ],

    videos: [
      {
        id: "VID-01",
        title: { id: "Catatan Layar: Komodo 4 Hari (Contoh Embed)", en: "Sailing Log: 4 Days in Komodo (Sample Embed)" },
        duration: "03:45",
        provider: "YouTube",
        embedUrl: "https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ",
        caption: { id: "Ilustrasi slot video YouTube #1 dari maksimal 3 video paket.", en: "Sample YouTube video slot #1 of max 3 allowed videos." }
      },
      {
        id: "VID-02",
        title: { id: "Ekspedisi Laguna Wayag (Contoh Embed)", en: "Wayag Lagoon Expedition (Sample Embed)" },
        duration: "04:12",
        provider: "YouTube",
        embedUrl: "https://www.youtube-nocookie.com/embed/ScMzIvxBSi4",
        caption: { id: "Ilustrasi slot video YouTube #2 dari maksimal 3 video paket.", en: "Sample YouTube video slot #2 of max 3 allowed videos." }
      },
      {
        id: "VID-03",
        title: { id: "Jejak Darat Bromo & Ubud (Contoh Embed)", en: "Overland Bromo & Ubud (Sample Embed)" },
        duration: "02:58",
        provider: "Vimeo",
        embedUrl: "https://player.vimeo.com/video/76979871",
        caption: { id: "Ilustrasi slot video Vimeo #3 dari maksimal 3 video paket.", en: "Sample Vimeo video slot #3 of max 3 allowed videos." }
      }
    ],

    destinations: [
      {
        id: "komodo-flores",
        name: { id: "Komodo & Flores", en: "Komodo & Flores" },
        region: { id: "Nusa Tenggara Timur", en: "East Nusa Tenggara" },
        category: "bahari",
        coords: "8°39'S 119°35'E",
        bestSeason: { id: "April – November", en: "April – November" },
        duration: { id: "3 – 5 Hari", en: "3 – 5 Days" },
        image: "01-komodo-padar-dawn.jpg",
        access: { id: "Penerbangan langsung ke Bandara Komodo (LBJ), dilanjutkan transfer pelabuhan 15 menit.", en: "Direct flight to Komodo Airport (LBJ), followed by a 15-minute harbor transfer." },
        summary: {
          id: "Perpaduan bukit sabana Pulau Padar, perairan terumbu karang, dan pelayaran phinisi kayu di perairan barat Flores.",
          en: "A dramatic sweep of Padar Island savanna ridges, thriving coral reefs, and wooden phinisi cruising west of Flores."
        },
        highlights: {
          id: ["Trekking fajar Pulau Padar", "Snorkeling Manta Point & Pink Beach", "Kunjungan habitat Komodo bersama ranger", "Makan malam di dek kapal phinisi"],
          en: ["Padar Island sunrise ridge walk", "Manta Point & Pink Beach snorkeling", "Ranger-guided Komodo habitat visit", "Starlit dining on the phinisi deck"]
        },
        tips: {
          id: "Gunakan sepatu trekking dengan cengkeraman baik, bawa tabir surya ramah karang, dan patuhi jarak aman dari satwa.",
          en: "Bring trail-gripping shoes, reef-safe sunscreen, and strictly follow ranger distance protocols around wildlife."
        }
      },
      {
        id: "raja-ampat",
        name: { id: "Raja Ampat (Wayag & Misool)", en: "Raja Ampat (Wayag & Misool)" },
        region: { id: "Papua Barat Daya", en: "Southwest Papua" },
        category: "bahari",
        coords: "0°09'N 130°02'E",
        bestSeason: { id: "Oktober – April", en: "October – April" },
        duration: { id: "5 – 7 Hari", en: "5 – 7 Days" },
        image: "02-raja-ampat-wayag.jpg",
        access: { id: "Penerbangan ke Sorong (SOQ), dilanjutkan kapal cepat atau charter phinisi menuju Waisai.", en: "Flight to Sorong (SOQ), continuing via express ferry or private phinisi transfer to Waisai." },
        summary: {
          id: "Jantung keanekaragaman hayati laut dengan labirin pulau karst zamrud dan laguna sunyi berair kristal.",
          en: "The epicenter of marine biodiversity featuring emerald karst labyrinths and tranquil crystalline lagoons."
        },
        highlights: {
          id: ["Puncak pandang gugusan karst Wayag", "Penyelaman permukaan terumbu Piaynemo", "Observasi burung Cenderawasih pagi hari", "Singgah di desa adat Arborek"],
          en: ["Wayag karst panoramic viewpoint", "Piaynemo reef wall snorkeling", "Dawn Birds-of-Paradise observation", "Cultural visit to Arborek village"]
        },
        tips: {
          id: "Siapkan kartu izin kawasan (PIN KJL), uang tunai secukupnya, dan dry bag untuk perangkat kamera.",
          en: "Arrange the marine park entry permit in advance, bring spare cash, and pack a dry bag for camera gear."
        }
      },
      {
        id: "bromo-ijen",
        name: { id: "Kaldera Bromo & Tengger", en: "Bromo & Tengger Caldera" },
        region: { id: "Jawa Timur", en: "East Java" },
        category: "pegunungan",
        coords: "7°56'S 112°57'E",
        bestSeason: { id: "Mei – Oktober", en: "May – October" },
        duration: { id: "2 – 4 Hari", en: "2 – 4 Days" },
        image: "03-bromo-caldera-sunrise.jpg",
        access: { id: "Penjemputan darat dari Bandara Juanda Surabaya (SUB) atau Stasiun Malang (±3 jam).", en: "Private overland pickup from Surabaya Juanda Airport (SUB) or Malang Station (~3 hours)." },
        summary: {
          id: "Ekspedisi darat menuju lautan pasir vulkanik, punggungan kawah berasap, dan kabut pagi keemasan pegunungan.",
          en: "An overland volcanic expedition across the sea of sand, smoking caldera rims, and golden highland mist."
        },
        highlights: {
          id: ["Panorama fajar di titik sepi terkurasi", "Lintas lautan pasir dengan armada 4x4", "Kopi pagi hangat di kaki bukit Tengger", "Eksplorasi sabana & desa adat"],
          en: ["Sunrise vista from a quieter curated ridge", "Sea of sand crossing in a 4x4 vehicle", "Warm morning coffee overlooking Tengger valley", "Savanna trail & highland village visit"]
        },
        tips: {
          id: "Suhu fajar dapat turun hingga 8°C. Kenakan jaket berlapis, penutup kepala, dan masker untuk debu pasir.",
          en: "Dawn temperatures can drop to 8°C. Wear warm layers, a beanie, and a scarf for volcanic dust."
        }
      },
      {
        id: "ubud-bali",
        name: { id: "Ubud & Bali Tengah", en: "Ubud & Central Highlands" },
        region: { id: "Bali", en: "Bali" },
        category: "budaya",
        coords: "8°30'S 115°15'E",
        bestSeason: { id: "April – Oktober", en: "April – October" },
        duration: { id: "3 – 4 Hari", en: "3 – 4 Days" },
        image: "04-ubud-heritage-pavilion.jpg",
        access: { id: "Transfer mobil privat dari Bandara Ngurah Rai (DPS) selama ±75 menit melalui jalur perbukitan.", en: "Private chauffeur transfer from Ngurah Rai Airport (DPS), approx. 75 minutes via scenic ridge roads." },
        summary: {
          id: "Retret arsitektur kayu jati, tradisi subak yang tenang, lokakarya kerajinan, dan gastronomi musiman Nusantara.",
          en: "A serene retreat of heritage teak pavilions, ancestral subak terraces, craft studios, and seasonal dining."
        },
        highlights: {
          id: ["Jalan pagi menyusuri pematang subak", "Kelas kuliner & bahan rempah lokal", "Kunjungan studio tenun & perak", "Malam relaksasi di paviliun kayu terbuka"],
          en: ["Morning walk through quiet subak terraces", "Heritage spice & culinary workshop", "Private weaving & silversmith studio visit", "Unplugged evenings in an open teak pavilion"]
        },
        tips: {
          id: "Gunakan pakaian sopan (kain/selendang) saat memasuki pura dan hindari jam padat siang di pusat Ubud.",
          en: "Dress respectfully (sarong/sash) at temple sites and schedule outings early to beat midday traffic."
        }
      },
      {
        id: "taman-karang-flores",
        name: { id: "Atol & Terumbu Barat Flores", en: "West Flores Reefs & Atolls" },
        region: { id: "Nusa Tenggara Timur", en: "East Nusa Tenggara" },
        category: "bahari",
        coords: "8°28'S 119°42'E",
        bestSeason: { id: "Mei – Oktober", en: "May – October" },
        duration: { id: "2 – 4 Hari", en: "2 – 4 Days" },
        image: "05-nusantara-coral-reef.jpg",
        access: { id: "Berlayar dari dermaga Labuan Bajo menggunakan kapal cepat atau phinisi privat.", en: "Depart from Labuan Bajo harbor aboard a private speedboat or phinisi vessel." },
        summary: {
          id: "Jalur snorkeling selektif di perairan dangkal sejernih kaca dengan formasi karang sehat dan arus bersahabat.",
          en: "Curated shallow-water snorkeling drifts through crystalline coral gardens and calm sandy lagoons."
        },
        highlights: {
          id: ["Panduan snorkel bersertifikat rasio 1:4", "Dokumentasi bawah air (opsional)", "Pantai pasir sunyi untuk piknik siang", " Briefing konservasi terumbu karang"],
          en: ["Certified guide at a 1:4 guest ratio", "Optional underwater photo documentation", "Secluded sandbank lunch picnic", "Pre-drift reef conservation briefing"]
        },
        tips: {
          id: "Dilarang menyentuh atau menginjak karang; gunakan pelampung bila masih belajar berenang di perairan terbuka.",
          en: "Never touch or stand on corals; wear a buoyancy vest if new to open-water drifting."
        }
      },
      {
        id: "pelayaran-kepulauan",
        name: { id: "Rute Layar Kepulauan", en: "Archipelago Sailing Route" },
        region: { id: "Multi-Pulau Timur", en: "Eastern Islands" },
        category: "bahari",
        coords: "8°29'S 119°52'E",
        bestSeason: { id: "April – November", en: "April – November" },
        duration: { id: "4 – 7 Hari", en: "4 – 7 Days" },
        image: "06-phinisi-twilight-deck.jpg",
        access: { id: "Titik kumpul di dermaga VIP Labuan Bajo atau Sorong sesuai jadwal pelayaran musiman.", en: "Boarding at Labuan Bajo or Sorong VIP pier based on the seasonal sailing calendar." },
        summary: {
          id: "Pengalaman hidup lambat di atas kapal phinisi kayu jati dengan layanan awak terlatih dan rute bebas keramaian.",
          en: "Slow-voyage living aboard a handcrafted teak phinisi with attentive crew and off-peak island anchorages."
        },
        highlights: {
          id: ["Kabin en-suite berpendingin udara", "Juru masak onboard menu Nusantara", "Kayak & paddleboard gratis di atas kapal", "Pengamatan bintang di dek terbuka"],
          en: ["Air-conditioned en-suite teak cabins", "Onboard chef serving Archipelago menus", "Complimentary kayaks & paddleboards", "Night stargazing on the upper lounge deck"]
        },
        tips: {
          id: "Bawa tas lunak (duffel bag) agar mudah disimpan di kabin dan siapkan obat anti-mabuk laut bila perlu.",
          en: "Pack soft duffel bags for easy cabin stowage and bring seasickness remedies if sensitive to swells."
        }
      }
    ],

    packages: [
      {
        id: "komodo-voyage-4d3n",
        code: "NL-KMD-4D",
        title: { id: "Ekspedisi Layar Komodo & Padar", en: "Komodo & Padar Sailing Expedition" },
        destinationId: "komodo-flores",
        destinationLabel: { id: "Komodo & Flores", en: "Komodo & Flores" },
        category: "bahari",
        tripType: "open_private",
        durationDays: 4,
        durationLabel: { id: "4 Hari · 3 Malam", en: "4 Days · 3 Nights" },
        pricePerPax: 8500000, // Contoh harga indikatif IDR
        minPax: 2,
        maxPax: 12,
        badge: { id: "Paling Diminati", en: "Most Requested" },
        ratingSample: "4.9",
        bookedCount: 18,
        image: "01-komodo-padar-dawn.jpg",
        summary: {
          id: "Berlayar menyusuri tiga teluk Pulau Padar, pulau karang tersembunyi, dan habitat purba di atas phinisi kayu jati.",
          en: "Sail past Padar Island's three bays, secluded reefs, and ancient habitats aboard a handcrafted teak phinisi."
        },
        includes: {
          id: ["Akomodasi kapal phinisi 3 malam (contoh)", "Makan 3x sehari & kopi/teh sepanjang hari", "Peralatan snorkeling & pemandu bersertifikat", "Antar-jemput bandara – dermaga Labuan Bajo"],
          en: ["3 nights phinisi cabin accommodation (sample)", "All onboard meals, coffee & afternoon tea", "Snorkeling gear & certified expedition guide", "Airport–harbor private transfers in Labuan Bajo"]
        },
        excludes: {
          id: ["Tiket pesawat menuju/dari Labuan Bajo", "Tiket masuk Taman Nasional (dibayar sesuai aturan)", "Pengeluaran pribadi & tip kru sukarela"],
          en: ["Domestic/international flights to Labuan Bajo", "National park conservation fees", "Personal expenses & optional crew gratuities"]
        },
        itinerary: [
          {
            day: 1,
            coords: "8°29'S 119°52'E",
            title: { id: "Kedatangan Labuan Bajo & Pulau Kelor", en: "Labuan Bajo Arrival & Kelor Island" },
            desc: { id: "Penjemputan bandara, briefing keselamatan di kapal, berlayar menuju Kelor untuk snorkeling pembuka dan senja di Kalong.", en: "Airport pickup, vessel safety briefing, opening snorkel at Kelor Island, and sunset flying foxes at Kalong." },
            stay: { id: "Kabin Phinisi (Taman Nasional Komodo)", en: "Phinisi Cabin (Komodo Waters)" },
            meals: { id: "Makan Siang · Makan Malam", en: "Lunch · Dinner" }
          },
          {
            day: 2,
            coords: "8°39'S 119°35'E",
            title: { id: "Fajar Padar, Pink Beach & Pulau Komodo", en: "Padar Dawn, Pink Beach & Komodo Island" },
            desc: { id: "Mendaki bukit Padar sebelum matahari terbit, bersantai di pantai pasir kemerahan, lalu susur jalur ranger di Loh Liang.", en: "Early sunrise hike on Padar ridge, quiet morning at Pink Beach, and ranger-guided walk across Loh Liang." },
            stay: { id: "Kabin Phinisi", en: "Phinisi Cabin" },
            meals: { id: "Sarapan · Makan Siang · Makan Malam", en: "Breakfast · Lunch · Dinner" }
          },
          {
            day: 3,
            coords: "8°28'S 119°42'E",
            title: { id: "Manta Point, Taka Makassar & Kanawa", en: "Manta Point, Taka Makassar & Kanawa" },
            desc: { id: "Drifting bersama pari manta di jalur arus lembut, piknik di gosong pasir putih, dan makan malam penutup di dek atas.", en: "Guided drift snorkeling at Manta Point, sandbar picnic at Taka Makassar, and farewell lantern dinner on deck." },
            stay: { id: "Kabin Phinisi", en: "Phinisi Cabin" },
            meals: { id: "Sarapan · Makan Siang · Makan Malam", en: "Breakfast · Lunch · Dinner" }
          },
          {
            day: 4,
            coords: "8°29'S 119°53'E",
            title: { id: "Sarapan Santai & Transfer Bandara", en: "Slow Morning & Airport Transfer" },
            desc: { id: "Singgah singkat di perairan tenang pagi hari, kembali ke dermaga Labuan Bajo, dan pengantaran ke bandara.", en: "Final calm-water dip, return to Labuan Bajo pier, and private transfer to the airport." },
            stay: { id: "—", en: "—" },
            meals: { id: "Sarapan", en: "Breakfast" }
          }
        ]
      },
      {
        id: "raja-ampat-5d4n",
        code: "NL-RJA-5D",
        title: { id: "Jejak Karst Wayag & Piaynemo", en: "Wayag & Piaynemo Karst Voyage" },
        destinationId: "raja-ampat",
        destinationLabel: { id: "Raja Ampat", en: "Raja Ampat" },
        category: "bahari",
        tripType: "private",
        durationDays: 5,
        durationLabel: { id: "5 Hari · 4 Malam", en: "5 Days · 4 Nights" },
        pricePerPax: 14800000,
        minPax: 2,
        maxPax: 10,
        badge: { id: "Ekspedisi Privat", en: "Private Charter" },
        ratingSample: "5.0",
        bookedCount: 11,
        image: "02-raja-ampat-wayag.jpg",
        summary: {
          id: "Pelayaran intim melintasi gugusan batu kapur paling murni di Papua Barat Daya dengan panduan konservasi.",
          en: "An intimate voyage threading the purest limestone archipelagos in Southwest Papua with conservation guides."
        },
        includes: {
          id: ["Kapal ekspedisi privat 4 malam (contoh)", "Seluruh hidangan segar laut & buah tropis", "Pemandu lokal Papua & perlengkapan snorkel", "Transfer bandara Sorong ke pelabuhan"],
          en: ["4 nights private expedition vessel (sample)", "Fresh coastal meals & tropical fruit", "Local Papuan guide & snorkeling gear", "Sorong airport–port private transfer"]
        },
        excludes: {
          id: ["Tiket pesawat menuju/dari Sorong", "PIN Masuk Kawasan Konservasi KJL", "Perlengkapan menyelam SCUBA"],
          en: ["Flights to/from Sorong", "Marine park entry permit (PIN)", "SCUBA diving tank rentals"]
        },
        itinerary: [
          {
            day: 1, coords: "0°52'S 131°15'E",
            title: { id: "Sorong menuju Selat Dampier", en: "Sorong to Dampier Strait" },
            desc: { id: "Penyambutan di Sorong, penyeberangan laut tenang menuju perairan Waisai dan snorkeling sore perdana.", en: "Arrival meet-and-greet in Sorong, crossing to Waisai waters, and an afternoon check-snorkel." },
            stay: { id: "Kabin Kapal", en: "Vessel Cabin" }, meals: { id: "Makan Siang · Makan Malam", en: "Lunch · Dinner" }
          },
          {
            day: 2, coords: "0°34'S 130°16'E",
            title: { id: "Laguna Piaynemo & Desa Arborek", en: "Piaynemo Lagoon & Arborek Village" },
            desc: { id: "Menjelajahi teluk batu kapur di pagi sepi, makan siang di atas air, dan berinteraksi dengan pengrajin Arborek.", en: "Morning climb at Piaynemo before peak hours, floating lunch, and afternoon stroll through Arborek village." },
            stay: { id: "Kabin Kapal", en: "Vessel Cabin" }, meals: { id: "Sarapan · Makan Siang · Makan Malam", en: "Breakfast · Lunch · Dinner" }
          },
          {
            day: 3, coords: "0°09'N 130°02'E",
            title: { id: "Pelayaran ke Utara: Wayag", en: "Sailing North to Wayag" },
            desc: { id: "Berlayar melintasi garis khatulistiwa menuju ikon karst Wayag, dilanjutkan kayak menyusuri celah laguna.", en: "Cross the equator into Wayag's karst maze, followed by calm afternoon kayaking between islets." },
            stay: { id: "Kabin Kapal (Teluk Wayag)", en: "Vessel Cabin (Wayag Bay)" }, meals: { id: "Sarapan · Makan Siang · Makan Malam", en: "Breakfast · Lunch · Dinner" }
          },
          {
            day: 4, coords: "0°08'N 130°01'E",
            title: { id: "Puncak Wayag & Perairan Dangkal", en: "Wayag Summit & Shallow Reefs" },
            desc: { id: "Pendakian ringan ke titik pandang utama Wayag, snorkeling bersama ikan karang, dan perjalanan balik ke selatan.", en: "Morning ridge climb to Wayag's iconic viewpoint, shallow reef drift, and twilight sail south." },
            stay: { id: "Kabin Kapal", en: "Vessel Cabin" }, meals: { id: "Sarapan · Makan Siang · Makan Malam", en: "Breakfast · Lunch · Dinner" }
          },
          {
            day: 5, coords: "0°52'S 131°15'E",
            title: { id: "Kembali ke Sorong", en: "Return to Sorong" },
            desc: { id: "Sarapan terakhir di dek, tiba kembali di Sorong dan pengantaran ke bandara sesuai jadwal terbang.", en: "Final breakfast overlooking the strait, arrival at Sorong pier, and airport transfer." },
            stay: { id: "—", en: "—" }, meals: { id: "Sarapan", en: "Breakfast" }
          }
        ]
      },
      {
        id: "bromo-overland-3d2n",
        code: "NL-BRM-3D",
        title: { id: "Jejak Vulkanik Bromo & Tengger", en: "Bromo & Tengger Highland Crossing" },
        destinationId: "bromo-ijen",
        destinationLabel: { id: "Bromo & Tengger", en: "Bromo & Tengger" },
        category: "pegunungan",
        tripType: "open_private",
        durationDays: 3,
        durationLabel: { id: "3 Hari · 2 Malam", en: "3 Days · 2 Nights" },
        pricePerPax: 4200000,
        minPax: 2,
        maxPax: 14,
        badge: { id: "Rute Darat", en: "Overland" },
        ratingSample: "4.8",
        bookedCount: 24,
        image: "03-bromo-caldera-sunrise.jpg",
        summary: {
          id: "Perjalanan darat privat dengan armada 4x4 terawat, penginapan kabut pegunungan, dan sudut fajar bebas keramaian.",
          en: "Private overland crossing by curated 4x4 fleet, misty highland lodges, and quieter dawn lookout ridges."
        },
        includes: {
          id: ["Penginapan butik pegunungan 2 malam (contoh)", "Transportasi mobil privat + Jeep 4x4", "Pemandu & fotografer pendamping opsional", "Sarapan hangat & minuman seduh pagi"],
          en: ["2 nights highland boutique stay (sample)", "Private MPV + dedicated 4x4 caldera Jeep", "Local mountain host & coffee stop", "Warm breakfasts & sunrise beverages"]
        },
        excludes: {
          id: ["Tiket kereta/pesawat ke Surabaya atau Malang", "Jaket tebal pribadi & pengeluaran makan malam opsional"],
          en: ["Train/flight tickets to Surabaya or Malang", "Personal cold-weather gear & optional dinners"]
        },
        itinerary: [
          {
            day: 1, coords: "7°55'S 112°58'E",
            title: { id: "Surabaya / Malang ke Kawasan Tengger", en: "Surabaya / Malang to Tengger" },
            desc: { id: "Penjemputan siang, perjalanan menanjak melewati kebun sayuran pegunungan, check-in lodge dan makan malam hangat.", en: "Midday pickup, scenic climb through highland farms, lodge check-in, and fireside welcome dinner." },
            stay: { id: "Highland Lodge Cemoro Lawang", en: "Highland Lodge Cemoro Lawang" }, meals: { id: "Makan Malam", en: "Dinner" }
          },
          {
            day: 2, coords: "7°56'S 112°57'E",
            title: { id: "Fajar Kaldera & Lautan Pasir", en: "Caldera Dawn & Sea of Sand" },
            desc: { id: "Keberangkatan pukul 03.30 dengan 4x4 menuju titik pandang matahari terbit, lintas lautan pasir, dan pendakian tangga kawah.", en: "03:30 departure by 4x4 to sunrise ridge, crossing the misty sea of sand, and ascending the caldera rim." },
            stay: { id: "Highland Lodge", en: "Highland Lodge" }, meals: { id: "Sarapan · Makan Siang", en: "Breakfast · Lunch" }
          },
          {
            day: 3, coords: "7°22'S 112°47'E",
            title: { id: "Jalur Sabana & Kembali ke Kota", en: "Savanna Morning & City Transfer" },
            desc: { id: "Menikmati kopi pagi menghadap kaldera, jalan santai di lembah hijau, lalu pengantaran kembali ke Surabaya/Malang.", en: "Morning coffee overlooking the ridge, gentle savanna stroll, and return transfer to Surabaya/Malang." },
            stay: { id: "—", en: "—" }, meals: { id: "Sarapan", en: "Breakfast" }
          }
        ]
      },
      {
        id: "ubud-sanctuary-4d3n",
        code: "NL-UBD-4D",
        title: { id: "Retret Budaya & Subak Ubud", en: "Ubud Heritage & Subak Sanctuary" },
        destinationId: "ubud-bali",
        destinationLabel: { id: "Ubud & Bali Tengah", en: "Ubud & Bali" },
        category: "budaya",
        tripType: "private",
        durationDays: 4,
        durationLabel: { id: "4 Hari · 3 Malam", en: "4 Days · 3 Nights" },
        pricePerPax: 6800000,
        minPax: 2,
        maxPax: 8,
        badge: { id: "Kurasi Lambat", en: "Slow Travel" },
        ratingSample: "4.9",
        bookedCount: 15,
        image: "04-ubud-heritage-pavilion.jpg",
        summary: {
          id: "Menepi sejenak di paviliun jati menghadap sawah berkabut dengan jadwal longgar untuk budaya, kerajinan, dan kuliner.",
          en: "Unwind in open teakwood pavilions above misty terraces with an unhurried rhythm of craft and dining."
        },
        includes: {
          id: ["3 malam vila paviliun kayu jati (contoh)", "Sopir & kendaraan privat sepanjang tur", "Lokakarya rempah & kunjungan studio pengrajin", "Sarapan organik harian"],
          en: ["3 nights heritage teak pavilion stay (sample)", "Private chauffeur & car throughout", "Spice workshop & artisan studio access", "Daily organic breakfasts"]
        },
        excludes: {
          id: ["Tiket pesawat ke Bali", "Makan siang/malam di luar jadwal", "Layanan spa tambahan"],
          en: ["Flights to Bali", "Unscheduled lunches/dinners", "Additional spa treatments"]
        },
        itinerary: [
          {
            day: 1, coords: "8°30'S 115°15'E",
            title: { id: "Tiba di Ubud & Teh Sore", en: "Ubud Arrival & Afternoon Tea" },
            desc: { id: "Transfer tenang menuju perbukitan utara Ubud, check-in paviliun, dan teh sore menghadap terasering.", en: "Quiet drive north of Ubud, pavilion check-in, and afternoon herbal tea overlooking the terraces." },
            stay: { id: "Heritage Teak Pavilion", en: "Heritage Teak Pavilion" }, meals: { id: "Makan Malam", en: "Dinner" }
          },
          {
            day: 2, coords: "8°26'S 115°16'E",
            title: { id: "Pematang Subak & Studio Kerajinan", en: "Subak Walk & Artisan Studios" },
            desc: { id: "Jalan pagi bersama pemandu pertanian lokal, makan siang kebun, dan kunjungan privat ke perajin tenun ikat.", en: "Guided morning walk explaining subak irrigation, garden lunch, and private ikat weaving studio visit." },
            stay: { id: "Heritage Teak Pavilion", en: "Heritage Teak Pavilion" }, meals: { id: "Sarapan · Makan Siang", en: "Breakfast · Lunch" }
          },
          {
            day: 3, coords: "8°28'S 115°17'E",
            title: { id: "Dapur Rempah & Senja Budaya", en: "Spice Kitchen & Cultural Evening" },
            desc: { id: "Belanja bahan di pasar pagi, kelas masak resep keluarga Bali, dan malam hening menikmati akustik tradisional.", en: "Early market walk, heirloom Balinese cooking class, and a calm acoustic evening." },
            stay: { id: "Heritage Teak Pavilion", en: "Heritage Teak Pavilion" }, meals: { id: "Sarapan · Makan Siang", en: "Breakfast · Lunch" }
          },
          {
            day: 4, coords: "8°44'S 115°10'E",
            title: { id: "Pelepasan & Transfer Bandara", en: "Departure & Airport Transfer" },
            desc: { id: "Waktu santai di teras hingga pukul 11.00, dilanjutkan pengantaran langsung ke Bandara Ngurah Rai.", en: "Unrushed terrace morning until 11:00, followed by direct transfer to Ngurah Rai Airport." },
            stay: { id: "—", en: "—" }, meals: { id: "Sarapan", en: "Breakfast" }
          }
        ]
      },
      {
        id: "coral-drift-2d1n",
        code: "NL-CRF-2D",
        title: { id: "Snorkeling Eksklusif Terumbu Flores", en: "Exclusive West Flores Reef Escape" },
        destinationId: "taman-karang-flores",
        destinationLabel: { id: "Flores Barat", en: "West Flores" },
        category: "bahari",
        tripType: "open_private",
        durationDays: 2,
        durationLabel: { id: "2 Hari · 1 Malam", en: "2 Days · 1 Night" },
        pricePerPax: 3600000,
        minPax: 2,
        maxPax: 10,
        badge: { id: "Akhir Pekan", en: "Weekend Trip" },
        ratingSample: "4.9",
        bookedCount: 19,
        image: "05-nusantara-coral-reef.jpg",
        summary: {
          id: "Pelarian singkat dua hari untuk menikmati empat titik terumbu karang terjaga tanpa terburu-buru.",
          en: "A focused two-day marine escape exploring four protected coral gardens at an easy pace."
        },
        includes: {
          id: ["Kapal cepat privat + 1 malam hotel butik", "Perlengkapan snorkel & jaket pelampung", "Makan siang piknik & minuman dingin", "Pemandu selam permukaan berpengalaman"],
          en: ["Private speedboat + 1 night boutique hotel", "Snorkeling kit & buoyancy vests", "Beach picnic lunch & chilled drinks", "Certified reef drift guide"]
        },
        excludes: {
          id: ["Tiket pesawat", "Kamera bawah air (tersedia sewa)", "Asuransi perjalanan tambahan"],
          en: ["Flight tickets", "Underwater camera rental", "Extended travel insurance"]
        },
        itinerary: [
          {
            day: 1, coords: "8°28'S 119°42'E",
            title: { id: "Dua Titik Karang & Gosong Pasir", en: "Two Reef Drifts & Sandbank" },
            desc: { id: "Berangkat pukul 08.00 menuju perairan dangkal sejernih kaca, istirahat makan siang di pulau pasir sunyi.", en: "08:00 departure to glassy shallow coral gardens, followed by a quiet sandbank picnic." },
            stay: { id: "Hotel Butik Labuan Bajo", en: "Labuan Bajo Boutique Hotel" }, meals: { id: "Makan Siang", en: "Lunch" }
          },
          {
            day: 2, coords: "8°30'S 119°48'E",
            title: { id: "Drift Pagi & Kepulangan", en: "Morning Drift & Return" },
            desc: { id: "Sesi snorkel penutup saat visibilitas terbaik, kembali ke darat pukul 13.00 dan transfer ke bandara.", en: "Final morning snorkel at peak visibility, harbor return by 13:00, and airport transfer." },
            stay: { id: "—", en: "—" }, meals: { id: "Sarapan · Makan Siang", en: "Breakfast · Lunch" }
          }
        ]
      },
      {
        id: "phinisi-charter-6d5n",
        code: "NL-PHN-6D",
        title: { id: "Private Charter Phinisi Nusantara", en: "Private Nusantara Phinisi Charter" },
        destinationId: "pelayaran-kepulauan",
        destinationLabel: { id: "Multi-Pulau Timur", en: "Eastern Islands" },
        category: "bahari",
        tripType: "private",
        durationDays: 6,
        durationLabel: { id: "6 Hari · 5 Malam", en: "6 Days · 5 Nights" },
        pricePerPax: 18500000,
        minPax: 4,
        maxPax: 12,
        badge: { id: "Charter Utuh", en: "Full Charter" },
        ratingSample: "5.0",
        bookedCount: 7,
        image: "06-phinisi-twilight-deck.jpg",
        summary: {
          id: "Sewa penuh kapal phinisi kayu jati untuk keluarga besar atau perjalanan korporat dengan rute fleksibel.",
          en: "Exclusive full-vessel teak phinisi charter tailored for families or executive retreats on a custom route."
        },
        includes: {
          id: ["Charter eksklusif 1 kapal phinisi 5 malam", "Kapten, kru, pemandu & juru masak privat", "Kano, paddleboard & perlengkapan snorkel", "Transfer VIP bandara ke pelabuhan"],
          en: ["Exclusive 5-night full phinisi charter", "Captain, crew, guide & private chef", "Kayaks, paddleboards & snorkel kit", "VIP airport-to-pier transfers"]
        },
        excludes: {
          id: ["Tiket pesawat", "Tiket masuk kawasan sesuai jumlah tamu", "Permintaan menu impor khusus"],
          en: ["Flights", "Conservation fees per guest", "Special imported beverage requests"]
        },
        itinerary: [
          {
            day: 1, coords: "8°29'S 119°52'E",
            title: { id: "Boarding VIP & Senja Perdana", en: "VIP Boarding & Opening Sunset" },
            desc: { id: "Penyambutan di dek atas dengan minuman segar, penentuan rute bersama kapten, dan jangkar pertama.", en: "Upper-deck welcome refreshment, route review with the captain, and first sheltered anchorage." },
            stay: { id: "Suite Phinisi", en: "Phinisi Suite" }, meals: { id: "Makan Siang · Makan Malam", en: "Lunch · Dinner" }
          },
          {
            day: 2, coords: "8°35'S 119°39'E",
            title: { id: "Teluk Tersembunyi & Snorkeling", en: "Hidden Bays & Reef Drift" },
            desc: { id: "Jelajah dua titik karang terbaik tanpa jadwal tergesa-gesa, makan siang BBQ di dek.", en: "Two unhurried reef sessions followed by a freshly grilled deck lunch." },
            stay: { id: "Suite Phinisi", en: "Phinisi Suite" }, meals: { id: "Sarapan · Makan Siang · Makan Malam", en: "Breakfast · Lunch · Dinner" }
          },
          {
            day: 3, coords: "8°39'S 119°35'E",
            title: { id: "Puncak Sabana & Malam Bintang", en: "Savanna Ridge & Stargazing" },
            desc: { id: "Pendakian ringan saat senja atau fajar sesuai preferensi grup, dilanjutkan makan malam lentera kuningan.", en: "Private dawn or sunset ridge hike as preferred, concluding with a brass-lantern deck dinner." },
            stay: { id: "Suite Phinisi", en: "Phinisi Suite" }, meals: { id: "Sarapan · Makan Siang · Makan Malam", en: "Breakfast · Lunch · Dinner" }
          },
          {
            day: 4, coords: "8°26'S 119°44'E",
            title: { id: "Eksplorasi Pesisir & Kayak", en: "Coastal Kayaking & Cove Swim" },
            desc: { id: "Mendayung kayak di perairan bakau tenang dan bersantai membaca di daybed dek atas.", en: "Calm mangrove kayaking and slow reading hours on the upper sun deck daybeds." },
            stay: { id: "Suite Phinisi", en: "Phinisi Suite" }, meals: { id: "Sarapan · Makan Siang · Makan Malam", en: "Breakfast · Lunch · Dinner" }
          },
          {
            day: 5, coords: "8°31'S 119°49'E",
            title: { id: "Kunjungan Pulau & Makan Malam Penutup", en: "Island Visit & Farewell Feast" },
            desc: { id: "Mengunjungi pengrajin pesisir lokal dan menikmati jamuan penutup racikan juru masak kapal.", en: "Visit to a coastal craft community and chef's curated farewell Nusantara feast." },
            stay: { id: "Suite Phinisi", en: "Phinisi Suite" }, meals: { id: "Sarapan · Makan Siang · Makan Malam", en: "Breakfast · Lunch · Dinner" }
          },
          {
            day: 6, coords: "8°29'S 119°52'E",
            title: { id: "Tiba Kembali di Dermaga", en: "Disembarkation & Transfer" },
            desc: { id: "Sarapan terakhir di perairan tenang, check-out pukul 10.00 dan pengantaran ke bandara.", en: "Final breakfast in calm waters, 10:00 disembarkation, and private airport transfer." },
            stay: { id: "—", en: "—" }, meals: { id: "Sarapan", en: "Breakfast" }
          }
        ]
      }
    ],

    departures: [
      { id: "DEP-01", packageId: "komodo-voyage-4d3n", date: "2027-04-16", quotaTotal: 12, quotaLeft: 5, status: "available" },
      { id: "DEP-02", packageId: "komodo-voyage-4d3n", date: "2027-05-07", quotaTotal: 12, quotaLeft: 2, status: "limited" },
      { id: "DEP-03", packageId: "raja-ampat-5d4n", date: "2027-04-22", quotaTotal: 10, quotaLeft: 6, status: "available" },
      { id: "DEP-04", packageId: "bromo-overland-3d2n", date: "2027-05-14", quotaTotal: 14, quotaLeft: 8, status: "available" },
      { id: "DEP-05", packageId: "ubud-sanctuary-4d3n", date: "2027-06-03", quotaTotal: 8, quotaLeft: 4, status: "available" },
      { id: "DEP-06", packageId: "coral-drift-2d1n", date: "2027-05-22", quotaTotal: 10, quotaLeft: 0, status: "full" }
    ],

    activities: [
      {
        id: "act-snorkeling",
        category: "bahari",
        title: { id: "Snorkeling Terumbu Terjaga", en: "Curated Reef Snorkeling" },
        duration: { id: "2 – 3 Jam / Sesi", en: "2 – 3 Hours / Session" },
        level: { id: "Pemula – Menengah", en: "Beginner – Intermediate" },
        image: "05-nusantara-coral-reef.jpg",
        desc: { id: "Menjelajahi taman karang dangkal sejernih kaca dengan rasio pemandu kecil dan pengarahan konservasi.", en: "Explore crystal-clear shallow coral gardens in small guided groups with reef-safe protocols." }
      },
      {
        id: "act-trekking",
        category: "pegunungan",
        title: { id: "Trekking Fajar Bukit & Kaldera", en: "Sunrise Ridge & Caldera Trek" },
        duration: { id: "1.5 – 4 Jam", en: "1.5 – 4 Hours" },
        level: { id: "Menengah", en: "Moderate" },
        image: "03-bromo-caldera-sunrise.jpg",
        desc: { id: "Berjalan santai menuju puncak pandang vulkanik atau perbukitan sabana saat cahaya pertama menyentuh lembah.", en: "Guided early walks toward volcanic caldera rims and savanna viewpoints at first light." }
      },
      {
        id: "act-sailing",
        category: "bahari",
        title: { id: "Pelayaran Lambat Kapal Phinisi", en: "Slow Phinisi Island Hopping" },
        duration: { id: "3 – 6 Hari", en: "3 – 6 Days" },
        level: { id: "Santai", en: "Easy / Relaxed" },
        image: "06-phinisi-twilight-deck.jpg",
        desc: { id: "Berpindah dari satu teluk sunyi ke teluk lain tanpa tergesa, dilengkapi kayak dan jamuan hangat di dek kayu.", en: "Drift unhurriedly between sheltered island coves with onboard kayaks and lantern-lit deck dinners." }
      },
      {
        id: "act-culture",
        category: "budaya",
        title: { id: "Lokakarya Budaya, Tenun & Rempah", en: "Craft, Weaving & Spice Studios" },
        duration: { id: "3 – 4 Jam", en: "3 – 4 Hours" },
        level: { id: "Semua Usia", en: "All Ages" },
        image: "04-ubud-heritage-pavilion.jpg",
        desc: { id: "Belajar langsung bersama perajin lokal mengenai teknik pewarna alami, tradisi subak, dan masakan rumah Nusantara.", en: "Hands-on sessions with local artisans exploring natural dyes, subak irrigation, and heirloom recipes." }
      }
    ],

    fleet: [
      {
        id: "fleet-phinisi",
        type: "laut",
        title: { id: "Kapal Phinisi Heritage (Kayu Jati)", en: "Heritage Teak Phinisi Schooner" },
        capacity: { id: "8 – 12 Tamu · 4–6 Kabin", en: "8 – 12 Guests · 4–6 Cabins" },
        image: "06-phinisi-twilight-deck.jpg",
        specs: { id: ["Kabin AC kamar mandi dalam", "Dek atas berlentera & ruang makan terbuka", "Peralatan keselamatan navigasi & pelampung", "2 perahu tender cepat"], en: ["En-suite air-conditioned cabins", "Open lantern upper lounge & dining deck", "Full marine navigation & life-saving gear", "2 auxiliary speedboat tenders"] }
      },
      {
        id: "fleet-pavilion",
        type: "akomodasi",
        title: { id: "Vila & Paviliun Butik Nusantara", en: "Boutique Heritage Pavilions" },
        capacity: { id: "2 – 4 Tamu / Unit", en: "2 – 4 Guests / Unit" },
        image: "04-ubud-heritage-pavilion.jpg",
        specs: { id: ["Arsitektur kayu lokal & sirkulasi alami", "Terletak jauh dari keramaian jalan utama", "Menu sarapan musiman hasil petani sekitar", "Check-in & layanan kamar fleksibel"], en: ["Local timber architecture & natural airflow", "Set quietly away from main traffic corridors", "Seasonal farm-to-table morning menu", "Flexible private check-in service"] }
      },
      {
        id: "fleet-4x4",
        type: "darat",
        title: { id: "Armada Ekspedisi 4x4 & MPV Privat", en: "Private 4x4 & Executive MPV Fleet" },
        capacity: { id: "4 – 6 Tamu / Kendaraan", en: "4 – 6 Guests / Vehicle" },
        image: "03-bromo-caldera-sunrise.jpg",
        specs: { id: ["Pemeliharaan berkala sebelum keberangkatan", "Pengemudi lokal berpengalaman jalur gunung", "Tersedia air minum, P3K, dan selimut hangat", "Bagasi luas untuk tas ekspedisi"], en: ["Pre-trip mechanical inspection", "Experienced highland local drivers", "Drinking water, first-aid kit & warm blankets", "Generous luggage rack for travel bags"] }
      },
      {
        id: "fleet-speedboat",
        type: "laut",
        title: { id: "Kapal Cepat Antarpulau", en: "Inter-Island Express Speedboat" },
        capacity: { id: "8 – 14 Tamu", en: "8 – 14 Guests" },
        image: "02-raja-ampat-wayag.jpg",
        specs: { id: ["Mesin ganda terawat untuk efisiensi waktu", "Atap peneduh & ruang penyimpanan dry bag", "Radio komunikasi laut & jaket keselamatan SNI", "Akses cepat ke gosong pasir dangkal"], en: ["Twin-engine setup for reliable cruising", "Shaded deck & dry bag storage locker", "Marine VHF radio & certified life vests", "Easy bow access for secluded beaches"] }
      }
    ],

    team: [
      {
        name: "Raka Pratama (Contoh)",
        role: { id: "Pendiri & Kurator Rute", en: "Founder & Route Curator" },
        region: { id: "Flores & Papua Barat", en: "Flores & West Papua" },
        bio: { id: "Merancang rute pelayaran bebas keramaian dan mengkurasi standar akomodasi lokal sejak 2016 (profil contoh).", en: "Curating off-peak archipelago sailing routes and local stays since 2016 (sample profile)." }
      },
      {
        name: "Nadia Kusuma (Contoh)",
        role: { id: "Koordinator Perjalanan Privat", en: "Private Journey Director" },
        region: { id: "Bali & Jawa Timur", en: "Bali & East Java" },
        bio: { id: "Menangani penyusunan itinerary keluarga, perjalanan bulan madu, dan retret tim berskala kecil (profil contoh).", en: "Leads bespoke family journeys, honeymoons, and intimate team retreats (sample profile)." }
      },
      {
        name: "Bima Mahendra (Contoh)",
        role: { id: "Pemimpin Lapangan & Keselamatan Laut", en: "Lead Expedition & Marine Safety" },
        region: { id: "Kepulauan Nusa Tenggara", en: "Lesser Sunda Islands" },
        bio: { id: "Memastikan kesiapan peralatan keselamatan, prakiraan pasang surut, dan protokol ramah karang (profil contoh).", en: "Oversees safety gear checks, tide briefings, and reef-safe operations (sample profile)." }
      }
    ],

    testimonials: [
      {
        id: "TEST-01",
        name: "Dimas & Laras Wijaya (Contoh)",
        origin: { id: "Jakarta", en: "Jakarta" },
        trip: { id: "Ekspedisi Layar Komodo 4H3M", en: "Komodo 4D3N Sailing" },
        date: "2026-08",
        rating: 5,
        quote: {
          id: "Perjalanan paling tenang yang pernah kami jalani. Dari penjemputan di bandara hingga fajar di Padar, ritme waktunya terasa pas tanpa tergesa-gesa. (Testimoni contoh)",
          en: "The calmest journey we have experienced. From airport pickup to sunrise on Padar Island, the pacing felt unhurried and deeply thoughtful. (Sample testimonial)"
        }
      },
      {
        id: "TEST-02",
        name: "Siti Rahmawati (Contoh)",
        origin: { id: "Bandung", en: "Bandung" },
        trip: { id: "Retret Budaya Ubud 4H3M", en: "Ubud Heritage Retreat 4D3N" },
        date: "2026-09",
        rating: 5,
        quote: {
          id: "Paviliun jatinya teduh sekali menghadap sawah berkabut. Lokakarya bersama perajin tenun memberi perspektif baru untuk seluruh keluarga kami. (Testimoni contoh)",
          en: "The teak pavilion above the misty rice fields was extraordinary. Visiting the weaving studio gave our entire family lasting memories. (Sample testimonial)"
        }
      },
      {
        id: "TEST-03",
        name: "Henrik Lindholm (Contoh)",
        origin: { id: "Copenhagen", en: "Copenhagen" },
        trip: { id: "Jejak Karst Wayag 5H4M", en: "Wayag Karst Voyage 5D4N" },
        date: "2026-10",
        rating: 5,
        quote: {
          id: "Komunikasi jelas sejak awal, kru kapal ramah dan sangat menjaga terumbu karang. Kami tiba di puncak Wayag saat laguna benar-benar sunyi. (Testimoni contoh)",
          en: "Clear communication from day one, attentive crew, and genuine reef conservation habits. We reached Wayag's ridge while the lagoon was completely silent. (Sample testimonial)"
        }
      }
    ],

    guides: [
      {
        id: "G-01",
        category: "persiapan",
        title: { id: "Checklist Barang Bawaan Ekspedisi", en: "Essential Expedition Packing List" },
        image: "01-komodo-padar-dawn.jpg",
        items: {
          id: ["Tas lunak (duffel bag) agar hemat ruang kabin", "Sepatu trekking ringan & sandal tahan air", "Tabir surya ramah terumbu karang (tanpa oxybenzone)", "Pakaian berlapis untuk udara fajar pegunungan", "Obat pribadi & kantong kedap air untuk ponsel"],
          en: ["Soft duffel bag for easy cabin stowage", "Light trail shoes & water sandals", "Reef-safe sunscreen (oxybenzone-free)", "Warm layers for highland sunrise winds", "Personal medication & waterproof phone pouch"]
        }
      },
      {
        id: "G-02",
        category: "cuaca",
        title: { id: "Kalender Musim & Visibilitas Terbaik", en: "Seasonal Weather & Visibility Guide" },
        image: "02-raja-ampat-wayag.jpg",
        items: {
          id: ["Komodo & Flores: April–November cenderung cerah & tenang", "Raja Ampat: Oktober–April memiliki laut paling teduh", "Bromo & Tengger: Mei–Oktober terbaik untuk fajar jernih", "Selalu pantau pembaruan cuaca BMKG 48 jam sebelum berangkat"],
          en: ["Komodo & Flores: April–November brings dry skies and calm seas", "Raja Ampat: October–April offers the smoothest crossings", "Bromo & Tengger: May–October yields crisp sunrise visibility", "Always monitor BMKG marine forecasts 48 hours pre-departure"]
        }
      },
      {
        id: "G-03",
        category: "keselamatan",
        title: { id: "Etika Alam & Standar Keselamatan", en: "Conservation Etiquette & Safety" },
        image: "05-nusantara-coral-reef.jpg",
        items: {
          id: ["Gunakan pelampung saat arus sedang dan ikuti aba-aba pemandu", "Jaga jarak aman dari komodo & satwa liar lain", "Kurangi plastik sekali pakai dengan botol minum isi ulang", "Jangan mengambil pasir, kerang, atau fragmen karang dari kawasan"],
          en: ["Wear a flotation vest in moderate currents and follow your guide", "Maintain safe distances around Komodo dragons and wildlife", "Bring a refillable bottle to minimize single-use plastics", "Never remove sand, shells, or coral fragments from protected parks"]
        }
      }
    ],

    faqs: [
      {
        cat: "pemesanan",
        q: { id: "Bagaimana cara melakukan pemesanan & konfirmasi?", en: "How do I book and confirm a journey?" },
        a: { id: "Kirim kebutuhan perjalanan melalui formulir Konsultasi & Pemesanan. Anda akan memperoleh kode pesanan unik (contoh NL-2026-XXXX) dan dapat melanjutkan konfirmasi langsung via WhatsApp. Pembayaran dikonfirmasi secara manual oleh admin.", en: "Submit your preferences via the Consultation & Booking form. You will receive a unique booking code (e.g. NL-2026-XXXX) and can proceed to WhatsApp confirmation. Payments are manually verified by our admin team." }
      },
      {
        cat: "pemesanan",
        q: { id: "Apakah tersedia fitur cek status pesanan?", en: "Can I check my booking status online?" },
        a: { id: "Ya. Masukkan kode pesanan Anda di halaman Konsultasi & Pemesanan untuk melihat tahapan alur: Pemesanan → Konfirmasi → Berangkat → Selesai.", en: "Yes. Enter your booking code on the Consultation & Booking page to track its stage: Ordered → Confirmed → Departed → Completed." }
      },
      {
        cat: "jadwal",
        q: { id: "Bagaimana aturan perubahan jadwal atau pembatalan?", en: "What is the rescheduling and cancellation policy?" },
        a: { id: "Perubahan jadwal umumnya dapat diajukan paling lambat 14 hari sebelum keberangkatan selama kuota tersedia (ketentuan contoh; sesuaikan kebijakan operasional bisnis Anda).", en: "Date changes may generally be requested up to 14 days prior to departure subject to availability (sample policy; customize to match your company terms)." }
      },
      {
        cat: "cuaca",
        q: { id: "Apa yang terjadi jika cuaca buruk membatalkan pelayaran?", en: "What happens if severe weather halts sailing?" },
        a: { id: "Keselamatan menjadi prioritas utama. Jika otoritas pelabuhan menunda izin layar, rute akan dialihkan ke destinasi darat yang aman atau dijadwalkan ulang sesuai kesepakatan.", en: "Safety always comes first. If harbor authorities restrict sailing, routes pivot to safe land alternatives or are rescheduled by mutual agreement." }
      },
      {
        cat: "fasilitas",
        q: { id: "Apakah harga sudah termasuk tiket pesawat?", en: "Are flights included in the package prices?" },
        a: { id: "Harga indikatif yang tertera belum termasuk tiket pesawat domestik maupun internasional, kecuali disebutkan khusus dalam penawaran privat tertulis.", en: "Indicative rates exclude domestic and international flights unless explicitly specified in a written private proposal." }
      }
    ],

    pickups: [
      {
        id: "PK-LBJ",
        city: { id: "Labuan Bajo (Bandara LBJ & Dermaga VIP)", en: "Labuan Bajo (LBJ Airport & VIP Pier)" },
        region: { id: "Nusa Tenggara Timur", en: "East Nusa Tenggara" },
        coords: "-8.4867, 119.8891",
        time: { id: "07.30 – 17.00 WITA", en: "07:30 – 17:00 WITA" },
        note: { id: "Titik temu utama untuk seluruh ekspedisi Komodo & Flores (alamat contoh).", en: "Primary meeting point for all Komodo & Flores voyages (sample location)." },
        mapsUrl: "https://maps.google.com/?q=-8.4867,119.8891"
      },
      {
        id: "PK-DPS",
        city: { id: "Denpasar & Ubud (Bandara Ngurah Rai DPS)", en: "Denpasar & Ubud (Ngurah Rai DPS)" },
        region: { id: "Bali", en: "Bali" },
        coords: "-8.7482, 115.1672",
        time: { id: "06.00 – 21.00 WITA", en: "06:00 – 21:00 WITA" },
        note: { id: "Penjemputan langsung di pintu kedatangan domestik/internasional atau lobi hotel area Ubud & Seminyak.", en: "Direct pickup at domestic/international arrivals or hotel lobbies across Ubud & Seminyak." },
        mapsUrl: "https://maps.google.com/?q=-8.7482,115.1672"
      },
      {
        id: "PK-SUB",
        city: { id: "Surabaya (Bandara Juanda SUB) & Stasiun Malang", en: "Surabaya (Juanda SUB) & Malang Station" },
        region: { id: "Jawa Timur", en: "East Java" },
        coords: "-7.3798, 112.7875",
        time: { id: "08.00 – 18.00 WIB", en: "08:00 – 18:00 WIB" },
        note: { id: "Titik keberangkatan ekspedisi darat Bromo & kawasan pegunungan Tengger.", en: "Departure hub for Bromo & Tengger highland overland expeditions." },
        mapsUrl: "https://maps.google.com/?q=-7.3798,112.7875"
      },
      {
        id: "PK-SOQ",
        city: { id: "Sorong (Bandara Domine Eduard Osok SOQ)", en: "Sorong (Domine Eduard Osok SOQ)" },
        region: { id: "Papua Barat Daya", en: "Southwest Papua" },
        coords: "-0.8920, 131.2870",
        time: { id: "06.30 – 16.00 WIT", en: "06:30 – 16:00 WIT" },
        note: { id: "Gerbang utama menuju kapal cepat Waisai dan titik boarding charter Raja Ampat.", en: "Gateway to Waisai express ferries and Raja Ampat private charter boarding." },
        mapsUrl: "https://maps.google.com/?q=-0.8920,131.2870"
      }
    ],

    bookings: [
      {
        code: "NL-2026-8401",
        name: "Andi Saputra (Demo)",
        email: "andi.demo@contoh.id",
        phone: "081200001122",
        packageId: "komodo-voyage-4d3n",
        packageTitle: "Ekspedisi Layar Komodo & Padar",
        date: "2027-04-16",
        pax: 4,
        estimatedTotal: 32640000,
        status: "dikonfirmasi",
        pickupId: "PK-LBJ",
        notes: "Minta menu vegetarian untuk 1 peserta.",
        createdAt: "2026-12-20T09:15:00Z"
      },
      {
        code: "NL-2026-8402",
        name: "Maya Kartika (Demo)",
        email: "maya.demo@contoh.id",
        phone: "081200003344",
        packageId: "ubud-sanctuary-4d3n",
        packageTitle: "Retret Budaya & Subak Ubud",
        date: "2027-06-03",
        pax: 2,
        estimatedTotal: 13600000,
        status: "pemesanan",
        pickupId: "PK-DPS",
        notes: "Perjalanan ulang tahun pernikahan.",
        createdAt: "2026-12-23T14:30:00Z"
      },
      {
        code: "NL-2026-8403",
        name: "Budi Santoso (Demo)",
        email: "budi.demo@contoh.id",
        phone: "081200005566",
        packageId: "bromo-overland-3d2n",
        packageTitle: "Jejak Vulkanik Bromo & Tengger",
        date: "2027-05-14",
        pax: 6,
        estimatedTotal: 23184000,
        status: "berangkat",
        pickupId: "PK-SUB",
        notes: "Penjemputan Stasiun Malang.",
        createdAt: "2026-12-18T07:45:00Z"
      },
      {
        code: "NL-2026-8404",
        name: "Clara Tan (Demo)",
        email: "clara.demo@contoh.id",
        phone: "081200007788",
        packageId: "raja-ampat-5d4n",
        packageTitle: "Jejak Karst Wayag & Piaynemo",
        date: "2027-04-22",
        pax: 2,
        estimatedTotal: 29600000,
        status: "selesai",
        pickupId: "PK-SOQ",
        notes: "Dokumentasi bawah air diminta.",
        createdAt: "2026-12-10T11:20:00Z"
      }
    ],

    activityLog: [
      { time: "2026-12-23 14:30", text: "Pesanan baru masuk: NL-2026-8402 (Retret Budaya & Subak Ubud)" },
      { time: "2026-12-21 10:05", text: "Status NL-2026-8401 diperbarui menjadi Dikonfirmasi" },
      { time: "2026-12-19 16:40", text: "Jadwal keberangkatan Komodo 16 Apr 2027 diperbarui (sisa 5 kuota)" }
    ],

    deletedItems: [],

    i18n: {
      id: {
        nav_home: "Beranda",
        nav_dest_group: "Destinasi",
        nav_dest: "Destinasi Wisata",
        nav_dest_detail: "Detail Destinasi",
        nav_area: "Area & Titik Penjemputan",
        nav_pkg_group: "Paket & Trip",
        nav_pkg: "Paket Perjalanan",
        nav_itinerary: "Detail Paket & Itinerary",
        nav_private: "Paket Privat & Grup",
        nav_transport: "Transportasi & Akomodasi",
        nav_exp_group: "Pengalaman",
        nav_activity: "Aktivitas & Pengalaman",
        nav_gallery: "Galeri Perjalanan",
        nav_guide: "Panduan Perjalanan",
        nav_about_group: "Tentang",
        nav_about: "Tentang Operator",
        nav_testi: "Testimoni Wisatawan",
        nav_faq: "FAQ & Kebijakan",
        nav_book: "Pesan Trip",
        search_placeholder: "Cari destinasi, paket, aktivitas, atau FAQ...",
        search_btn: "Cari",
        compare_btn: "Bandingkan",
        favorites_btn: "Favorit",
        footer_tagline: "Kurator perjalanan dan ekspedisi laut-darat Nusantara dengan ritme lambat, standar keselamatan jelas, dan layanan personal.",
        footer_pages: "Halaman Utama",
        footer_info: "Informasi & Bantuan",
        footer_contact: "Hubungi Kami",
        footer_demo_note: "Catatan: Seluruh harga, testimoni, profil tim, jadwal, dan kode pesanan adalah data contoh (DEMO).",
        admin_link: "Panel Admin CMS",
        action_wa: "WhatsApp",
        action_call: "Telepon",
        action_loc: "Lokasi",
        action_book: "Pesan"
      },
      en: {
        nav_home: "Home",
        nav_dest_group: "Destinations",
        nav_dest: "Destinations",
        nav_dest_detail: "Destination Detail",
        nav_area: "Service Area & Pickups",
        nav_pkg_group: "Journeys",
        nav_pkg: "Travel Packages",
        nav_itinerary: "Package & Itinerary",
        nav_private: "Private & Group Trips",
        nav_transport: "Transport & Stays",
        nav_exp_group: "Experiences",
        nav_activity: "Activities",
        nav_gallery: "Travel Gallery",
        nav_guide: "Travel Guide",
        nav_about_group: "About",
        nav_about: "About Operator",
        nav_testi: "Traveler Reviews",
        nav_faq: "FAQ & Policies",
        nav_book: "Book Trip",
        search_placeholder: "Search destinations, packages, activities, or FAQs...",
        search_btn: "Search",
        compare_btn: "Compare",
        favorites_btn: "Saved",
        footer_tagline: "Archipelago overland and maritime expedition curator built on unhurried pacing, clear safety standards, and personal hosting.",
        footer_pages: "Explore Pages",
        footer_info: "Guide & Policies",
        footer_contact: "Contact Desk",
        footer_demo_note: "Note: All prices, reviews, team profiles, schedules, and booking codes shown are illustrative DEMO data.",
        admin_link: "Admin CMS Panel",
        action_wa: "WhatsApp",
        action_call: "Call",
        action_loc: "Map",
        action_book: "Book"
      }
    }
  };

  const STORAGE_KEY = "nl_cms_state_v1";

  function loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Object.assign({}, DEFAULT_DATA, parsed, {
          meta: Object.assign({}, DEFAULT_DATA.meta, parsed.meta || {}),
          i18n: DEFAULT_DATA.i18n
        });
      }
    } catch (e) {
      console.warn("LocalStorage unavailable, using default data.");
    }
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }

  function saveData(nextData) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
    } catch (e) {
      console.warn("Could not persist state to localStorage.");
    }
    window.NL_DATA = nextData;
  }

  function resetData() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
    window.NL_DATA = JSON.parse(JSON.stringify(DEFAULT_DATA));
    return window.NL_DATA;
  }

  window.NL_DEFAULT_DATA = DEFAULT_DATA;
  window.NL_DATA = loadData();
  window.NL_STORE = { load: loadData, save: saveData, reset: resetData, key: STORAGE_KEY };
})();
