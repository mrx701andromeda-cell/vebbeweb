# Checklist Sebelum Publikasi — Bara & Biji

Gunakan daftar periksa ini sebelum website dipublikasikan ke domain resmi pelanggan atau diserahkan setelah revisi.

## 1. Branding & Identitas
- [ ] Nama brand, logo SVG (`B&B`), dan tagline di header/footer sesuai bisnis pelanggan.
- [ ] Favicon (`favicon.svg`) sudah diperbarui dan tampil di tab browser.
- [ ] Tidak ada kata demo (`VEBBEWEB`, `demo`, `contoh`, `GANTI_DENGAN_DOMAIN_FINAL`) yang tertinggal di teks maupun metadata.
- [ ] Warna utama & tipografi pada `assets/css/style.css` sesuai identitas akhir.

## 2. Konten & Data Khusus Restoran/Kafe
- [ ] Profil restoran, cerita brand, dan 3 prinsip bahan di `pages/tentang.html` sesuai fakta bisnis.
- [ ] Seluruh menu makanan, deskripsi, harga, porsi, dan info alergen di `assets/js/translations.js` sudah diverifikasi pelanggan.
- [ ] Pilihan tingkat kepedasan & opsi tambahan pada `pages/detail-menu.html` sesuai kebijakan dapur.
- [ ] Seluruh menu minuman, ukuran (`ml`), harga Panas/Dingin pada `pages/menu-minuman.html` sudah benar.
- [ ] Paket bundling, harga promo, syarat ketentuan, dan periode berlaku pada `pages/paket-promo.html` telah disetujui.
- [ ] Testimoni contoh pada `index.html` telah diganti dengan ulasan asli yang diizinkan atau dihapus bila belum tersedia.

## 3. Aset Foto (Batas Maksimal 8 Foto)
- [ ] Seluruh 8 foto di `assets/images/` telah diganti/disetujui lisensinya untuk penggunaan komersial.
- [ ] Jumlah total foto tidak melebihi batas paket (8 foto).
- [ ] Tidak ada gambar pecah, terpotong buruk, atau gagal dimuat di keenam halaman.
- [ ] Seluruh atribut `alt` pada gambar mendeskripsikan isi foto secara akurat.

## 4. Bahasa Indonesia & Inggris
- [ ] Bahasa default (`id`) tampil sempurna saat halaman pertama dibuka.
- [ ] Saat diklik **EN**, seluruh konten di semua 6 halaman berubah ke Bahasa Inggris tanpa teks Indonesia yang tertinggal.
- [ ] Pilihan bahasa tersimpan saat berpindah antarhalaman dan saat halaman di-refresh.
- [ ] Tidak ada teks meluap (overflow) pada tombol/navigasi dalam versi Bahasa Inggris maupun Indonesia.

## 5. Kontak, Peta & Fitur Interaktif
- [ ] Nomor WhatsApp `wa.me`, telepon, email, alamat lengkap, dan jam operasional sudah asli.
- [ ] Embed & tautan Google Maps di `index.html` menunjuk ke lokasi sebenarnya.
- [ ] Tautan Instagram, Facebook, dan TikTok di footer mengarah ke akun resmi.
- [ ] Filter kategori makanan, filter kategori minuman, sakelar Panas/Dingin, pemilih hidangan detail, accordion promo, dan modal reservasi bekerja tanpa error Console.
- [ ] Alur formulir reservasi telah dipahami pemilik sebagai demo frontend-to-WhatsApp (tanpa database server).

## 6. SEO On-Page & Technical SEO
- [ ] `<title>` dan `<meta name="description">` unik untuk setiap 6 halaman.
- [ ] `<link rel="canonical">`, `og:url`, `og:image`, dan `twitter:image` sudah memakai domain HTTPS final.
- [ ] JSON-LD `Restaurant` di `index.html` cocok dengan nama, alamat, telepon, dan jam buka asli.
- [ ] `sitemap.xml` dan `robots.txt` sudah memakai domain final.
- [ ] Tidak ada tag `noindex` yang tidak disengaja.
- [ ] (Opsional pascapublikasi) Verifikasi domain di Google Search Console & kirim `sitemap.xml`.

## 7. Responsivitas, Performa & Keamanan
- [ ] Tampilan diuji manual pada Desktop (1440px), Tablet (768px), dan Ponsel (360–414px) tanpa horizontal scroll.
- [ ] Browser Console bebas error JavaScript & tidak ada asset 404.
- [ ] SSL/HTTPS aktif pada hosting & HTTP dialihkan ke HTTPS.
- [ ] Tidak ada secret key/API key privat di file frontend.

| Catatan Pemeriksaan | PIC | Tanggal | Status |
|---|---|---|---|
| | | | [ ] Lulus / [ ] Revisi |
