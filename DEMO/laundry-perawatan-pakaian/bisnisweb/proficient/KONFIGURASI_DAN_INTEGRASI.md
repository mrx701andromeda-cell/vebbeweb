# Konfigurasi & Integrasi — Rapi Kembali (D059)

Dokumen ini menjelaskan cara menyesuaikan integrasi eksternal tanpa mengubah struktur file utama.

## 1. Pengaturan Nomor WhatsApp, Domain, & Sosial

Buka `assets/js/translations.js` dan perbarui objek `window.RAPI_CONFIG` (baris 6–19):

- `brand`: Nama resmi bisnis laundry Anda.
- `domain`: Domain produksi HTTPS (tanpa garis miring di akhir), misalnya `https://rapikembali.co.id`.
- `phoneDisplay`: Format tampilan nomor telepon untuk pengguna.
- `whatsappNumber`: Format internasional tanpa tanda `+` atau spasi (misal `6281234567890`).
- `email`: Alamat email resmi bisnis.
- `instagram` / `tiktok`: URL profil media sosial aktif.
- `mapsUrl` / `mapsEmbed` / `coords`: Koordinat lintang-bujur lokasi workshop.

Setelah mengubah `window.RAPI_CONFIG`, perbarui juga tautan statis `wa.me/6281500000590`, `mailto:halo@rapikembali.example`, dan `https://rapikembali.example` pada 8 file HTML mengikuti panduan verbatim di `README_PANDUAN_PENGGANTIAN.md`.

## 2. Pengaturan Google Maps Embed

Pada `pages/pickup-delivery.html`, cari tag `<iframe` di dalam `.map-frame`:
- Ganti parameter `q=-6.2297,106.8473` dengan koordinat workshop asli Anda, atau salin URL `src` dari menu **Share → Embed a map** di Google Maps.
- Pertahankan atribut `loading="lazy"` dan `referrerpolicy="no-referrer-when-downgrade"`.

## 3. Penggantian Tarif & Daftar Layanan

Seluruh tarif demo berada di `window.RAPI_SERVICES` dalam `assets/js/translations.js`:
- `price`: Tarif reguler (dalam angka Rupiah tanpa titik).
- `expressPrice`: Tarif ekspres.
- `minOrder`: Minimum jumlah `kg` / `item` / `pair` / `pkg`.
- `etaReg` / `etaExp`: Estimasi waktu pengerjaan.

Perubahan pada array ini otomatis memperbarui kartu layanan di `layanan.html`, kalkulator di `detail-perawatan.html`, tabel tarif di `harga.html`, dan pilihan layanan pada form di `pickup-delivery.html`.

## 4. Integrasi Formulir Pickup ke Backend (Opsional)

Saat ini formulir di `pages/pickup-delivery.html` bekerja 100% di sisi klien: memvalidasi input, menampilkan ringkasan, dan menyediakan tautan WhatsApp. Jika suatu saat Anda ingin menyimpan permintaan ke database atau Google Sheets:
1. Ganti handler `submit` pada `#pickupForm` di `assets/js/main.js` agar mengirim JSON via `fetch()` ke endpoint API atau layanan form (Formspree / Cloudflare Worker).
2. Tetap tampilkan tautan WhatsApp sebagai opsi cadangan bila koneksi gagal.

## 5. Publikasi Hosting Statis

Paket ini dapat langsung diunggah tanpa langkah build ke:
- **Netlify / Cloudflare Pages / Vercel (Static):** Arahkan root publish ke folder `Rapi_Kembali_WEBSITE/`.
- **cPanel / Shared Hosting:** Unggah seluruh **isi** folder `Rapi_Kembali_WEBSITE/` ke dalam `public_html/`.
- Pastikan `sitemap.xml` dan `robots.txt` berada tepat di root domain publik Anda.
