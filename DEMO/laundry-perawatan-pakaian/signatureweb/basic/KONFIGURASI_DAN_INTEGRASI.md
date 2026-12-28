# Konfigurasi & Integrasi — Serat Studio (D083)

## 1. Konfigurasi Terpusat (`assets/js/translations.js`)
Buka `assets/js/translations.js` dan perbarui objek `window.SERAT_CONFIG`:
- `brandName`: nama brand laundry
- `whatsappNumber`: nomor WA format internasional tanpa tanda `+` atau spasi (contoh: `6281234567890`)
- `email`: alamat email resmi usaha
- `instagram`: tautan profil Instagram aktif
- `domain`: domain final dengan `https://` tanpa garis miring di akhir
- `mapsUrl` dan `mapsEmbed`: tautan lokasi dan iframe Google Maps asli

## 2. Integrasi Peta (`pages/jemput.html`)
Iframe Google Maps pada `pages/jemput.html` saat ini mengarah ke lokasi contoh `Jalan Senopati, Jakarta Selatan`. Untuk mengganti:
1. Buka Google Maps → cari alamat usaha asli → klik **Share** → tab **Embed a map** → salin URL pada atribut `src`.
2. Tempel URL tersebut pada atribut `src` elemen `<iframe class="map-frame" ...>` di `pages/jemput.html`.

## 3. Formulir Pengajuan Jemput (`#pickup-form`)
Formulir ini bersifat **simulasi frontend murni**:
- Validasi panjang nama, nomor WA (minimal 9 digit), dan alamat (minimal 8 karakter).
- Tidak menyimpan data ke database, server, atau email otomatis.
- Setelah valid, pengguna mendapatkan tombol tautan WhatsApp berisi teks ringkasan pesanan.
- Jika suatu saat diperlukan penyimpanan ke database/email, sambungkan handler `submit` di `assets/js/main.js` ke layanan backend/API milik Anda.

## 4. Layanan Tidak Digunakan
- **`hreflang`:** TIDAK DIGUNAKAN (alih bahasa ID/EN dilakukan dinamis di sisi klien dengan satu URL per halaman).
- **Analytics / Tracking / Pixel:** TIDAK DIGUNAKAN dalam paket demo ini (tambahkan manual di `<head>` hanya jika diperlukan dan sesuai kebijakan privasi).
- **Payment Gateway:** TIDAK DIGUNAKAN (pembayaran dikonfirmasi manual saat pengambilan/pengantaran).
