/**
 * RUMAH EMBUN — Konfigurasi Integrasi (Contoh / Placeholder Aman)
 * JANGAN menaruh kunci rahasia (service_role_key) di frontend.
 * Ganti nilai placeholder ini saat menghubungkan ke proyek Supabase produksi.
 * Lihat KONFIGURASI_DAN_INTEGRASI.txt untuk panduan lengkap.
 */
window.RUMAH_EMBUN_CONFIG = {
  mode: 'demo', // 'demo' | 'supabase'
  supabase: {
    url: 'https://NAMA-PROYEK.supabase.co',
    anonKey: 'ISI_DENGAN_SUPABASE_ANON_KEY_PUBLIK'
  },
  siteUrl: 'https://domain-villa-anda.com',
  whatsappPrimary: '6281234567890',
  analytics: {
    ga4MeasurementId: '', // Contoh: 'G-XXXXXXXXXX'
    googleSiteVerification: '',
    metaPixelId: ''
  }
};
