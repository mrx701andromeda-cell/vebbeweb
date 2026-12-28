# CHECKLIST SEBELUM PUBLIKASI — LOKA PULIH (D108)

Gunakan daftar ini untuk memeriksa website sebelum diserahkan kepada pelanggan atau dipublikasikan ke domain final.

## Branding & Identitas
- [ ] Nama brand `Loka Pulih` telah diganti dengan nama bisnis pelanggan di 12 HTML dan `translations.js`. *(Catatan: _______________)*
- [ ] Monogram `LP` dan `favicon.svg` telah diganti dengan logo resmi. *(Catatan: _______________)*
- [ ] Warna brand dan font di `assets/css/style.css` sudah sesuai identitas pelanggan. *(Catatan: _______________)*

## Konten, Bahasa & Aset
- [ ] Seluruh 12 halaman telah ditinjau dalam Bahasa Indonesia (`ID`). *(Catatan: _______________)*
- [ ] Seluruh 12 halaman telah ditinjau dalam Bahasa Inggris (`EN`), tidak ada teks tertinggal. *(Catatan: _______________)*
- [ ] Seluruh 18 foto di `assets/images/` telah diganti foto asli / stok berlisensi sah. *(Catatan: _______________)*
- [ ] Tidak ada gambar rusak, teks `(Demo)`, nomor `6281234567890`, atau `lokapulih-demo.example` tersisa. *(Catatan: _______________)*
- [ ] Tarif, alamat, jam buka, profil terapis, promo, voucher, dan testimoni telah diverifikasi pelanggan. *(Catatan: _______________)*

## Fungsi & Interaksi
- [ ] Navigasi dropdown desktop dan drawer mobile berfungsi di semua 12 halaman. *(Catatan: _______________)*
- [ ] Tombol WhatsApp, email, media sosial, dan Google Maps membuka tujuan yang benar. *(Catatan: _______________)*
- [ ] Filter kategori di `pages/treatment.html` dan `pages/galeri.html` bekerja. *(Catatan: _______________)*
- [ ] Lightbox 18 foto bekerja dengan klik, tombol panah, dan `Esc`. *(Catatan: _______________)*
- [ ] Tab detail treatment, slider testimoni, FAQ accordion, dan tombol back-to-top bekerja. *(Catatan: _______________)*
- [ ] Form reservasi demo sudah dijelaskan kepada klien (simulasi frontend + lanjut ke WhatsApp). *(Catatan: _______________)*

## SEO On-Page, Technical SEO & Keamanan
- [ ] `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph, Twitter Card di semua 12 halaman sudah unik dan memakai domain final. *(Catatan: _______________)*
- [ ] `<meta name="robots">` disetel ke `index, follow` di produksi. *(Catatan: _______________)*
- [ ] JSON-LD Schema di semua 12 halaman valid tanpa data fiktif. *(Catatan: _______________)*
- [ ] `sitemap.xml` dan `robots.txt` sudah memakai domain final HTTPS. *(Catatan: _______________)*
- [ ] HTTPS/SSL aktif di hosting dan redirect HTTP → HTTPS berjalan. *(Catatan: _______________)*
- [ ] Tidak ada API key, password, atau rahasia privat di file frontend. *(Catatan: _______________)*

## Responsivitas & QA
- [ ] Tampilan desktop (1440px), tablet (768px), dan mobile (390px) bebas overflow horizontal. *(Catatan: _______________)*
- [ ] Console browser bebas error JavaScript di seluruh 12 halaman. *(Catatan: _______________)*
- [ ] Tidak ada link internal 404 setelah diekstrak ke folder/domain baru. *(Catatan: _______________)*
