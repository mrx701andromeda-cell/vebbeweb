# Konfigurasi & Status Integrasi — Savana Sembada (D054)

Tabel ini menjelaskan secara transparan fitur mana yang sudah berfungsi penuh di sisi frontend, fitur mana yang berupa simulasi demo, serta integrasi eksternal yang perlu disiapkan bila pemilik menginginkan sistem backend.

| Komponen / Fitur | Status Saat Ini | Keterangan Teknis |
|---|---|---|
| Navigasi 8 halaman HTML & responsif | **Aktif (Siap Pakai)** | Berjalan murni di client-side tanpa bundler. |
| Pengalih bahasa ID / EN persisten | **Aktif (Siap Pakai)** | Menggunakan `localStorage` (`savana_lang`) dan kamus `window.SAVANA_I18N`. |
| Filter unit, tabel perbandingan & switcher `?unit=` | **Aktif (Siap Pakai)** | Data dikelola terpusat di `window.SAVANA_UNITS`. |
| Filter layanan tambahan | **Aktif (Siap Pakai)** | Data dikelola terpusat di `window.SAVANA_SERVICES`. |
| Galeri Lightbox (12 foto) & FAQ Accordion | **Aktif (Siap Pakai)** | Mendukung navigasi klik dan keyboard (`Esc`, panah kiri/kanan). |
| Tautan WhatsApp (`wa.me`) | **Aktif (Ganti Nomor)** | Saat ini memakai nomor demo `6281390004455`. |
| Embed Google Maps (`iframe`) | **Aktif (Ganti Koordinat)** | Memerlukan koneksi internet; saat ini memakai area demo Pakem, Sleman. |
| Formulir Cek Ketersediaan (`detail-unit.html`) | **Frontend Demo Saja** | Memvalidasi input di browser lalu membuat tautan pesan WhatsApp. Tidak menyimpan ke database atau mengirim email otomatis. |
| Formulir Pertanyaan (`pengalaman.html`) | **Frontend Demo Saja** | Memvalidasi input di browser lalu membuat tautan pesan WhatsApp. |
| Font & Utility CSS | **Koneksi CDN Eksternal** | Memuat Google Fonts (`Barlow Condensed`, `DM Sans`) dan Tailwind CSS CDN. |
| Sistem Booking Engine / Kalender Real-Time | **Belum Tersedia** | Memerlukan backend/API reservasi atau integrasi PMS pihak ketiga (misalnya Cloudbeds/Little Hotelier). |
| Pembayaran Online (Payment Gateway) | **Belum Tersedia** | Memerlukan backend + akun merchant (misalnya Midtrans/Xendit). |
| Analytics & Tracking (GA4 / Meta Pixel) | **Belum Dipasang** | Tambahkan kode tracking resmi pemilik di `<head>` bila diperlukan setelah ada kebijakan privasi. |
| URL SEO Multi-Bahasa (`/id/` & `/en/`) | **Belum Tersedia** | Bahasa dikelola lewat JavaScript di URL yang sama; bila butuh indeks terpisah, buat subfolder HTML per bahasa. |

---

## Catatan Keamanan Dasar

- Jangan pernah menaruh API key privat, token payment gateway, atau kredensial database di dalam file JavaScript frontend (`translations.js` / `main.js`).
- Jika suatu saat menghubungkan formulir ke layanan pihak ketiga (misalnya Formspree atau Web3Forms), pastikan mengaktifkan proteksi anti-spam / domain allowlist pada dashboard layanan tersebut.
