# Sagara Properti — Website Demo Multi-Page (D091)

**Kategori:** Properti  
**Jenis Paket:** Signature Web Proficient  
**Jumlah Halaman HTML:** Tepat **10 halaman** (`index.html` + 9 file di `pages/`)  
**Jumlah Aset Visual:** Tepat **14 file** di `assets/images/` (6 foto render arsitektur + 8 plat gambar teknis SVG)  
**Bahasa Website Demo:** Bilingual — Bahasa Indonesia (ID, default) & English (EN)

---

## Cara Menjalankan Secara Lokal

Website ini adalah **HTML, CSS, dan JavaScript statis murni** (tanpa Node.js, tanpa React, tanpa bundler):

1. Ekstrak folder `SAGARA_PROPERTI_WEBSITE` ke komputer lokal.
2. Klik dua kali `index.html` untuk membuka langsung di browser modern (Chrome, Firefox, Safari, Edge).
3. *Alternatif disarankan:* jalankan server lokal ringan agar fitur URL parameter dan font bekerja optimal:
   - Python: `python3 -m http.server 8080` lalu buka `http://localhost:8080`
   - VS Code: gunakan ekstensi **Live Server** dan klik **Open with Live Server** pada `index.html`.

---

## Peta 10 Halaman & Menu

| No | File HTML | Menu Utama | Fungsi Utama |
|---|---|---|---|
| 01 | `index.html` | Beranda | Hero sinematik, ringkasan kawasan, 4 keunggulan, 4 kategori properti, listing unggulan, testimoni slider, FAQ accordion |
| 02 | `pages/profil.html` | Profil | Sejarah brand, visi & misi, 4 prinsip kerja, potongan arsitektural, lingkup layanan |
| 03 | `pages/katalog.html` | Katalog | Katalog properti dengan filter kategori (Rumah, Apartemen, Tanah, Komersial), filter lokasi, dan pengurutan harga/luas |
| 04 | `pages/detail-properti.html` | Detail Unit | Pemilih unit dinamis (`?id=...`), galeri mini, spesifikasi teknis bertab, ringkasan legalitas demo & CTA WhatsApp |
| 05 | `pages/proyek-kawasan.html` | Proyek | Master Site Plan 12,4 Ha, daftar 3 proyek kawasan, diagram timeline progres pembangunan |
| 06 | `pages/tipe-unit.html` | Unit & Denah | Tab interaktif 3 tipe denah (Villa Sagara 240, Taraka 148, Karsa 92) & tabel perbandingan spesifikasi |
| 07 | `pages/fasilitas.html` | Fasilitas | Clubhouse & kolam basalt, arcade, 6 fasilitas kawasan, papan palet material tropis |
| 08 | `pages/skema-pembelian.html` | Skema | Tab skema Tunai Keras / Cicilan Bertahap / KPR, **Simulator KPR interaktif**, checklist biaya tambahan |
| 09 | `pages/galeri.html` | Galeri | Arsip filterable seluruh **14 aset visual** dilengkapi **Lightbox** layar penuh (keyboard & panah) |
| 10 | `pages/lokasi-akses.html` | Lokasi & Kontak | Google Maps embed demo, diagram konektivitas radial, daftar waktu tempuh, formulir jadwal kunjungan (demo frontend), FAQ |

---

## Dokumentasi Lengkap di Root Folder

- `README_PANDUAN_PENGGANTIAN.md` — Panduan rinci mengganti branding, kontak, foto, data properti, bilingual, dan **potongan kode HTML asli untuk SEO di seluruh 10 halaman**.
- `README_TEKNIS.md` — Struktur folder, fungsi tiap file CSS/JS/aset, dan cara publikasi.
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar centang QA akhir sebelum serah terima.
- `KONFIGURASI_DAN_INTEGRASI.md` — Pemetaan fitur aktif frontend vs. layanan yang membutuhkan pihak ketiga/backend.

---

## Catatan Penting Demo & Integrasi

- **Berfungsi penuh (Frontend Murni):** Navigasi 10 halaman, pengalih bahasa ID/EN persisten (`localStorage`), filter & sortir katalog, switcher unit detail, tab spesifikasi/denah/skema, slider testimoni, accordion FAQ, Lightbox galeri 14 aset, simulator KPR anuitas, tombol WhatsApp pre-filled, dan validasi formulir sisi klien.
- **Belum terhubung ke server/backend:** Formulir jadwal kunjungan di `pages/lokasi-akses.html` **tidak menyimpan data ke database** dan **tidak mengirim email otomatis**. Sistem hanya menampilkan ringkasan di browser lalu menyediakan tautan penerusan ke WhatsApp.
- **Data demo:** Seluruh harga, luas, stok unit, alamat, kontak (`+62 812-3456-7890`), email (`halo@sagaraproperti-demo.id`), legalitas, testimoni, serta domain `GANTI_DENGAN_DOMAIN_FINAL` wajib diganti dengan data resmi pelanggan sebelum dipublikasikan.
