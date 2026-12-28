# Ruang Milik — Website Statis Properti (D103 — Signature Web Professional)

Paket website statis **HTML + CSS + Vanilla JavaScript** siap pakai untuk usaha pengembang, agen, maupun pemasaran properti residensial dan komersial. Mengusung arah visual **D103 Neo-Brutalist Digital**: sudut tegas `0px`, garis batas espresso `1.5px–2px`, bayangan offset keras `4px`, palet hijau lumut (`#2f4534`), oat (`#ede8dc` / `#f6f2e8`), dan espresso (`#241b16` / `#18110d`), tipografi editorial **Fraunces** + UI **Manrope**, serta bingkai foto bergaya contact-sheet berlabel (`RM-01` s.d. `RM-18`).

> **Catatan Data Demo**: Seluruh nama proyek, daftar unit, harga indikatif, legalitas sertifikat, alamat, nomor WhatsApp (`6281300001030`), email (`halo@ruangmilik.example`), domain (`https://DOMAIN-DEMO-RUANGMILIK.example`), dan ulasan penghuni merupakan **data contoh (demo)**. Ganti seluruh data demo dengan informasi resmi sebelum publikasi.

---

## Struktur Menu (12 Halaman HTML)

| No | Halaman | File | Fungsi Utama |
|---:|---|---|---|
| 1 | Beranda | `index.html` | Hero properti, kategori horizontal, 4 properti unggulan, overview kawasan & JSON-LD `RealEstateAgent` |
| 2 | Profil Pengembang | `pages/profil.html` | Narasi merek Ruang Milik, nilai kerja, prinsip desain arsitektur & ringkasan legalitas demo |
| 3 | Katalog Properti | `pages/katalog-properti.html` | 8 listing lintas kategori (`rumah`, `apartemen`, `tanah`, `komersial`) dengan filter tipe, zona, status & urutkan harga |
| 4 | Detail Properti | `pages/detail-properti.html` | Halaman detail dinamis berbasis parameter `?unit=<id>` dengan galeri terkait, spesifikasi, fitur & CTA WhatsApp |
| 5 | Proyek & Kawasan | `pages/proyek-kawasan.html` | Konsep masterplan kawasan, pembagian zona, progres lapangan & jadwal pembangunan (data contoh) |
| 6 | Tipe Unit & Denah | `pages/tipe-unit.html` | 3 diagram denah arsitektur SVG bersih (inline) + tabel perbandingan dimensi dan spesifikasi unit |
| 7 | Fasilitas Lingkungan | `pages/fasilitas-lingkungan.html` | Clubhouse, kolam renang lap, jalur hijau, dan ruang kerja bersama dengan foto lokal berbingkai |
| 8 | Skema Pembelian & KPR | `pages/skema-pembelian.html` | Penjelasan tunai keras, tunai bertahap, KPR, serta **kalkulator simulasi cicilan KPR** di browser |
| 9 | Galeri & Visualisasi | `pages/galeri-visualisasi.html` | Galeri contact-sheet **tepat 18 foto lokal** (`RM-01` s.d. `RM-18`) dengan filter kategori & Lightbox keyboard |
| 10 | Lokasi & Akses | `pages/lokasi-akses.html` | Daftar jarak waktu tempuh indikatif, embed peta Google Maps (koordinat demo) & tautan arah |
| 11 | Portofolio & Ulasan | `pages/portofolio-proyek.html` | Proyek selesai/berjalan (data contoh) dan **slider testimoni penghuni** interaktif |
| 12 | Panduan Pembeli | `pages/panduan-pembeli.html` | Alur pembelian 5 tahap, checklist dokumen, FAQ accordion & formulir jadwal survei (`#form-survei`) |

---

## Inventaris Foto Lokal — Tepat 18 Foto Unik (Kuota Maksimal Paket)

Seluruh foto tersimpan lokal di `assets/images/` (tidak ada hotlink eksternal). Jumlah total **tepat 18 file JPG** (`RM-01` s.d. `RM-18`):

1. `hero-courtyard-house.jpg` (`1376x768`) — RM-01 Hero rumah halaman tropis
2. `prop-house-courtyard.jpg` (`1200x896`) — RM-02 Rumah Halaman Lumut 145
3. `prop-house-corner.jpg` (`1200x896`) — RM-03 Rumah Hoek Palagan 180
4. `prop-house-compact.jpg` (`1200x896`) — RM-04 Paviliun Minimalis Oat 78
5. `prop-apartment-tower.jpg` (`1200x896`) — RM-05 Apartemen Grid Botani 2BR
6. `prop-apartment-loft.jpg` (`1200x896`) — RM-06 Unit Loft Atelier 96
7. `prop-land-estate.jpg` (`1200x896`) — RM-07 Kavling Siap Bangun Lembah 320
8. `prop-commercial-shophouse.jpg` (`1200x896`) — RM-08 Ruko Kolonade Boulevard 190
9. `prop-commercial-studio.jpg` (`1200x896`) — RM-09 Studio & Kantor Taman
10. `int-living-room.jpg` (`1200x896`) — RM-10 Interior ruang keluarga utama
11. `int-kitchen-dining.jpg` (`1200x896`) — RM-11 Interior dapur bersih & ruang makan
12. `int-master-bedroom.jpg` (`1200x896`) — RM-12 Interior kamar tidur utama
13. `fac-clubhouse-lounge.jpg` (`1200x896`) — RM-13 Fasilitas clubhouse lounge
14. `fac-lap-pool.jpg` (`1200x896`) — RM-14 Fasilitas kolam renang lap
15. `fac-garden-walkway.jpg` (`1200x896`) — RM-15 Fasilitas jalur taman & pedestrian
16. `fac-co-working-hall.jpg` (`1200x896`) — RM-16 Fasilitas ruang coworking penghuni
17. `proj-site-progress.jpg` (`1200x896`) — RM-17 Progres konstruksi lapangan
18. `proj-model-maquette.jpg` (`1200x896`) — RM-18 Maket masterplan kawasan

---

## Fitur Frontend Utama

- **Dwibahasa ID / EN**: Bahasa Indonesia sebagai default, berpindah langsung ke Bahasa Inggris via tombol `ID | EN` di header, tersimpan di `localStorage` dengan key `ruang_milik_lang`.
- **Katalog Dinamis & Detail Unit**: Filter tipe (`rumah`, `apartemen`, `tanah`, `komersial`), zona, status, pengurutan harga, dukungan query URL `?type=...` dan halaman detail dinamis `?unit=<id>`.
- **Kalkulator Simulasi KPR**: Menghitung uang muka, pokok pinjaman, cicilan bulanan estimasi (anuitas), total bunga, dan total pembayaran di sisi klien (hanya ilustrasi indikatif).
- **Galeri Contact-Sheet + Lightbox**: Menampilkan 18 bingkai foto berlabel dengan filter kategori, pratinjau layar penuh, tombol Sebelumnya/Berikutnya, serta navigasi keyboard (`ArrowLeft`, `ArrowRight`, `Escape`).
- **Formulir Jadwal Survei & WhatsApp Handoff**: Validasi input di browser dan menampilkan ringkasan serta tautan pesan WhatsApp siap kirim ke nomor yang diatur pada `window.RM_CONFIG.whatsappNumber`.
- **Animasi Ringan & Aksesibilitas**: Efek *scroll reveal* halus dengan dukungan `prefers-reduced-motion`, navigasi dropdown keyboard-friendly, drawer mobile, dan tombol kembali ke atas.

---

## Cara Menjalankan di Komputer Lokal

1. Ekstrak file ZIP ke satu folder (mis. `Ruang_Milik_WEBSITE/`).
2. Buka `index.html` langsung di browser modern (Chrome, Firefox, Safari, Edge).
3. Untuk pengujian yang paling mendekati server produksi (memastikan seluruh path relatif dan `sitemap.xml` bekerja optimal), jalankan server lokal sederhana di dalam folder proyek:
   - Python: `python3 -m http.server 8000` lalu buka `http://localhost:8000`
   - Node.js: `npx serve .`

---

## Dokumentasi Lengkap di Dalam Paket Ini

- [`README_PANDUAN_PENGGANTIAN.md`](README_PANDUAN_PENGGANTIAN.md) — Panduan lengkap penggantian kode **SEO** (berdasarkan kode asli aktual dengan `Ctrl+F`, kode pengganti lengkap, dan langkah cek), penggantian data bisnis, listing, kontak, serta foto.
- [`README_TEKNIS.md`](README_TEKNIS.md) — Arsitektur teknis, pohon file aktual, token warna & font, penyimpanan `localStorage`, dan panduan unggah ke hosting statis.
- [`CHECKLIST_SEBELUM_PUBLIKASI.md`](CHECKLIST_SEBELUM_PUBLIKASI.md) — Daftar periksa wajib sebelum website dipublikasikan ke domain resmi.
- [`KONFIGURASI_DAN_INTEGRASI.md`](KONFIGURASI_DAN_INTEGRASI.md) — Penjelasan jujur mengenai fitur frontend, integrasi demo, dan layanan pihak ketiga yang tidak termasuk dalam paket statis.
