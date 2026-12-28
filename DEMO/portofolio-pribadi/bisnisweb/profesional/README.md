# Website Portofolio Pribadi — Bima Santosa (D070)

Website portofolio statis murni (**HTML5, CSS3, JavaScript**) yang dirancang dengan pendekatan **gallery-like minimalism**, palet warna **terakota, pasir (sand), dan hijau zaitun tua (dark olive)**, tipografi geometris **Urbanist** + humanis **DM Sans**, serta sistem dwibahasa penuh **Bahasa Indonesia (ID) & English (EN)**.

## Spesifikasi Paket
- **Nama Brand:** Bima Santosa
- **Kategori:** Portofolio Pribadi
- **Paket:** Business Web Professional (D070)
- **Jenis Website:** Multipage Website (**10 file HTML terpisah**)
- **Total Aset Foto Lokal:** **14 file WebP** di `assets/images/` (mengikuti batas konservatif spesifikasi paket)
- **Bahasa Default:** Bahasa Indonesia (`id`), tersedia tombol pengalih `ID / EN` di setiap halaman dengan penyimpanan `localStorage` (`bs_lang`)

## Pemetaan 10 Halaman HTML
| No | Menu | File | Fungsi Utama |
|---|---|---|---|
| 01 | Beranda | `index.html` | Hero potret lengkung, metrik pengalaman, katalog 4 karya pilihan, 3 disiplin utama, slider testimoni, FAQ singkat |
| 02 | Tentang Saya | `pages/tentang.html` | Biografi profesional, potret arsip monokrom, dokumentasi ruang kerja, 4 prinsip kerja, fokus sektor |
| 03 | Keahlian | `pages/keahlian.html` | Tab interaktif 4 disiplin keahlian, meteran penguasaan, ekosistem perangkat |
| 04 | Layanan | `pages/layanan.html` | Katalog 4 layanan profesional dengan estimasi demo, sasaran klien, luaran utama, FAQ layanan |
| 05 | Portofolio | `pages/portofolio.html` | Arsip 8 karya dengan filter kategori interaktif, penghitung hasil, dan galeri Lightbox layar penuh |
| 06 | Studi Kasus | `pages/studi-kasus.html` | Tab interaktif 3 monograf studi kasus mendalam (Karsa Botanical, Paviliun Nusa, Katalog Senja) |
| 07 | Pengalaman | `pages/pengalaman.html` | Garis waktu karier sejak 2016 serta tombol **Cetak Ringkasan CV** (`@media print`) |
| 08 | Pendidikan | `pages/pendidikan.html` | Pendidikan formal, sertifikasi/workshop, pameran & rekognisi |
| 09 | Proses Kerja | `pages/proses.html` | Tab 5 tahapan metodologi kerja (Briefing s.d. Penyerahan) dan FAQ alur kerja |
| 10 | Klien & Kontak | `pages/klien.html` | Daftar mitra demo, formulir ringkasan proyek (validasi frontend), embed Google Maps, tautan kontak |

## Fitur yang Sudah Berfungsi (Frontend)
- Navigasi samping persisten (desktop) & menu laci editorial responsif (tablet/mobile)
- Penanda halaman aktif (`aria-current="page"`)
- Pengalih bahasa `ID / EN` persisten lintas halaman via `localStorage`
- Filter kategori portofolio & penghitung karya
- Tab interaktif (Keahlian, Studi Kasus, Proses Kerja) dengan dukungan tombol panah keyboard
- Slider testimoni interaktif (tombol panah, indikator titik, geser sentuh)
- FAQ Accordion aksesibel (`aria-expanded`)
- Galeri Lightbox layar penuh (navigasi panah, `ESC`, keterangan dwibahasa)
- Validasi formulir kontak di sisi klien (dengan catatan jujur bahwa pengiriman server belum aktif)
- Tombol WhatsApp mengambang dengan pesan awal otomatis sesuai bahasa aktif
- Tombol Kembali ke Atas & animasi scroll (`IntersectionObserver`, menghormati `prefers-reduced-motion`)
- Stylesheet cetak khusus CV pada `pages/pengalaman.html`

## Fitur yang Memerlukan Layanan Eksternal
- **Pengiriman Email Formulir Kontak:** Saat ini frontend-only. Hubungkan ke backend sendiri atau layanan pihak ketiga (seperti Formspree/Web3Forms/Resend) sebelum publikasi produksi.
- **Domain & Hosting Final:** Perbarui URL placeholder `https://bimasantosa.example` di seluruh tag `canonical`, `og:url`, `og:image`, `sitemap.xml`, dan `robots.txt`.

## Cara Menjalankan secara Lokal
1. Ekstrak folder `BIMA_SANTOSA_WEBSITE`.
2. Anda dapat langsung membuka `index.html` di peramban modern, **atau** menjalankan server statis lokal agar seluruh fitur browser bekerja optimal (mis. melalui ekstensi **Live Server** di VS Code, atau menjalankan `python3 -m http.server 8000` di dalam folder proyek lalu membuka `http://localhost:8000`).

## Dokumentasi Lengkap Lainnya
- `README_PANDUAN_PENGGANTIAN.md` — Panduan rinci mengganti identitas, konten, foto, kontak, serta potongan kode HTML asli untuk SEO (Ctrl+F)
- `README_TEKNIS.md` — Peta struktur folder, dependensi, alur kerja CSS/JS/bilingual, dan panduan publikasi
- `KONFIGURASI_DAN_INTEGRASI.md` — Status setiap integrasi dan layanan pihak ketiga
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar periksa akhir sebelum serah terima / go-live
