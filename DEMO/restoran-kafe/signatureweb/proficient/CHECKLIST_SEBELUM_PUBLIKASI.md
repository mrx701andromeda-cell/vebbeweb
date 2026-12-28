# CHECKLIST SEBELUM PUBLIKASI — Sambal Sore (D086)

Gunakan daftar ini sebelum menyerahkan atau memublikasikan website ke domain pelanggan.

## Branding & Identitas
- [ ] Nama brand, tagline, dan keterangan demo `(Contoh)/(Demo)` sudah diganti data asli.
- [ ] Logo monogram SVG di header/footer dan `favicon.svg` sudah sesuai brand pelanggan.
- [ ] Palet warna terracotta/sand/olive di `assets/css/style.css` sudah diverifikasi.

## Konten, Menu & Bilingual
- [ ] Seluruh 10 halaman telah diperiksa dalam mode **Bahasa Indonesia (ID)** dan **English (EN)**.
- [ ] Tidak ada teks demo, testimoni fiktif, atau catatan portofolio VEBBEWEB yang tertinggal bila diminta pelanggan.
- [ ] Harga makanan, minuman, paket promo, catering, porsi, dan informasi alergen sudah sesuai daftar resmi.
- [ ] Pilihan bahasa tersimpan saat berpindah antarhalaman dan saat browser di-refresh.

## Aset & Jumlah Foto
- [ ] Folder `assets/images/` berisi tepat **14 foto WebP** final (atau sesuai batas paket yang disepakati).
- [ ] Tidak ada gambar rusak, blank, atau path yang mengarah ke komputer lokal.
- [ ] Lisensi seluruh foto pengganti aman untuk penggunaan komersial.

## Kontak, Peta & Formulir
- [ ] `WA_NUMBER` di `assets/js/main.js` dan seluruh link `wa.me/` di 10 HTML sudah memakai nomor aktif.
- [ ] Email, telepon, alamat lengkap, jam buka, dan akun IG/TikTok sudah diperbarui.
- [ ] Peta iframe & link Google Maps di `index.html` dan `pages/reservasi.html` menunjuk koordinat lokasi asli.
- [ ] Formulir `reservasi.html` dan `catering-acara.html` sudah diuji validasinya dan tautan WhatsApp terbuka dengan pesan terisi.

## SEO & Teknis
- [ ] Seluruh `<title>`, `<meta name="description">`, `rel="canonical"`, Open Graph, dan Twitter Card di 10 HTML sudah memakai domain final.
- [ ] JSON-LD `Restaurant` di `index.html` sudah sesuai nama, alamat, telepon, jam buka, dan rentang harga asli.
- [ ] `sitemap.xml` dan `robots.txt` sudah diganti dari `https://sambalsore-demo.id` ke domain final HTTPS.
- [ ] Submit `sitemap.xml` ke Google Search Console setelah website aktif.
- [ ] Semua tautan navigasi desktop, dropdown, mobile drawer, filter, tab, slider, accordion, dan lightbox 14 foto diuji tanpa error Console.

## Responsivitas & Keamanan
- [ ] Diuji pada layar HP (~375px), tablet (~768px), dan desktop (~1440px) tanpa overflow horizontal.
- [ ] HTTPS/SSL aktif di hosting dan HTTP diarahkan otomatis ke HTTPS.
- [ ] Tidak ada API key privat, password, atau kredensial rahasia di dalam file HTML/CSS/JS publik.

### Catatan QA
- Tanggal pemeriksaan: ____________________
- Pemeriksa: _____________________________
- Catatan tambahan: ______________________
