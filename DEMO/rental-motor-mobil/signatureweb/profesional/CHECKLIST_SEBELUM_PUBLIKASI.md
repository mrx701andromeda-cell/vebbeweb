# CHECKLIST SEBELUM PUBLIKASI — Pacu Rental (Fokus Rental Mobil)

Gunakan daftar periksa ini sebelum website resmi diserahkan kepada pelanggan atau dipublikasikan ke domain produksi.

## 1. Branding & Identitas
- [ ] Pastikan nama brand **Pacu Rental** (atau nama resmi pelanggan) konsisten di header, judul, metadata, footer, dan seluruh 12 halaman. *(Catatan: ___)*
- [ ] Ganti `favicon.svg` dan `assets/icons/logo-mark.svg` jika pelanggan memiliki logo sendiri. *(Catatan: ___)*
- [ ] Pastikan tidak ada teks demo `(Contoh Demo)` atau `pacurental.example` yang tersisa. *(Catatan: ___)*

## 2. Kontak, Lokasi & Media Sosial
- [ ] Ganti `6281200001000` dengan nomor WhatsApp bisnis aktif di `assets/js/translations.js` dan seluruh 12 file HTML. *(Catatan: ___)*
- [ ] Ganti `halo@pacurental.example` dengan email resmi bisnis di seluruh 12 file HTML, JSON-LD, dan `translations.js`. *(Catatan: ___)*
- [ ] Ganti alamat kantor demo dan jam operasional di `translations.js` dan footer 12 file HTML. *(Catatan: ___)*
- [ ] Perbarui embed `<iframe>` Google Maps dan tautan `Buka di Google Maps` pada `pages/area-layanan.html`. *(Catatan: ___)*
- [ ] Ganti tautan Instagram, TikTok, dan Facebook demo di footer dan `PACU_CONFIG.socials`. *(Catatan: ___)*

## 3. Data Armada Mobil, Tarif & Kebijakan
- [ ] Verifikasi 7 unit mobil (nama, tahun, kursi, bagasi, transmisi, mesin, fitur, dan tarif harian/mingguan/bulanan) di `assets/js/translations.js`. *(Catatan: ___)*
- [ ] Sesuaikan tarif zona antar-jemput di `pages/antar-jemput.html` dan `translations.js`. *(Catatan: ___)*
- [ ] Tinjau ulang syarat dokumen (E-KTP, SIM A, usia minimum), deposit, dan aturan kabin di `pages/syarat-penyewaan.html`. *(Catatan: ___)*
- [ ] Tinjau dan sesuaikan kebijakan asuransi & disclaimer di `pages/asuransi-keamanan.html` dengan polis resmi bisnis. *(Catatan: ___)*
- [ ] Ganti seluruh ulasan contoh di `PACU_TESTIMONIALS` dengan testimoni pelanggan asli yang telah diverifikasi. *(Catatan: ___)*
- [ ] Pastikan konstanta biaya pengemudi (`200000`) pada `assets/js/main.js` sesuai tarif resmi. *(Catatan: ___)*

## 4. Foto & Aset Visual (Tepat 18 File di `assets/images/`, sesuai maks. paket 18 foto)
- [ ] Pastikan ke-18 foto mobil, interior, dan layanan di `assets/images/` sesuai dengan armada milik pelanggan atau lisensi penggunaan telah disetujui. *(Catatan: ___)*
- [ ] Jika mengganti gambar, pertahankan rasio aspek (`16:9`/`5:4` hero & `4:3` kartu/galeri) dan ukuran ringan (<300 KB per foto). *(Catatan: ___)*
- [ ] Periksa teks alternatif (`alt`) dalam Bahasa Indonesia dan Bahasa Inggris. *(Catatan: ___)*

## 5. Bahasa Indonesia & Inggris
- [ ] Uji pengalih `ID / EN` di setiap dari 12 halaman. *(Catatan: ___)*
- [ ] Pastikan pilihan bahasa tetap tersimpan saat berpindah halaman dan reload. *(Catatan: ___)*
- [ ] Pastikan tidak ada teks yang tertinggal dalam bahasa lain atau terpotong di tombol/header. *(Catatan: ___)*

## 6. SEO On-Page & Technical SEO
- [ ] Ganti placeholder `https://DOMAIN-DEMO-PACURENTAL.example` dengan domain final HTTPS di seluruh 12 file HTML (`canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD). *(Catatan: ___)*
- [ ] Ganti `https://DOMAIN-DEMO-PACURENTAL.example` pada `sitemap.xml` dan `robots.txt`. *(Catatan: ___)*
- [ ] Verifikasi `<title>` dan `<meta name="description">` unik untuk setiap halaman (termasuk di `PACU_PAGE_META`). *(Catatan: ___)*
- [ ] Validasi JSON-LD `AutoRental` pada `index.html` menggunakan Rich Results Test setelah domain aktif. *(Catatan: ___)*
- [ ] Daftarkan domain ke Google Search Console dan kirim `sitemap.xml` (jika pelanggan memiliki akun). *(Catatan: ___)*

## 7. Fungsionalitas, Responsivitas & Keamanan
- [ ] Uji semua tautan menu desktop, dropdown, drawer mobile, dan footer di ke-12 halaman. *(Catatan: ___)*
- [ ] Uji filter kelas (`kompak`, `keluarga`, `eksekutif`), transmisi, sort di `pages/katalog-kendaraan.html` dan URL `?unit=` di `pages/detail-kendaraan.html`. *(Catatan: ___)*
- [ ] Uji tab & kalkulator estimasi (dengan/tanpa pengemudi) di `pages/paket-sewa.html`. *(Catatan: ___)*
- [ ] Uji validasi formulir demo dan tautan WhatsApp di `pages/antar-jemput.html`. *(Catatan: ___)*
- [ ] Uji Lightbox galeri 18 foto (klik, panah layar, panah keyboard, `Esc`) di `pages/galeri-armada.html`. *(Catatan: ___)*
- [ ] Uji tampilan pada ukuran layar HP (360–430px), tablet (768px), dan desktop (1280–1440px). *(Catatan: ___)*
- [ ] Pastikan HTTPS/SSL aktif di hosting produksi dan tidak ada secret key/API key di file frontend. *(Catatan: ___)*
- [ ] Periksa Console browser untuk memastikan bebas error JavaScript dan 404. *(Catatan: ___)*
