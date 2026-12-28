/**
 * Sela Wellness — Konfigurasi Aplikasi & Integrasi
 * MODE default: 'DEMO' (berjalan lokal di browser menggunakan localStorage).
 * Untuk produksi dengan Supabase, salin ke config.js dan isi kredensial anon publik.
 * JANGAN PERNAH meletakkan service_role key atau secret privat di frontend statis.
 */
window.SELA_CONFIG = {
  APP_NAME: 'Sela Wellness',
  APP_TAGLINE_ID: 'Ruang jeda untuk tubuh yang kembali ringan.',
  APP_TAGLINE_EN: 'A quiet sanctuary where the body remembers stillness.',
  MODE: 'DEMO', // 'DEMO' | 'SUPABASE'
  STORAGE_KEY: 'sela_wellness_cms_v1',
  SESSION_KEY: 'sela_wellness_admin_session_v1',
  SESSION_MINUTES: 30,
  MAX_PHOTOS: 30,
  MAX_VIDEOS: 3,
  MAX_COMPARE: 3,
  DEFAULT_LANG: 'id',
  DEFAULT_THEME: 'light',
  SITE_URL: 'https://contoh-selawellness.id',
  WA_MAIN: '6281200001201',
  WA_SECONDARY: '6281200001202',
  EMAIL: 'halo@contoh-selawellness.id',
  SUPABASE_URL: '',
  SUPABASE_ANON_KEY: '',
  ANALYTICS_GA4_ID: '',
  TURNSTILE_SITE_KEY: '',
  MAP_LOCATIONS: [
    {
      id: 'ubud',
      label: 'Sela Wellness Ubud (Utama)',
      address: 'Jl. Campuhan Raya No. 18, Sayan, Ubud, Gianyar, Bali 80571',
      hours: 'Setiap hari · 09.00 – 21.00 WITA',
      phone: '+62 361 000 1201',
      wa: '6281200001201',
      embed: 'https://www.openstreetmap.org/export/embed.html?bbox=115.2380%2C-8.5140%2C115.2650%2C-8.4940&layer=mapnik&marker=-8.5045%2C115.2520'
    },
    {
      id: 'canggu',
      label: 'Sela Wellness Kemang, Jakarta',
      address: 'Jl. Kemang Timur Dalam No. 42, Jakarta Selatan 12730',
      hours: 'Setiap hari · 10.00 – 22.00 WIB',
      phone: '+62 21 000 1202',
      wa: '6281200001202',
      embed: 'https://www.openstreetmap.org/export/embed.html?bbox=106.8090%2C-6.2800%2C106.8350%2C-6.2560&layer=mapnik&marker=-6.2680%2C106.8215'
    }
  ]
};
