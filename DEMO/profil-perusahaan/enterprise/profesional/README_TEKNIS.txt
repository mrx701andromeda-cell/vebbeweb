===========================================================================
DOKUMENTASI TEKNIS — ASTRA NUSA ENTERPRISE PROFESSIONAL
===========================================================================

ARSITEKTUR
- Frontend murni HTML5 + CSS3 (design system di assets/css/style.css) +
  Vanilla JavaScript ES6+ tanpa proses build / bundler wajib.
- Tipografi: Cormorant Garamond (Display), Plus Jakarta Sans (Body),
  IBM Plex Mono (Angka & Kode Tabular) melalui Google Fonts.
- Sistem Tema: Variabel CSS :root (Light) dan html.dark (Dark) tersimpan
  di localStorage ('astra_theme').
- Sistem Dwibahasa: Atribut data-i18n-id/en + objek dwibahasa di data.js,
  tersimpan di localStorage ('astra_lang').
- Jalur Relatif:
  * Dari index.html        : assets/... dan pages/...
  * Dari pages/*.html      : ../assets/..., ../index.html, dan nama file langsung
  * Dari admin/*.html      : ../assets/... dan ../index.html

FITUR INTERAKTIF UTAMA
- Megamenu desktop + Drawer mobile + Bar aksi bawah (<= 15% tinggi layar HP)
- Pencarian seluruh website (ikon cari atau shortcut Ctrl/Cmd + K)
- Scroll-drawn growth line SVG berbasis scrollY (menghormati prefers-reduced-motion)
- Timeline sejarah interaktif (profil-sejarah.html)
- Pencari solusi per sektor industri (solusi-industri.html)
- Filter, sort, favorit & perbandingan maks. 3 proyek (portofolio-proyek.html)
- Lightbox galeri & lazy facade untuk maks. 3 video (galeri-perusahaan.html)
- Formulir proposal bertahap + anti-spam honeypot + WhatsApp handoff
- Validasi lamaran CV PDF (maks. 5 MB)
- Unduh Company Profile HTML siap cetak (Print -> Save as PDF)

SEO & PERFORMA
- Meta title & description unik di seluruh 15 halaman
- Heading semantik H1-H3 & breadcrumb
- Canonical URL, Open Graph, Twitter Card & Schema.org JSON-LD
- robots.txt (memblokir /admin/ dan /database/) & sitemap.xml
- Format gambar WebP terkompres (total 6 foto hanya ~718 KB) + lazy loading

KEAMANAN
- Fungsi astraEsc() mencegah XSS pada seluruh konten dinamis
- Tanpa kunci rahasia server di frontend
- Proteksi sesi admin otomatis berakhir dalam 30 menit
- Skema Row Level Security (RLS) siap pakai di database/policies.sql
