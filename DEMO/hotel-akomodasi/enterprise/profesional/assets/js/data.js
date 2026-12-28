/**
 * Database Demo Lokal — Kaluna Hideaway (Enterprise Professional)
 * Semua perubahan dari Panel Admin tersimpan otomatis di localStorage browser.
 * Untuk menghubungkan database nyata (Supabase), lihat KONFIGURASI_DAN_INTEGRASI.txt.
 */
window.KALUNA_SEED_DATA = {
  "settings": {
    "brandName": "Kaluna Hideaway",
    "tagline": {
      "id": "Tempat pulang yang tenang di balik lengkungan cahaya pagi.",
      "en": "A serene highland sanctuary framed by arched morning light."
    },
    "domain": "https://contoh-domain-kalunahideaway.com",
    "whatsappReservation": "6281234567890",
    "whatsappConcierge": "6281234567891",
    "whatsappEvents": "6281234567892",
    "email": "reservasi@contoh-kalunahideaway.com",
    "phone": "+62 812-3456-7890",
    "checkInTime": "14:00",
    "checkOutTime": "12:00",
    "address": "Jl. Perbukitan Sejuk No. 18, Bandung Utara, Jawa Barat 40391 (Alamat Contoh)",
    "announcement": {
      "enabled": true,
      "textId": "Promo Contoh Musim Tenang: hemat hingga 15% untuk menginap minimal 2 malam.",
      "textEn": "Sample Quiet Season Offer: save up to 15% on stays of 2 nights or more.",
      "ctaId": "Lihat Penawaran",
      "ctaEn": "View Offers"
    },
    "searchConsoleCode": "",
    "ga4Id": "",
    "metaPixelId": "",
    "peakSeasons": [
      {
        "label": "Libur Akhir Tahun (Contoh)",
        "startDate": "2026-12-20",
        "endDate": "2027-01-05"
      },
      {
        "label": "Musim Libur Panjang (Contoh)",
        "startDate": "2027-06-15",
        "endDate": "2027-07-10"
      }
    ]
  },
  "media": [
    {
      "code": "KH-01",
      "file": "kaluna-hero-exterior.webp",
      "cat": "hero",
      "page": "Beranda, Tentang Hotel, Pengalaman, Galeri",
      "titleId": "Fasad Lengkung & Cahaya Pagi",
      "titleEn": "Main Limestone Arch at Sunrise",
      "altId": "Fasad lengkung batu kapur Kaluna Hideaway menghadap lembah berkabut saat matahari terbit",
      "altEn": "Arched limestone facade of Kaluna Hideaway opening toward misty sunrise hills"
    },
    {
      "code": "KH-02",
      "file": "kaluna-infinity-pool.webp",
      "cat": "facility",
      "page": "Beranda, Fasilitas Hotel, Galeri",
      "titleId": "Kolam Renang Air Hangat 30°C",
      "titleEn": "Heated Horizon Infinity Pool",
      "altId": "Kolam renang tanpa batas air hangat menghadap perbukitan berkabut pagi",
      "altEn": "Heated infinity pool overlooking misty highland ridges at dawn"
    },
    {
      "code": "KH-03",
      "file": "kaluna-arch-suite.webp",
      "cat": "room",
      "page": "Tipe Kamar, Detail Kamar, Paket Menginap, Galeri",
      "titleId": "Kaluna Arch Suite · 48 m²",
      "titleEn": "Kaluna Arch Suite · 48 m²",
      "altId": "Interior Kaluna Arch Suite dengan ranjang king linen dan jendela lengkung menghadap perbukitan",
      "altEn": "Kaluna Arch Suite interior with linen king bed and tall arched valley window"
    },
    {
      "code": "KH-04",
      "file": "kaluna-horizon-pool-villa.webp",
      "cat": "room",
      "page": "Beranda, Tipe Kamar, Detail Kamar, Paket Menginap, Galeri",
      "titleId": "Horizon Pool Villa · 95 m²",
      "titleEn": "Horizon Pool Villa · 95 m²",
      "altId": "Teras pribadi Horizon Pool Villa dengan kolam renang air hangat batu alam menghadap lembah",
      "altEn": "Private Horizon Pool Villa terrace with heated stone plunge pool overlooking valley"
    },
    {
      "code": "KH-05",
      "file": "kaluna-embun-dining.webp",
      "cat": "dining",
      "page": "Beranda, Restoran & Dining, Ruang Acara, Galeri",
      "titleId": "Restoran Embun & Teras Teh",
      "titleEn": "Embun Dining & Tea Terrace",
      "altId": "Restoran Embun dengan lengkungan batu kapur, meja kayu jati, dan lampu gantung kuningan",
      "altEn": "Embun Dining pavilion with limestone arches, oak tables, and brushed brass pendants"
    },
    {
      "code": "KH-06",
      "file": "kaluna-soraia-spa.webp",
      "cat": "facility",
      "page": "Beranda, Fasilitas Hotel, Pengalaman, Galeri",
      "titleId": "Soraia Botanical Spa",
      "titleEn": "Soraia Botanical Spa",
      "altId": "Soraia Botanical Spa dengan bak rendam batu travertine di samping jendela lengkung taman bambu",
      "altEn": "Soraia Botanical Spa featuring carved travertine soaking tub beside arched bamboo garden window"
    }
  ],
  "videos": [
    {
      "id": "vid-1",
      "titleId": "Pagi Pertama di Kaluna Hideaway",
      "titleEn": "First Morning at Kaluna Hideaway",
      "provider": "YouTube",
      "url": "https://www.youtube.com/embed/dQw4w9WgXcQ",
      "duration": "02:18"
    },
    {
      "id": "vid-2",
      "titleId": "Arsitektur Lengkungan & Cahaya",
      "titleEn": "Arched Forms & Natural Light",
      "provider": "Vimeo",
      "url": "https://player.vimeo.com/video/76979871",
      "duration": "01:45"
    }
  ],
  "rooms": [
    {
      "id": "room-arch-suite",
      "slug": "kaluna-arch-suite",
      "nameId": "Kaluna Arch Suite",
      "nameEn": "Kaluna Arch Suite",
      "category": "suite",
      "sizeSqm": 48,
      "adults": 2,
      "children": 1,
      "bedId": "1 King Bed (200×200 cm)",
      "bedEn": "1 King Bed (200×200 cm)",
      "viewId": "Matahari Terbit & Lembah",
      "viewEn": "Sunrise & Valley",
      "inventory": 4,
      "priceNormal": 1850000,
      "priceWeekend": 2350000,
      "pricePeak": 2850000,
      "img": "kaluna-arch-suite.webp",
      "descId": "Suite utama dengan jendela lengkung menghadap timur, dinding kapur lembut, dan bak rendam batu alam (data contoh).",
      "descEn": "East-facing arched suite featuring limestone walls, teak accents, and a stone soaking tub (sample data).",
      "status": "published"
    },
    {
      "id": "room-valley-villa",
      "slug": "valley-mist-villa",
      "nameId": "Valley Mist Villa",
      "nameEn": "Valley Mist Villa",
      "category": "villa",
      "sizeSqm": 76,
      "adults": 2,
      "children": 2,
      "bedId": "1 Super King + Sofa Bed",
      "bedEn": "1 Super King + Daybed",
      "viewId": "Perbukitan & Kabut Pagi",
      "viewEn": "Hillside & Morning Mist",
      "inventory": 3,
      "priceNormal": 2950000,
      "priceWeekend": 3550000,
      "pricePeak": 4250000,
      "img": "kaluna-horizon-pool-villa.webp",
      "descId": "Vila terpisah dengan dek kayu pribadi 22 m² menghadap perbukitan berkabut (data contoh).",
      "descEn": "Standalone hillside villa with a private 22 m² timber deck (sample data).",
      "status": "published"
    },
    {
      "id": "room-horizon-pool",
      "slug": "horizon-pool-villa",
      "nameId": "Horizon Pool Villa",
      "nameEn": "Horizon Pool Villa",
      "category": "villa",
      "sizeSqm": 95,
      "adults": 2,
      "children": 2,
      "bedId": "1 Super King Canopy",
      "bedEn": "1 Super King Canopy",
      "viewId": "Panorama 180° Lembah",
      "viewEn": "180° Valley Panorama",
      "inventory": 2,
      "priceNormal": 3850000,
      "priceWeekend": 4450000,
      "pricePeak": 4950000,
      "img": "kaluna-horizon-pool-villa.webp",
      "descId": "Vila tertinggi dengan kolam renang air hangat pribadi dan layanan host terjadwal (data contoh).",
      "descEn": "Flagship villa offering a heated private plunge pool and dedicated host (sample data).",
      "status": "published"
    },
    {
      "id": "room-canopy-loft",
      "slug": "canopy-loft",
      "nameId": "Canopy Loft",
      "nameEn": "Canopy Loft",
      "category": "suite",
      "sizeSqm": 58,
      "adults": 2,
      "children": 1,
      "bedId": "1 Queen Mezzanine",
      "bedEn": "1 Queen Mezzanine",
      "viewId": "Hutan Pinus",
      "viewEn": "Pine Forest Canopy",
      "inventory": 3,
      "priceNormal": 2150000,
      "priceWeekend": 2650000,
      "pricePeak": 3150000,
      "img": "kaluna-arch-suite.webp",
      "descId": "Ruang dua tingkat di antara pepohonan pinus dengan sudut baca terang (data contoh).",
      "descEn": "Two-level retreat nestled beneath pine canopies with a bright reading corner (sample data).",
      "status": "published"
    },
    {
      "id": "room-garden-pavilion",
      "slug": "garden-courtyard-pavilion",
      "nameId": "Garden Courtyard Pavilion",
      "nameEn": "Garden Courtyard Pavilion",
      "category": "pavilion",
      "sizeSqm": 42,
      "adults": 2,
      "children": 1,
      "bedId": "1 King / 2 Twin Bed",
      "bedEn": "1 King / 2 Twin Beds",
      "viewId": "Taman Dalam & Rempah",
      "viewEn": "Inner Herb Courtyard",
      "inventory": 5,
      "priceNormal": 1650000,
      "priceWeekend": 1950000,
      "pricePeak": 2450000,
      "img": "kaluna-arch-suite.webp",
      "descId": "Akses lantai dasar tanpa tangga langsung menuju taman rempah yang teduh (data contoh).",
      "descEn": "Step-free ground-floor pavilion opening onto our shaded herb garden (sample data).",
      "status": "published"
    },
    {
      "id": "room-family-sanctuary",
      "slug": "family-sanctuary",
      "nameId": "Family Sanctuary",
      "nameEn": "Family Sanctuary",
      "category": "villa",
      "sizeSqm": 110,
      "adults": 4,
      "children": 2,
      "bedId": "1 King + 2 Twin Bed",
      "bedEn": "1 King + 2 Twin Beds",
      "viewId": "Taman & Punggung Bukit",
      "viewEn": "Garden & Ridge View",
      "inventory": 2,
      "priceNormal": 4100000,
      "priceWeekend": 4700000,
      "pricePeak": 4950000,
      "img": "kaluna-arch-suite.webp",
      "descId": "Dua kamar tidur terhubung dengan ruang makan keluarga yang lega dan tenang (data contoh).",
      "descEn": "Two connected bedrooms framing a generous family dining lounge (sample data).",
      "status": "published"
    }
  ],
  "addons": [
    {
      "id": "addon-spa",
      "nameId": "Ritual Pijat Aroma 90 Menit",
      "nameEn": "90-Min Botanical Massage",
      "price": 450000
    },
    {
      "id": "addon-breakfast",
      "nameId": "Sarapan Teras / Floating",
      "nameEn": "Terrace / Floating Breakfast",
      "price": 350000
    },
    {
      "id": "addon-transfer",
      "nameId": "Antar-Jemput Stasiun / Bandara",
      "nameEn": "Private Station/Airport Transfer",
      "price": 380000
    },
    {
      "id": "addon-dinner",
      "nameId": "Makan Malam Lentera 4 Sajian",
      "nameEn": "4-Course Lantern Dinner",
      "price": 890000
    }
  ],
  "promos": [
    {
      "id": "p-1",
      "code": "TENANG15",
      "titleId": "Hemat 15% Menginap Min. 2 Malam",
      "titleEn": "Save 15% on 2+ Night Stays",
      "discount": 15,
      "minNights": 2,
      "startDate": "2026-12-15",
      "endDate": "2027-03-25",
      "status": "published"
    },
    {
      "id": "p-2",
      "code": "AWAL10",
      "titleId": "Early Bird 10% (H-21)",
      "titleEn": "Early Bird 10% (21 Days Prior)",
      "discount": 10,
      "minNights": 1,
      "startDate": "2026-12-20",
      "endDate": "2027-04-24",
      "status": "published"
    }
  ],
  "reviews": [
    {
      "id": "rev-1",
      "name": "Nadia Pratama (Contoh)",
      "origin": "Jakarta Selatan",
      "room": "Kaluna Arch Suite",
      "rating": 5,
      "quoteId": "Cahaya pagi yang masuk lewat jendela lengkungnya membuat kami benar-benar lupa kesibukan kerja. Proses konfirmasi via WhatsApp juga rapi.",
      "quoteEn": "Morning light through the arched window quieted our week instantly. Reservation care was remarkably clear.",
      "approved": true
    },
    {
      "id": "rev-2",
      "name": "Dimas & Laras (Contoh)",
      "origin": "Surabaya",
      "room": "Horizon Pool Villa",
      "rating": 5,
      "quoteId": "Kolam air hangat pribadinya nyaman dinikmati sejak subuh. Sarapan hangat dan teh sorenya jadi momen favorit.",
      "quoteEn": "The heated private pool felt wonderful at dawn. Morning breakfast and afternoon tea became daily rituals.",
      "approved": true
    },
    {
      "id": "rev-3",
      "name": "Hannah Lee (Contoh)",
      "origin": "Singapore",
      "room": "Valley Mist Villa",
      "rating": 5,
      "quoteId": "Tenang, bersih, arsitektur batu kapur yang tidak berlebihan, dan staf yang sangat ramah.",
      "quoteEn": "Thoughtful limestone architecture, zero visual clutter, and genuinely kind staff.",
      "approved": true
    }
  ],
  "faqs": [
    {
      "id": "f-1",
      "cat": "booking",
      "qId": "Bagaimana alur reservasi dan pembayarannya?",
      "qEn": "How do reservations and payments work?",
      "aId": "Kirim permintaan melalui formulir website untuk mendapatkan kode KLN-XXXX. Tim kami memverifikasi ketersediaan dan mengirim instruksi transfer manual lewat WhatsApp resmi.",
      "aEn": "Submit an inquiry to receive a KLN-XXXX reference code. Our desk confirms availability and shares manual transfer steps."
    },
    {
      "id": "f-2",
      "cat": "policy",
      "qId": "Pukul berapa waktu check-in dan check-out?",
      "qEn": "What are check-in and check-out times?",
      "aId": "Check-in dimulai pukul 14:00 WIB dan check-out maksimal pukul 12:00 WIB.",
      "aEn": "Check-in starts at 14:00 and check-out is by 12:00."
    },
    {
      "id": "f-3",
      "cat": "rooms",
      "qId": "Apakah tersedia kamar ramah lansia / tanpa tangga?",
      "qEn": "Are step-free rooms available?",
      "aId": "Ya, tipe Garden Courtyard Pavilion berada di lantai dasar tanpa tangga dengan akses taman langsung.",
      "aEn": "Yes, Garden Courtyard Pavilion offers ground-floor step-free access directly to the garden."
    },
    {
      "id": "f-4",
      "cat": "facilities",
      "qId": "Apakah kolam renang menggunakan air hangat?",
      "qEn": "Is the infinity pool heated?",
      "aId": "Ya, kolam utama dan kolam pribadi di Horizon Pool Villa dijaga hangat lembut 30–32°C.",
      "aEn": "Yes, both the main pool and private Horizon pools stay gently heated between 30–32°C."
    }
  ],
  "reservations": [
    {
      "id": "r-1",
      "code": "KLN-2026-A84K",
      "guestName": "Aulia Rahman (Contoh)",
      "email": "aulia.contoh@email.com",
      "phone": "6281211112222",
      "roomId": "room-arch-suite",
      "roomName": "Kaluna Arch Suite",
      "checkIn": "2026-12-25",
      "checkOut": "2026-12-27",
      "nights": 2,
      "adults": 2,
      "children": 0,
      "total": 3920000,
      "status": "confirmed",
      "notes": "DP 50% terverifikasi manual (contoh).",
      "isNew": false
    },
    {
      "id": "r-2",
      "code": "KLN-2026-M39P",
      "guestName": "Kevin & Maya Tanaka (Contoh)",
      "email": "kevin.contoh@email.com",
      "phone": "6281333334444",
      "roomId": "room-horizon-pool",
      "roomName": "Horizon Pool Villa",
      "checkIn": "2026-12-24",
      "checkOut": "2026-12-26",
      "nights": 2,
      "adults": 2,
      "children": 0,
      "total": 9040000,
      "status": "checkin",
      "notes": "Check-in pukul 14:15.",
      "isNew": false
    },
    {
      "id": "r-3",
      "code": "KLN-2026-Q72T",
      "guestName": "Hendra Gunawan (Contoh)",
      "email": "hendra.contoh@email.com",
      "phone": "6281555556666",
      "roomId": "room-family-sanctuary",
      "roomName": "Family Sanctuary",
      "checkIn": "2026-12-29",
      "checkOut": "2026-12-31",
      "nights": 2,
      "adults": 4,
      "children": 2,
      "total": 9180000,
      "status": "pending",
      "notes": "",
      "isNew": true
    }
  ],
  "blockedDates": [
    {
      "id": "blk-1",
      "roomId": "room-canopy-loft",
      "startDate": "2026-12-31",
      "endDate": "2027-01-01",
      "reason": "Perawatan rutin kayu & kaca (contoh)"
    }
  ],
  "seoPages": [
    {
      "file": "index.html",
      "label": "01. Beranda Hotel",
      "title": "Kaluna Hideaway – Hotel Butik & Vila Tenang di Dataran Tinggi",
      "desc": "Nikmati ketenangan arsitektur lengkung dan matahari terbit di Kaluna Hideaway. Cek ketersediaan kamar, bandingkan suite, dan kirim reservasi langsung.",
      "kw": "hotel butik tenang bandung",
      "schema": "Hotel"
    },
    {
      "file": "pages/tentang-hotel.html",
      "label": "02. Tentang Hotel",
      "title": "Tentang Kaluna Hideaway – Cerita & Konsep Hospitality",
      "desc": "Kenali filosofi arsitektur lengkung, tim layanan hangat, dan nilai keberlanjutan lokal di Kaluna Hideaway.",
      "kw": "tentang kaluna hideaway",
      "schema": "AboutPage"
    },
    {
      "file": "pages/tipe-kamar.html",
      "label": "03. Tipe Kamar",
      "title": "Tipe Kamar & Vila – Bandingkan Suite di Kaluna Hideaway",
      "desc": "Jelajahi 6 kategori suite dan vila berarsitektur lengkung lengkap dengan tarif musiman, favorit, dan fitur bandingkan hingga 3 kamar.",
      "kw": "tipe kamar vila kaluna",
      "schema": "CollectionPage"
    },
    {
      "file": "pages/detail-kamar.html",
      "label": "04. Detail Kamar",
      "title": "Detail Kamar & Estimasi Tarif – Kaluna Hideaway",
      "desc": "Lihat konfigurasi tempat tidur, fasilitas kamar, kebijakan menginap, dan kalkulator estimasi tarif normal, akhir pekan, serta musim ramai.",
      "kw": "kaluna arch suite harga",
      "schema": "HotelRoom"
    },
    {
      "file": "pages/fasilitas-hotel.html",
      "label": "05. Fasilitas Hotel",
      "title": "Fasilitas Hotel – Kolam Air Hangat, Spa & Paviliun Yoga",
      "desc": "Nikmati kolam renang tanpa batas air hangat, Soraia Botanical Spa, paviliun yoga, ruang pertemuan intim, dan layanan shuttle.",
      "kw": "fasilitas kaluna hideaway",
      "schema": "CollectionPage"
    },
    {
      "file": "pages/restoran-dining.html",
      "label": "06. Restoran & Dining",
      "title": "Restoran & Dining – Restoran Embun & Teras Teh Kabut",
      "desc": "Temukan menu musiman Nusantara di Restoran Embun, ritual teh sore di Teras Teh Kabut, serta layanan makan di kamar 24 jam.",
      "kw": "restoran embun kaluna",
      "schema": "Restaurant"
    },
    {
      "file": "pages/paket-menginap.html",
      "label": "07. Paket Menginap",
      "title": "Paket Menginap & Perbandingan Benefit – Kaluna Hideaway",
      "desc": "Bandingkan paket pasangan, honeymoon kolam hangat, dan akhir pekan keluarga lengkap dengan benefit serta syarat berlaku.",
      "kw": "paket menginap hotel",
      "schema": "CollectionPage"
    },
    {
      "file": "pages/pengalaman-aktivitas.html",
      "label": "08. Pengalaman & Aktivitas",
      "title": "Pengalaman & Aktivitas – Jalan Pagi & Ritual Teh Lokal",
      "desc": "Ikuti jalan pagi menyusuri punggung bukit, ritual seduh teh lokal, hingga kunjungan kebun organik di sekitar properti.",
      "kw": "aktivitas menginap lembang",
      "schema": "CollectionPage"
    },
    {
      "file": "pages/galeri-properti.html",
      "label": "09. Galeri Properti",
      "title": "Galeri Properti & Video – Kaluna Hideaway",
      "desc": "Jelajahi koleksi visual kamar, kolam, restoran, dan sudut arsitektur lengkung Kaluna Hideaway dalam tampilan lightbox.",
      "kw": "galeri kaluna hideaway",
      "schema": "CollectionPage"
    },
    {
      "file": "pages/penawaran-khusus.html",
      "label": "10. Penawaran Khusus",
      "title": "Penawaran Khusus & Kode Promo – Kaluna Hideaway",
      "desc": "Cek promo menginap berjadwal, potongan menginap 2 malam, dan penawaran early bird resmi Kaluna Hideaway.",
      "kw": "promo kaluna hideaway",
      "schema": "CollectionPage"
    },
    {
      "file": "pages/ulasan-tamu.html",
      "label": "11. Ulasan Tamu",
      "title": "Ulasan Tamu – Cerita Pengalaman di Kaluna Hideaway",
      "desc": "Baca ulasan dan cerita tamu yang telah menginap dan mengizinkan publikasi pengalaman mereka di Kaluna Hideaway.",
      "kw": "ulasan kaluna hideaway",
      "schema": "Review"
    },
    {
      "file": "pages/panduan-menginap.html",
      "label": "12. Panduan Menginap",
      "title": "Panduan Menginap – Check-in, Deposit & Kebijakan Tamu",
      "desc": "Informasi lengkap waktu check-in/out, kebijakan anak, deposit, hewan peliharaan, dan alur konfirmasi reservasi.",
      "kw": "kebijakan menginap hotel",
      "schema": "AboutPage"
    },
    {
      "file": "pages/lokasi-sekitar.html",
      "label": "13. Lokasi & Sekitar",
      "title": "Lokasi & Akses Transportasi – Kaluna Hideaway",
      "desc": "Panduan rute menuju Kaluna Hideaway, lokasi Arrival Lounge, peta interaktif multi-cabang, dan destinasi menarik sekitar.",
      "kw": "lokasi kaluna hideaway",
      "schema": "Place"
    },
    {
      "file": "pages/faq.html",
      "label": "14. FAQ",
      "title": "FAQ – Pertanyaan Umum Reservasi & Fasilitas",
      "desc": "Jawaban cepat mengenai alur permintaan reservasi, pembayaran manual, fasilitas kolam hangat, dan perubahan jadwal.",
      "kw": "faq reservasi hotel",
      "schema": "FAQPage"
    },
    {
      "file": "pages/kontak-reservasi.html",
      "label": "15. Kontak & Reservasi",
      "title": "Kontak & Formulir Reservasi – Kaluna Hideaway",
      "desc": "Cek ketersediaan anti-bentrok, hitung estimasi biaya menginap, lacak kode pesanan, dan kirim permintaan via WhatsApp.",
      "kw": "reservasi kaluna hideaway",
      "schema": "ContactPage"
    }
  ],
  "auditLogs": [
    {
      "ts": "2026-12-25 09:42",
      "action": "Permintaan Baru",
      "detail": "KLN-2026-Q72T — Hendra Gunawan (Contoh)"
    },
    {
      "ts": "2026-12-24 14:15",
      "action": "Check-in",
      "detail": "KLN-2026-M39P — Kevin & Maya Tanaka (Contoh)"
    },
    {
      "ts": "2026-12-23 11:10",
      "action": "Blokir Tanggal",
      "detail": "Canopy Loft (perawatan rutin kayu)"
    }
  ]
};

window.KalunaStore = {
  KEY: 'kaluna_static_cms_v2',
  load() {
    try {
      const raw = localStorage.getItem(this.KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return JSON.parse(JSON.stringify(window.KALUNA_SEED_DATA));
  },
  save(data) {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(data));
    } catch (e) {}
  },
  reset() {
    const fresh = JSON.parse(JSON.stringify(window.KALUNA_SEED_DATA));
    this.save(fresh);
    return fresh;
  },
  formatIDR(n) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n || 0);
  },
  nights(ci, co) {
    if (!ci || !co) return 0;
    const diff = Math.round((new Date(co + 'T00:00:00') - new Date(ci + 'T00:00:00')) / 86400000);
    return diff > 0 ? diff : 0;
  },
  isPeak(iso, peakSeasons) {
    return (peakSeasons || []).some((p) => iso >= p.startDate && iso <= p.endDate);
  },
  calcRate(room, ci, co, peakSeasons) {
    const n = this.nights(ci, co);
    let normal = 0, weekend = 0, peak = 0, total = 0;
    const base = new Date(ci + 'T00:00:00');
    for (let i = 0; i < n; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      const iso = d.toISOString().slice(0, 10);
      const dow = d.getDay();
      if (this.isPeak(iso, peakSeasons)) { peak++; total += room.pricePeak; }
      else if (dow === 5 || dow === 6) { weekend++; total += room.priceWeekend; }
      else { normal++; total += room.priceNormal; }
    }
    return { nights: n, normal, weekend, peak, total, avg: n > 0 ? Math.round(total / n) : room.priceNormal };
  },
  checkAvailability(room, ci, co, db) {
    const n = this.nights(ci, co);
    if (n <= 0) return { available: false, remaining: 0, reason: 'Tanggal tidak valid' };
    const base = new Date(ci + 'T00:00:00');
    for (let i = 0; i < n; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      const iso = d.toISOString().slice(0, 10);
      const blk = (db.blockedDates || []).find((b) => (b.roomId === 'all' || b.roomId === room.id) && iso >= b.startDate && iso <= b.endDate);
      if (blk) return { available: false, remaining: 0, reason: blk.reason };
    }
    const overlap = (db.reservations || []).filter((r) =>
      r.roomId === room.id && r.status !== 'cancelled' && r.status !== 'checkout' && ci < r.checkOut && co > r.checkIn
    ).length;
    const rem = Math.max(0, (room.inventory || 1) - overlap);
    return { available: rem > 0, remaining: rem, reason: rem > 0 ? '' : 'Seluruh unit penuh' };
  },
  genCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let s = '';
    for (let i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return 'KLN-' + new Date().getFullYear() + '-' + s;
  },
  download(filename, content, mime) {
    const blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
};
