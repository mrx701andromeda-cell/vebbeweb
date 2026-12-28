# CHECKLIST SEBELUM PUBLIKASI — Klin Laundry (D071)

Gunakan daftar pemeriksaan ini sebelum website diserahkan atau dipublikasikan ke domain final.

## 1. Branding & Identitas
- [ ] Nama brand akhir sudah diverifikasi pada logo teks, `<title>`, heading, footer, alt text, dan JSON-LD. *(Catatan: ___)*
- [ ] Favicon `favicon.svg` sesuai identitas brand pelanggan dan tampil di tab browser. *(Catatan: ___)*
- [ ] Tidak ada nama brand/teks demo atau kode promo contoh (`KLINPERTAMA`) yang tertinggal tanpa izin pelanggan. *(Catatan: ___)*

## 2. Konten & Data Khusus Kategori Laundry
- [ ] Profil usaha, sejarah, visi, misi, dan komitmen operasional sudah disetujui pemilik bisnis. *(Catatan: ___)*
- [ ] Daftar 10 layanan beserta estimasi durasi sesuai operasional nyata. *(Catatan: ___)*
- [ ] Seluruh tarif di `PRICING_ITEMS` (`assets/js/main.js`) dan catatan minimum order (3 kg) sudah benar. *(Catatan: ___)*
- [ ] Seluruh 6 zona jemput, koordinat, minimum gratis ongkir, dan biaya datar di `ZONES` (`assets/js/main.js`) sudah sesuai. *(Catatan: ___)*
- [ ] Paket langganan Personal & Bisnis sudah sesuai ketentuan nyata. *(Catatan: ___)*
- [ ] Testimoni contoh pada `index.html` sudah diganti dengan ulasan nyata pelanggan (atau disembunyikan bila belum ada). *(Catatan: ___)*
- [ ] FAQ dan ketentuan noda sudah disetujui tim operasional laundry. *(Catatan: ___)*

## 3. Foto & Aset Visual (Maks. 14 Foto WebP)
- [ ] Seluruh 14 file di `assets/images/` sudah diganti dengan foto asli atau stok berlisensi komersial yang sah. *(Catatan: ___)*
- [ ] Jumlah total foto tidak melebihi batas konservatif paket (14 foto). *(Catatan: ___)*
- [ ] Tidak ada gambar pecah, gagal muat, terpotong janggal, atau kehilangan `alt` text. *(Catatan: ___)*

## 4. Bilingual (Bahasa Indonesia & Inggris)
- [ ] Tombol `ID` / `EN` diuji di seluruh 10 halaman. *(Catatan: ___)*
- [ ] Pilihan bahasa tersimpan saat berpindah halaman dan setelah refresh (`localStorage`). *(Catatan: ___)*
- [ ] Tidak ada teks Indonesia tertinggal saat mode `EN` aktif, dan sebaliknya. *(Catatan: ___)*
- [ ] Pesan validasi form, ringkasan estimasi, tautan WhatsApp, caption Lightbox, dan footer ikut berubah bahasa. *(Catatan: ___)*

## 5. Kontak, Peta & Media Sosial
- [ ] Nomor `WA_NUMBER` di `assets/js/main.js` sudah diganti dengan nomor WhatsApp bisnis asli. *(Catatan: ___)*
- [ ] Alamat lengkap, jam operasional, dan email kontak sudah asli di seluruh halaman & `translations.js`. *(Catatan: ___)*
- [ ] Embed `<iframe>` Google Maps pada `pages/pickup-delivery.html` mengarah ke titik lokasi asli. *(Catatan: ___)*
- [ ] Tautan Instagram & TikTok pada footer dan halaman Jemput membuka akun asli. *(Catatan: ___)*

## 6. SEO On-Page & Technical SEO
- [ ] Semua `<title>` dan `<meta name="description">` unik untuk 10 halaman. *(Catatan: ___)*
- [ ] Semua placeholder `GANTI_DENGAN_DOMAIN_FINAL` sudah diganti di: 10 file HTML (`canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD), `sitemap.xml`, dan `robots.txt`. *(Catatan: ___)*
- [ ] Setiap halaman memiliki tepat satu `<h1>` utama dan hierarki `<h2>`/`<h3>` yang logis. *(Catatan: ___)*
- [ ] Structured data JSON-LD pada `index.html` dan `pages/pickup-delivery.html` sudah diisi data nyata & diuji di Rich Results Test. *(Catatan: ___)*
- [ ] `<meta name="robots">` diset ke `index, follow` (tidak ada `noindex` tak disengaja). *(Catatan: ___)*
- [ ] Setelah live, pemilik domain memverifikasi properti di Google Search Console & mengirim `sitemap.xml`. *(Catatan: ___)*

## 7. Analytics, Keamanan & Privasi
- [ ] Tidak ada API key, password, token, atau kredensial rahasia di dalam file HTML/CSS/JS publik. *(Catatan: ___)*
- [ ] HTTPS/SSL aktif di hosting final dan redirect HTTP → HTTPS berjalan. *(Catatan: ___)*
- [ ] Jika menggunakan GA4/Pixel, ID asli sudah dipasang atas persetujuan pemilik. *(Catatan: ___)*
- [ ] Disampaikan jelas kepada pemilik bahwa formulir jemput saat ini bersifat frontend-only (belum ada database backend). *(Catatan: ___)*

## 8. QA Responsivitas & Interaksi Akhir
- [ ] Desktop (1440px), tablet (768px), dan HP (390px) diperiksa tanpa overflow horizontal. *(Catatan: ___)*
- [ ] Drawer navigasi mobile terbuka/tutup halus termasuk tombol `Esc`. *(Catatan: ___)*
- [ ] Filter layanan, pencarian, filter tarif, kalkulator estimasi, filter galeri, dan Lightbox diuji tanpa error console. *(Catatan: ___)*
- [ ] Validasi form kosong memunculkan pesan error; input valid memunculkan ringkasan + tautan WhatsApp benar. *(Catatan: ___)*
- [ ] ZIP akhir diekstrak ulang di folder baru dan seluruh tautan relatif berjalan normal. *(Catatan: ___)*
