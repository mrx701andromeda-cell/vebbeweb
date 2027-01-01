# Konfigurasi & Integrasi — Naya Larasati (D106)

## 1. Status Formulir Brief (`pages/testimoni.html`)
Formulir brief proyek di halaman `pages/testimoni.html` adalah **simulasi frontend murni**. Saat pengguna menekan **Buat Ringkasan Brief**:
1. Browser memvalidasi kolom wajib (`Nama`, `Email / WhatsApp`, `Ringkasan Proyek`).
2. JavaScript menyusun ringkasan pesan dan menampilkan tautan **Kirim via WhatsApp** ke nomor demo `6281201062026`.
3. **Tidak ada data yang dikirim ke server atau disimpan ke database.**

### Cara Menghubungkan ke Email / Backend Asli
Anda dapat memilih salah satu opsi:
- **Formspree / Getform (termudah untuk situs statis):** tambahkan `action="https://formspree.io/f/KODE_ANDA" method="POST"` pada tag `<form data-contact-form>` di `pages/testimoni.html` dan hapus pencegahan submit di `assets/js/main.js`.
- **Cloudflare Pages Functions / Netlify Forms:** tambahkan atribut `data-netlify="true"` (khusus Netlify) atau arahkan `fetch()` ke endpoint serverless milik Anda.

## 2. Konfigurasi Nomor WhatsApp & Pesan Otomatis
Ganti nomor demo `6281201062026` di:
1. Seluruh 12 file HTML (tautan footer & tombol mengambang `.float-wa`).
2. `assets/js/main.js` — cari konstanta nomor WA `6281201062026` pada blok handler `[data-contact-form]`.

## 3. Peta Google Maps (`pages/testimoni.html`)
Cari tag `<iframe class="map-frame"` di `pages/testimoni.html`. Ganti parameter `q=Kemang,%20Jakarta%20Selatan` dengan nama jalan/koordinat studio Anda atau salin langsung URL embed dari Google Maps (*Bagikan → Sematkan peta*).

## 4. Publikasi ke Hosting Statis
Folder `Naya_Larasati_WEBSITE/` dapat langsung diunggah tanpa proses build ke:
- **Netlify / Cloudflare Pages / Vercel:** unggah folder `Naya_Larasati_WEBSITE/` sebagai root output.
- **cPanel / Shared Hosting:** unggah isi folder `Naya_Larasati_WEBSITE/` ke dalam `public_html/`.
- **GitHub Pages:** dorong isi folder ke branch utama / `docs/`.

## 5. Analitik & Search Console (Opsional)
Setelah situs terpasang di domain produksi:
- Daftarkan `https://domainanda.com/sitemap.xml` pada **Google Search Console**.
- Jika memerlukan analitik (misalnya GA4 atau Plausible), letakkan skrip resminya tepat sebelum `</head>` pada 12 file HTML.
