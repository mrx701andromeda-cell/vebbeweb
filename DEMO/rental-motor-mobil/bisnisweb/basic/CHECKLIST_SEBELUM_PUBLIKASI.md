# CHECKLIST_SEBELUM_PUBLIKASI — Roda Kencana (D040)

Gunakan daftar periksa ini sebelum website diserahkan atau dipublikasikan ke domain pelanggan.

## 1. Branding & Konten
- [ ] Pastikan nama brand **Roda Kencana** sudah sesuai keputusan pelanggan (atau sudah diganti menyeluruh di semua 6 HTML, `translations.js`, `favicon.svg`, `sitemap.xml`, `robots.txt`). _(Catatan: )_
- [ ] Pastikan seluruh teks hanya fokus pada **rental mobil** (tidak ada penyebutan motor atau layanan di luar bisnis pelanggan). _(Catatan: )_
- [ ] Pastikan tidak ada kata `demo`, `contoh`, atau placeholder `rodakencana-demo.example` yang tertinggal pada versi produksi. _(Catatan: )_
- [ ] Verifikasi seluruh nama model, spesifikasi, tahun, kapasitas, harga sewa harian/mingguan/bulanan, dan besaran deposit dengan data nyata. _(Catatan: )_

## 2. Aset Foto & Desain
- [ ] Total foto tetap **8 file** di `assets/images/` (atau sesuai batas paket yang disepakati). _(Catatan: )_
- [ ] Seluruh foto tampil tajam, tidak pecah, tidak terpotong buruk, dan sesuai lisensi komersial pelanggan. _(Catatan: )_
- [ ] Favicon (`favicon.svg`) tampil pada tab browser di semua 6 halaman. _(Catatan: )_

## 3. Kontak, Lokasi & Media Sosial
- [ ] Nomor WhatsApp di `assets/js/translations.js` sudah diganti dengan nomor aktif format internasional (`628...`). _(Catatan: )_
- [ ] Alamat kantor, jam operasional, telepon, dan email di footer serta `pages/syarat.html` sudah sesuai data asli. _(Catatan: )_
- [ ] Embed Google Maps dan tautan **Buka di Google Maps** mengarah ke titik lokasi kantor yang benar. _(Catatan: )_
- [ ] Tautan Instagram, Facebook, dan TikTok sudah diganti ke akun resmi pelanggan (atau dihapus jika tidak dimiliki). _(Catatan: )_

## 4. Bilingual (ID / EN) & Interaksi
- [ ] Tombol `ID / EN` berfungsi di semua 6 halaman dan pilihan bahasa bertahan saat berpindah halaman atau di-refresh. _(Catatan: )_
- [ ] Tidak ada teks Bahasa Indonesia tertinggal saat mode `EN`, dan sebaliknya. _(Catatan: )_
- [ ] Menu mobile, filter kategori/kota, pemilih unit di `detail.html`, kalkulator estimasi, accordion FAQ, dan tombol Back to Top sudah diuji. _(Catatan: )_
- [ ] Tidak ada error JavaScript di Console browser. _(Catatan: )_

## 5. SEO On-Page, Technical SEO & Keamanan
- [ ] `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:url`, `og:image`, dan `twitter:image` sudah diperbarui ke domain final di **6 halaman HTML**. _(Catatan: )_
- [ ] JSON-LD `AutoRental` di `index.html` sudah diperbarui dengan nama, URL, nomor telepon, alamat, dan jam buka asli. _(Catatan: )_
- [ ] `sitemap.xml` dan `robots.txt` sudah memakai domain final HTTPS. _(Catatan: )_
- [ ] Jika formulir `detail.html` / `syarat.html` ingin mengirim data nyata, pastikan backend / API / layanan form sudah dihubungkan dan diuji. _(Catatan: )_
- [ ] Tidak ada API key, password, atau kredensial rahasia di file HTML/CSS/JS publik. _(Catatan: )_

## 6. Responsivitas, Domain & Hosting
- [ ] Tampilan rapi tanpa overflow horizontal pada HP (360–430px), tablet (768px), laptop (1280px), dan desktop (1440px+). _(Catatan: )_
- [ ] SSL/HTTPS aktif pada domain final. _(Catatan: )_
- [ ] Setelah live, pemilik domain melakukan verifikasi Google Search Console dan mengirim `sitemap.xml`. _(Catatan: )_
