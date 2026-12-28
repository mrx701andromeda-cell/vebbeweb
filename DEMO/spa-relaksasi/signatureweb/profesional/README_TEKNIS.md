# README TEKNIS — LOKA PULIH (D108)

Dokumentasi struktur teknis untuk tim pengembang maupun pengelola hosting.

## 1. Peta Struktur Folder Aktual

```text
Loka_Pulih_WEBSITE/
├── index.html                        # 01. Beranda Spa (Hero full-bleed + ringkasan)
├── pages/
│   ├── tentang.html                  # 02. Tentang Spa (filosofi, visi, misi)
│   ├── treatment.html                # 03. Daftar Treatment (filter kategori)
│   ├── detail-treatment.html         # 04. Detail Treatment (tab interaktif)
│   ├── paket.html                    # 05. Paket Perawatan (3 paket + ketentuan)
│   ├── terapis.html                  # 06. Terapis & Keahlian (profil + standar)
│   ├── fasilitas.html                # 07. Fasilitas Spa (alternating image-text)
│   ├── pengalaman.html               # 08. Pengalaman & Ritual (timeline 5 tahap)
│   ├── harga.html                    # 09. Harga & Add-on (tabel tarif)
│   ├── galeri.html                   # 10. Galeri Spa (18 foto + filter + lightbox)
│   ├── promo.html                    # 11. Promo & Gift Voucher
│   └── testimoni.html                # 12. Testimoni, FAQ, Peta & Form Reservasi Demo
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain D108 (oat, moss, espresso)
│   ├── js/
│   │   ├── translations.js           # Kamus ID / EN lengkap
│   │   └── main.js                   # Interaksi frontend vanilla JS
│   └── images/                       # Tepat 18 foto unik teroptimasi (.webp)
├── favicon.svg
├── sitemap.xml
├── robots.txt
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
└── KONFIGURASI_DAN_INTEGRASI.md
```

## 2. Teknologi & Dependensi
- **HTML5 semantik**, **CSS3** (Custom Properties, Grid, Flexbox, `@media`), **Vanilla JavaScript (ES6)**.
- **Tidak memerlukan build step** (`node_modules`, bundler, atau backend server tidak dibutuhkan untuk menjalankan website statis ini).
- **Google Fonts** (eksternal opsional): `Cormorant Garamond` & `Plus Jakarta Sans`. Jika dibuka offline, fallback font serif/sans sistem otomatis digunakan.
- **Google Maps Embed** (`<iframe>`) di `pages/testimoni.html`.

## 3. Cara Menjalankan Secara Lokal
1. Ekstrak file `108_Loka_Pulih_WEBSITE_FINAL.zip`.
2. Cara tercepat: klik dua kali `index.html` di browser modern (Chrome, Firefox, Safari, Edge).
3. Cara yang disarankan (agar path relatif & `localStorage` konsisten seperti server produksi): jalankan server lokal ringan di dalam folder `Loka_Pulih_WEBSITE/`:
   - Python: `python3 -m http.server 8080` → buka `http://localhost:8080`
   - VS Code: gunakan ekstensi **Live Server** pada `index.html`.

## 4. Cara Publikasi / Deploy
Unggah seluruh isi folder `Loka_Pulih_WEBSITE/` (file `index.html` berada tepat di root `public_html` / directory publik hosting) ke cPanel, Netlify, Cloudflare Pages, atau Vercel static hosting. Aktifkan SSL/HTTPS dan redirect HTTP → HTTPS di panel hosting.

## 5. Batasan Teknis
- Formulir reservasi di `pages/testimoni.html` hanya berjalan di sisi browser (frontend-only), **belum** menyimpan data ke database maupun mengirim email otomatis.
- Sistem bilingual menggunakan client-side dictionary (`translations.js` + `localStorage`). Mesin pencari mengindeks teks default HTML (Bahasa Indonesia) karena kedua bahasa berbagi URL yang sama.
- Perubahan bahasa akan disimpan di browser pengunjung sehingga konsisten saat berpindah antar 12 halaman.
