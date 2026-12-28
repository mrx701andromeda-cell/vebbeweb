# Website Demo Bara & Biji (D038)

Paket website statis murni (HTML5, CSS3, JavaScript vanilla) untuk **Bara & Biji** — Restoran Dapur Bara & Kafe Seduh Manual (Kategori: Restoran & Kafe · Paket: Business Web Basic · VEBBEWEB D038).

## Ringkasan Isi Paket
- **Total Halaman HTML:** 6 halaman terpisah (`index.html` + 5 file di `pages/`)
- **Total Aset Foto:** 8 foto lokal di `assets/images/` (sesuai batas konservatif paket)
- **Sistem Bahasa:** Bilingual penuh Bahasa Indonesia (default) & Bahasa Inggris (`assets/js/translations.js` + `localStorage`)
- **Framework/Bundler:** Tidak ada (statis murni, siap diekstrak dan diunggah ke hosting statis mana pun)

## Pemetaan 6 Halaman & Navigasi
| No | Menu | File | Tujuan Utama |
|---|---|---|---|
| 01 | Beranda | `index.html` | Hero suasana, strip kategori, konsep restoran, 3 menu unggulan, promo musiman, galeri dasar 8 foto, testimoni contoh, lokasi & peta, CTA reservasi |
| 02 | Tentang | `pages/tentang.html` | Cerita brand, filosofi bara kayu kopi, 3 prinsip bahan & teknik, pengalaman ruang |
| 03 | Menu Makanan | `pages/menu-makanan.html` | Filter kategori makanan, daftar menu dengan harga, label populer, porsi, dan info alergen |
| 04 | Detail Menu | `pages/detail-menu.html` | Pemilih hidangan, komposisi, porsi, alergen, asal bahan, pilihan kepedasan, kalkulator tambahan, rekomendasi pasangan |
| 05 | Minuman | `pages/menu-minuman.html` | Filter kategori minuman, sakelar harga Panas/Dingin, ukuran sajian, sorotan Racikan Khas |
| 06 | Paket & Promo | `pages/paket-promo.html` | 3 paket bundling & promo musiman, periode demo, accordion syarat ketentuan, formulir pertanyaan meja demo |

## Daftar 8 Foto Resmi (`assets/images/`)
1. `01-ruang-utama-bara-biji.jpg` (1376×768) — Hero & ruang makan lengkung batu kapur
2. `02-iga-bakar-bara-kopi.jpg` (1200×896) — Iga Bakar Bara Kopi
3. `03-seduh-manual-tembaga.jpg` (896×1200) — Seduh Manual Ketel Tembaga
4. `04-dapur-perapian-terbuka.jpg` (1200×896) — Dapur Perapian Batu Terbuka
5. `05-udang-galah-panggang.jpg` (1200×896) — Udang Galah Bara Rempah
6. `06-meja-hidangan-bersama.jpg` (1376×768) — Meja Hidangan Bersama / Promo
7. `07-tonik-espresso-dingin.jpg` (482×538) — Tonik Espresso Botani Dingin
8. `08-detail-kopi-biji-pilihan.jpg` (824×540) — Biji Kopi & Karafe Kaca

## Cara Menjalankan Secara Lokal
1. Ekstrak `038_BARA_DAN_BIJI_WEBSITE_FINAL.zip`.
2. Buka folder `BARA_DAN_BIJI_WEBSITE`.
3. Opsi cepat: klik dua kali `index.html` untuk membuka di browser modern.
4. Opsi direkomendasikan (agar URL relatif & Google Fonts/iframe tampil optimal): jalankan server lokal sederhana di dalam folder tersebut:
   - Python: `python3 -m http.server 8000` lalu buka `http://localhost:8000`
   - VS Code: gunakan ekstensi **Live Server** dan klik *Open with Live Server* pada `index.html`.

## Fitur Frontend Aktif vs Memerlukan Integrasi
- **Aktif penuh di sisi klien:** Navigasi 6 halaman, menu mobile responsif, indikator halaman aktif, pengalih bahasa ID/EN tersimpan di `localStorage`, filter kategori makanan & minuman, sakelar harga Panas/Dingin, kalkulator estimasi tambahan pada Detail Menu, accordion ketentuan promo, modal & validasi formulir reservasi demo, tautan WhatsApp pre-filled, embed Google Maps, tombol Kembali ke Atas.
- **Belum aktif / membutuhkan layanan eksternal:** Penyimpanan database reservasi, email otomatis, pembayaran online (payment gateway), CMS/admin dashboard, serta analitik/Search Console.

## Dokumentasi Wajib Lainnya
- `README_PANDUAN_PENGGANTIAN.md` — Panduan langkah demi langkah mengganti branding, konten, foto, kontak, terjemahan, dan **potongan kode HTML SEO aktual**.
- `README_TEKNIS.md` — Penjelasan teknis struktur folder dan publikasi.
- `KONFIGURASI_DAN_INTEGRASI.md` — Status konfigurasi dan layanan eksternal.
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar periksa akhir sebelum serah terima.
