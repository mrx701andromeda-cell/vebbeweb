# Konfigurasi dan Integrasi — Titik Huni (D043)

## 1. Integrasi WhatsApp

Nomor demo saat ini: `6281398765432`.
Ganti di **dua** tempat agar seluruh tombol WhatsApp langsung terarah ke nomor resmi Anda:
1. `assets/js/translations.js` → `window.TITIK_CONFIG.whatsappNumber` (format angka tanpa `+`, spasi, atau tanda strip).
2. Tautan langsung pada `index.html` (CTA bawah) dan `pages/detail-properti.html` (fallback `href` pada `#detail-direct-wa`).

## 2. Formulir Konsultasi Properti (Frontend-Only)

Formulir di `pages/detail-properti.html` **tidak memiliki backend server**; data diverifikasi di browser lalu disusun menjadi pesan WhatsApp siap kirim.

Jika Anda ingin mengirim data ke email/CRM secara otomatis:
- **Opsi A (Tanpa server):** Pasang layanan form statis seperti Formspree atau Web3Forms dengan mengisi atribut `action` dan `method="POST"` pada `#property-inquiry-form`.
- **Opsi B (Backend sendiri):** Ubah handler `submit` di `assets/js/main.js` untuk mengirim JSON via `fetch('/api/inquiry', { method: 'POST', ... })`.

## 3. Peta Lokasi Galeri (`pages/profil.html`)

Buka `pages/profil.html`, cari `openstreetmap.org/export/embed`, lalu ganti nilai `src` dengan URL embed dari Google Maps (*Share → Embed a map → Copy HTML*, ambil bagian `src="..."` saja).

## 4. Domain, `robots.txt`, dan `sitemap.xml`

Sebelum situs live, ganti seluruh kemunculan `https://www.titikhuni.example` dengan domain HTTPS final Anda pada:
- Ke-6 file HTML (`canonical`, `og:url`, `og:image`, `twitter:image`, dan JSON-LD).
- `robots.txt`
- `sitemap.xml`
- `assets/js/translations.js` (`domainPlaceholder`)

## 5. Analitik Opsional

Untuk memasang Google Analytics 4 atau Plausible, tempelkan skrip resmi di dalam `<head>` sebelum tag `</head>` pada seluruh 6 file HTML setelah memperoleh persetujuan kebijakan privasi bila diperlukan.
