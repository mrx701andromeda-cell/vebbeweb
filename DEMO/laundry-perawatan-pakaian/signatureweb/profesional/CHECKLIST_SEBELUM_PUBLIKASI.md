# CHECKLIST SEBELUM PUBLIKASI — Lipat Rapi (D107)

Gunakan daftar periksa ini sebelum mempublikasikan website untuk pelanggan sebenarnya.

## 1. Branding & Identitas
- [ ] Nama brand demo ("Lipat Rapi") sudah diganti atau dikonfirmasi sesuai brand final. *(Catatan: ___)*
- [ ] Logo monogram SVG & `favicon.svg` sudah sesuai identitas pelanggan. *(Catatan: ___)*
- [ ] Warna brand (`:root` di `assets/css/style.css`) sudah sesuai pedoman warna pelanggan. *(Catatan: ___)*
- [ ] Tidak ada sisa email/domain/teks demo seperti `lipatrapi-demo.example` atau `(Contoh)`. *(Catatan: ___)*

## 2. Konten & Data Bisnis
- [ ] Profil usaha, visi, misi, nilai kerja, dan profil tim pada `pages/tentang.html` sudah diverifikasi asli. *(Catatan: ___)*
- [ ] Daftar layanan, estimasi proses, dan metode perawatan sesuai operasional aktual. *(Catatan: ___)*
- [ ] Tarif per kg/pcs, minimum order, biaya tambahan, dan kalkulator pada `pages/daftar-harga.html` sudah sesuai harga resmi. *(Catatan: ___)*
- [ ] Area jangkauan, sesi kurir, biaya ongkir, dan syarat gratis ongkir pada `pages/pickup-delivery.html` sudah akurat. *(Catatan: ___)*
- [ ] Kuota dan harga langganan pada `pages/paket-langganan.html` sudah diperbarui. *(Catatan: ___)*
- [ ] Testimoni contoh pada `pages/testimoni.html` sudah diganti dengan ulasan pelanggan asli yang berizin. *(Catatan: ___)*
- [ ] Kode promo, masa berlaku, dan syarat pada `pages/promo.html` & `index.html` sudah diverifikasi. *(Catatan: ___)*

## 3. Kontak, WhatsApp, Peta & Media Sosial
- [ ] Seluruh nomor `6281200001070` diganti nomor WhatsApp aktif di semua 12 file HTML. *(Catatan: ___)*
- [ ] Alamat lengkap & jam operasional di footer serta `pages/pickup-delivery.html` sudah benar. *(Catatan: ___)*
- [ ] Embed Google Maps di `pages/pickup-delivery.html` mengarah ke titik lokasi usaha yang tepat. *(Catatan: ___)*
- [ ] Tautan Instagram, Facebook, dan TikTok di footer sudah diganti ke akun resmi. *(Catatan: ___)*

## 4. Aset Visual (18 Foto)
- [ ] Seluruh 18 file `.webp` di `assets/images/` telah diperiksa hak pakai/lisensinya atau diganti foto milik pelanggan. *(Catatan: ___)*
- [ ] Tidak ada foto buram, terpotong janggal, atau broken image pada seluruh 12 halaman. *(Catatan: ___)*
- [ ] Atribut `alt` pada setiap tag `<img>` sudah menggambarkan foto secara akurat. *(Catatan: ___)*

## 5. Dwibahasa (ID / EN)
- [ ] Semua perubahan teks telah dilakukan pada cabang `id` dan `en` di `assets/js/translations.js`. *(Catatan: ___)*
- [ ] Tidak ada teks bahasa Indonesia yang tertinggal saat memilih `EN`, maupun sebaliknya. *(Catatan: ___)*
- [ ] Pilihan bahasa bertahan saat berpindah antarhalaman dan saat halaman di-refresh. *(Catatan: ___)*

## 6. SEO On-Page & Technical SEO
- [ ] `<title>` unik dan deskriptif di seluruh 12 halaman HTML. *(Catatan: ___)*
- [ ] `<meta name="description">` unik di seluruh 12 halaman HTML. *(Catatan: ___)*
- [ ] `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image` sudah memakai domain final HTTPS. *(Catatan: ___)*
- [ ] `sitemap.xml` dan `robots.txt` sudah diperbarui ke domain final. *(Catatan: ___)*
- [ ] JSON-LD `DryCleaningOrLaundry` pada `index.html` berisi alamat, telepon, dan jam buka asli. *(Catatan: ___)*
- [ ] Jika menggunakan Google Search Console: verifikasi kepemilikan domain dan submit `sitemap.xml`. *(Catatan: ___)*

## 7. Fitur Interaktif, Performa & Keamanan
- [ ] Menu desktop, dropdown, dan mobile drawer berjalan mulus tanpa overflow horizontal. *(Catatan: ___)*
- [ ] Filter layanan, filter galeri, Lightbox (klik & keyboard), tabs perawatan/harga, accordion FAQ, slider testimoni, dan salin voucher teruji. *(Catatan: ___)*
- [ ] Formulir penjemputan sudah diuji validasinya (dan telah dihubungkan ke layanan backend/WhatsApp bila diperlukan produksi). *(Catatan: ___)*
- [ ] SSL/HTTPS aktif pada hosting tujuan. *(Catatan: ___)*
- [ ] Tidak ada API key, password, atau rahasia privat yang disimpan di file frontend publik. *(Catatan: ___)*
- [ ] Diuji pada desktop (1440px), tablet (768px), dan HP (375px–390px) tanpa error di Browser Console. *(Catatan: ___)*
