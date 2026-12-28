# Status Konfigurasi & Integrasi — Santiara Spa (D060)

Tabel berikut merangkum fitur yang **sudah aktif**, yang berjalan **frontend-only (tanpa server)**, serta integrasi **eksternal/belum terhubung** pada paket statis **`SANTIARA_SPA_WEBSITE/`**.

| Fitur / Komponen | Status | Keterangan & Tindak Lanjut |
|---|---|---|
| Layout responsif 8 halaman HTML | **Aktif** | Siap pakai di desktop, tablet, dan HP tanpa build step. |
| Pengalih bahasa ID / EN + `localStorage` | **Aktif (Client-side)** | Disimpan di key `santiara_lang`. Tidak membuat URL terpisah `/id/` atau `/en/`. |
| Filter treatment & tabel tarif dinamis | **Aktif** | Bersumber dari `window.SANTIARA_TREATMENTS` di `assets/js/translations.js`. |
| Detail treatment `?item=...` & thumbnail switcher | **Aktif** | Mendukung 6 key treatment (`balinese`, `stone`, `scrub`, `facial`, `bath`, `scalp`). |
| Galeri 12 foto WebP & modal Lightbox | **Aktif** | Klik dan navigasi keyboard (`Escape`, panah kiri/kanan). |
| Accordion FAQ (`index.html#faq`) | **Aktif** | Aksesibel dengan `aria-expanded` & `aria-controls`. |
| Animasi scroll-reveal & tombol Back to Top | **Aktif** | Menggunakan `IntersectionObserver` dan menghormati `prefers-reduced-motion`. |
| Form permintaan jadwal (`pages/detail-treatment.html`) | **Frontend-only** | Memvalidasi input lalu menyiapkan tautan `https://wa.me/...`. Tidak menyimpan data ke server. |
| Form pertanyaan kontak (`pages/pengalaman.html`) | **Frontend-only** | Memvalidasi input lalu menyiapkan tautan `https://wa.me/...`. Tidak mengirim email otomatis. |
| Tautan WhatsApp & Email (`mailto:`) | **Aktif (Data Demo)** | Wajib ganti nomor `6281277008890` dan email `halo@santiaraspa-demo.id`. |
| Google Maps iframe & tombol arah | **Eksternal (Data Demo)** | Wajib ganti URL embed dan query lokasi dengan koordinat resmi di `pages/pengalaman.html`. |
| Tailwind CSS CDN & Google Fonts | **Eksternal (CDN)** | Dimuat saat runtime dari internet (`Plus Jakarta Sans`, `Manrope`). |
| `sitemap.xml`, `robots.txt`, Canonical, OG, JSON-LD `DaySpa` | **Siap (Placeholder Domain)** | Wajib ganti `https://GANTI-DOMAIN-FINAL.com` dengan domain HTTPS produksi. |
| Sistem booking real-time / cek slot kamar | **Belum Terhubung** | Memerlukan backend atau layanan reservasi pihak ketiga (mis. Fresha/Calendly). |
| Database / Penyimpanan data pelanggan | **Belum Terhubung** | Tidak menggunakan server, Firebase, maupun SQL. |
| Payment gateway / DP online | **Belum Terhubung** | Konfirmasi pembayaran dilakukan manual setelah chat WhatsApp. |
| Google Analytics / Meta Pixel | **Belum Dipasang** | Tambahkan skrip pelacakan sendiri di `<head>` bila dibutuhkan. |
| Formulir berlangganan / Login / Panel Admin | **Tidak Tersedia** | Di luar cakupan website statis murni D060. |

---

## Catatan Penambahan Integrasi Opsional (Di Luar Paket Demo)

Jika di masa depan pemilik bisnis membutuhkan pemesanan otomatis atau penyimpanan database:
1. Hubungkan tombol reservasi dan form ke sistem booking spa eksternal atau endpoint API backend sendiri (mis. Formspree, Webhook n8n, atau backend custom).
2. Jika menambahkan Google Analytics 4 atau Meta Pixel, pastikan menaruh skrip di `<head>` semua 8 file HTML dan menambahkan informasi privasi sesuai kebutuhan hukum setempat.
3. Jika memerlukan SEO multibahasa penuh terindeks terpisah, buat subfolder statis `/en/` beserta tag `<link rel="alternate" hreflang="..." />`.
