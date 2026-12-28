# CHECKLIST SEBELUM PUBLIKASI — Rumah Sela (D080)

Gunakan daftar periksa ini sebelum menyerahkan atau memublikasikan website ke domain produksi. Tandai `[x]` setelah item selesai diverifikasi.

## 1. Branding & Identitas
- [ ] Nama brand **Rumah Sela** (atau nama final klien) sudah konsisten di header, konten, judul tab, metadata SEO, JSON-LD, dan footer di 8 halaman.
- [ ] Logo `assets/icons/logo-mark.svg` dan `favicon.svg` sudah sesuai identitas bisnis final.
- [ ] Tidak ada sisa nama demo, placeholder `DOMAIN-FINAL-RUMAHSELA.example`, `rumahsela-demo.example`, atau keterangan `(data demo)` di website produksi.

## 2. Konten & Kategori Rumah Kos
- [ ] Profil pengelola, jam layanan, dan konsep hunian pada `pages/tentang.html` sesuai kondisi aktual.
- [ ] Daftar tipe kamar (`Sela Esensial`, `Sela Teduh`, `Sela Pohon`), luas, kapasitas, jenis kamar mandi, dan fasilitas pada `assets/js/data.js` sudah diverifikasi pemilik.
- [ ] Tarif bulanan, 6 bulan, tahunan, biaya penghuni kedua, biaya parkir mobil, deposit, dan ketentuan listrik sudah akurat.
- [ ] Aturan penghuni pada `pages/aturan.html` sudah disetujui pemilik.
- [ ] Daftar jarak dan estimasi waktu tempuh pada `pages/lokasi.html` sudah sesuai lokasi sebenarnya.

## 3. Aset Foto (Batas Tepat 10 Foto)
- [ ] Seluruh 10 file di `assets/images/` (`01` s.d. `10`) sudah diganti dengan foto asli klien (terutama `07`–`10` yang pada versi demo berupa potongan detail arsitektur).
- [ ] Jumlah total foto tidak melebihi batas paket (**10 foto**).
- [ ] Tidak ada gambar pecah, terpotong canggung, buram, atau berhak cipta tanpa izin.
- [ ] Seluruh teks `alt` dan `caption` di `assets/js/data.js` sudah sesuai isi foto asli dalam Bahasa Indonesia dan Inggris.

## 4. Kontak, WhatsApp & Peta
- [ ] Nomor WhatsApp di `assets/js/data.js` (`whatsappNumber` & `whatsappDisplay`) dan fallback `href="https://wa.me/..."` di semua 8 file HTML sudah menggunakan nomor asli.
- [ ] Email kontak, alamat lengkap, dan tautan Google Maps sudah akurat.
- [ ] Peta embed `<iframe>` di `pages/lokasi.html` sudah mengarah ke titik lokasi asli.

## 5. Bilingual (ID / EN)
- [ ] Tombol `ID` / `EN` berfungsi di seluruh 8 halaman dan pilihan tersimpan saat pindah halaman atau reload.
- [ ] Semua perubahan teks baru sudah diperbarui pada **kedua** bahasa (`id` dan `en`) di `assets/js/translations.js` dan `assets/js/data.js`.
- [ ] Tidak ada teks Indonesia tertinggal saat mode `EN` aktif, dan sebaliknya.

## 6. SEO On-Page & Technical SEO
- [ ] Seluruh `<title>` dan `<meta name="description">` unik di 8 halaman dan sinkron dengan `translations.js`.
- [ ] Seluruh `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, JSON-LD, `sitemap.xml`, dan `robots.txt` sudah memakai domain final HTTPS.
- [ ] `<meta name="robots" content="index, follow">` aktif di seluruh halaman yang boleh diindeks.
- [ ] Struktur data JSON-LD sudah lolos uji Google Rich Results Test tanpa error dan tanpa rating/ulasan fiktif.
- [ ] Properti Google Search Console diverifikasi pemilik dan `sitemap.xml` sudah dikirim (setelah website live).

## 7. Fitur Interaktif & Pengujian QA
- [ ] Filter tipe kamar di `pages/tipe-kamar.html` berfungsi akurat.
- [ ] Halaman `pages/detail-kamar.html?room=...` berganti sesuai parameter & switcher.
- [ ] Galeri Lightbox di `index.html`, `pages/detail-kamar.html`, dan `pages/fasilitas.html` dapat dibuka, digeser (klik/panah), dan ditutup (`Esc`/klik luar).
- [ ] Kalkulator estimasi sewa di `pages/harga.html` menghitung benar untuk 1/6/12 bulan, penghuni ke-2, dan parkir mobil.
- [ ] Accordion aturan di `pages/aturan.html` membuka dan menutup dengan mulus.
- [ ] Validasi form survei di `pages/lokasi.html` menolak field kosong/salah dan menampilkan ringkasan + tautan WA saat valid.
- [ ] Diuji di layar desktop (`1440px`), tablet (`768px`–`1024px`), dan HP (`390px`) tanpa overflow horizontal.
- [ ] Tidak ada error JavaScript atau request 404 pada Console browser.

## 8. Keamanan, Hosting & Publikasi
- [ ] Tidak ada password, API key, atau secret privat di file frontend.
- [ ] SSL/HTTPS aktif dan HTTP diarahkan otomatis ke HTTPS.
- [ ] Seluruh tautan internal dibuka setelah ekstrak/upload ke hosting.

---
**Catatan QA / Tanggal Pemeriksaan:** ________________________________  
**Pemeriksa:** ________________________________
