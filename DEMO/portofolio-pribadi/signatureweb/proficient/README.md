# Rafi Wiratama — Website Portofolio Pribadi (D094)

Website statis murni (**HTML5, CSS3, JavaScript ES6+**) dengan arsitektur **10 halaman terpisah**, sistem **bilingual Bahasa Indonesia (default) & English**, dan **14 foto WebP teroptimasi**.

## Cara Menjalankan di Lokal
1. Ekstrak folder `RAFI_WIRATAMA_WEBSITE/`.
2. Buka langsung file `index.html` di browser modern, atau jalankan server lokal ringan (disarankan agar navigasi dan `localStorage` konsisten):
   - Python: `python3 -m http.server 8080`
   - Node.js: `npx serve .`
3. Akses `http://localhost:8080` di browser.

## Daftar 10 Halaman HTML
| No | Halaman | File | Jumlah Foto |
|---:|---|---|---:|
| 01 | Beranda Personal | `index.html` | 3 |
| 02 | Tentang Saya | `pages/tentang.html` | 1 |
| 03 | Keahlian & Kompetensi | `pages/keahlian.html` | 1 |
| 04 | Layanan Profesional | `pages/layanan.html` | 1 |
| 05 | Portofolio Proyek | `pages/portofolio.html` | 3 |
| 06 | Detail Studi Kasus | `pages/studi-kasus.html` | 1 |
| 07 | Pengalaman Kerja | `pages/pengalaman.html` | 1 |
| 08 | Pendidikan & Sertifikasi | `pages/pendidikan.html` | 1 |
| 09 | Proses Kerja | `pages/proses-kerja.html` | 1 |
| 10 | Klien & Kolaborasi | `pages/klien-kolaborasi.html` | 1 |

**Total Foto:** 14 file WebP di `assets/images/` (tepat 14 tag `<img>` di seluruh 10 halaman).

## Fitur Berfungsi (Frontend)
- Navigasi multi-halaman sticky, penanda halaman aktif, dropdown menu desktop, dan drawer seluler untuk 10 halaman.
- Sistem bilingual ID/EN tersimpan di `localStorage` dan menyinkronkan metadata `<title>`, `<meta name="description">`, `og:title`, `og:description`, dan tautan WhatsApp.
- Galeri interaktif dengan Lightbox fullscreen (navigasi panah keyboard, tombol Prev/Next, dan `ESC`) pada halaman Portofolio.
- Filter kategori proyek pada `pages/portofolio.html`.
- Interactive Tabs pada `pages/keahlian.html` dan `pages/studi-kasus.html`.
- Testimonial Slider otomatis (jeda saat hover + navigasi tombol/dot) dan FAQ Accordion pada `index.html`.
- Embed Google Maps pada `pages/tentang.html` dan `pages/klien-kolaborasi.html`.
- Tombol WhatsApp mengambang & tombol Kembali ke Atas (Back to Top).
- Formulir brief proyek dengan validasi sisi klien (**mode demo frontend saja** — tidak mengirim email/database tanpa backend).

## Dokumentasi Terkait
- `README_PANDUAN_PENGGANTIAN.md` — Panduan rinci penggantian identitas, konten, foto, kontak, bilingual, dan potongan kode SEO asli per halaman.
- `README_TEKNIS.md` — Penjelasan teknis struktur folder, aset, dependensi, dan cara publikasi.
- `KONFIGURASI_DAN_INTEGRASI.md` — Status integrasi eksternal dan layanan pihak ketiga.
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar periksa QA sebelum website dipublikasikan.
