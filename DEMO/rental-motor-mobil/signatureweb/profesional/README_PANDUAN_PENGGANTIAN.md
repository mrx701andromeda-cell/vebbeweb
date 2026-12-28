# README PANDUAN PENGGANTIAN & SEO — Pacu Rental (Fokus Mobil Saja · 18 Foto)

Panduan ini disusun secara spesifik berdasarkan isi **aktual** seluruh 12 file HTML, `assets/js/translations.js`, **18 foto lokal** di `assets/images/`, `sitemap.xml`, dan `robots.txt` di dalam folder `Pacu_Rental_WEBSITE/`.

> **Catatan Fokus Armada & Kuota Foto:** Seluruh website difokuskan **khusus untuk rental mobil (tanpa motor)** dengan 3 kelas armada (`kompak`, `keluarga`, `eksekutif`), 7 unit mobil demo, dan **tepat 18 foto lokal mobil, interior & layanan** (sesuai angka maksimal paket **18 foto**, tidak kurang dan tidak lebih).

---

## Daftar Isi
1. [Ringkasan Data Demo yang Wajib Diganti](#1-ringkasan-data-demo-yang-wajib-diganti)
2. [Penggantian Konfigurasi Global (WhatsApp, Email, Alamat, Sosmed)](#2-penggantian-konfigurasi-global-whatsapp-email-alamat-sosmed)
3. [Penggantian Judul & Deskripsi Dinamis ID/EN (`PACU_PAGE_META`)](#3-penggantian-judul--deskripsi-dinamis-iden-pacu_page_meta)
4. [Inventaris & Panduan Penggantian 18 Foto Mobil Lokal](#4-inventaris--panduan-penggantian-18-foto-mobil-lokal)
5. [Panduan Penggantian SEO Lengkap Per File HTML (12 Halaman)](#5-panduan-penggantian-seo-lengkap-per-file-html-12-halaman)
6. [Penggantian `sitemap.xml` & `robots.txt`](#6-penggantian-sitemapxml--robotstxt)
7. [Pemeriksaan Akhir Setelah Semua Penggantian](#7-pemeriksaan-akhir-setelah-semua-penggantian)

---

## 1. Ringkasan Data Demo yang Wajib Diganti

| Jenis Data Demo | Nilai Saat Ini (Placeholder) | Contoh Nilai Asli |
|-----------------|------------------------------|-------------------|
| Domain Utama | `https://DOMAIN-DEMO-PACURENTAL.example` | `https://domainresmianda.co.id` |
| Nama Brand | `Pacu Rental` | Nama resmi rental mobil Anda |
| Nomor WhatsApp | `6281200001000` | `628XXXXXXXXXX` (tanpa `+`, spasi, atau `-`) |
| Telepon Tampilan | `+62 812-0000-1000` | Nomor resmi bisnis |
| Email Bisnis | `halo@pacurental.example` | Email resmi domain Anda |
| Alamat | `Jl. Palagan Tentara Pelajar No. 88 (Contoh Demo), Sleman, Yogyakarta 55581` | Alamat lengkap garasi/kantor |
| Koordinat Peta | `-7.747033,110.369490` | Koordinat Google Maps asli |
| Media Sosial | `pacurental.demo` | Username Instagram, TikTok, Facebook resmi |

---

## 2. Penggantian Konfigurasi Global (WhatsApp, Email, Alamat, Sosmed)

- **Lokasi file:** `Pacu_Rental_WEBSITE/assets/js/translations.js`
- **Penanda pencarian (`Ctrl+F`):** `window.PACU_CONFIG`
- **Posisi pemasangan:** Baris paling atas file (tepat setelah komentar header).

**KODE SAAT INI:**
```js
window.PACU_CONFIG = {
  brandName: "Pacu Rental",
  whatsappNumber: "6281200001000", // GANTI dengan nomor WhatsApp aktif (format internasional tanpa +)
  phoneDisplay: "+62 812-0000-1000", // GANTI dengan nomor telepon resmi
  email: "halo@pacurental.example", // GANTI dengan email bisnis resmi
  addressId: "Jl. Palagan Tentara Pelajar No. 88 (Contoh Demo), Sleman, Yogyakarta 55581",
  addressEn: "Jl. Palagan Tentara Pelajar No. 88 (Demo Example), Sleman, Yogyakarta 55581",
  hoursId: "Setiap hari, 07.00 – 21.00 WIB",
  hoursEn: "Daily, 07:00 – 21:00 WIB",
  mapsLink: "https://maps.google.com/?q=-7.747033,110.369490",
  socials: {
    instagram: "https://instagram.com/pacurental.demo",
    tiktok: "https://tiktok.com/@pacurental.demo",
    facebook: "https://facebook.com/pacurental.demo"
  }
};
```

**KODE PENGGANTI:**
```js
window.PACU_CONFIG = {
  brandName: "Nama Rental Mobil Resmi Anda",
  whatsappNumber: "628XXXXXXXXXX", // GANTI dengan nomor WhatsApp aktif (format internasional tanpa +)
  phoneDisplay: "+62 8XX-XXXX-XXXX", // GANTI dengan nomor telepon resmi
  email: "halo@domainresmianda.co.id", // GANTI dengan email bisnis resmi
  addressId: "Jl. Alamat Resmi Anda No. XX, Kota, Provinsi, Kode Pos",
  addressEn: "Jl. Palagan Tentara Pelajar No. 88 (Demo Example), Kota Layanan Anda 55581",
  hoursId: "Setiap hari, 07.00 – 21.00 WIB",
  hoursEn: "Daily, 07:00 – 21:00 WIB",
  mapsLink: "https://maps.google.com/?q=-7.XXXXXX,110.XXXXXX",
  socials: {
    instagram: "https://instagram.com/username_resmi_anda",
    tiktok: "https://tiktok.com/@username_resmi_anda",
    facebook: "https://facebook.com/username_resmi_anda"
  }
};
```

- **Boleh diubah:** Seluruh nilai teks di dalam tanda kutip (`brandName`, `whatsappNumber`, `phoneDisplay`, `email`, `addressId`, `addressEn`, `hoursId`, `hoursEn`, `mapsLink`, dan URL `socials`).
- **Tidak boleh diubah:** Nama properti (`window.PACU_CONFIG`, `whatsappNumber`, dll.), tanda kurung kurawal `{}`, koma `,`, dan tanda titik koma `;`.
- **Penting:** Selain `translations.js`, lakukan *Find & Replace* di seluruh 12 file HTML untuk mengganti fallback `6281200001000`, `halo@pacurental.example`, dan `pacurental.demo` pada footer dan tombol mengambang WhatsApp.
- **Langkah pemeriksaan:** Buka halaman di browser, klik tombol WhatsApp di header dan footer, lalu pastikan mengarah ke nomor resmi Anda.

---

## 3. Penggantian Judul & Deskripsi Dinamis ID/EN (`PACU_PAGE_META`)

Karena website mendukung pengalih bahasa **ID / EN**, `assets/js/main.js` juga memperbarui `<title>` dan `<meta name="description">` saat pengunjung mengganti bahasa. Karena itu, **wajib** memperbarui objek `window.PACU_PAGE_META` agar selaras dengan tag HTML statis di setiap halaman.

- **Lokasi file:** `Pacu_Rental_WEBSITE/assets/js/translations.js`
- **Penanda pencarian (`Ctrl+F`):** `window.PACU_PAGE_META`

**KODE SAAT INI:**
```js
window.PACU_PAGE_META = {
  home: {
    id: {
      title: "Pacu Rental — Sewa Mobil Terpercaya & Nyaman",
      desc: "Website demo Pacu Rental: layanan sewa mobil kompak, SUV keluarga, hingga MPV eksekutif dengan tarif transparan harian hingga bulanan dan antar-jemput."
    },
    en: {
      title: "Pacu Rental — Reliable Car Rental Service",
      desc: "Pacu Rental demo website: curated compact cars, family SUVs, and executive minivans with transparent daily to monthly rates and delivery service."
    }
  },
  tentang: {
    id: {
      title: "Tentang Pacu Rental — Profil & Komitmen Layanan",
      desc: "Kenali profil Pacu Rental, pendekatan perawatan armada mobil, standar kebersihan kabin, tim operasional, dan nilai layanan kami."
    },
    en: {
      title: "About Pacu Rental — Profile & Service Standards",
      desc: "Discover Pacu Rental's profile, car maintenance philosophy, cabin hygiene standards, operations team, and calm commitment to every trip."
    }
  },
  katalog: {
    id: {
      title: "Katalog Mobil — Pacu Rental",
      desc: "Telusuri pilihan mobil kompak, SUV keluarga, dan kelas eksekutif di Pacu Rental lengkap dengan transmisi, kapasitas kursi, dan tarif sewa."
    },
    en: {
      title: "Car Catalog — Pacu Rental",
      desc: "Browse compact cars, family SUVs, and executive vehicles at Pacu Rental with transmission types, seating capacities, and rental rates."
    }
  },
  detail: {
    id: {
      title: "Detail Mobil — Spesifikasi & Tarif | Pacu Rental",
      desc: "Lihat spesifikasi lengkap, kapasitas penumpang, transmisi, fitur kabin, dan opsi tarif sewa mobil Pacu Rental berdasarkan konfirmasi."
    },
    en: {
      title: "Car Details — Specs & Rates | Pacu Rental",
      desc: "Review full car specifications, seating capacity, transmission, cabin features, and rental rate options pending confirmation."
    }
  },
  paket: {
    id: {
      title: "Paket Sewa Mobil Harian, Mingguan & Bulanan — Pacu Rental",
      desc: "Bandingkan pilihan paket sewa mobil harian, mingguan, dan bulanan beserta estimasi biaya dan cakupan layanan di Pacu Rental."
    },
    en: {
      title: "Daily, Weekly & Monthly Car Rental Packages — Pacu Rental",
      desc: "Compare daily, weekly, and monthly car rental packages, estimated costs, and included services at Pacu Rental."
    }
  },
  syarat: {
    id: {
      title: "Syarat Penyewaan Mobil — Dokumen, Deposit & Aturan | Pacu Rental",
      desc: "Informasi lengkap dokumen yang diperlukan, usia minimum, SIM A, ketentuan deposit, dan aturan penggunaan mobil di Pacu Rental."
    },
    en: {
      title: "Car Rental Requirements — Documents, Deposit & Terms | Pacu Rental",
      desc: "Complete details on required documents, minimum age, driving license, deposit policies, and car usage rules at Pacu Rental."
    }
  },
  antar: {
    id: {
      title: "Layanan Antar-Jemput Mobil Bandara & Hotel — Pacu Rental",
      desc: "Jadwal, tarif zona, dan formulir permintaan demo layanan antar-jemput mobil ke bandara, stasiun, maupun hotel."
    },
    en: {
      title: "Airport & Hotel Car Delivery Service — Pacu Rental",
      desc: "Delivery zones, indicative fees, scheduling windows, and demo request form for airport, station, and hotel car handovers."
    }
  },
  panduan: {
    id: {
      title: "Panduan Penyewaan Mobil — Langkah Pemesanan | Pacu Rental",
      desc: "Panduan berurutan mulai dari pemilihan mobil, konfirmasi jadwal, pembayaran, pengambilan, hingga pengembalian kendaraan."
    },
    en: {
      title: "Car Rental Guide — Booking Steps | Pacu Rental",
      desc: "Step-by-step guide covering car selection, schedule confirmation, payment, pickup, and vehicle return."
    }
  },
  asuransi: {
    id: {
      title: "Asuransi & Keamanan — Perlindungan Armada Mobil | Pacu Rental",
      desc: "Ringkasan ketentuan perlindungan, pemeriksaan pra-sewa mobil, tanggung jawab penyewa, serta kontak bantuan darurat."
    },
    en: {
      title: "Insurance & Safety — Car Fleet Protection | Pacu Rental",
      desc: "Overview of protection guidelines, pre-rental car inspections, renter responsibilities, and emergency assistance."
    }
  },
  area: {
    id: {
      title: "Area Layanan & Titik Penjemputan — Pacu Rental",
      desc: "Wilayah operasional, titik serah terima mobil utama, batas jangkauan, dan peta lokasi kantor demo Pacu Rental."
    },
    en: {
      title: "Service Coverage & Pickup Points — Pacu Rental",
      desc: "Operating coverage zones, primary car handover points, range limits, and demo office map for Pacu Rental."
    }
  },
  galeri: {
    id: {
      title: "Galeri Armada Mobil — Dokumentasi Visual | Pacu Rental",
      desc: "Galeri interaktif dengan Lightbox yang menampilkan 18 foto pilihan armada mobil, interior, dan layanan Pacu Rental."
    },
    en: {
      title: "Car Fleet Gallery — Visual Showcase | Pacu Rental",
      desc: "Interactive gallery with Lightbox showcasing 18 curated car, interior, and service photographs from Pacu Rental."
    }
  },
  testimoni: {
    id: {
      title: "Testimoni Penyewa — Pengalaman Layanan | Pacu Rental",
      desc: "Kumpulan contoh ulasan penyewa dan pengalaman menggunakan layanan rental mobil Pacu Rental."
    },
    en: {
      title: "Client Testimonials — Rental Experiences | Pacu Rental",
      desc: "Curated example reviews and guest impressions of Pacu Rental car services."
    }
  }
};
```

**KODE PENGGANTI (sesuaikan nama brand, kota, dan layanan mobil Anda):**
```js
window.PACU_PAGE_META = {
  home: {
    id: {
      title: "Nama Rental Mobil Resmi Anda — Sewa Mobil Terpercaya & Nyaman",
      desc: "Website demo Nama Rental Mobil Resmi Anda: layanan sewa mobil kompak, SUV keluarga, hingga MPV eksekutif dengan tarif transparan harian hingga bulanan dan antar-jemput."
    },
    en: {
      title: "Nama Rental Mobil Resmi Anda — Reliable Car Rental Service",
      desc: "Nama Rental Mobil Resmi Anda demo website: curated compact cars, family SUVs, and executive minivans with transparent daily to monthly rates and delivery service."
    }
  },
  tentang: {
    id: {
      title: "Tentang Nama Rental Mobil Resmi Anda — Profil & Komitmen Layanan",
      desc: "Kenali profil Nama Rental Mobil Resmi Anda, pendekatan perawatan armada mobil, standar kebersihan kabin, tim operasional, dan nilai layanan kami."
    },
    en: {
      title: "About Nama Rental Mobil Resmi Anda — Profile & Service Standards",
      desc: "Discover Nama Rental Mobil Resmi Anda's profile, car maintenance philosophy, cabin hygiene standards, operations team, and calm commitment to every trip."
    }
  },
  katalog: {
    id: {
      title: "Katalog Mobil — Nama Rental Mobil Resmi Anda",
      desc: "Telusuri pilihan mobil kompak, SUV keluarga, dan kelas eksekutif di Nama Rental Mobil Resmi Anda lengkap dengan transmisi, kapasitas kursi, dan tarif sewa."
    },
    en: {
      title: "Car Catalog — Nama Rental Mobil Resmi Anda",
      desc: "Browse compact cars, family SUVs, and executive vehicles at Nama Rental Mobil Resmi Anda with transmission types, seating capacities, and rental rates."
    }
  },
  detail: {
    id: {
      title: "Detail Mobil — Spesifikasi & Tarif | Nama Rental Mobil Resmi Anda",
      desc: "Lihat spesifikasi lengkap, kapasitas penumpang, transmisi, fitur kabin, dan opsi tarif sewa mobil Nama Rental Mobil Resmi Anda berdasarkan konfirmasi."
    },
    en: {
      title: "Car Details — Specs & Rates | Nama Rental Mobil Resmi Anda",
      desc: "Review full car specifications, seating capacity, transmission, cabin features, and rental rate options pending confirmation."
    }
  },
  paket: {
    id: {
      title: "Paket Sewa Mobil Harian, Mingguan & Bulanan — Nama Rental Mobil Resmi Anda",
      desc: "Bandingkan pilihan paket sewa mobil harian, mingguan, dan bulanan beserta estimasi biaya dan cakupan layanan di Nama Rental Mobil Resmi Anda."
    },
    en: {
      title: "Daily, Weekly & Monthly Car Rental Packages — Nama Rental Mobil Resmi Anda",
      desc: "Compare daily, weekly, and monthly car rental packages, estimated costs, and included services at Nama Rental Mobil Resmi Anda."
    }
  },
  syarat: {
    id: {
      title: "Syarat Penyewaan Mobil — Dokumen, Deposit & Aturan | Nama Rental Mobil Resmi Anda",
      desc: "Informasi lengkap dokumen yang diperlukan, usia minimum, SIM A, ketentuan deposit, dan aturan penggunaan mobil di Nama Rental Mobil Resmi Anda."
    },
    en: {
      title: "Car Rental Requirements — Documents, Deposit & Terms | Nama Rental Mobil Resmi Anda",
      desc: "Complete details on required documents, minimum age, driving license, deposit policies, and car usage rules at Nama Rental Mobil Resmi Anda."
    }
  },
  antar: {
    id: {
      title: "Layanan Antar-Jemput Mobil Bandara & Hotel — Nama Rental Mobil Resmi Anda",
      desc: "Jadwal, tarif zona, dan formulir permintaan demo layanan antar-jemput mobil ke bandara, stasiun, maupun hotel."
    },
    en: {
      title: "Airport & Hotel Car Delivery Service — Nama Rental Mobil Resmi Anda",
      desc: "Delivery zones, indicative fees, scheduling windows, and demo request form for airport, station, and hotel car handovers."
    }
  },
  panduan: {
    id: {
      title: "Panduan Penyewaan Mobil — Langkah Pemesanan | Nama Rental Mobil Resmi Anda",
      desc: "Panduan berurutan mulai dari pemilihan mobil, konfirmasi jadwal, pembayaran, pengambilan, hingga pengembalian kendaraan."
    },
    en: {
      title: "Car Rental Guide — Booking Steps | Nama Rental Mobil Resmi Anda",
      desc: "Step-by-step guide covering car selection, schedule confirmation, payment, pickup, and vehicle return."
    }
  },
  asuransi: {
    id: {
      title: "Asuransi & Keamanan — Perlindungan Armada Mobil | Nama Rental Mobil Resmi Anda",
      desc: "Ringkasan ketentuan perlindungan, pemeriksaan pra-sewa mobil, tanggung jawab penyewa, serta kontak bantuan darurat."
    },
    en: {
      title: "Insurance & Safety — Car Fleet Protection | Nama Rental Mobil Resmi Anda",
      desc: "Overview of protection guidelines, pre-rental car inspections, renter responsibilities, and emergency assistance."
    }
  },
  area: {
    id: {
      title: "Area Layanan & Titik Penjemputan — Nama Rental Mobil Resmi Anda",
      desc: "Wilayah operasional, titik serah terima mobil utama, batas jangkauan, dan peta lokasi kantor demo Nama Rental Mobil Resmi Anda."
    },
    en: {
      title: "Service Coverage & Pickup Points — Nama Rental Mobil Resmi Anda",
      desc: "Operating coverage zones, primary car handover points, range limits, and demo office map for Nama Rental Mobil Resmi Anda."
    }
  },
  galeri: {
    id: {
      title: "Galeri Armada Mobil — Dokumentasi Visual | Nama Rental Mobil Resmi Anda",
      desc: "Galeri interaktif dengan Lightbox yang menampilkan 18 foto pilihan armada mobil, interior, dan layanan Nama Rental Mobil Resmi Anda."
    },
    en: {
      title: "Car Fleet Gallery — Visual Showcase | Nama Rental Mobil Resmi Anda",
      desc: "Interactive gallery with Lightbox showcasing 18 curated car, interior, and service photographs from Nama Rental Mobil Resmi Anda."
    }
  },
  testimoni: {
    id: {
      title: "Testimoni Penyewa — Pengalaman Layanan | Nama Rental Mobil Resmi Anda",
      desc: "Kumpulan contoh ulasan penyewa dan pengalaman menggunakan layanan rental mobil Nama Rental Mobil Resmi Anda."
    },
    en: {
      title: "Client Testimonials — Rental Experiences | Nama Rental Mobil Resmi Anda",
      desc: "Curated example reviews and guest impressions of Nama Rental Mobil Resmi Anda car services."
    }
  }
};
```

- **Boleh diubah:** Teks di dalam `title` dan `desc` untuk bahasa `id` maupun `en`.
- **Tidak boleh diubah:** Kunci halaman (`beranda`, `tentang`, `katalog`, `detail`, `paket`, `syarat`, `antar`, `panduan`, `asuransi`, `area`, `galeri`, `testimoni`) serta kunci bahasa (`id`, `en`).
- **Langkah pemeriksaan:** Buka tiap halaman, ganti bahasa `ID` → `EN` → `ID`, lalu cek judul tab browser berubah sesuai bahasa tanpa pesan error di Console.

---

## 4. Inventaris & Panduan Penggantian 18 Foto Mobil Lokal

Seluruh gambar tersimpan lokal di `Pacu_Rental_WEBSITE/assets/images/` (**tepat 18 file unik**, sesuai angka maksimal paket 18 foto, tanpa URL gambar eksternal). Saat mengganti foto dengan foto asli armada mobil Anda, gunakan **nama file yang sama persis** agar seluruh referensi HTML dan JavaScript tetap bekerja otomatis.

| No | Path File | Resolusi Saat Ini | Ukuran | Digunakan Pada File | Rekomendasi Rasio & Konten Foto Asli |
|----|-----------|-------------------|--------|---------------------|--------------------------------------|
| 1 | `assets/images/car-adventure-suv.jpg` | 1200x896 px | 214 KB | `assets/js/translations.js` | 4:3 (1200x896), foto asli eksterior/interior/layanan mobil bersih & terang |
| 2 | `assets/images/car-chauffeur-pickup.jpg` | 1200x896 px | 137 KB | `pages/antar-jemput.html`, `assets/js/translations.js` | 4:3 (1200x896), foto asli eksterior/interior/layanan mobil bersih & terang |
| 3 | `assets/images/car-city-hatchback.jpg` | 1200x896 px | 156 KB | `assets/js/translations.js` | 4:3 (1200x896), foto asli eksterior/interior/layanan mobil bersih & terang |
| 4 | `assets/images/car-coastal-drive.jpg` | 1200x896 px | 203 KB | `pages/area-layanan.html`, `assets/js/translations.js` | 4:3 (1200x896), foto asli eksterior/interior/layanan mobil bersih & terang |
| 5 | `assets/images/car-compact-suv.jpg` | 1200x896 px | 185 KB | `assets/js/translations.js` | 4:3 (1200x896), foto asli eksterior/interior/layanan mobil bersih & terang |
| 6 | `assets/images/car-ev-charging.jpg` | 1200x896 px | 154 KB | `pages/syarat-penyewaan.html`, `assets/js/translations.js` | 4:3 (1200x896), foto asli eksterior/interior/layanan mobil bersih & terang |
| 7 | `assets/images/car-ev-sedan.jpg` | 1200x896 px | 246 KB | `assets/js/translations.js` | 4:3 (1200x896), foto asli eksterior/interior/layanan mobil bersih & terang |
| 8 | `assets/images/car-executive-sedan.jpg` | 1200x896 px | 185 KB | `assets/js/translations.js` | 4:3 (1200x896), foto asli eksterior/interior/layanan mobil bersih & terang |
| 9 | `assets/images/car-family-mpv.jpg` | 1200x896 px | 252 KB | `assets/js/translations.js` | 4:3 (1200x896), foto asli eksterior/interior/layanan mobil bersih & terang |
| 10 | `assets/images/car-fleet-lineup.jpg` | 1200x896 px | 193 KB | `pages/tentang.html`, `assets/js/translations.js` | 4:3 (1200x896), foto asli eksterior/interior/layanan mobil bersih & terang |
| 11 | `assets/images/car-inspection-check.jpg` | 1200x896 px | 158 KB | `pages/asuransi-keamanan.html`, `assets/js/translations.js` | 4:3 (1200x896), foto asli eksterior/interior/layanan mobil bersih & terang |
| 12 | `assets/images/car-interior-cabin.jpg` | 1200x896 px | 147 KB | `pages/tentang.html`, `assets/js/translations.js` | 4:3 (1200x896), foto asli eksterior/interior/layanan mobil bersih & terang |
| 13 | `assets/images/car-key-handover.jpg` | 1200x896 px | 135 KB | `pages/panduan-penyewaan.html`, `assets/js/translations.js` | 4:3 (1200x896), foto asli eksterior/interior/layanan mobil bersih & terang |
| 14 | `assets/images/car-luggage-trunk.jpg` | 1200x896 px | 230 KB | `pages/paket-sewa.html`, `assets/js/translations.js` | 4:3 (1200x896), foto asli eksterior/interior/layanan mobil bersih & terang |
| 15 | `assets/images/car-mpv-minivan.jpg` | 1200x896 px | 210 KB | `pages/antar-jemput.html`, `assets/js/translations.js` | 4:3 (1200x896), foto asli eksterior/interior/layanan mobil bersih & terang |
| 16 | `assets/images/car-rear-lounge.jpg` | 1200x896 px | 139 KB | `pages/paket-sewa.html`, `assets/js/translations.js` | 4:3 (1200x896), foto asli eksterior/interior/layanan mobil bersih & terang |
| 17 | `assets/images/car-wedding-sedan.jpg` | 1200x896 px | 167 KB | `pages/testimoni.html`, `assets/js/translations.js` | 4:3 (1200x896), foto asli eksterior/interior/layanan mobil bersih & terang |
| 18 | `assets/images/hero-fleet.jpg` | 1376x768 px | 203 KB | `index.html`, `pages/tentang.html`, `pages/katalog-kendaraan.html`, `pages/detail-kendaraan.html`, `pages/paket-sewa.html`, `pages/syarat-penyewaan.html`, `pages/antar-jemput.html`, `pages/panduan-penyewaan.html`, `pages/asuransi-keamanan.html`, `pages/area-layanan.html`, `pages/galeri-armada.html`, `pages/testimoni.html`, `assets/js/translations.js` | 16:9 (min. 1376x768), foto hero armada mobil unggulan tanpa teks |

- **Catatan batas kuota:** Jangan melebihi 18 file foto di `assets/images/` jika ingin mempertahankan kuota tepat sesuai paket Signature Web Professional.
- **Optimasi:** Kompres foto di bawah 300 KB (format JPG atau WebP) agar loading halaman tetap ringan.

---

## 5. Panduan Penggantian SEO Lengkap Per File HTML (12 Halaman)

Setiap bagian di bawah ini memuat **kode asli persis** yang terdapat pada masing-masing file HTML proyek Anda.

### index.html (Beranda)

- **Lokasi folder & file:** `Pacu_Rental_WEBSITE/index.html`

#### A. Tag `<title>`
- **Penanda `Ctrl+F`:** `<title>`
- **Posisi pemasangan:** Di dalam bagian `<head> ... </head>`.
- **KODE SAAT INI:**
```html
<title>Pacu Rental — Sewa Mobil Terpercaya & Nyaman</title>
```
- **KODE PENGGANTI:**
```html
<title>Nama Rental Mobil Resmi Anda — Sewa Mobil Terpercaya & Nyaman</title>
```
- **Boleh / tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>` (ideal 50–65 karakter, memuat nama bisnis & layanan rental mobil). Jangan hapus tag `<title>`.

#### B. Tag `<meta name="description">`
- **Penanda `Ctrl+F`:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI:**
```html
<meta name="description" content="Website demo Pacu Rental: layanan sewa mobil kompak, SUV keluarga, hingga MPV eksekutif dengan tarif transparan harian hingga bulanan dan antar-jemput.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="Website demo Nama Rental Mobil Resmi Anda: layanan sewa mobil kompak, SUV keluarga, hingga MPV eksekutif dengan tarif transparan harian hingga bulanan dan antar-jemput.">
```
- **Boleh / tidak boleh diubah:** Ubah isi atribut `content="..."` (ideal 140–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.

#### C. Canonical URL & Meta Robots
- **Penanda `Ctrl+F`:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<meta name="description">`.
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://DOMAIN-DEMO-PACURENTAL.example/">
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://domainresmianda.co.id/">
<meta name="robots" content="index, follow">
```
- **Boleh / tidak boleh diubah:** Ganti hanya domain `https://DOMAIN-DEMO-PACURENTAL.example` dengan domain resmi HTTPS Anda. Pertahankan nama file URL dan biarkan `robots` bernilai `index, follow` saat sudah siap tayang.

#### D. Open Graph & Twitter Card
- **Penanda `Ctrl+F`:** `property="og:title"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah baris `robots`.
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Pacu Rental">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Pacu Rental — Sewa Mobil Terpercaya & Nyaman">
<meta property="og:description" content="Website demo Pacu Rental: layanan sewa mobil kompak, SUV keluarga, hingga MPV eksekutif dengan tarif transparan harian hingga bulanan dan antar-jemput.">
<meta property="og:url" content="https://DOMAIN-DEMO-PACURENTAL.example/">
<meta property="og:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Pacu Rental — Sewa Mobil Terpercaya & Nyaman">
<meta name="twitter:description" content="Website demo Pacu Rental: layanan sewa mobil kompak, SUV keluarga, hingga MPV eksekutif dengan tarif transparan harian hingga bulanan dan antar-jemput.">
<meta name="twitter:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Rental Mobil Resmi Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Nama Rental Mobil Resmi Anda — Sewa Mobil Terpercaya & Nyaman">
<meta property="og:description" content="Website demo Nama Rental Mobil Resmi Anda: layanan sewa mobil kompak, SUV keluarga, hingga MPV eksekutif dengan tarif transparan harian hingga bulanan dan antar-jemput.">
<meta property="og:url" content="https://domainresmianda.co.id/">
<meta property="og:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Nama Rental Mobil Resmi Anda — Sewa Mobil Terpercaya & Nyaman">
<meta name="twitter:description" content="Website demo Nama Rental Mobil Resmi Anda: layanan sewa mobil kompak, SUV keluarga, hingga MPV eksekutif dengan tarif transparan harian hingga bulanan dan antar-jemput.">
<meta name="twitter:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
```
- **Boleh / tidak boleh diubah:** Ganti seluruh teks `content="..."` pada `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, dan `twitter:image` dengan domain dan copy resmi. Pastikan file gambar pada `og:image` benar-benar ada di server dan bisa diakses publik.

#### E. Favicon
- **Penanda `Ctrl+F`:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`.
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
- **KODE PENGGANTI (bila mengganti file logo ikon ke PNG/ICO):**
```html
<link rel="icon" href="favicon.svg" type="image/svg+xml">
```
- **Boleh / tidak boleh diubah:** Cukup timpa file `Pacu_Rental_WEBSITE/favicon.svg` dengan ikon brand Anda, atau ganti `href` dan `type` jika memakai PNG (`type="image/png"`). Jangan hapus awalan `../` pada halaman di dalam folder `pages/`.

#### F. Structured Data JSON-LD (`AutoRental`)
- **Penanda `Ctrl+F`:** `application/ld+json`
- **Posisi pemasangan:** Di dalam `<head>`, sebelum `</head>`.
- **KODE SAAT INI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "name": "Pacu Rental",
    "description": "Layanan sewa mobil kompak, SUV keluarga, hingga MPV eksekutif dengan tarif transparan harian hingga bulanan dan layanan antar-jemput.",
    "url": "https://DOMAIN-DEMO-PACURENTAL.example/",
    "telephone": "+6281200001000",
    "email": "halo@pacurental.example",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Palagan Tentara Pelajar No. 88 (Contoh Demo)",
      "addressLocality": "Sleman",
      "addressRegion": "DI Yogyakarta",
      "postalCode": "55581",
      "addressCountry": "ID"
    },
    "openingHours": "Mo-Su 07:00-21:00"
  }
  </script>
```
- **KODE PENGGANTI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "name": "Nama Rental Mobil Resmi Anda",
    "description": "Layanan sewa mobil kompak, SUV keluarga, hingga MPV eksekutif dengan tarif transparan harian hingga bulanan dan layanan antar-jemput.",
    "url": "https://domainresmianda.co.id/",
    "telephone": "+628XXXXXXXXXX",
    "email": "halo@domainresmianda.co.id",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Palagan Tentara Pelajar No. 88 (Contoh Demo)",
      "addressLocality": "Sleman",
      "addressRegion": "DI Kota Layanan Anda",
      "postalCode": "55581",
      "addressCountry": "ID"
    },
    "openingHours": "Mo-Su 07:00-21:00"
  }
  </script>
```
- **Boleh / tidak boleh diubah:** Ganti nilai `name`, `description`, `url`, `image`, `telephone`, `email`, `address`, `geo`, `openingHours`, dan `sameAs` dengan data resmi Anda. **Jangan** menghapus tanda kutip ganda, koma, kurung kurawal `{}`, atau mengubah `"@context"` / `"@type"`.

#### G. Struktur Heading (`H1` / `H2`) & Breadcrumb
- **Penanda `Ctrl+F`:** `<h1`
- **`H1` saat ini (tepat 1 per halaman):**
```html
<h1 class="hero-title" data-i18n-html="home.heroTitle">Perjalanan tenang dimulai dari <em>mobil yang terawat</em>.</h1>
```
- **Catatan `H1`:** Jika mengubah teks `<h1>` langsung di HTML, ubah juga kunci `data-i18n` yang bersangkutan di `assets/js/translations.js` agar bahasa ID dan EN tetap sinkron dan tidak tertimpa saat halaman dimuat.
- **Daftar `H2` pada halaman ini (6 tag):**
  - `<h2 class="section-title" data-i18n="home.catTitle">Pilih mobil sesuai ritme perjalanan</h2>`
  - `<h2 class="section-title" data-i18n="home.advTitle">Standar sederhana yang membuat sewa mobil terasa ringan</h2>`
  - `<h2 class="section-title" data-i18n="home.pkgTitle">Pilihan paket sewa mobil fleksibel</h2>`
  - `<h2 class="section-title" data-i18n="home.areaTitle">Tiga zona pengantaran yang mudah dijadwalkan</h2>`
  - `<h2 class="section-title" data-i18n="home.testiTitle">Catatan singkat dari perjalanan pelanggan</h2>`
  - `<h2 class="cta-band-title" data-i18n="common.ctaBandTitle">Butuh rekomendasi mobil untuk jadwal perjalanan Anda?</h2>`

#### H. Tag Gambar Statis (`<img>`) & Atribut `alt`
- **Penanda `Ctrl+F`:** `<img`
- **KODE SAAT INI:**
```html
<img src="assets/icons/logo-mark.svg" alt="" width="34" height="34" class="brand-mark">
<img src="assets/icons/logo-mark.svg" alt="" width="30" height="30" class="brand-mark">
<img src="assets/images/hero-fleet.jpg" alt="SUV hitam matte Pacu Rental terparkir di pelataran batu travertin dengan lengkungan arsitektur minimalis" width="1376" height="768">
<img src="assets/icons/logo-mark.svg" alt="" width="34" height="34">
```
- **Boleh / tidak boleh diubah:** Ganti teks `alt="..."` agar deskriptif sesuai foto mobil asli Anda (serta samakan dengan nilai `data-i18n-alt` bila ada di `translations.js`). Jangan mengubah jalur relatif `assets/images/...` (root) atau `../assets/images/...` (`pages/`) kecuali Anda mengganti nama file gambarnya.

- **Langkah pemeriksaan halaman `index.html`:** Buka file di browser → klik kanan *Inspect* / *View Page Source* → pastikan `<title>`, `<meta name="description">`, `canonical`, `og:url`, tidak lagi memuat `DOMAIN-DEMO-PACURENTAL.example`, dan semua gambar tampil utuh tanpa ikon pecah.

---

### pages/tentang.html

- **Lokasi folder & file:** `Pacu_Rental_WEBSITE/pages/tentang.html`

#### A. Tag `<title>`
- **Penanda `Ctrl+F`:** `<title>`
- **Posisi pemasangan:** Di dalam bagian `<head> ... </head>`.
- **KODE SAAT INI:**
```html
<title>Tentang Pacu Rental — Profil & Komitmen Layanan</title>
```
- **KODE PENGGANTI:**
```html
<title>Tentang Nama Rental Mobil Resmi Anda — Profil & Komitmen Layanan</title>
```
- **Boleh / tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>` (ideal 50–65 karakter, memuat nama bisnis & layanan rental mobil). Jangan hapus tag `<title>`.

#### B. Tag `<meta name="description">`
- **Penanda `Ctrl+F`:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI:**
```html
<meta name="description" content="Kenali profil Pacu Rental, pendekatan perawatan armada mobil, standar kebersihan kabin, tim operasional, dan nilai layanan kami.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="Kenali profil Nama Rental Mobil Resmi Anda, pendekatan perawatan armada mobil, standar kebersihan kabin, tim operasional, dan nilai layanan kami.">
```
- **Boleh / tidak boleh diubah:** Ubah isi atribut `content="..."` (ideal 140–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.

#### C. Canonical URL & Meta Robots
- **Penanda `Ctrl+F`:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<meta name="description">`.
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://DOMAIN-DEMO-PACURENTAL.example/pages/tentang.html">
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://domainresmianda.co.id/pages/tentang.html">
<meta name="robots" content="index, follow">
```
- **Boleh / tidak boleh diubah:** Ganti hanya domain `https://DOMAIN-DEMO-PACURENTAL.example` dengan domain resmi HTTPS Anda. Pertahankan nama file URL dan biarkan `robots` bernilai `index, follow` saat sudah siap tayang.

#### D. Open Graph & Twitter Card
- **Penanda `Ctrl+F`:** `property="og:title"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah baris `robots`.
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Pacu Rental">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Tentang Pacu Rental — Profil & Komitmen Layanan">
<meta property="og:description" content="Kenali profil Pacu Rental, pendekatan perawatan armada mobil, standar kebersihan kabin, tim operasional, dan nilai layanan kami.">
<meta property="og:url" content="https://DOMAIN-DEMO-PACURENTAL.example/pages/tentang.html">
<meta property="og:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Pacu Rental — Profil & Komitmen Layanan">
<meta name="twitter:description" content="Kenali profil Pacu Rental, pendekatan perawatan armada mobil, standar kebersihan kabin, tim operasional, dan nilai layanan kami.">
<meta name="twitter:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Rental Mobil Resmi Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Tentang Nama Rental Mobil Resmi Anda — Profil & Komitmen Layanan">
<meta property="og:description" content="Kenali profil Nama Rental Mobil Resmi Anda, pendekatan perawatan armada mobil, standar kebersihan kabin, tim operasional, dan nilai layanan kami.">
<meta property="og:url" content="https://domainresmianda.co.id/pages/tentang.html">
<meta property="og:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Nama Rental Mobil Resmi Anda — Profil & Komitmen Layanan">
<meta name="twitter:description" content="Kenali profil Nama Rental Mobil Resmi Anda, pendekatan perawatan armada mobil, standar kebersihan kabin, tim operasional, dan nilai layanan kami.">
<meta name="twitter:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
```
- **Boleh / tidak boleh diubah:** Ganti seluruh teks `content="..."` pada `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, dan `twitter:image` dengan domain dan copy resmi. Pastikan file gambar pada `og:image` benar-benar ada di server dan bisa diakses publik.

#### E. Favicon
- **Penanda `Ctrl+F`:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`.
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti file logo ikon ke PNG/ICO):**
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Boleh / tidak boleh diubah:** Cukup timpa file `Pacu_Rental_WEBSITE/favicon.svg` dengan ikon brand Anda, atau ganti `href` dan `type` jika memakai PNG (`type="image/png"`). Jangan hapus awalan `../` pada halaman di dalam folder `pages/`.

#### G. Struktur Heading (`H1` / `H2`) & Breadcrumb
- **Penanda `Ctrl+F`:** `<h1`
- **`H1` saat ini (tepat 1 per halaman):**
```html
<h1 class="page-hero-title" data-i18n="about.title">Tentang Pacu Rental</h1>
```
- **Catatan `H1`:** Jika mengubah teks `<h1>` langsung di HTML, ubah juga kunci `data-i18n` yang bersangkutan di `assets/js/translations.js` agar bahasa ID dan EN tetap sinkron dan tidak tertimpa saat halaman dimuat.
- **Daftar `H2` pada halaman ini (4 tag):**
  - `<h2 class="section-title" style="margin-bottom:18px;" data-i18n="about.storyTitle">Berawal dari kebutuhan mobilitas mobil yang rapi dan dapat diandalkan</h2>`
  - `<h2 class="section-title" data-i18n="about.valTitle">Prinsip yang kami pegang setiap hari</h2>`
  - `<h2 class="section-title" data-i18n="about.teamTitle">Orang-orang di balik kesiapan armada</h2>`
  - `<h2 class="cta-band-title" data-i18n="common.ctaBandTitle">Butuh rekomendasi mobil untuk jadwal perjalanan Anda?</h2>`
- **Breadcrumb (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.about">Tentang</span>
        </nav>
```
- **Catatan Breadcrumb:** Pertahankan link `href="../index.html"` dan struktur `aria-label`. Jika mengganti nama halaman di breadcrumb, sesuaikan juga kunci `data-i18n` di `translations.js`.

#### H. Tag Gambar Statis (`<img>`) & Atribut `alt`
- **Penanda `Ctrl+F`:** `<img`
- **KODE SAAT INI:**
```html
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34" class="brand-mark">
<img src="../assets/icons/logo-mark.svg" alt="" width="30" height="30" class="brand-mark">
<img src="../assets/images/car-interior-cabin.jpg" alt="Interior kabin mobil Pacu Rental dengan jok kulit krem bersih dan dasbor gelap beraksen kuningan" width="1200" height="896">
<img src="../assets/images/car-fleet-lineup.jpg" alt="Tiga mobil sewa Pacu Rental berjajar rapi di pelataran batu krem" width="1200" height="896" loading="lazy">
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34">
```
- **Boleh / tidak boleh diubah:** Ganti teks `alt="..."` agar deskriptif sesuai foto mobil asli Anda (serta samakan dengan nilai `data-i18n-alt` bila ada di `translations.js`). Jangan mengubah jalur relatif `assets/images/...` (root) atau `../assets/images/...` (`pages/`) kecuali Anda mengganti nama file gambarnya.

- **Langkah pemeriksaan halaman `pages/tentang.html`:** Buka file di browser → klik kanan *Inspect* / *View Page Source* → pastikan `<title>`, `<meta name="description">`, `canonical`, `og:url`, tidak lagi memuat `DOMAIN-DEMO-PACURENTAL.example`, dan semua gambar tampil utuh tanpa ikon pecah.

---

### pages/katalog-kendaraan.html

- **Lokasi folder & file:** `Pacu_Rental_WEBSITE/pages/katalog-kendaraan.html`

#### A. Tag `<title>`
- **Penanda `Ctrl+F`:** `<title>`
- **Posisi pemasangan:** Di dalam bagian `<head> ... </head>`.
- **KODE SAAT INI:**
```html
<title>Katalog Mobil — Pacu Rental</title>
```
- **KODE PENGGANTI:**
```html
<title>Katalog Mobil — Nama Rental Mobil Resmi Anda</title>
```
- **Boleh / tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>` (ideal 50–65 karakter, memuat nama bisnis & layanan rental mobil). Jangan hapus tag `<title>`.

#### B. Tag `<meta name="description">`
- **Penanda `Ctrl+F`:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI:**
```html
<meta name="description" content="Telusuri pilihan mobil kompak, SUV keluarga, dan kelas eksekutif di Pacu Rental lengkap dengan transmisi, kapasitas kursi, dan tarif sewa.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="Telusuri pilihan mobil kompak, SUV keluarga, dan kelas eksekutif di Nama Rental Mobil Resmi Anda lengkap dengan transmisi, kapasitas kursi, dan tarif sewa.">
```
- **Boleh / tidak boleh diubah:** Ubah isi atribut `content="..."` (ideal 140–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.

#### C. Canonical URL & Meta Robots
- **Penanda `Ctrl+F`:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<meta name="description">`.
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://DOMAIN-DEMO-PACURENTAL.example/pages/katalog-kendaraan.html">
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://domainresmianda.co.id/pages/katalog-kendaraan.html">
<meta name="robots" content="index, follow">
```
- **Boleh / tidak boleh diubah:** Ganti hanya domain `https://DOMAIN-DEMO-PACURENTAL.example` dengan domain resmi HTTPS Anda. Pertahankan nama file URL dan biarkan `robots` bernilai `index, follow` saat sudah siap tayang.

#### D. Open Graph & Twitter Card
- **Penanda `Ctrl+F`:** `property="og:title"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah baris `robots`.
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Pacu Rental">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Katalog Mobil — Pacu Rental">
<meta property="og:description" content="Telusuri pilihan mobil kompak, SUV keluarga, dan kelas eksekutif di Pacu Rental lengkap dengan transmisi, kapasitas kursi, dan tarif sewa.">
<meta property="og:url" content="https://DOMAIN-DEMO-PACURENTAL.example/pages/katalog-kendaraan.html">
<meta property="og:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Katalog Mobil — Pacu Rental">
<meta name="twitter:description" content="Telusuri pilihan mobil kompak, SUV keluarga, dan kelas eksekutif di Pacu Rental lengkap dengan transmisi, kapasitas kursi, dan tarif sewa.">
<meta name="twitter:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Rental Mobil Resmi Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Katalog Mobil — Nama Rental Mobil Resmi Anda">
<meta property="og:description" content="Telusuri pilihan mobil kompak, SUV keluarga, dan kelas eksekutif di Nama Rental Mobil Resmi Anda lengkap dengan transmisi, kapasitas kursi, dan tarif sewa.">
<meta property="og:url" content="https://domainresmianda.co.id/pages/katalog-kendaraan.html">
<meta property="og:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Katalog Mobil — Nama Rental Mobil Resmi Anda">
<meta name="twitter:description" content="Telusuri pilihan mobil kompak, SUV keluarga, dan kelas eksekutif di Nama Rental Mobil Resmi Anda lengkap dengan transmisi, kapasitas kursi, dan tarif sewa.">
<meta name="twitter:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
```
- **Boleh / tidak boleh diubah:** Ganti seluruh teks `content="..."` pada `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, dan `twitter:image` dengan domain dan copy resmi. Pastikan file gambar pada `og:image` benar-benar ada di server dan bisa diakses publik.

#### E. Favicon
- **Penanda `Ctrl+F`:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`.
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti file logo ikon ke PNG/ICO):**
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Boleh / tidak boleh diubah:** Cukup timpa file `Pacu_Rental_WEBSITE/favicon.svg` dengan ikon brand Anda, atau ganti `href` dan `type` jika memakai PNG (`type="image/png"`). Jangan hapus awalan `../` pada halaman di dalam folder `pages/`.

#### G. Struktur Heading (`H1` / `H2`) & Breadcrumb
- **Penanda `Ctrl+F`:** `<h1`
- **`H1` saat ini (tepat 1 per halaman):**
```html
<h1 class="page-hero-title" data-i18n="cat.title">Katalog Mobil</h1>
```
- **Catatan `H1`:** Jika mengubah teks `<h1>` langsung di HTML, ubah juga kunci `data-i18n` yang bersangkutan di `assets/js/translations.js` agar bahasa ID dan EN tetap sinkron dan tidak tertimpa saat halaman dimuat.
- **Daftar `H2` pada halaman ini (2 tag):**
  - `<h2 class="fleet-title" data-i18n="cat.infoTitle">Butuh perbandingan kapasitas atau opsi pengemudi?</h2>`
  - `<h2 class="cta-band-title" data-i18n="common.ctaBandTitle">Butuh rekomendasi mobil untuk jadwal perjalanan Anda?</h2>`
- **Breadcrumb (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.catalog">Katalog Mobil</span>
        </nav>
```
- **Catatan Breadcrumb:** Pertahankan link `href="../index.html"` dan struktur `aria-label`. Jika mengganti nama halaman di breadcrumb, sesuaikan juga kunci `data-i18n` di `translations.js`.

#### H. Tag Gambar Statis (`<img>`) & Atribut `alt`
- **Penanda `Ctrl+F`:** `<img`
- **KODE SAAT INI:**
```html
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34" class="brand-mark">
<img src="../assets/icons/logo-mark.svg" alt="" width="30" height="30" class="brand-mark">
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34">
```
- **Boleh / tidak boleh diubah:** Ganti teks `alt="..."` agar deskriptif sesuai foto mobil asli Anda (serta samakan dengan nilai `data-i18n-alt` bila ada di `translations.js`). Jangan mengubah jalur relatif `assets/images/...` (root) atau `../assets/images/...` (`pages/`) kecuali Anda mengganti nama file gambarnya.

- **Langkah pemeriksaan halaman `pages/katalog-kendaraan.html`:** Buka file di browser → klik kanan *Inspect* / *View Page Source* → pastikan `<title>`, `<meta name="description">`, `canonical`, `og:url`, tidak lagi memuat `DOMAIN-DEMO-PACURENTAL.example`, dan semua gambar tampil utuh tanpa ikon pecah.

---

### pages/detail-kendaraan.html

- **Lokasi folder & file:** `Pacu_Rental_WEBSITE/pages/detail-kendaraan.html`

#### A. Tag `<title>`
- **Penanda `Ctrl+F`:** `<title>`
- **Posisi pemasangan:** Di dalam bagian `<head> ... </head>`.
- **KODE SAAT INI:**
```html
<title>Detail Mobil — Spesifikasi & Tarif | Pacu Rental</title>
```
- **KODE PENGGANTI:**
```html
<title>Detail Mobil — Spesifikasi & Tarif | Nama Rental Mobil Resmi Anda</title>
```
- **Boleh / tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>` (ideal 50–65 karakter, memuat nama bisnis & layanan rental mobil). Jangan hapus tag `<title>`.

#### B. Tag `<meta name="description">`
- **Penanda `Ctrl+F`:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI:**
```html
<meta name="description" content="Lihat spesifikasi lengkap, kapasitas penumpang, transmisi, fitur kabin, dan opsi tarif sewa mobil Pacu Rental berdasarkan konfirmasi.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="Lihat spesifikasi lengkap, kapasitas penumpang, transmisi, fitur kabin, dan opsi tarif sewa mobil Nama Rental Mobil Resmi Anda berdasarkan konfirmasi.">
```
- **Boleh / tidak boleh diubah:** Ubah isi atribut `content="..."` (ideal 140–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.

#### C. Canonical URL & Meta Robots
- **Penanda `Ctrl+F`:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<meta name="description">`.
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://DOMAIN-DEMO-PACURENTAL.example/pages/detail-kendaraan.html">
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://domainresmianda.co.id/pages/detail-kendaraan.html">
<meta name="robots" content="index, follow">
```
- **Boleh / tidak boleh diubah:** Ganti hanya domain `https://DOMAIN-DEMO-PACURENTAL.example` dengan domain resmi HTTPS Anda. Pertahankan nama file URL dan biarkan `robots` bernilai `index, follow` saat sudah siap tayang.

#### D. Open Graph & Twitter Card
- **Penanda `Ctrl+F`:** `property="og:title"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah baris `robots`.
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Pacu Rental">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Detail Mobil — Spesifikasi & Tarif | Pacu Rental">
<meta property="og:description" content="Lihat spesifikasi lengkap, kapasitas penumpang, transmisi, fitur kabin, dan opsi tarif sewa mobil Pacu Rental berdasarkan konfirmasi.">
<meta property="og:url" content="https://DOMAIN-DEMO-PACURENTAL.example/pages/detail-kendaraan.html">
<meta property="og:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Mobil — Spesifikasi & Tarif | Pacu Rental">
<meta name="twitter:description" content="Lihat spesifikasi lengkap, kapasitas penumpang, transmisi, fitur kabin, dan opsi tarif sewa mobil Pacu Rental berdasarkan konfirmasi.">
<meta name="twitter:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Rental Mobil Resmi Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Detail Mobil — Spesifikasi & Tarif | Nama Rental Mobil Resmi Anda">
<meta property="og:description" content="Lihat spesifikasi lengkap, kapasitas penumpang, transmisi, fitur kabin, dan opsi tarif sewa mobil Nama Rental Mobil Resmi Anda berdasarkan konfirmasi.">
<meta property="og:url" content="https://domainresmianda.co.id/pages/detail-kendaraan.html">
<meta property="og:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Mobil — Spesifikasi & Tarif | Nama Rental Mobil Resmi Anda">
<meta name="twitter:description" content="Lihat spesifikasi lengkap, kapasitas penumpang, transmisi, fitur kabin, dan opsi tarif sewa mobil Nama Rental Mobil Resmi Anda berdasarkan konfirmasi.">
<meta name="twitter:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
```
- **Boleh / tidak boleh diubah:** Ganti seluruh teks `content="..."` pada `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, dan `twitter:image` dengan domain dan copy resmi. Pastikan file gambar pada `og:image` benar-benar ada di server dan bisa diakses publik.

#### E. Favicon
- **Penanda `Ctrl+F`:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`.
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti file logo ikon ke PNG/ICO):**
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Boleh / tidak boleh diubah:** Cukup timpa file `Pacu_Rental_WEBSITE/favicon.svg` dengan ikon brand Anda, atau ganti `href` dan `type` jika memakai PNG (`type="image/png"`). Jangan hapus awalan `../` pada halaman di dalam folder `pages/`.

#### G. Struktur Heading (`H1` / `H2`) & Breadcrumb
- **Penanda `Ctrl+F`:** `<h1`
- **`H1` saat ini (tepat 1 per halaman):**
```html
<h1 class="page-hero-title" data-i18n="det.title">Detail Mobil</h1>
```
- **Catatan `H1`:** Jika mengubah teks `<h1>` langsung di HTML, ubah juga kunci `data-i18n` yang bersangkutan di `assets/js/translations.js` agar bahasa ID dan EN tetap sinkron dan tidak tertimpa saat halaman dimuat.
- **Daftar `H2` pada halaman ini (1 tag):**
  - `<h2 class="cta-band-title" data-i18n="common.ctaBandTitle">Butuh rekomendasi mobil untuk jadwal perjalanan Anda?</h2>`
- **Breadcrumb (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.detail">Detail Mobil</span>
        </nav>
```
- **Catatan Breadcrumb:** Pertahankan link `href="../index.html"` dan struktur `aria-label`. Jika mengganti nama halaman di breadcrumb, sesuaikan juga kunci `data-i18n` di `translations.js`.

#### H. Tag Gambar Statis (`<img>`) & Atribut `alt`
- **Penanda `Ctrl+F`:** `<img`
- **KODE SAAT INI:**
```html
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34" class="brand-mark">
<img src="../assets/icons/logo-mark.svg" alt="" width="30" height="30" class="brand-mark">
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34">
```
- **Boleh / tidak boleh diubah:** Ganti teks `alt="..."` agar deskriptif sesuai foto mobil asli Anda (serta samakan dengan nilai `data-i18n-alt` bila ada di `translations.js`). Jangan mengubah jalur relatif `assets/images/...` (root) atau `../assets/images/...` (`pages/`) kecuali Anda mengganti nama file gambarnya.

- **Langkah pemeriksaan halaman `pages/detail-kendaraan.html`:** Buka file di browser → klik kanan *Inspect* / *View Page Source* → pastikan `<title>`, `<meta name="description">`, `canonical`, `og:url`, tidak lagi memuat `DOMAIN-DEMO-PACURENTAL.example`, dan semua gambar tampil utuh tanpa ikon pecah.

---

### pages/paket-sewa.html

- **Lokasi folder & file:** `Pacu_Rental_WEBSITE/pages/paket-sewa.html`

#### A. Tag `<title>`
- **Penanda `Ctrl+F`:** `<title>`
- **Posisi pemasangan:** Di dalam bagian `<head> ... </head>`.
- **KODE SAAT INI:**
```html
<title>Paket Sewa Mobil Harian, Mingguan & Bulanan — Pacu Rental</title>
```
- **KODE PENGGANTI:**
```html
<title>Paket Sewa Mobil Harian, Mingguan & Bulanan — Nama Rental Mobil Resmi Anda</title>
```
- **Boleh / tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>` (ideal 50–65 karakter, memuat nama bisnis & layanan rental mobil). Jangan hapus tag `<title>`.

#### B. Tag `<meta name="description">`
- **Penanda `Ctrl+F`:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI:**
```html
<meta name="description" content="Bandingkan pilihan paket sewa mobil harian, mingguan, dan bulanan beserta estimasi biaya dan cakupan layanan di Pacu Rental.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="Bandingkan pilihan paket sewa mobil harian, mingguan, dan bulanan beserta estimasi biaya dan cakupan layanan di Nama Rental Mobil Resmi Anda.">
```
- **Boleh / tidak boleh diubah:** Ubah isi atribut `content="..."` (ideal 140–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.

#### C. Canonical URL & Meta Robots
- **Penanda `Ctrl+F`:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<meta name="description">`.
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://DOMAIN-DEMO-PACURENTAL.example/pages/paket-sewa.html">
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://domainresmianda.co.id/pages/paket-sewa.html">
<meta name="robots" content="index, follow">
```
- **Boleh / tidak boleh diubah:** Ganti hanya domain `https://DOMAIN-DEMO-PACURENTAL.example` dengan domain resmi HTTPS Anda. Pertahankan nama file URL dan biarkan `robots` bernilai `index, follow` saat sudah siap tayang.

#### D. Open Graph & Twitter Card
- **Penanda `Ctrl+F`:** `property="og:title"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah baris `robots`.
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Pacu Rental">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Paket Sewa Mobil Harian, Mingguan & Bulanan — Pacu Rental">
<meta property="og:description" content="Bandingkan pilihan paket sewa mobil harian, mingguan, dan bulanan beserta estimasi biaya dan cakupan layanan di Pacu Rental.">
<meta property="og:url" content="https://DOMAIN-DEMO-PACURENTAL.example/pages/paket-sewa.html">
<meta property="og:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Paket Sewa Mobil Harian, Mingguan & Bulanan — Pacu Rental">
<meta name="twitter:description" content="Bandingkan pilihan paket sewa mobil harian, mingguan, dan bulanan beserta estimasi biaya dan cakupan layanan di Pacu Rental.">
<meta name="twitter:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Rental Mobil Resmi Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Paket Sewa Mobil Harian, Mingguan & Bulanan — Nama Rental Mobil Resmi Anda">
<meta property="og:description" content="Bandingkan pilihan paket sewa mobil harian, mingguan, dan bulanan beserta estimasi biaya dan cakupan layanan di Nama Rental Mobil Resmi Anda.">
<meta property="og:url" content="https://domainresmianda.co.id/pages/paket-sewa.html">
<meta property="og:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Paket Sewa Mobil Harian, Mingguan & Bulanan — Nama Rental Mobil Resmi Anda">
<meta name="twitter:description" content="Bandingkan pilihan paket sewa mobil harian, mingguan, dan bulanan beserta estimasi biaya dan cakupan layanan di Nama Rental Mobil Resmi Anda.">
<meta name="twitter:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
```
- **Boleh / tidak boleh diubah:** Ganti seluruh teks `content="..."` pada `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, dan `twitter:image` dengan domain dan copy resmi. Pastikan file gambar pada `og:image` benar-benar ada di server dan bisa diakses publik.

#### E. Favicon
- **Penanda `Ctrl+F`:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`.
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti file logo ikon ke PNG/ICO):**
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Boleh / tidak boleh diubah:** Cukup timpa file `Pacu_Rental_WEBSITE/favicon.svg` dengan ikon brand Anda, atau ganti `href` dan `type` jika memakai PNG (`type="image/png"`). Jangan hapus awalan `../` pada halaman di dalam folder `pages/`.

#### G. Struktur Heading (`H1` / `H2`) & Breadcrumb
- **Penanda `Ctrl+F`:** `<h1`
- **`H1` saat ini (tepat 1 per halaman):**
```html
<h1 class="page-hero-title" data-i18n="pkg.title">Paket Sewa Mobil</h1>
```
- **Catatan `H1`:** Jika mengubah teks `<h1>` langsung di HTML, ubah juga kunci `data-i18n` yang bersangkutan di `assets/js/translations.js` agar bahasa ID dan EN tetap sinkron dan tidak tertimpa saat halaman dimuat.
- **Daftar `H2` pada halaman ini (12 tag):**
  - `<h2 class="pricing-name" data-i18n="common.catCompact">Mobil Kompak</h2>`
  - `<h2 class="pricing-name" data-i18n="common.catFamily">SUV & MPV</h2>`
  - `<h2 class="pricing-name" data-i18n="common.catExec">Eksekutif & VIP</h2>`
  - `<h2 class="pricing-name" data-i18n="common.catCompact">Mobil Kompak</h2>`
  - `<h2 class="pricing-name" data-i18n="common.catFamily">SUV & MPV</h2>`
  - `<h2 class="pricing-name" data-i18n="common.catExec">Eksekutif & VIP</h2>`
  - `<h2 class="pricing-name" data-i18n="common.catCompact">Mobil Kompak</h2>`
  - `<h2 class="pricing-name" data-i18n="common.catFamily">SUV & MPV</h2>`
  - `<h2 class="pricing-name" data-i18n="common.catExec">Eksekutif & VIP</h2>`
  - `<h2 class="section-title" data-i18n="pkg.estTitle">Perkirakan biaya sewa lebih awal</h2>`
  - `<h2 class="section-title reveal" style="margin-bottom:24px;" data-i18n="pkg.incTitle">Biaya & Layanan yang Dijelaskan</h2>`
  - `<h2 class="cta-band-title" data-i18n="common.ctaBandTitle">Butuh rekomendasi mobil untuk jadwal perjalanan Anda?</h2>`
- **Breadcrumb (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.packages">Paket Sewa</span>
        </nav>
```
- **Catatan Breadcrumb:** Pertahankan link `href="../index.html"` dan struktur `aria-label`. Jika mengganti nama halaman di breadcrumb, sesuaikan juga kunci `data-i18n` di `translations.js`.

#### H. Tag Gambar Statis (`<img>`) & Atribut `alt`
- **Penanda `Ctrl+F`:** `<img`
- **KODE SAAT INI:**
```html
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34" class="brand-mark">
<img src="../assets/icons/logo-mark.svg" alt="" width="30" height="30" class="brand-mark">
<img src="../assets/images/car-rear-lounge.jpg" alt="Kursi belakang captain seat kulit krem mewah di dalam kabin MPV VIP" width="1200" height="896" loading="lazy">
<img src="../assets/images/car-luggage-trunk.jpg" alt="Bagasi belakang SUV warna perunggu terbuka memuat koper perjalanan dengan rapi" width="1200" height="896" loading="lazy">
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34">
```
- **Boleh / tidak boleh diubah:** Ganti teks `alt="..."` agar deskriptif sesuai foto mobil asli Anda (serta samakan dengan nilai `data-i18n-alt` bila ada di `translations.js`). Jangan mengubah jalur relatif `assets/images/...` (root) atau `../assets/images/...` (`pages/`) kecuali Anda mengganti nama file gambarnya.

- **Langkah pemeriksaan halaman `pages/paket-sewa.html`:** Buka file di browser → klik kanan *Inspect* / *View Page Source* → pastikan `<title>`, `<meta name="description">`, `canonical`, `og:url`, tidak lagi memuat `DOMAIN-DEMO-PACURENTAL.example`, dan semua gambar tampil utuh tanpa ikon pecah.

---

### pages/syarat-penyewaan.html

- **Lokasi folder & file:** `Pacu_Rental_WEBSITE/pages/syarat-penyewaan.html`

#### A. Tag `<title>`
- **Penanda `Ctrl+F`:** `<title>`
- **Posisi pemasangan:** Di dalam bagian `<head> ... </head>`.
- **KODE SAAT INI:**
```html
<title>Syarat Penyewaan Mobil — Dokumen, Deposit & Aturan | Pacu Rental</title>
```
- **KODE PENGGANTI:**
```html
<title>Syarat Penyewaan Mobil — Dokumen, Deposit & Aturan | Nama Rental Mobil Resmi Anda</title>
```
- **Boleh / tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>` (ideal 50–65 karakter, memuat nama bisnis & layanan rental mobil). Jangan hapus tag `<title>`.

#### B. Tag `<meta name="description">`
- **Penanda `Ctrl+F`:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI:**
```html
<meta name="description" content="Informasi lengkap dokumen yang diperlukan, usia minimum, SIM A, ketentuan deposit, dan aturan penggunaan mobil di Pacu Rental.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="Informasi lengkap dokumen yang diperlukan, usia minimum, SIM A, ketentuan deposit, dan aturan penggunaan mobil di Nama Rental Mobil Resmi Anda.">
```
- **Boleh / tidak boleh diubah:** Ubah isi atribut `content="..."` (ideal 140–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.

#### C. Canonical URL & Meta Robots
- **Penanda `Ctrl+F`:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<meta name="description">`.
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://DOMAIN-DEMO-PACURENTAL.example/pages/syarat-penyewaan.html">
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://domainresmianda.co.id/pages/syarat-penyewaan.html">
<meta name="robots" content="index, follow">
```
- **Boleh / tidak boleh diubah:** Ganti hanya domain `https://DOMAIN-DEMO-PACURENTAL.example` dengan domain resmi HTTPS Anda. Pertahankan nama file URL dan biarkan `robots` bernilai `index, follow` saat sudah siap tayang.

#### D. Open Graph & Twitter Card
- **Penanda `Ctrl+F`:** `property="og:title"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah baris `robots`.
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Pacu Rental">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Syarat Penyewaan Mobil — Dokumen, Deposit & Aturan | Pacu Rental">
<meta property="og:description" content="Informasi lengkap dokumen yang diperlukan, usia minimum, SIM A, ketentuan deposit, dan aturan penggunaan mobil di Pacu Rental.">
<meta property="og:url" content="https://DOMAIN-DEMO-PACURENTAL.example/pages/syarat-penyewaan.html">
<meta property="og:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Syarat Penyewaan Mobil — Dokumen, Deposit & Aturan | Pacu Rental">
<meta name="twitter:description" content="Informasi lengkap dokumen yang diperlukan, usia minimum, SIM A, ketentuan deposit, dan aturan penggunaan mobil di Pacu Rental.">
<meta name="twitter:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Rental Mobil Resmi Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Syarat Penyewaan Mobil — Dokumen, Deposit & Aturan | Nama Rental Mobil Resmi Anda">
<meta property="og:description" content="Informasi lengkap dokumen yang diperlukan, usia minimum, SIM A, ketentuan deposit, dan aturan penggunaan mobil di Nama Rental Mobil Resmi Anda.">
<meta property="og:url" content="https://domainresmianda.co.id/pages/syarat-penyewaan.html">
<meta property="og:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Syarat Penyewaan Mobil — Dokumen, Deposit & Aturan | Nama Rental Mobil Resmi Anda">
<meta name="twitter:description" content="Informasi lengkap dokumen yang diperlukan, usia minimum, SIM A, ketentuan deposit, dan aturan penggunaan mobil di Nama Rental Mobil Resmi Anda.">
<meta name="twitter:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
```
- **Boleh / tidak boleh diubah:** Ganti seluruh teks `content="..."` pada `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, dan `twitter:image` dengan domain dan copy resmi. Pastikan file gambar pada `og:image` benar-benar ada di server dan bisa diakses publik.

#### E. Favicon
- **Penanda `Ctrl+F`:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`.
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti file logo ikon ke PNG/ICO):**
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Boleh / tidak boleh diubah:** Cukup timpa file `Pacu_Rental_WEBSITE/favicon.svg` dengan ikon brand Anda, atau ganti `href` dan `type` jika memakai PNG (`type="image/png"`). Jangan hapus awalan `../` pada halaman di dalam folder `pages/`.

#### G. Struktur Heading (`H1` / `H2`) & Breadcrumb
- **Penanda `Ctrl+F`:** `<h1`
- **`H1` saat ini (tepat 1 per halaman):**
```html
<h1 class="page-hero-title" data-i18n="req.title">Syarat Penyewaan</h1>
```
- **Catatan `H1`:** Jika mengubah teks `<h1>` langsung di HTML, ubah juga kunci `data-i18n` yang bersangkutan di `assets/js/translations.js` agar bahasa ID dan EN tetap sinkron dan tidak tertimpa saat halaman dimuat.
- **Daftar `H2` pada halaman ini (8 tag):**
  - `<h2 class="fleet-title" data-i18n="req.d1Title">Identitas Utama (WNI)</h2>`
  - `<h2 class="fleet-title" data-i18n="req.d2Title">Surat Izin Mengemudi</h2>`
  - `<h2 class="fleet-title" data-i18n="req.d3Title">Penyewa Wisatawan Asing</h2>`
  - `<h2 class="fleet-title" data-i18n="req.dep1Title">Usia Minimum</h2>`
  - `<h2 class="fleet-title" data-i18n="req.dep2Title">Deposit Jaminan (Contoh)</h2>`
  - `<h2 class="fleet-title" data-i18n="req.dep3Title">Pengembalian Deposit</h2>`
  - `<h2 class="section-title" data-i18n="req.faqTitle">Pertanyaan yang sering diajukan</h2>`
  - `<h2 class="cta-band-title" data-i18n="common.ctaBandTitle">Butuh rekomendasi mobil untuk jadwal perjalanan Anda?</h2>`
- **Breadcrumb (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.requirements">Syarat Penyewaan</span>
        </nav>
```
- **Catatan Breadcrumb:** Pertahankan link `href="../index.html"` dan struktur `aria-label`. Jika mengganti nama halaman di breadcrumb, sesuaikan juga kunci `data-i18n` di `translations.js`.

#### H. Tag Gambar Statis (`<img>`) & Atribut `alt`
- **Penanda `Ctrl+F`:** `<img`
- **KODE SAAT INI:**
```html
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34" class="brand-mark">
<img src="../assets/icons/logo-mark.svg" alt="" width="30" height="30" class="brand-mark">
<img src="../assets/images/car-ev-charging.jpg" alt="Sedan listrik warna silver hangat sedang mengisi daya di carport batu travertin" width="1200" height="896" loading="lazy">
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34">
```
- **Boleh / tidak boleh diubah:** Ganti teks `alt="..."` agar deskriptif sesuai foto mobil asli Anda (serta samakan dengan nilai `data-i18n-alt` bila ada di `translations.js`). Jangan mengubah jalur relatif `assets/images/...` (root) atau `../assets/images/...` (`pages/`) kecuali Anda mengganti nama file gambarnya.

- **Langkah pemeriksaan halaman `pages/syarat-penyewaan.html`:** Buka file di browser → klik kanan *Inspect* / *View Page Source* → pastikan `<title>`, `<meta name="description">`, `canonical`, `og:url`, tidak lagi memuat `DOMAIN-DEMO-PACURENTAL.example`, dan semua gambar tampil utuh tanpa ikon pecah.

---

### pages/antar-jemput.html

- **Lokasi folder & file:** `Pacu_Rental_WEBSITE/pages/antar-jemput.html`

#### A. Tag `<title>`
- **Penanda `Ctrl+F`:** `<title>`
- **Posisi pemasangan:** Di dalam bagian `<head> ... </head>`.
- **KODE SAAT INI:**
```html
<title>Layanan Antar-Jemput Mobil Bandara & Hotel — Pacu Rental</title>
```
- **KODE PENGGANTI:**
```html
<title>Layanan Antar-Jemput Mobil Bandara & Hotel — Nama Rental Mobil Resmi Anda</title>
```
- **Boleh / tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>` (ideal 50–65 karakter, memuat nama bisnis & layanan rental mobil). Jangan hapus tag `<title>`.

#### B. Tag `<meta name="description">`
- **Penanda `Ctrl+F`:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI:**
```html
<meta name="description" content="Jadwal, tarif zona, dan formulir permintaan demo layanan antar-jemput mobil ke bandara, stasiun, maupun hotel.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="Jadwal, tarif zona, dan formulir permintaan demo layanan antar-jemput mobil ke bandara, stasiun, maupun hotel.">
```
- **Boleh / tidak boleh diubah:** Ubah isi atribut `content="..."` (ideal 140–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.

#### C. Canonical URL & Meta Robots
- **Penanda `Ctrl+F`:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<meta name="description">`.
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://DOMAIN-DEMO-PACURENTAL.example/pages/antar-jemput.html">
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://domainresmianda.co.id/pages/antar-jemput.html">
<meta name="robots" content="index, follow">
```
- **Boleh / tidak boleh diubah:** Ganti hanya domain `https://DOMAIN-DEMO-PACURENTAL.example` dengan domain resmi HTTPS Anda. Pertahankan nama file URL dan biarkan `robots` bernilai `index, follow` saat sudah siap tayang.

#### D. Open Graph & Twitter Card
- **Penanda `Ctrl+F`:** `property="og:title"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah baris `robots`.
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Pacu Rental">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Layanan Antar-Jemput Mobil Bandara & Hotel — Pacu Rental">
<meta property="og:description" content="Jadwal, tarif zona, dan formulir permintaan demo layanan antar-jemput mobil ke bandara, stasiun, maupun hotel.">
<meta property="og:url" content="https://DOMAIN-DEMO-PACURENTAL.example/pages/antar-jemput.html">
<meta property="og:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Layanan Antar-Jemput Mobil Bandara & Hotel — Pacu Rental">
<meta name="twitter:description" content="Jadwal, tarif zona, dan formulir permintaan demo layanan antar-jemput mobil ke bandara, stasiun, maupun hotel.">
<meta name="twitter:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Rental Mobil Resmi Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Layanan Antar-Jemput Mobil Bandara & Hotel — Nama Rental Mobil Resmi Anda">
<meta property="og:description" content="Jadwal, tarif zona, dan formulir permintaan demo layanan antar-jemput mobil ke bandara, stasiun, maupun hotel.">
<meta property="og:url" content="https://domainresmianda.co.id/pages/antar-jemput.html">
<meta property="og:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Layanan Antar-Jemput Mobil Bandara & Hotel — Nama Rental Mobil Resmi Anda">
<meta name="twitter:description" content="Jadwal, tarif zona, dan formulir permintaan demo layanan antar-jemput mobil ke bandara, stasiun, maupun hotel.">
<meta name="twitter:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
```
- **Boleh / tidak boleh diubah:** Ganti seluruh teks `content="..."` pada `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, dan `twitter:image` dengan domain dan copy resmi. Pastikan file gambar pada `og:image` benar-benar ada di server dan bisa diakses publik.

#### E. Favicon
- **Penanda `Ctrl+F`:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`.
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti file logo ikon ke PNG/ICO):**
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Boleh / tidak boleh diubah:** Cukup timpa file `Pacu_Rental_WEBSITE/favicon.svg` dengan ikon brand Anda, atau ganti `href` dan `type` jika memakai PNG (`type="image/png"`). Jangan hapus awalan `../` pada halaman di dalam folder `pages/`.

#### G. Struktur Heading (`H1` / `H2`) & Breadcrumb
- **Penanda `Ctrl+F`:** `<h1`
- **`H1` saat ini (tepat 1 per halaman):**
```html
<h1 class="page-hero-title" data-i18n="del.title">Layanan Antar-Jemput</h1>
```
- **Catatan `H1`:** Jika mengubah teks `<h1>` langsung di HTML, ubah juga kunci `data-i18n` yang bersangkutan di `assets/js/translations.js` agar bahasa ID dan EN tetap sinkron dan tidak tertimpa saat halaman dimuat.
- **Daftar `H2` pada halaman ini (3 tag):**
  - `<h2 class="section-title" style="margin-bottom:18px;" data-i18n="del.schedTitle">Cara kerja pengantaran terjadwal</h2>`
  - `<h2 class="fleet-title" style="margin-bottom:8px;" data-i18n="del.formTitle">Simulasi permintaan antar-jemput</h2>`
  - `<h2 class="cta-band-title" data-i18n="common.ctaBandTitle">Butuh rekomendasi mobil untuk jadwal perjalanan Anda?</h2>`
- **Breadcrumb (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.delivery">Layanan Antar-Jemput</span>
        </nav>
```
- **Catatan Breadcrumb:** Pertahankan link `href="../index.html"` dan struktur `aria-label`. Jika mengganti nama halaman di breadcrumb, sesuaikan juga kunci `data-i18n` di `translations.js`.

#### H. Tag Gambar Statis (`<img>`) & Atribut `alt`
- **Penanda `Ctrl+F`:** `<img`
- **KODE SAAT INI:**
```html
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34" class="brand-mark">
<img src="../assets/icons/logo-mark.svg" alt="" width="30" height="30" class="brand-mark">
<img src="../assets/images/car-mpv-minivan.jpg" alt="MPV eksekutif putih mutiara siap menjemput tamu di serambi hotel" width="1200" height="896" loading="lazy">
<img src="../assets/images/car-chauffeur-pickup.jpg" alt="Pengemudi bersetelan rapi membukakan pintu belakang sedan eksekutif hitam" width="1200" height="896" loading="lazy">
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34">
```
- **Boleh / tidak boleh diubah:** Ganti teks `alt="..."` agar deskriptif sesuai foto mobil asli Anda (serta samakan dengan nilai `data-i18n-alt` bila ada di `translations.js`). Jangan mengubah jalur relatif `assets/images/...` (root) atau `../assets/images/...` (`pages/`) kecuali Anda mengganti nama file gambarnya.

- **Langkah pemeriksaan halaman `pages/antar-jemput.html`:** Buka file di browser → klik kanan *Inspect* / *View Page Source* → pastikan `<title>`, `<meta name="description">`, `canonical`, `og:url`, tidak lagi memuat `DOMAIN-DEMO-PACURENTAL.example`, dan semua gambar tampil utuh tanpa ikon pecah.

---

### pages/panduan-penyewaan.html

- **Lokasi folder & file:** `Pacu_Rental_WEBSITE/pages/panduan-penyewaan.html`

#### A. Tag `<title>`
- **Penanda `Ctrl+F`:** `<title>`
- **Posisi pemasangan:** Di dalam bagian `<head> ... </head>`.
- **KODE SAAT INI:**
```html
<title>Panduan Penyewaan Mobil — Langkah Pemesanan | Pacu Rental</title>
```
- **KODE PENGGANTI:**
```html
<title>Panduan Penyewaan Mobil — Langkah Pemesanan | Nama Rental Mobil Resmi Anda</title>
```
- **Boleh / tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>` (ideal 50–65 karakter, memuat nama bisnis & layanan rental mobil). Jangan hapus tag `<title>`.

#### B. Tag `<meta name="description">`
- **Penanda `Ctrl+F`:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI:**
```html
<meta name="description" content="Panduan berurutan mulai dari pemilihan mobil, konfirmasi jadwal, pembayaran, pengambilan, hingga pengembalian kendaraan.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="Panduan berurutan mulai dari pemilihan mobil, konfirmasi jadwal, pembayaran, pengambilan, hingga pengembalian kendaraan.">
```
- **Boleh / tidak boleh diubah:** Ubah isi atribut `content="..."` (ideal 140–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.

#### C. Canonical URL & Meta Robots
- **Penanda `Ctrl+F`:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<meta name="description">`.
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://DOMAIN-DEMO-PACURENTAL.example/pages/panduan-penyewaan.html">
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://domainresmianda.co.id/pages/panduan-penyewaan.html">
<meta name="robots" content="index, follow">
```
- **Boleh / tidak boleh diubah:** Ganti hanya domain `https://DOMAIN-DEMO-PACURENTAL.example` dengan domain resmi HTTPS Anda. Pertahankan nama file URL dan biarkan `robots` bernilai `index, follow` saat sudah siap tayang.

#### D. Open Graph & Twitter Card
- **Penanda `Ctrl+F`:** `property="og:title"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah baris `robots`.
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Pacu Rental">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Panduan Penyewaan Mobil — Langkah Pemesanan | Pacu Rental">
<meta property="og:description" content="Panduan berurutan mulai dari pemilihan mobil, konfirmasi jadwal, pembayaran, pengambilan, hingga pengembalian kendaraan.">
<meta property="og:url" content="https://DOMAIN-DEMO-PACURENTAL.example/pages/panduan-penyewaan.html">
<meta property="og:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Panduan Penyewaan Mobil — Langkah Pemesanan | Pacu Rental">
<meta name="twitter:description" content="Panduan berurutan mulai dari pemilihan mobil, konfirmasi jadwal, pembayaran, pengambilan, hingga pengembalian kendaraan.">
<meta name="twitter:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Rental Mobil Resmi Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Panduan Penyewaan Mobil — Langkah Pemesanan | Nama Rental Mobil Resmi Anda">
<meta property="og:description" content="Panduan berurutan mulai dari pemilihan mobil, konfirmasi jadwal, pembayaran, pengambilan, hingga pengembalian kendaraan.">
<meta property="og:url" content="https://domainresmianda.co.id/pages/panduan-penyewaan.html">
<meta property="og:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Panduan Penyewaan Mobil — Langkah Pemesanan | Nama Rental Mobil Resmi Anda">
<meta name="twitter:description" content="Panduan berurutan mulai dari pemilihan mobil, konfirmasi jadwal, pembayaran, pengambilan, hingga pengembalian kendaraan.">
<meta name="twitter:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
```
- **Boleh / tidak boleh diubah:** Ganti seluruh teks `content="..."` pada `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, dan `twitter:image` dengan domain dan copy resmi. Pastikan file gambar pada `og:image` benar-benar ada di server dan bisa diakses publik.

#### E. Favicon
- **Penanda `Ctrl+F`:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`.
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti file logo ikon ke PNG/ICO):**
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Boleh / tidak boleh diubah:** Cukup timpa file `Pacu_Rental_WEBSITE/favicon.svg` dengan ikon brand Anda, atau ganti `href` dan `type` jika memakai PNG (`type="image/png"`). Jangan hapus awalan `../` pada halaman di dalam folder `pages/`.

#### G. Struktur Heading (`H1` / `H2`) & Breadcrumb
- **Penanda `Ctrl+F`:** `<h1`
- **`H1` saat ini (tepat 1 per halaman):**
```html
<h1 class="page-hero-title" data-i18n="gui.title">Panduan Penyewaan</h1>
```
- **Catatan `H1`:** Jika mengubah teks `<h1>` langsung di HTML, ubah juga kunci `data-i18n` yang bersangkutan di `assets/js/translations.js` agar bahasa ID dan EN tetap sinkron dan tidak tertimpa saat halaman dimuat.
- **Daftar `H2` pada halaman ini (7 tag):**
  - `<h2 class="timeline-title" data-i18n="gui.step1Title">Pilih Mobil & Durasi</h2>`
  - `<h2 class="timeline-title" data-i18n="gui.step2Title">Konfirmasi Ketersediaan</h2>`
  - `<h2 class="timeline-title" data-i18n="gui.step3Title">Verifikasi & Pembayaran</h2>`
  - `<h2 class="timeline-title" data-i18n="gui.step4Title">Cek Unit & Pengambilan</h2>`
  - `<h2 class="timeline-title" data-i18n="gui.step5Title">Pengembalian & Deposit</h2>`
  - `<h2 class="section-title" data-i18n="gui.tipTitle">Hal kecil yang membantu perjalanan lebih nyaman</h2>`
  - `<h2 class="cta-band-title" data-i18n="common.ctaBandTitle">Butuh rekomendasi mobil untuk jadwal perjalanan Anda?</h2>`
- **Breadcrumb (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.guide">Panduan Penyewaan</span>
        </nav>
```
- **Catatan Breadcrumb:** Pertahankan link `href="../index.html"` dan struktur `aria-label`. Jika mengganti nama halaman di breadcrumb, sesuaikan juga kunci `data-i18n` di `translations.js`.

#### H. Tag Gambar Statis (`<img>`) & Atribut `alt`
- **Penanda `Ctrl+F`:** `<img`
- **KODE SAAT INI:**
```html
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34" class="brand-mark">
<img src="../assets/icons/logo-mark.svg" alt="" width="30" height="30" class="brand-mark">
<img src="../assets/images/car-key-handover.jpg" alt="Kunci mobil hitam matte beraksen kuningan di atas meja batu travertin samping map dokumen" width="1200" height="896" loading="lazy">
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34">
```
- **Boleh / tidak boleh diubah:** Ganti teks `alt="..."` agar deskriptif sesuai foto mobil asli Anda (serta samakan dengan nilai `data-i18n-alt` bila ada di `translations.js`). Jangan mengubah jalur relatif `assets/images/...` (root) atau `../assets/images/...` (`pages/`) kecuali Anda mengganti nama file gambarnya.

- **Langkah pemeriksaan halaman `pages/panduan-penyewaan.html`:** Buka file di browser → klik kanan *Inspect* / *View Page Source* → pastikan `<title>`, `<meta name="description">`, `canonical`, `og:url`, tidak lagi memuat `DOMAIN-DEMO-PACURENTAL.example`, dan semua gambar tampil utuh tanpa ikon pecah.

---

### pages/asuransi-keamanan.html

- **Lokasi folder & file:** `Pacu_Rental_WEBSITE/pages/asuransi-keamanan.html`

#### A. Tag `<title>`
- **Penanda `Ctrl+F`:** `<title>`
- **Posisi pemasangan:** Di dalam bagian `<head> ... </head>`.
- **KODE SAAT INI:**
```html
<title>Asuransi & Keamanan — Perlindungan Armada Mobil | Pacu Rental</title>
```
- **KODE PENGGANTI:**
```html
<title>Asuransi & Keamanan — Perlindungan Armada Mobil | Nama Rental Mobil Resmi Anda</title>
```
- **Boleh / tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>` (ideal 50–65 karakter, memuat nama bisnis & layanan rental mobil). Jangan hapus tag `<title>`.

#### B. Tag `<meta name="description">`
- **Penanda `Ctrl+F`:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI:**
```html
<meta name="description" content="Ringkasan ketentuan perlindungan, pemeriksaan pra-sewa mobil, tanggung jawab penyewa, serta kontak bantuan darurat.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="Ringkasan ketentuan perlindungan, pemeriksaan pra-sewa mobil, tanggung jawab penyewa, serta kontak bantuan darurat.">
```
- **Boleh / tidak boleh diubah:** Ubah isi atribut `content="..."` (ideal 140–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.

#### C. Canonical URL & Meta Robots
- **Penanda `Ctrl+F`:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<meta name="description">`.
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://DOMAIN-DEMO-PACURENTAL.example/pages/asuransi-keamanan.html">
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://domainresmianda.co.id/pages/asuransi-keamanan.html">
<meta name="robots" content="index, follow">
```
- **Boleh / tidak boleh diubah:** Ganti hanya domain `https://DOMAIN-DEMO-PACURENTAL.example` dengan domain resmi HTTPS Anda. Pertahankan nama file URL dan biarkan `robots` bernilai `index, follow` saat sudah siap tayang.

#### D. Open Graph & Twitter Card
- **Penanda `Ctrl+F`:** `property="og:title"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah baris `robots`.
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Pacu Rental">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Asuransi & Keamanan — Perlindungan Armada Mobil | Pacu Rental">
<meta property="og:description" content="Ringkasan ketentuan perlindungan, pemeriksaan pra-sewa mobil, tanggung jawab penyewa, serta kontak bantuan darurat.">
<meta property="og:url" content="https://DOMAIN-DEMO-PACURENTAL.example/pages/asuransi-keamanan.html">
<meta property="og:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Asuransi & Keamanan — Perlindungan Armada Mobil | Pacu Rental">
<meta name="twitter:description" content="Ringkasan ketentuan perlindungan, pemeriksaan pra-sewa mobil, tanggung jawab penyewa, serta kontak bantuan darurat.">
<meta name="twitter:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Rental Mobil Resmi Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Asuransi & Keamanan — Perlindungan Armada Mobil | Nama Rental Mobil Resmi Anda">
<meta property="og:description" content="Ringkasan ketentuan perlindungan, pemeriksaan pra-sewa mobil, tanggung jawab penyewa, serta kontak bantuan darurat.">
<meta property="og:url" content="https://domainresmianda.co.id/pages/asuransi-keamanan.html">
<meta property="og:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Asuransi & Keamanan — Perlindungan Armada Mobil | Nama Rental Mobil Resmi Anda">
<meta name="twitter:description" content="Ringkasan ketentuan perlindungan, pemeriksaan pra-sewa mobil, tanggung jawab penyewa, serta kontak bantuan darurat.">
<meta name="twitter:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
```
- **Boleh / tidak boleh diubah:** Ganti seluruh teks `content="..."` pada `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, dan `twitter:image` dengan domain dan copy resmi. Pastikan file gambar pada `og:image` benar-benar ada di server dan bisa diakses publik.

#### E. Favicon
- **Penanda `Ctrl+F`:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`.
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti file logo ikon ke PNG/ICO):**
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Boleh / tidak boleh diubah:** Cukup timpa file `Pacu_Rental_WEBSITE/favicon.svg` dengan ikon brand Anda, atau ganti `href` dan `type` jika memakai PNG (`type="image/png"`). Jangan hapus awalan `../` pada halaman di dalam folder `pages/`.

#### G. Struktur Heading (`H1` / `H2`) & Breadcrumb
- **Penanda `Ctrl+F`:** `<h1`
- **`H1` saat ini (tepat 1 per halaman):**
```html
<h1 class="page-hero-title" data-i18n="ins.title">Asuransi & Keamanan</h1>
```
- **Catatan `H1`:** Jika mengubah teks `<h1>` langsung di HTML, ubah juga kunci `data-i18n` yang bersangkutan di `assets/js/translations.js` agar bahasa ID dan EN tetap sinkron dan tidak tertimpa saat halaman dimuat.
- **Daftar `H2` pada halaman ini (6 tag):**
  - `<h2 class="fleet-title" data-i18n="ins.p1Title">Pemeriksaan Pra-Sewa</h2>`
  - `<h2 class="fleet-title" data-i18n="ins.p2Title">Cakupan Perlindungan (Contoh)</h2>`
  - `<h2 class="fleet-title" data-i18n="ins.p3Title">Tanggung Jawab Penyewa</h2>`
  - `<h2 class="fleet-title" data-i18n="ins.p4Title">Bantuan Darurat</h2>`
  - `<h2 class="section-title" data-i18n="ins.emgTitle">Prosedur singkat penanganan darurat</h2>`
  - `<h2 class="cta-band-title" data-i18n="common.ctaBandTitle">Butuh rekomendasi mobil untuk jadwal perjalanan Anda?</h2>`
- **Breadcrumb (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.insurance">Asuransi & Keamanan</span>
        </nav>
```
- **Catatan Breadcrumb:** Pertahankan link `href="../index.html"` dan struktur `aria-label`. Jika mengganti nama halaman di breadcrumb, sesuaikan juga kunci `data-i18n` di `translations.js`.

#### H. Tag Gambar Statis (`<img>`) & Atribut `alt`
- **Penanda `Ctrl+F`:** `<img`
- **KODE SAAT INI:**
```html
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34" class="brand-mark">
<img src="../assets/icons/logo-mark.svg" alt="" width="30" height="30" class="brand-mark">
<img src="../assets/images/car-inspection-check.jpg" alt="Petugas memeriksa dan membersihkan velg serta ban SUV warna sampanye di garasi terang" width="1200" height="896" loading="lazy">
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34">
```
- **Boleh / tidak boleh diubah:** Ganti teks `alt="..."` agar deskriptif sesuai foto mobil asli Anda (serta samakan dengan nilai `data-i18n-alt` bila ada di `translations.js`). Jangan mengubah jalur relatif `assets/images/...` (root) atau `../assets/images/...` (`pages/`) kecuali Anda mengganti nama file gambarnya.

- **Langkah pemeriksaan halaman `pages/asuransi-keamanan.html`:** Buka file di browser → klik kanan *Inspect* / *View Page Source* → pastikan `<title>`, `<meta name="description">`, `canonical`, `og:url`, tidak lagi memuat `DOMAIN-DEMO-PACURENTAL.example`, dan semua gambar tampil utuh tanpa ikon pecah.

---

### pages/area-layanan.html

- **Lokasi folder & file:** `Pacu_Rental_WEBSITE/pages/area-layanan.html`

#### A. Tag `<title>`
- **Penanda `Ctrl+F`:** `<title>`
- **Posisi pemasangan:** Di dalam bagian `<head> ... </head>`.
- **KODE SAAT INI:**
```html
<title>Area Layanan & Titik Penjemputan — Pacu Rental</title>
```
- **KODE PENGGANTI:**
```html
<title>Area Layanan & Titik Penjemputan — Nama Rental Mobil Resmi Anda</title>
```
- **Boleh / tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>` (ideal 50–65 karakter, memuat nama bisnis & layanan rental mobil). Jangan hapus tag `<title>`.

#### B. Tag `<meta name="description">`
- **Penanda `Ctrl+F`:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI:**
```html
<meta name="description" content="Wilayah operasional, titik serah terima mobil utama, batas jangkauan, dan peta lokasi kantor demo Pacu Rental.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="Wilayah operasional, titik serah terima mobil utama, batas jangkauan, dan peta lokasi kantor demo Nama Rental Mobil Resmi Anda.">
```
- **Boleh / tidak boleh diubah:** Ubah isi atribut `content="..."` (ideal 140–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.

#### C. Canonical URL & Meta Robots
- **Penanda `Ctrl+F`:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<meta name="description">`.
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://DOMAIN-DEMO-PACURENTAL.example/pages/area-layanan.html">
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://domainresmianda.co.id/pages/area-layanan.html">
<meta name="robots" content="index, follow">
```
- **Boleh / tidak boleh diubah:** Ganti hanya domain `https://DOMAIN-DEMO-PACURENTAL.example` dengan domain resmi HTTPS Anda. Pertahankan nama file URL dan biarkan `robots` bernilai `index, follow` saat sudah siap tayang.

#### D. Open Graph & Twitter Card
- **Penanda `Ctrl+F`:** `property="og:title"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah baris `robots`.
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Pacu Rental">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Area Layanan & Titik Penjemputan — Pacu Rental">
<meta property="og:description" content="Wilayah operasional, titik serah terima mobil utama, batas jangkauan, dan peta lokasi kantor demo Pacu Rental.">
<meta property="og:url" content="https://DOMAIN-DEMO-PACURENTAL.example/pages/area-layanan.html">
<meta property="og:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Area Layanan & Titik Penjemputan — Pacu Rental">
<meta name="twitter:description" content="Wilayah operasional, titik serah terima mobil utama, batas jangkauan, dan peta lokasi kantor demo Pacu Rental.">
<meta name="twitter:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Rental Mobil Resmi Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Area Layanan & Titik Penjemputan — Nama Rental Mobil Resmi Anda">
<meta property="og:description" content="Wilayah operasional, titik serah terima mobil utama, batas jangkauan, dan peta lokasi kantor demo Nama Rental Mobil Resmi Anda.">
<meta property="og:url" content="https://domainresmianda.co.id/pages/area-layanan.html">
<meta property="og:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Area Layanan & Titik Penjemputan — Nama Rental Mobil Resmi Anda">
<meta name="twitter:description" content="Wilayah operasional, titik serah terima mobil utama, batas jangkauan, dan peta lokasi kantor demo Nama Rental Mobil Resmi Anda.">
<meta name="twitter:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
```
- **Boleh / tidak boleh diubah:** Ganti seluruh teks `content="..."` pada `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, dan `twitter:image` dengan domain dan copy resmi. Pastikan file gambar pada `og:image` benar-benar ada di server dan bisa diakses publik.

#### E. Favicon
- **Penanda `Ctrl+F`:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`.
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti file logo ikon ke PNG/ICO):**
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Boleh / tidak boleh diubah:** Cukup timpa file `Pacu_Rental_WEBSITE/favicon.svg` dengan ikon brand Anda, atau ganti `href` dan `type` jika memakai PNG (`type="image/png"`). Jangan hapus awalan `../` pada halaman di dalam folder `pages/`.

#### G. Struktur Heading (`H1` / `H2`) & Breadcrumb
- **Penanda `Ctrl+F`:** `<h1`
- **`H1` saat ini (tepat 1 per halaman):**
```html
<h1 class="page-hero-title" data-i18n="area.title">Area Layanan</h1>
```
- **Catatan `H1`:** Jika mengubah teks `<h1>` langsung di HTML, ubah juga kunci `data-i18n` yang bersangkutan di `assets/js/translations.js` agar bahasa ID dan EN tetap sinkron dan tidak tertimpa saat halaman dimuat.
- **Daftar `H2` pada halaman ini (5 tag):**
  - `<h2 class="fleet-title" data-i18n="area.cityTitle">Pusat Kota & Area Penginapan</h2>`
  - `<h2 class="fleet-title" data-i18n="area.hubTitle">Stasiun, Terminal & Bandara</h2>`
  - `<h2 class="fleet-title" data-i18n="area.outerTitle">Batas Jangkauan Luar Kota</h2>`
  - `<h2 class="section-title" style="margin-bottom:18px;" data-i18n="area.mapTitle">Peta contoh titik pengambilan</h2>`
  - `<h2 class="cta-band-title" data-i18n="common.ctaBandTitle">Butuh rekomendasi mobil untuk jadwal perjalanan Anda?</h2>`
- **Breadcrumb (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.area">Area Layanan</span>
        </nav>
```
- **Catatan Breadcrumb:** Pertahankan link `href="../index.html"` dan struktur `aria-label`. Jika mengganti nama halaman di breadcrumb, sesuaikan juga kunci `data-i18n` di `translations.js`.

#### H. Tag Gambar Statis (`<img>`) & Atribut `alt`
- **Penanda `Ctrl+F`:** `<img`
- **KODE SAAT INI:**
```html
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34" class="brand-mark">
<img src="../assets/icons/logo-mark.svg" alt="" width="30" height="30" class="brand-mark">
<img src="../assets/images/car-coastal-drive.jpg" alt="SUV perunggu gelap melaju tenang di jalan tebing pesisir saat senja" width="1200" height="896" loading="lazy">
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34">
```
- **Boleh / tidak boleh diubah:** Ganti teks `alt="..."` agar deskriptif sesuai foto mobil asli Anda (serta samakan dengan nilai `data-i18n-alt` bila ada di `translations.js`). Jangan mengubah jalur relatif `assets/images/...` (root) atau `../assets/images/...` (`pages/`) kecuali Anda mengganti nama file gambarnya.

- **Langkah pemeriksaan halaman `pages/area-layanan.html`:** Buka file di browser → klik kanan *Inspect* / *View Page Source* → pastikan `<title>`, `<meta name="description">`, `canonical`, `og:url`, tidak lagi memuat `DOMAIN-DEMO-PACURENTAL.example`, dan semua gambar tampil utuh tanpa ikon pecah.

---

### pages/galeri-armada.html

- **Lokasi folder & file:** `Pacu_Rental_WEBSITE/pages/galeri-armada.html`

#### A. Tag `<title>`
- **Penanda `Ctrl+F`:** `<title>`
- **Posisi pemasangan:** Di dalam bagian `<head> ... </head>`.
- **KODE SAAT INI:**
```html
<title>Galeri Armada Mobil — Dokumentasi Visual | Pacu Rental</title>
```
- **KODE PENGGANTI:**
```html
<title>Galeri Armada Mobil — Dokumentasi Visual | Nama Rental Mobil Resmi Anda</title>
```
- **Boleh / tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>` (ideal 50–65 karakter, memuat nama bisnis & layanan rental mobil). Jangan hapus tag `<title>`.

#### B. Tag `<meta name="description">`
- **Penanda `Ctrl+F`:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI:**
```html
<meta name="description" content="Galeri interaktif dengan Lightbox yang menampilkan 18 foto pilihan armada mobil, interior, dan layanan Pacu Rental.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="Galeri interaktif dengan Lightbox yang menampilkan 18 foto pilihan armada mobil, interior, dan layanan Nama Rental Mobil Resmi Anda.">
```
- **Boleh / tidak boleh diubah:** Ubah isi atribut `content="..."` (ideal 140–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.

#### C. Canonical URL & Meta Robots
- **Penanda `Ctrl+F`:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<meta name="description">`.
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://DOMAIN-DEMO-PACURENTAL.example/pages/galeri-armada.html">
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://domainresmianda.co.id/pages/galeri-armada.html">
<meta name="robots" content="index, follow">
```
- **Boleh / tidak boleh diubah:** Ganti hanya domain `https://DOMAIN-DEMO-PACURENTAL.example` dengan domain resmi HTTPS Anda. Pertahankan nama file URL dan biarkan `robots` bernilai `index, follow` saat sudah siap tayang.

#### D. Open Graph & Twitter Card
- **Penanda `Ctrl+F`:** `property="og:title"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah baris `robots`.
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Pacu Rental">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Galeri Armada Mobil — Dokumentasi Visual | Pacu Rental">
<meta property="og:description" content="Galeri interaktif dengan Lightbox yang menampilkan 18 foto pilihan armada mobil, interior, dan layanan Pacu Rental.">
<meta property="og:url" content="https://DOMAIN-DEMO-PACURENTAL.example/pages/galeri-armada.html">
<meta property="og:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Galeri Armada Mobil — Dokumentasi Visual | Pacu Rental">
<meta name="twitter:description" content="Galeri interaktif dengan Lightbox yang menampilkan 18 foto pilihan armada mobil, interior, dan layanan Pacu Rental.">
<meta name="twitter:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Rental Mobil Resmi Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Galeri Armada Mobil — Dokumentasi Visual | Nama Rental Mobil Resmi Anda">
<meta property="og:description" content="Galeri interaktif dengan Lightbox yang menampilkan 18 foto pilihan armada mobil, interior, dan layanan Nama Rental Mobil Resmi Anda.">
<meta property="og:url" content="https://domainresmianda.co.id/pages/galeri-armada.html">
<meta property="og:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Galeri Armada Mobil — Dokumentasi Visual | Nama Rental Mobil Resmi Anda">
<meta name="twitter:description" content="Galeri interaktif dengan Lightbox yang menampilkan 18 foto pilihan armada mobil, interior, dan layanan Nama Rental Mobil Resmi Anda.">
<meta name="twitter:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
```
- **Boleh / tidak boleh diubah:** Ganti seluruh teks `content="..."` pada `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, dan `twitter:image` dengan domain dan copy resmi. Pastikan file gambar pada `og:image` benar-benar ada di server dan bisa diakses publik.

#### E. Favicon
- **Penanda `Ctrl+F`:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`.
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti file logo ikon ke PNG/ICO):**
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Boleh / tidak boleh diubah:** Cukup timpa file `Pacu_Rental_WEBSITE/favicon.svg` dengan ikon brand Anda, atau ganti `href` dan `type` jika memakai PNG (`type="image/png"`). Jangan hapus awalan `../` pada halaman di dalam folder `pages/`.

#### G. Struktur Heading (`H1` / `H2`) & Breadcrumb
- **Penanda `Ctrl+F`:** `<h1`
- **`H1` saat ini (tepat 1 per halaman):**
```html
<h1 class="page-hero-title" data-i18n="gal.title">Galeri Armada</h1>
```
- **Catatan `H1`:** Jika mengubah teks `<h1>` langsung di HTML, ubah juga kunci `data-i18n` yang bersangkutan di `assets/js/translations.js` agar bahasa ID dan EN tetap sinkron dan tidak tertimpa saat halaman dimuat.
- **Daftar `H2` pada halaman ini (2 tag):**
  - `<h2 id="lightbox-title" style="font-family:var(--font-display);font-size:1.5rem;margin:0;"></h2>`
  - `<h2 class="cta-band-title" data-i18n="common.ctaBandTitle">Butuh rekomendasi mobil untuk jadwal perjalanan Anda?</h2>`
- **Breadcrumb (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.gallery">Galeri Armada</span>
        </nav>
```
- **Catatan Breadcrumb:** Pertahankan link `href="../index.html"` dan struktur `aria-label`. Jika mengganti nama halaman di breadcrumb, sesuaikan juga kunci `data-i18n` di `translations.js`.

#### H. Tag Gambar Statis (`<img>`) & Atribut `alt`
- **Penanda `Ctrl+F`:** `<img`
- **KODE SAAT INI:**
```html
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34" class="brand-mark">
<img src="../assets/icons/logo-mark.svg" alt="" width="30" height="30" class="brand-mark">
<img id="lightbox-img" src="../assets/images/hero-fleet.jpg" alt="Pratinjau foto armada mobil Pacu Rental">
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34">
```
- **Boleh / tidak boleh diubah:** Ganti teks `alt="..."` agar deskriptif sesuai foto mobil asli Anda (serta samakan dengan nilai `data-i18n-alt` bila ada di `translations.js`). Jangan mengubah jalur relatif `assets/images/...` (root) atau `../assets/images/...` (`pages/`) kecuali Anda mengganti nama file gambarnya.

- **Langkah pemeriksaan halaman `pages/galeri-armada.html`:** Buka file di browser → klik kanan *Inspect* / *View Page Source* → pastikan `<title>`, `<meta name="description">`, `canonical`, `og:url`, tidak lagi memuat `DOMAIN-DEMO-PACURENTAL.example`, dan semua gambar tampil utuh tanpa ikon pecah.

---

### pages/testimoni.html

- **Lokasi folder & file:** `Pacu_Rental_WEBSITE/pages/testimoni.html`

#### A. Tag `<title>`
- **Penanda `Ctrl+F`:** `<title>`
- **Posisi pemasangan:** Di dalam bagian `<head> ... </head>`.
- **KODE SAAT INI:**
```html
<title>Testimoni Penyewa — Pengalaman Layanan | Pacu Rental</title>
```
- **KODE PENGGANTI:**
```html
<title>Testimoni Penyewa — Pengalaman Layanan | Nama Rental Mobil Resmi Anda</title>
```
- **Boleh / tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>` (ideal 50–65 karakter, memuat nama bisnis & layanan rental mobil). Jangan hapus tag `<title>`.

#### B. Tag `<meta name="description">`
- **Penanda `Ctrl+F`:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI:**
```html
<meta name="description" content="Kumpulan contoh ulasan penyewa dan pengalaman menggunakan layanan rental mobil Pacu Rental.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="Kumpulan contoh ulasan penyewa dan pengalaman menggunakan layanan rental mobil Nama Rental Mobil Resmi Anda.">
```
- **Boleh / tidak boleh diubah:** Ubah isi atribut `content="..."` (ideal 140–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.

#### C. Canonical URL & Meta Robots
- **Penanda `Ctrl+F`:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<meta name="description">`.
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://DOMAIN-DEMO-PACURENTAL.example/pages/testimoni.html">
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://domainresmianda.co.id/pages/testimoni.html">
<meta name="robots" content="index, follow">
```
- **Boleh / tidak boleh diubah:** Ganti hanya domain `https://DOMAIN-DEMO-PACURENTAL.example` dengan domain resmi HTTPS Anda. Pertahankan nama file URL dan biarkan `robots` bernilai `index, follow` saat sudah siap tayang.

#### D. Open Graph & Twitter Card
- **Penanda `Ctrl+F`:** `property="og:title"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah baris `robots`.
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Pacu Rental">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Testimoni Penyewa — Pengalaman Layanan | Pacu Rental">
<meta property="og:description" content="Kumpulan contoh ulasan penyewa dan pengalaman menggunakan layanan rental mobil Pacu Rental.">
<meta property="og:url" content="https://DOMAIN-DEMO-PACURENTAL.example/pages/testimoni.html">
<meta property="og:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Testimoni Penyewa — Pengalaman Layanan | Pacu Rental">
<meta name="twitter:description" content="Kumpulan contoh ulasan penyewa dan pengalaman menggunakan layanan rental mobil Pacu Rental.">
<meta name="twitter:image" content="https://DOMAIN-DEMO-PACURENTAL.example/assets/images/hero-fleet.jpg">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Rental Mobil Resmi Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Testimoni Penyewa — Pengalaman Layanan | Nama Rental Mobil Resmi Anda">
<meta property="og:description" content="Kumpulan contoh ulasan penyewa dan pengalaman menggunakan layanan rental mobil Nama Rental Mobil Resmi Anda.">
<meta property="og:url" content="https://domainresmianda.co.id/pages/testimoni.html">
<meta property="og:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Testimoni Penyewa — Pengalaman Layanan | Nama Rental Mobil Resmi Anda">
<meta name="twitter:description" content="Kumpulan contoh ulasan penyewa dan pengalaman menggunakan layanan rental mobil Nama Rental Mobil Resmi Anda.">
<meta name="twitter:image" content="https://domainresmianda.co.id/assets/images/hero-fleet.jpg">
```
- **Boleh / tidak boleh diubah:** Ganti seluruh teks `content="..."` pada `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, dan `twitter:image` dengan domain dan copy resmi. Pastikan file gambar pada `og:image` benar-benar ada di server dan bisa diakses publik.

#### E. Favicon
- **Penanda `Ctrl+F`:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`.
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti file logo ikon ke PNG/ICO):**
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Boleh / tidak boleh diubah:** Cukup timpa file `Pacu_Rental_WEBSITE/favicon.svg` dengan ikon brand Anda, atau ganti `href` dan `type` jika memakai PNG (`type="image/png"`). Jangan hapus awalan `../` pada halaman di dalam folder `pages/`.

#### G. Struktur Heading (`H1` / `H2`) & Breadcrumb
- **Penanda `Ctrl+F`:** `<h1`
- **`H1` saat ini (tepat 1 per halaman):**
```html
<h1 class="page-hero-title" data-i18n="tes.title">Testimoni Pelanggan</h1>
```
- **Catatan `H1`:** Jika mengubah teks `<h1>` langsung di HTML, ubah juga kunci `data-i18n` yang bersangkutan di `assets/js/translations.js` agar bahasa ID dan EN tetap sinkron dan tidak tertimpa saat halaman dimuat.
- **Daftar `H2` pada halaman ini (2 tag):**
  - `<h2 class="section-title" data-i18n="tes.gridTitle">Filter ulasan berdasarkan kelas mobil</h2>`
  - `<h2 class="cta-band-title" data-i18n="common.ctaBandTitle">Butuh rekomendasi mobil untuk jadwal perjalanan Anda?</h2>`
- **Breadcrumb (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.testimonials">Testimoni</span>
        </nav>
```
- **Catatan Breadcrumb:** Pertahankan link `href="../index.html"` dan struktur `aria-label`. Jika mengganti nama halaman di breadcrumb, sesuaikan juga kunci `data-i18n` di `translations.js`.

#### H. Tag Gambar Statis (`<img>`) & Atribut `alt`
- **Penanda `Ctrl+F`:** `<img`
- **KODE SAAT INI:**
```html
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34" class="brand-mark">
<img src="../assets/icons/logo-mark.svg" alt="" width="30" height="30" class="brand-mark">
<img src="../assets/images/car-wedding-sedan.jpg" alt="Sedan mewah putih mutiara dihias bunga anggrek putih untuk acara pernikahan" width="1200" height="896" loading="lazy">
<img src="../assets/icons/logo-mark.svg" alt="" width="34" height="34">
```
- **Boleh / tidak boleh diubah:** Ganti teks `alt="..."` agar deskriptif sesuai foto mobil asli Anda (serta samakan dengan nilai `data-i18n-alt` bila ada di `translations.js`). Jangan mengubah jalur relatif `assets/images/...` (root) atau `../assets/images/...` (`pages/`) kecuali Anda mengganti nama file gambarnya.

- **Langkah pemeriksaan halaman `pages/testimoni.html`:** Buka file di browser → klik kanan *Inspect* / *View Page Source* → pastikan `<title>`, `<meta name="description">`, `canonical`, `og:url`, tidak lagi memuat `DOMAIN-DEMO-PACURENTAL.example`, dan semua gambar tampil utuh tanpa ikon pecah.

---

## 6. Penggantian `sitemap.xml` & `robots.txt`

### A. `Pacu_Rental_WEBSITE/sitemap.xml`
- **Penanda `Ctrl+F`:** `DOMAIN-DEMO-PACURENTAL.example`
- **Posisi pemasangan:** Seluruh isi file.
- **KODE SAAT INI:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://DOMAIN-DEMO-PACURENTAL.example/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-PACURENTAL.example/pages/tentang.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-PACURENTAL.example/pages/katalog-kendaraan.html</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-PACURENTAL.example/pages/detail-kendaraan.html</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-PACURENTAL.example/pages/paket-sewa.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-PACURENTAL.example/pages/syarat-penyewaan.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-PACURENTAL.example/pages/antar-jemput.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-PACURENTAL.example/pages/panduan-penyewaan.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-PACURENTAL.example/pages/asuransi-keamanan.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-PACURENTAL.example/pages/area-layanan.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-PACURENTAL.example/pages/galeri-armada.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-PACURENTAL.example/pages/testimoni.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>
```
- **KODE PENGGANTI:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://domainresmianda.co.id/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://domainresmianda.co.id/pages/tentang.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://domainresmianda.co.id/pages/katalog-kendaraan.html</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://domainresmianda.co.id/pages/detail-kendaraan.html</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://domainresmianda.co.id/pages/paket-sewa.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://domainresmianda.co.id/pages/syarat-penyewaan.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://domainresmianda.co.id/pages/antar-jemput.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://domainresmianda.co.id/pages/panduan-penyewaan.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://domainresmianda.co.id/pages/asuransi-keamanan.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://domainresmianda.co.id/pages/area-layanan.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://domainresmianda.co.id/pages/galeri-armada.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://domainresmianda.co.id/pages/testimoni.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>
```
- **Boleh / tidak boleh diubah:** Ganti domain dan perbarui tanggal `<lastmod>` (format `YYYY-MM-DD`) saat publikasi. Jangan menghapus tag `<urlset>`, `<url>`, atau nama file HTML.

### B. `Pacu_Rental_WEBSITE/robots.txt`
- **Penanda `Ctrl+F`:** `Sitemap:`
- **Posisi pemasangan:** Baris terakhir file.
- **KODE SAAT INI:**
```txt
User-agent: *
Allow: /

Sitemap: https://DOMAIN-DEMO-PACURENTAL.example/sitemap.xml
```
- **KODE PENGGANTI:**
```txt
User-agent: *
Allow: /

Sitemap: https://domainresmianda.co.id/sitemap.xml
```
- **Boleh / tidak boleh diubah:** Ganti hanya domain pada baris `Sitemap:`. Jangan ubah `User-agent: *` atau `Allow: /`.

---

## 7. Pemeriksaan Akhir Setelah Semua Penggantian

1. Lakukan pencarian global (`Ctrl+Shift+F` di VS Code) pada folder `Pacu_Rental_WEBSITE/` untuk memastikan **0 hasil** tersisa pada kata kunci berikut:
   - `DOMAIN-DEMO-PACURENTAL.example`
   - `6281200001000`
   - `halo@pacurental.example`
   - `pacurental.demo`
   - `Contoh Demo` / `Demo Example`
2. Validasi JSON-LD `index.html` di [Google Rich Results Test](https://search.google.com/test/rich-results) setelah tayang di domain HTTPS.
3. Uji seluruh tautan navigasi, tombol bahasa `ID / EN`, filter kelas mobil (`Kompak`, `SUV & MPV`, `Eksekutif`), kalkulator estimasi sewa, galeri lightbox 18 foto, dan tombol WhatsApp.
4. Unggah `sitemap.xml` melalui Google Search Console setelah domain aktif.
