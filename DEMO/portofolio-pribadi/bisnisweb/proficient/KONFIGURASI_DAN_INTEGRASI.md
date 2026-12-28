# Konfigurasi & Integrasi — Tara Maheswari (D058)

Dokumen ini menjelaskan secara transparan fitur mana yang berjalan langsung di paket statis ini, fitur mana yang hanya simulasi/frontend, dan layanan mana yang berada di luar cakupan paket.

## Ringkasan Status Fitur & Integrasi

| Komponen / Fitur | Status | Keterangan |
| :--- | :--- | :--- |
| 8 halaman HTML statis terpisah | **Aktif (Lokal)** | `index.html` + 7 file di `pages/`, navigasi & breadcrumb lengkap |
| 12 foto WebP lokal | **Aktif (Lokal)** | Disimpan di `assets/images/`, tanpa dependensi host gambar pihak ketiga |
| Pengalih bahasa ID / EN | **Aktif (Klien)** | Disimpan di `localStorage` (`tara_lang`); tidak membuat URL terindeks `/id/` & `/en/` terpisah |
| Filter portofolio (6 proyek) | **Aktif (Klien)** | Memfilter `window.TARA_PROJECTS` di `pages/portofolio.html` |
| Switcher Studi Kasus (`?project=`) | **Aktif (Klien)** | Mengganti konten & thumbnail di `pages/detail-studi-kasus.html` |
| Galeri Lightbox (12 foto) & FAQ | **Aktif (Klien)** | Mendukung klik, navigasi keyboard, dan animasi aksesibel |
| Tautan WhatsApp (`wa.me`) | **Aktif (Eksternal)** | Membuka aplikasi/web WhatsApp dengan draf pesan ter-encode |
| Formulir `#projectInquiryForm` & `#contactForm` | **Frontend-Only (Demo)** | Validasi sisi klien lalu membuat tautan draf WhatsApp; **tidak** mengirim/menyimpan ke database |
| Google Maps Embed (`pages/pendidikan.html#kontak`) | **Eksternal (Online)** | Memerlukan koneksi internet; query alamat demo perlu diganti |
| Google Fonts (`Cormorant Garamond`, `DM Sans`) | **Eksternal (Online)** | Fallback font sistem aktif bila offline |
| Tailwind CSS CDN | **Eksternal (Online)** | Layout inti tetap dijaga oleh `assets/css/style.css` lokal |
| Backend / API / Database | **Tidak Termasuk** | Situs ini murni statis (HTML/CSS/JS) |
| Email server otomatis (SMTP / Formspree) | **Tidak Termasuk** | Bisa dihubungkan manual bila pelanggan memakai layanan form eksternal |
| Booking Engine / Payment Gateway | **Tidak Termasuk** | Konsultasi & penawaran diarahkan ke WhatsApp/email |
| Analytics (GA4 / Meta Pixel / GTM) | **Tidak Termasuk** | Tidak ada script pelacakan aktif di paket demo |

## Opsi Pengembangan Lanjutan (Jika Diperlukan)

1. **Penerimaan Formulir via Email:** ganti event `submit` pada `#projectInquiryForm` / `#contactForm` di `assets/js/main.js` agar mengirim data ke endpoint layanan form pihak ketiga (misalnya Formspree atau Web3Forms).
2. **Analytics:** tambahkan snippet GA4/Plausible tepat sebelum `</head>` pada 8 file HTML setelah kebijakan privasi pemilik disiapkan.
3. **SEO Dua Bahasa Terpisah:** jika membutuhkan indeks Google terpisah untuk bahasa Inggris, duplikasi struktur HTML ke sub-folder `/en/` dengan tag `hreflang` timbal balik.
