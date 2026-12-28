# README — Panduan Penggantian Website Karsa Mandiri

Dokumen ini dibuat berdasarkan isi ZIP yang diterima. Website ini adalah demo company profile untuk bisnis konsultasi manajemen proyek, rekayasa, dan pengendalian mutu konstruksi/renovasi hotel. Sebelum digunakan pelanggan, ganti seluruh data demo dengan informasi yang benar dan telah disetujui pemilik bisnis.

## Status penting sebelum publikasi

- Nama demo saat ini: **Karsa Mandiri**; nama legal contoh: **PT Karsa Mandiri Nusantara**.
- Domain canonical dan sitemap saat ini menggunakan `https://karsamandiri.example/`. Domain `.example` adalah placeholder dan WAJIB diganti dengan domain final.
- Nomor telepon, WhatsApp, email, alamat, jam operasional, tahun berdiri, nama tim, klien, sertifikasi, studi kasus, angka, dan klaim yang tampil adalah data demo/contoh. Verifikasi dan ganti; jangan menerbitkan klaim yang belum terbukti.
- File `assets/site-config.js` menyatakan bahwa file tersebut dibuat otomatis dari `config/site.json`, tetapi `config/site.json` dan `build.py` tidak terdapat dalam ZIP ini. Karena itu, untuk ZIP yang diterima, edit `assets/site-config.js` secara langsung atau minta pembuat website menyertakan sumber generator/config yang hilang. Jangan mengandalkan proses build yang tidak disertakan.
- Foto pada halaman merujuk ke aset eksternal Base44 (bukan file lokal di ZIP). Periksa hak penggunaan, ketersediaan, dan ganti dengan foto milik pelanggan atau aset berlisensi yang sesuai sebelum publikasi.

## 1. Identitas dan branding

| Item | Status | Lokasi aktual | Tindakan |
|---|---|---|---|
| Nama brand `Karsa Mandiri` | WAJIB DIGANTI | `assets/site-config.js`; seluruh file HTML; `assets/i18n-en.js` | Ganti nama di konfigurasi dan teks halaman/terjemahan. Cari ulang seluruh ZIP untuk memastikan tidak ada nama demo tersisa. |
| Nama legal `PT Karsa Mandiri Nusantara` | WAJIB DIVERIFIKASI | `assets/site-config.js`, halaman profil/kontak bila tampil | Ganti dengan nama legal yang benar atau hapus jika tidak digunakan. |
| Tagline `Konstruksi & Teknik` | WAJIB DISESUAIKAN | `assets/site-config.js`, konten HTML dan terjemahan | Ganti dengan tagline pelanggan. |
| Logo/identitas visual | PERIKSA | `assets/site-config.js`, HTML/CSS | Template menggunakan identitas huruf/brand dan styling; periksa header/footer serta seluruh halaman. Ganti dengan logo pelanggan jika disediakan. |
| Favicon | OPSIONAL/WAJIB JIKA BRAND BERUBAH | `assets/favicon.svg` | Ganti desain/warna/inisial sesuai brand; pastikan semua halaman tetap memuat favicon. |
| Font dan warna | OPSIONAL | `assets/style.css` dan Google Fonts pada setiap HTML | Sesuaikan hanya jika disepakati; pertahankan konsistensi visual dan keterbacaan. |

## 2. Kontak dan informasi bisnis

| Item | Status | Lokasi aktual | Tindakan |
|---|---|---|---|
| Telepon | WAJIB DIGANTI | `assets/site-config.js` (`phone`, `phoneIntl`) | Isi nomor pelanggan; uji tautan `tel:`. |
| WhatsApp | WAJIB DIGANTI | `assets/site-config.js` (`whatsapp`, `waMessage`, `waMessageEn`) | Gunakan nomor internasional tanpa `+`/spasi untuk `whatsapp`; uji tombol dari desktop dan HP. |
| Email | WAJIB DIGANTI | `assets/site-config.js` (`email`) | Isi email aktif dan uji tautan email jika digunakan. |
| Alamat | WAJIB DIGANTI | `assets/site-config.js` (`addressFull`) | Ganti alamat lengkap; periksa tautan Google Maps yang dibentuk oleh `assets/site.js`. |
| Jam operasional | WAJIB DIGANTI | `assets/site-config.js` (`hours`) | Sesuaikan hari, jam, dan zona waktu. |
| Pesan WhatsApp ID/EN | WAJIB DISESUAIKAN | `assets/site-config.js` (`waMessage`, `waMessageEn`) | Tulis pesan pembuka yang sesuai layanan pelanggan. |
| Media sosial | WAJIB DIGANTI/DIHAPUS | `assets/site-config.js` (`socials`) | Ganti URL LinkedIn/YouTube contoh dengan akun resmi; hapus item yang tidak dimiliki. |

## 3. Konten halaman

Halaman HTML yang tersedia:
- `detail-layanan.html`
- `galeri.html`
- `index.html`
- `keunggulan.html`
- `klien.html`
- `layanan.html`
- `portofolio.html`
- `profil.html`
- `sertifikasi.html`
- `solusi.html`
- `studi-kasus.html`
- `tim.html`

Periksa dan sesuaikan seluruh judul, paragraf, CTA, label, FAQ, data tim, sertifikasi, klien/mitra, studi kasus, layanan, keunggulan, galeri, footer, serta teks yang muncul pada menu desktop/mobile. Halaman yang paling perlu pemeriksaan fakta:
- `profil.html`, `tim.html`, `sertifikasi.html`, `klien.html`, `studi-kasus.html`, `galeri.html`
- `layanan.html`, `detail-layanan.html`, `solusi.html`, `keunggulan.html`
- `index.html`, `portofolio.html`, `kontak`/halaman kontak jika ada pada ZIP.

**Jangan gunakan testimoni, daftar klien, sertifikasi, proyek, angka hasil, pengalaman, atau klaim profesional demo sebagai fakta pelanggan tanpa bukti dan persetujuan.** Hapus bagian yang tidak relevan.

## 4. Foto dan media

Foto halaman saat ini menggunakan URL eksternal. Temukan seluruh referensi `https://media.base44.com/...` di file HTML/CSS dan ganti dengan aset pelanggan atau foto stok yang memiliki izin penggunaan komersial. Jika mengubah URL gambar, periksa:
- gambar utama dan galeri;
- `og:image` pada setiap halaman;
- `og:image:alt`;
- `alt` pada gambar konten;
- ukuran, rasio, kompresi, dan tampilan mobile.

Jangan mengklaim foto demo sebagai dokumentasi proyek pelanggan.

## 5. Bahasa Indonesia dan Inggris

- Bahasa utama halaman menggunakan `lang="id"`.
- Terjemahan Inggris disimpan di `assets/i18n-en.js`.
- Mekanisme pemilih bahasa dan penerapannya berada di `assets/site.js` serta elemen HTML masing-masing halaman.
- Perbarui seluruh teks Inggris agar sesuai dengan konten pelanggan. Setelah mengubah teks Indonesia, periksa apakah kunci terjemahannya masih cocok; kamus memakai teks Indonesia sebagai kunci.
- Uji semua halaman dalam kedua bahasa, termasuk navigasi, footer, tombol, FAQ, pesan, dan komponen interaktif.

## 6. SEO per halaman

Semua halaman HTML memiliki metadata dasar yang perlu ditinjau:
- `<title>` dan `meta name="description"`;
- canonical;
- Open Graph (`og:type`, `og:locale`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `og:image:alt`);
- Twitter Card;
- struktur heading dan alt gambar.

**WAJIB:** buat title dan description unik berdasarkan layanan/lokasi/target pelanggan yang benar. Ganti semua canonical dan URL OG dari domain `.example` ke domain final. Periksa H1 agar setiap halaman memiliki topik utama yang jelas, heading berurutan, internal link relevan, dan alt text yang deskriptif. Hindari keyword stuffing dan jangan menjanjikan peringkat Google.

## 7. Technical SEO

- `sitemap.xml`: ganti semua URL demo ke domain final dan pastikan seluruh URL halaman yang memang ingin diindeks tercantum.
- `robots.txt`: periksa URL sitemap dan pastikan tidak memblokir halaman penting.
- Canonical: perbarui di setiap file HTML.
- Redirect: atur HTTP ke HTTPS dan versi domain www/non-www di hosting sesuai domain yang dipilih.
- Structured data: periksa apakah schema tersedia di HTML. Jika tidak ada, jangan mengklaim sudah ada; tambahkan hanya jika sesuai dan datanya benar.
- Search Console: pemilik domain perlu memverifikasi property, mengirim sitemap, lalu memantau indexing dan error. Belum ada bukti akun Search Console terhubung di ZIP.
- Google Business Profile: tautkan/perbarui hanya jika bisnis memenuhi syarat dan mempunyai profil resmi.

## 8. Analytics dan tracking

Tidak ditemukan bukti konfigurasi Google Analytics 4, Google Tag Manager, atau Meta Pixel dalam file yang diperiksa. Jika pelanggan meminta tracking, minta ID resmi dan persetujuan, tambahkan sesuai kebutuhan, jelaskan lokasi pemasangan, lalu uji event. Jangan memasukkan ID contoh.

## 9. Formulir dan integrasi

Periksa semua tombol, link, menu, WhatsApp, maps, email, serta formulir jika tersedia. Jika formulir hanya berupa frontend tanpa endpoint/backend, tulis bahwa formulir belum mengirim pesan dan perlu layanan pemrosesan yang disepakati. Jangan menyatakan pengiriman berhasil tanpa pengujian.

## 10. Keamanan, privasi, dan legal

- Jangan memasukkan password, token, secret key, atau kredensial privat ke HTML/JS publik.
- Gunakan HTTPS/SSL melalui hosting.
- Jika formulir mengumpulkan data pribadi, tentukan tujuan, penerima, penyimpanan, dan kebijakan privasi sebelum diaktifkan.
- Privacy Policy/Terms/Cookie Policy harus disesuaikan dengan praktik nyata dan ditinjau pemilik bisnis; jangan memakai dokumen hukum generik tanpa pemeriksaan.
- Periksa dependensi eksternal dan sumber font/gambar.

## 11. Performa dan aksesibilitas

Periksa kompresi gambar, ukuran aset, lazy loading, font eksternal, CSS/JS, kontras, alt text, label formulir, navigasi keyboard, focus state, dan tampilan di desktop/tablet/HP. Jangan menghapus elemen desain tanpa memastikan tidak merusak layout.

## 12. Urutan kerja yang disarankan

1. Dapatkan data bisnis, logo, foto, kontak, layanan, dan domain final dari pelanggan.
2. Ganti konfigurasi bisnis di `assets/site-config.js`.
3. Ganti konten setiap halaman HTML dan kamus `assets/i18n-en.js`.
4. Ganti favicon dan seluruh foto demo.
5. Perbarui title, description, canonical, OG, Twitter Card, sitemap, dan robots.
6. Periksa schema/analytics/integrasi; aktifkan hanya bila disepakati dan dikonfigurasi.
7. Uji semua halaman, tautan, tombol, bahasa, dan perangkat.
8. Cari string `Karsa Mandiri`, `karsamandiri.example`, nomor/email/alamat contoh, serta placeholder lain di seluruh file.
9. Publikasikan ke domain final dan verifikasi ulang.

