# Konfigurasi & Integrasi — Kost Senandika (D044)

## 1. Konfigurasi Kontak Terpusat (`assets/js/translations.js`)

Seluruh informasi kontak, alamat, dan link peta berada pada objek `window.KS_CONFIG` di bagian paling atas `assets/js/translations.js`:

```js
window.KS_CONFIG = {
  brandName: 'Kost Senandika',
  whatsappNumber: '6281200000044', // Format internasional tanpa tanda + atau spasi
  whatsappDisplay: '+62 812-0000-0044',
  email: 'halo@kostsenandika-demo.example',
  addressId: 'Jl. Senandika Asri No. 14, ...',
  addressEn: '14 Senandika Asri Street, ...',
  domain: 'https://www.kostsenandika-demo.example',
  mapsUrl: 'https://maps.google.com/?q=-6.89148,107.610659',
  hoursId: 'Survei dengan janji temu: Senin–Minggu, 09.00–17.00 WIB',
  hoursEn: 'Viewing by appointment: Mon–Sun, 09:00–17:00 WIB',
  instagram: 'https://instagram.com/kostsenandika.demo'
};
```

> Selain memperbarui `translations.js`, perbarui juga angka `6281200000044` dan email fallback langsung pada elemen `<a>` footer/tombol di keenam file HTML agar tautan tetap akurat sebelum JavaScript selesai dieksekusi.

## 2. Integrasi WhatsApp

Tombol WhatsApp di seluruh halaman otomatis membaca `window.KS_CONFIG.whatsappNumber` dan menyesuaikan pesan pembuka berdasarkan bahasa aktif (`id`/`en`) maupun tipe kamar yang sedang dibuka di `pages/detail-kamar.html`.

## 3. Integrasi Google Maps (`pages/harga.html`)

1. Buka Google Maps dan cari lokasi resmi Kost Senandika.
2. Klik **Bagikan** → **Sematkan peta** → salin URL di dalam atribut `src="..."`.
3. Ganti URL `src` pada `<iframe>` di `pages/harga.html` (cari penanda `GOOGLE_MAPS_EMBED_DEMO`).
4. Perbarui juga `href` pada tombol **Buka di Google Maps** di halaman yang sama dan `mapsUrl` pada `translations.js`.

## 4. Menghubungkan Formulir ke Backend / Email Nyata

Saat ini kedua formulir (`#survey-demo-form` di `pages/detail-kamar.html` dan `#contact-demo-form` di `pages/harga.html`) **hanya berjalan di browser** (tidak menyimpan data ke database dan tidak mengirim email).

Opsi integrasi ketika siap produksi:
- **Layanan Form Statis** (Formspree / Web3Forms / Basin): tambahkan atribut `action` & `method="POST"` atau kirim via `fetch()` di `assets/js/main.js`.
- **Google Apps Script / Serverless Function**: arahkan submit ke endpoint API milik pengelola, simpan ke Google Sheets / kirim notifikasi email.
- Pastikan untuk menghapus teks label `(Demo)` dan memperbarui pesan sukses setelah pengiriman server aktif.

## 5. Analitik & Google Search Console (Opsional)

Jika ingin memantau kunjungan dan indeksasi:
1. Verifikasi domain di **Google Search Console**, lalu kirimkan `https://DOMAIN-ANDA/sitemap.xml`.
2. Bila menambahkan Google Analytics 4 atau analitik ramah privasi lainnya, tempel skrip resminya di dalam `<head>` tiap halaman HTML dan sesuaikan informasi kebijakan privasi bila diperlukan.
