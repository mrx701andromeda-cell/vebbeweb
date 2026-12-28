# Checklist Sebelum Publikasi — Kelana Wheels (D076)

## 1. Identitas, Kontak & Legal
- [ ] Ganti seluruh nama/alamat/kontak demo (`Jl. Bypass Ngurah Rai No. 112`, `+62 813-5566-7788`, `halo@kelanawheels.example`, `@kelanawheels.demo`) dengan data asli bisnis.
- [ ] Pastikan tautan `wa.me/` di header mobile drawer, tombol mengambang, halaman detail, paket, layanan antar-jemput, dan footer mengarah ke nomor WhatsApp yang benar.
- [ ] Tinjau ulang dan setujui seluruh poin pada `pages/syarat-penyewaan.html` (bukan nasihat hukum).

## 2. Armada, Tarif & Foto
- [ ] Ganti seluruh 10 foto demo di `assets/images/` dengan foto asli armada/layanan milik bisnis (atau pastikan lisensi foto stok yang digunakan sesuai kebutuhan komersial).
- [ ] Pertahankan nama file yang sama atau perbarui semua referensi di HTML & `assets/js/translations.js` agar tidak ada gambar rusak.
- [ ] Perbarui harga sewa harian/mingguan/bulanan, deposit, dan biaya antar-jemput di `window.KELANA_FLEET`, `pages/katalog-kendaraan.html`, `pages/detail-kendaraan.html`, `pages/paket-sewa.html`, dan `pages/layanan-antar-jemput.html`.
- [ ] Pastikan batas jumlah foto tetap sesuai paket (`10 foto unik mobil/rute` & `10 tag <img> statis`).

## 3. Bilingual (ID / EN)
- [ ] Periksa pergantian tombol `ID / EN` di setiap halaman.
- [ ] Pastikan tidak ada kalimat baru yang hanya diubah pada Bahasa Indonesia tanpa padanan Bahasa Inggris di `assets/js/translations.js`.
- [ ] Pastikan pilihan bahasa tetap terbawa saat berpindah halaman dan setelah *refresh*.

## 4. SEO & Teknis
- [ ] Ganti domain demo `https://kelanawheels.example` dengan domain produksi HTTPS di 8 file HTML, `sitemap.xml`, `robots.txt`, dan `KELANA_CONFIG.domain`.
- [ ] Periksa `<title>`, `<meta name="description">`, `canonical`, Open Graph, Twitter Card, dan JSON-LD `AutoRental` di `index.html`.
- [ ] Verifikasi `robots.txt` mengizinkan crawling dan tidak ada halaman produksi yang bertanda `noindex`.
- [ ] Validasi JSON-LD menggunakan Google Rich Results Test setelah tayang.
- [ ] Daftarkan domain dan kirim `sitemap.xml` melalui Google Search Console (jika memiliki akses akun).

## 5. Uji Fungsi & Responsivitas
- [ ] Uji tampilan desktop, tablet, dan HP (pastikan tidak ada overflow horizontal).
- [ ] Uji dropdown desktop, mobile drawer, filter katalog, pemilihan unit + kalkulator di `detail-kendaraan.html`, FAQ accordion, Lightbox (`Esc`, panah kiri/kanan), dan formulir WhatsApp.
- [ ] Periksa Console browser — tidak ada error JavaScript atau aset 404.
- [ ] Pastikan SSL/HTTPS aktif di hosting final.
