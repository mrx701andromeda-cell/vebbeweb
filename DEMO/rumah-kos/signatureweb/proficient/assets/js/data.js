/* ==========================================================================
   KOS TUMBUH — STRUCTURED DEMO DATA (ID & EN)
   All rooms, pricing, availability, testimonials, and contact info are DEMO.
   ========================================================================== */

window.KT_DATA = {
  brand: {
    name: "Kos Tumbuh",
    whatsappNumber: "6281200009202",
    phoneDisplay: "+62 812-0000-9202",
    email: "halo@kostumbuh.example",
    address: {
      id: "Jl. Melati Barat No. 24, Kelurahan Sukaasih, Yogyakarta (Alamat Demo)",
      en: "24 West Melati Street, Sukaasih District, Yogyakarta (Demo Address)",
    },
    hours: {
      id: "Survei & Admin: Senin – Minggu, 08.30 – 19.00 WIB",
      en: "Viewing & Desk: Monday – Sunday, 08:30 – 19:00 WIB",
    },
    mapsUrl: "https://maps.google.com/?q=-7.7755,110.3775",
    mapsEmbed:
      "https://www.google.com/maps?q=-7.7755,110.3775&z=15&output=embed",
  },

  rooms: [
    {
      id: "standar-12",
      code: "KT-STD",
      category: "standar",
      floor: "2",
      title: { id: "Kamar Standar 12 m²", en: "Standard Room 12 m²" },
      subtitle: {
        id: "Ringkas, tenang, dan fungsional untuk mahasiswa atau pekerja awal karier.",
        en: "Compact, quiet, and practical for students or early-career professionals.",
      },
      size: 12,
      capacity: { id: "1 orang", en: "1 person" },
      bath: { id: "Kamar mandi dalam", en: "Ensuite bathroom" },
      priceMonthly: 1450000,
      priceAnnual: 15600000,
      deposit: 500000,
      availability: "open",
      availableUnits: ["201", "202"],
      image: "07-detail-meja-belajar.jpg",
      gallery: [
        "07-detail-meja-belajar.jpg",
        "02-kamar-studio.jpg",
        "03-kamar-mandi-dalam.jpg",
        "14-diagram-tipologi-kamar.svg",
      ],
      summary: {
        id: "Dirancang efisien dengan meja belajar kayu birke menghadap jendela, lemari tanam dua pintu, dan pencahayaan alami sepanjang pagi. Cocok bagi penghuni yang mengutamakan kenyamanan tidur dan fokus kerja harian.",
        en: "Efficiently laid out with a birch study desk beside natural window light, built-in wardrobe storage, and quiet corridor orientation. Ideal for residents seeking restful sleep and focused study hours.",
      },
      specs: {
        id: [
          ["Dimensi", "3,0 × 4,0 m (12 m²)"],
          ["Tempat Tidur", "Single 120 × 200 cm + sprei katun"],
          ["Pendingin", "AC Inverter 0,5 PK + jendela ventilasi"],
          ["Kamar Mandi", "Dalam · kloset duduk · shower dingin"],
          ["Furnitur", "Meja kerja, kursi kayu, lemari tanam, rak buku"],
          ["Listrik", "Token prabayar per kamar (biaya terpisah)"],
        ],
        en: [
          ["Dimensions", "3.0 × 4.0 m (12 m²)"],
          ["Bed", "Single 120 × 200 cm + cotton linen"],
          ["Cooling", "0.5 HP inverter AC + operable window"],
          ["Bathroom", "Ensuite · seated toilet · rain shower"],
          ["Furniture", "Study desk, wood chair, built-in wardrobe, shelf"],
          ["Electricity", "Individual prepaid meter (billed separately)"],
        ],
      },
    },
    {
      id: "standar-plus-14",
      code: "KT-STP",
      category: "standar",
      floor: "2–3",
      title: { id: "Kamar Standar Plus 14 m²", en: "Standard Plus 14 m²" },
      subtitle: {
        id: "Ruang gerak lebih lega dengan water heater dan rak penyimpanan ekstra.",
        en: "Extra floor clearance with water heater and expanded built-in storage.",
      },
      size: 14,
      capacity: { id: "1 orang", en: "1 person" },
      bath: { id: "Dalam + water heater", en: "Ensuite + hot water" },
      priceMonthly: 1650000,
      priceAnnual: 17800000,
      deposit: 750000,
      availability: "ask",
      availableUnits: ["205", "304"],
      image: "09-detail-sudut-mandi.jpg",
      gallery: [
        "09-detail-sudut-mandi.jpg",
        "02-kamar-studio.jpg",
        "07-detail-meja-belajar.jpg",
        "14-diagram-tipologi-kamar.svg",
      ],
      summary: {
        id: "Versi lebih luas dari kamar Standar dengan tambahan pemanas air listrik di kamar mandi dalam, laci bawah kasur, serta tirai ganda tipis-gelap untuk istirahat siang yang nyaman.",
        en: "A roomier step up from Standard featuring an ensuite electric water heater, under-bed drawers, and dual sheer-blackout curtains for quiet daytime rest.",
      },
      specs: {
        id: [
          ["Dimensi", "3,5 × 4,0 m (14 m²)"],
          ["Tempat Tidur", "Single XL 120 × 200 cm + laci bawah"],
          ["Pendingin", "AC Inverter 0,5 PK"],
          ["Kamar Mandi", "Dalam · water heater · cermin bundar"],
          ["Furnitur", "Meja kerja 110 cm, kursi, lemari 2 pintu"],
          ["Listrik", "Token prabayar per kamar (biaya terpisah)"],
        ],
        en: [
          ["Dimensions", "3.5 × 4.0 m (14 m²)"],
          ["Bed", "Single XL 120 × 200 cm + under-bed drawers"],
          ["Cooling", "0.5 HP inverter AC"],
          ["Bathroom", "Ensuite · electric water heater · round mirror"],
          ["Furniture", "110 cm desk, wood chair, 2-door wardrobe"],
          ["Electricity", "Individual prepaid meter (billed separately)"],
        ],
      },
    },
    {
      id: "deluxe-16",
      code: "KT-DLX",
      category: "deluxe",
      floor: "2–3",
      title: { id: "Kamar Deluxe 16 m²", en: "Deluxe Room 16 m²" },
      subtitle: {
        id: "Kasur Queen, jendela taman penuh, dan area kerja nyaman untuk WFH.",
        en: "Queen bed, tall garden window, and comfortable WFH setup.",
      },
      size: 16,
      capacity: { id: "1 orang", en: "1 person" },
      bath: { id: "Dalam + kaca partisi", en: "Ensuite + glass shower" },
      priceMonthly: 1850000,
      priceAnnual: 19900000,
      deposit: 1000000,
      availability: "open",
      availableUnits: ["203", "302"],
      image: "02-kamar-studio.jpg",
      gallery: [
        "02-kamar-studio.jpg",
        "03-kamar-mandi-dalam.jpg",
        "07-detail-meja-belajar.jpg",
        "14-diagram-tipologi-kamar.svg",
      ],
      summary: {
        id: "Tipe favorit penghuni pekerja kreatif dan mahasiswa tingkat akhir. Menghadirkan tempat tidur Queen, pencahayaan pagi maksimal, serta kamar mandi partisi kaca dengan water heater.",
        en: "Most popular choice among remote workers and senior students. Offers a queen mattress, generous morning daylight, and a glass-partition bathroom with hot water.",
      },
      specs: {
        id: [
          ["Dimensi", "4,0 × 4,0 m (16 m²)"],
          ["Tempat Tidur", "Queen 160 × 200 cm + sprei katun lembut"],
          ["Pendingin", "AC Inverter 0,75 PK"],
          ["Kamar Mandi", "Dalam · partisi kaca · water heater · exhaust"],
          ["Furnitur", "Meja kerja 120 cm, kursi ergonomis, lemari penuh"],
          ["Listrik", "Token prabayar per kamar (biaya terpisah)"],
        ],
        en: [
          ["Dimensions", "4.0 × 4.0 m (16 m²)"],
          ["Bed", "Queen 160 × 200 cm + soft cotton bedding"],
          ["Cooling", "0.75 HP inverter AC"],
          ["Bathroom", "Ensuite · glass shower · water heater · exhaust"],
          ["Furniture", "120 cm work desk, ergonomic chair, tall wardrobe"],
          ["Electricity", "Individual prepaid meter (billed separately)"],
        ],
      },
    },
    {
      id: "studio-balkon-22",
      code: "KT-STE",
      category: "studio",
      floor: "2–3",
      title: { id: "Studio Balkon 22 m²", en: "Balcony Studio 22 m²" },
      subtitle: {
        id: "Balkon kayu privat dengan tanaman bougenvil, kulkas mini, dan pantri ringkas.",
        en: "Private timber balcony with bougainvillea, mini fridge, and compact pantry.",
      },
      size: 22,
      capacity: { id: "1–2 orang", en: "1–2 people" },
      bath: { id: "Dalam luas + WH", en: "Spacious ensuite + WH" },
      priceMonthly: 2450000,
      priceAnnual: 26400000,
      deposit: 1200000,
      availability: "ask",
      availableUnits: ["301"],
      image: "08-detail-balkon-bougenvil.jpg",
      gallery: [
        "08-detail-balkon-bougenvil.jpg",
        "02-kamar-studio.jpg",
        "03-kamar-mandi-dalam.jpg",
        "12-denah-lantai-kos.svg",
      ],
      summary: {
        id: "Menawarkan privasi setara apartemen studio ringkas. Dilengkapi balkon menjorok berlapis kayu untuk menikmati udara pagi, meja pantri kering, kulkas mini pribadi, dan kamar mandi luas.",
        en: "Apartment-like privacy featuring a recessed timber balcony for morning coffee, dry pantry counter with personal mini fridge, and a generous ensuite bathroom.",
      },
      specs: {
        id: [
          ["Dimensi", "4,4 × 5,0 m (22 m²) + balkon 3 m²"],
          ["Tempat Tidur", "Queen 160 × 200 cm"],
          ["Pendingin", "AC Inverter 1 PK"],
          ["Kamar Mandi", "Dalam luas · rain shower · water heater"],
          ["Tambahan", "Kulkas mini 90L, pantri kering, kursi balkon"],
          ["Listrik", "Token prabayar per kamar (biaya terpisah)"],
        ],
        en: [
          ["Dimensions", "4.4 × 5.0 m (22 m²) + 3 m² balcony"],
          ["Bed", "Queen 160 × 200 cm"],
          ["Cooling", "1 HP inverter AC"],
          ["Bathroom", "Spacious ensuite · rain shower · hot water"],
          ["Extras", "90L mini fridge, dry pantry, balcony chairs"],
          ["Electricity", "Individual prepaid meter (billed separately)"],
        ],
      },
    },
    {
      id: "duo-sharing-24",
      code: "KT-DUO",
      category: "duo",
      floor: "3",
      title: { id: "Kamar Duo Sharing 24 m²", en: "Duo Sharing Room 24 m²" },
      subtitle: {
        id: "Dua tempat tidur dan dua meja kerja terpisah — hemat untuk berbagi berdua.",
        en: "Two separate beds and two desks — cost-effective for roommates.",
      },
      size: 24,
      capacity: { id: "2 orang", en: "2 people" },
      bath: { id: "Dalam + water heater", en: "Ensuite + hot water" },
      priceMonthly: 2650000,
      priceAnnual: 28600000,
      deposit: 1200000,
      availability: "full",
      availableUnits: [],
      image: "10-detail-sofa-pustaka.jpg",
      gallery: [
        "10-detail-sofa-pustaka.jpg",
        "02-kamar-studio.jpg",
        "05-ruang-kerja-bersama.jpg",
        "14-diagram-tipologi-kamar.svg",
      ],
      summary: {
        id: "Ideal bagi dua mahasiswa atau rekan kerja yang ingin membagi biaya sewa tanpa mengorbankan ruang belajar masing-masing. Tersedia dua lemari, dua colokan meja, dan kamar mandi dalam.",
        en: "Ideal for two students or colleagues splitting monthly rent while preserving personal study corners. Equipped with twin wardrobes, desk outlets, and an ensuite bath.",
      },
      specs: {
        id: [
          ["Dimensi", "4,8 × 5,0 m (24 m²)"],
          ["Tempat Tidur", "2 × Single 100 × 200 cm"],
          ["Pendingin", "AC Inverter 1 PK"],
          ["Kamar Mandi", "Dalam · partisi kaca · water heater"],
          ["Furnitur", "2 meja belajar, 2 kursi, 2 lemari tanam"],
          ["Listrik", "Token prabayar per kamar (biaya terpisah)"],
        ],
        en: [
          ["Dimensions", "4.8 × 5.0 m (24 m²)"],
          ["Beds", "2 × Single 100 × 200 cm"],
          ["Cooling", "1 HP inverter AC"],
          ["Bathroom", "Ensuite · glass shower · hot water"],
          ["Furniture", "2 study desks, 2 chairs, 2 built-in wardrobes"],
          ["Electricity", "Individual prepaid meter (billed separately)"],
        ],
      },
    },
  ],

  unitsRoster: [
    { unit: "201", typeId: "standar-12", floor: "2", price: "Rp 1.450.000", status: "open", noteId: "Siap huni (Demo)", noteEn: "Ready to move (Demo)" },
    { unit: "202", typeId: "standar-12", floor: "2", price: "Rp 1.450.000", status: "open", noteId: "Siap huni (Demo)", noteEn: "Ready to move (Demo)" },
    { unit: "203", typeId: "deluxe-16", floor: "2", price: "Rp 1.850.000", status: "open", noteId: "Jendela taman (Demo)", noteEn: "Garden window (Demo)" },
    { unit: "204", typeId: "deluxe-16", floor: "2", price: "Rp 1.850.000", status: "full", noteId: "Terisi s/d Mar 2027", noteEn: "Occupied until Mar 2027" },
    { unit: "205", typeId: "standar-plus-14", floor: "2", price: "Rp 1.650.000", status: "ask", noteId: "Perlu konfirmasi", noteEn: "Confirm via WA" },
    { unit: "301", typeId: "studio-balkon-22", floor: "3", price: "Rp 2.450.000", status: "ask", noteId: "Balkon depan · konfirmasi", noteEn: "Front balcony · confirm" },
    { unit: "302", typeId: "deluxe-16", floor: "3", price: "Rp 1.850.000", status: "open", noteId: "Lantai atas tenang", noteEn: "Quiet upper floor" },
    { unit: "303", typeId: "duo-sharing-24", floor: "3", price: "Rp 2.650.000", status: "full", noteId: "Daftar tunggu dibuka", noteEn: "Waitlist open" },
    { unit: "304", typeId: "standar-plus-14", floor: "3", price: "Rp 1.650.000", status: "ask", noteId: "Tersedia awal bulan", noteEn: "Available next month" },
  ],

  /* EXACTLY 14 VISUAL ASSETS MAPPED 1:1 */
  gallery: [
    { file: "01-fasad-utama.jpg", cat: "fasad", span: "wide", title: { id: "Fasad Utama Kos Tumbuh", en: "Kos Tumbuh Main Facade" }, meta: { id: "Fasad · 3 Lantai", en: "Facade · 3 Stories" } },
    { file: "02-kamar-studio.jpg", cat: "kamar", span: "normal", title: { id: "Kamar Deluxe 16 m²", en: "Deluxe Room 16 m²" }, meta: { id: "Kamar · Cahaya Pagi", en: "Room · Morning Light" } },
    { file: "03-kamar-mandi-dalam.jpg", cat: "mandi", span: "normal", title: { id: "Kamar Mandi Dalam", en: "Ensuite Bathroom" }, meta: { id: "Kamar Mandi · Partisi Kaca", en: "Bathroom · Glass Shower" } },
    { file: "04-dapur-bersama.jpg", cat: "bersama", span: "wide", title: { id: "Dapur & Meja Makan Bersama", en: "Shared Kitchen & Counter" }, meta: { id: "Area Bersama · Lantai 1", en: "Common Area · Floor 1" } },
    { file: "05-ruang-kerja-bersama.jpg", cat: "bersama", span: "half", title: { id: "Ruang Kerja & Baca", en: "Coworking & Study Lounge" }, meta: { id: "Area Bersama · Wi-Fi", en: "Common Area · Wi-Fi" } },
    { file: "06-area-parkir-pergola.jpg", cat: "fasad", span: "half", title: { id: "Parkir Motor Beratap Pergola", en: "Covered Pergola Parking" }, meta: { id: "Parkir & Jalur Taman", en: "Parking & Walkway" } },
    { file: "07-detail-meja-belajar.jpg", cat: "kamar", span: "normal", title: { id: "Sudut Meja Kerja Kamar", en: "In-Room Study Corner" }, meta: { id: "Detail Kamar · Kayu Birke", en: "Room Detail · Birch Desk" } },
    { file: "08-detail-balkon-bougenvil.jpg", cat: "fasad", span: "normal", title: { id: "Balkon Kayu & Bougenvil", en: "Timber Balcony & Blooms" }, meta: { id: "Eksterior · Lantai 2–3", en: "Exterior · Floors 2–3" } },
    { file: "09-detail-sudut-mandi.jpg", cat: "mandi", span: "normal", title: { id: "Wastafel & Cermin Bundar", en: "Floating Vanity & Mirror" }, meta: { id: "Detail Kamar Mandi", en: "Bathroom Detail" } },
    { file: "10-detail-sofa-pustaka.jpg", cat: "bersama", span: "normal", title: { id: "Sofa Baca & Rak Pustaka", en: "Reading Sofa & Bookshelf" }, meta: { id: "Lounge Bersama", en: "Shared Lounge" } },
    { file: "11-detail-konter-dapur.jpg", cat: "bersama", span: "normal", title: { id: "Kompor Induksi & Pantri", en: "Induction Island & Pantry" }, meta: { id: "Detail Dapur", en: "Kitchen Detail" } },
    { file: "12-denah-lantai-kos.svg", cat: "denah", span: "normal", title: { id: "Denah Konseptual Lantai 1–3", en: "Schematic Floorplan 1–3" }, meta: { id: "Denah · 18 Unit (Demo)", en: "Plan · 18 Units (Demo)" } },
    { file: "13-peta-lokasi-akses.svg", cat: "denah", span: "half", title: { id: "Peta Skematis Radius Akses", en: "Schematic Access Map" }, meta: { id: "Ilustrasi Lokasi", en: "Location Diagram" } },
    { file: "14-diagram-tipologi-kamar.svg", cat: "denah", span: "half", title: { id: "Diagram Ukuran 4 Tipe Kamar", en: "Room Typology Dimensions" }, meta: { id: "Perbandingan Ukuran", en: "Size Comparison" } },
  ],

  testimonials: [
    {
      name: "Dina Kartika",
      role: {
        id: "Contoh Ulasan — Penghuni Kamar Deluxe (Data Demo)",
        en: "Sample Review — Deluxe Room Resident (Demo Data)",
      },
      quote: {
        id: "Saya pilih Kos Tumbuh karena ruang kerjanya benar-benar tenang dan terang. Dapur bersamanya selalu rapi sehingga masak sarapan sebelum kuliah pagi terasa menyenangkan.",
        en: "I picked Kos Tumbuh because the study lounge stays genuinely bright and quiet. The shared kitchen is always tidy, making morning breakfast easy before class.",
      },
    },
    {
      name: "Rizky Mahendra",
      role: {
        id: "Contoh Ulasan — Penghuni Studio Balkon (Data Demo)",
        en: "Sample Review — Balcony Studio Resident (Demo Data)",
      },
      quote: {
        id: "Akses motor rapi di bawah kanopi dan gerbang pakai kartu bikin pulang lembur terasa lebih aman. Informasi biaya tambahan dari awal juga jelas tanpa kejutan.",
        en: "Covered scooter parking and card-key entry make late returns feel reassuring. Every fee and utility term was explained clearly up front with no surprises.",
      },
    },
    {
      name: "Nadia Putri",
      role: {
        id: "Contoh Ulasan — Penghuni Standar Plus (Data Demo)",
        en: "Sample Review — Standard Plus Resident (Demo Data)",
      },
      quote: {
        id: "Pencahayaan koridor yang bagus dan kamar mandi dalam yang mudah dibersihkan membuat tinggal satu tahun di sini terasa seperti rumah kedua.",
        en: "Well-lit corridors and an easy-to-maintain ensuite bathroom made staying here for a full year feel like a real second home.",
      },
    },
  ],

  faqs: [
    {
      q: { id: "Apakah listrik sudah termasuk dalam harga sewa bulanan?", en: "Is electricity included in the monthly rent?" },
      a: {
        id: "Tidak. Pada skema demo ini, setiap kamar memiliki meteran token prabayar terpisah sehingga pemakaian listrik lebih adil sesuai kebutuhan masing-masing penghuni.",
        en: "No. In this demo schedule, every room uses its own prepaid token meter so electricity costs reflect individual usage fairly.",
      },
    },
    {
      q: { id: "Berapa besaran deposit dan kapan dikembalikan?", en: "How much is the deposit and when is it refunded?" },
      a: {
        id: "Deposit jaminan berkisar Rp 500.000 hingga Rp 1.200.000 tergantung tipe kamar, dibayarkan satu kali di awal sewa, dan dikembalikan setelah pemeriksaan kamar pada akhir masa kontrak.",
        en: "The refundable deposit ranges from Rp 500,000 to Rp 1,200,000 depending on room type, paid once at move-in and returned after room inspection at checkout.",
      },
    },
    {
      q: { id: "Apakah ada jam malam atau aturan kunjungan tamu?", en: "Are there curfew rules or guest visiting hours?" },
      a: {
        id: "Tidak ada jam malam bagi penghuni yang membawa kartu akses. Tamu diperbolehkan berkunjung di ruang bersama pukul 08.00–21.30 WIB dan dilarang menginap tanpa izin tertulis pengelola.",
        en: "There is no curfew for residents carrying access cards. Guests are welcome in common spaces from 08:00 to 21:30 WIB; overnight guests require prior written approval.",
      },
    },
    {
      q: { id: "Apakah tersedia parkir mobil selain parkir motor?", en: "Is car parking available besides motorcycles?" },
      a: {
        id: "Area kanopi utama dirancang untuk 14 unit motor dan rak sepeda. Untuk parkir mobil bersifat terbatas dan wajib dikonfirmasi ketersediaannya kepada pengelola sebelum tanda jadi.",
        en: "The main covered pergola accommodates 14 motorcycles plus bicycle racks. Car parking slots are limited and must be confirmed with management before booking.",
      },
    },
    {
      q: { id: "Apakah status kamar di halaman Ketersediaan bersifat real-time?", en: "Is room availability on the website live/real-time?" },
      a: {
        id: "Tidak. Website ini adalah situs statis tanpa database inventori real-time. Seluruh status yang tampil adalah ilustrasi demo dan wajib dikonfirmasi ulang melalui WhatsApp pengelola.",
        en: "No. This is a static website without a live inventory database. Listed statuses are illustrative demo entries and must be confirmed via WhatsApp.",
      },
    },
  ],
};
