/* ==========================================================================
   SUKHA HOUSE — BILINGUAL DATA & PURE HELPERS (D084)
   Exact 10 local photo files, 6 treatments, 4 facility entries, pure utils.
   ========================================================================== */
(function (root) {
  'use strict';

  var CONFIG = {
    brand: 'Sukha House',
    whatsappNumber: '6281200000840', // Demo placeholder
    whatsappDisplay: '+62 812-0000-0840',
    email: 'halo@sukhahouse.demo',
    instagram: '@sukhahouse.spa',
    addressId: 'Jl. Dharmawangsa Dalam No. 14, Jakarta Selatan (Data Demo)',
    addressEn: '14 Dharmawangsa Dalam St, South Jakarta (Demo Data)',
    mapsUrl: 'https://maps.google.com/?q=Dharmawangsa+Jakarta+Selatan',
    storageLangKey: 'sukha_house_lang',
  };

  // Exact 10 local photos in assets/images/
  var PHOTOS = [
    {
      id: 'hero-sanctuary',
      file: 'assets/images/01-hero-sanctuary.jpg',
      alt: {
        id: 'Koridor masuk Sukha House dengan dinding plester krem, lampu kuningan, bangku kayu gelap, dan bunga kamboja',
        en: 'Entrance corridor of Sukha House with warm ivory plaster walls, brass sconce, dark timber bench, and frangipani',
      },
      caption: {
        id: 'Foyer Sanctuary — Cahaya pagi dan ketenangan pertama',
        en: 'Sanctuary Foyer — Soft morning light and first calm',
      },
    },
    {
      id: 'treatment-room',
      file: 'assets/images/02-ruang-treatment.jpg',
      alt: {
        id: 'Ruang pijat privat berlinens krem hangat, baki kuningan dengan botol minyak esensial amber, dan kisi kayu gelap',
        en: 'Private massage suite dressed in warm ivory linen with brass oil tray and dark timber shutters',
      },
      caption: {
        id: 'Ruang Pijat Privat — Linen katun alami dan cahaya lembut',
        en: 'Private Treatment Suite — Natural linen and filtered daylight',
      },
    },
    {
      id: 'botanical-ritual',
      file: 'assets/images/03-ritual-botani.jpg',
      alt: {
        id: 'Racikan lulur rempah dalam cobek batu, minyak esensial amber, bunga melati, dan batu basal hangat di atas travertine',
        en: 'Herbal scrub blend in stoneware mortar, amber essential oils, jasmine buds, and basalt stones on travertine',
      },
      caption: {
        id: 'Racikan Rempah — Lulur segar disiapkan sebelum sesi',
        en: 'Botanical Craft — Freshly blended herbal scrub before each ritual',
      },
    },
    {
      id: 'soaking-bath',
      file: 'assets/images/04-kolam-rendam.jpg',
      alt: {
        id: 'Bak rendam batu terazzo krem dengan kelopak kamboja, keran kuningan, dan dinding kayu gelap di bawah skylight',
        en: 'Carved ivory terrazzo soaking tub with frangipani blossoms, brass wall spout, and skylight',
      },
      caption: {
        id: 'Kolam Rendam Privat — Terazzo hangat & taburan kamboja',
        en: 'Private Soaking Bath — Warm terrazzo and floating frangipani',
      },
    },
    {
      id: 'tea-lounge',
      file: 'assets/images/05-lounge-teh.jpg',
      alt: {
        id: 'Teko keramik hitam dan dua cangkir teh herbal di atas nampan kuningan samping kursi rotan linen krem',
        en: 'Matte black ceramic teapot and two herbal tea cups on a brass tray beside a rattan linen seat',
      },
      caption: {
        id: 'Lounge Teh Herbal — Ruang istirahat pascaperawatan',
        en: 'Herbal Tea Lounge — Quiet post-treatment recovery corner',
      },
    },
    {
      id: 'sauna-shower',
      file: 'assets/images/06-sauna-shower.jpg',
      alt: {
        id: 'Sauna kayu hangat dan pancuran hujan kuningan berdinding travertine dengan handuk katun terlipat',
        en: 'Warm slatted wood sauna bench beside a travertine rain shower with aged brass fixtures',
      },
      caption: {
        id: 'Sauna & Rain Shower — Transisi hangat sebelum pijat',
        en: 'Sauna & Rain Shower — Warming prelude before massage',
      },
    },
    {
      id: 'detail-oil',
      file: 'assets/images/07-detail-minyak-herbal.jpg',
      alt: {
        id: 'Detail botol minyak esensial amber dan dupa keramik di atas baki kuningan samping tempat tidur linen',
        en: 'Close-up of amber dropper bottles and ceramic incense dish on brass tray beside linen bed',
      },
      caption: {
        id: 'Detail Minyak — Aroma pilihan sesuai kondisi tubuh',
        en: 'Essential Oil Detail — Blend matched to guest preference',
      },
    },
    {
      id: 'detail-mortar',
      file: 'assets/images/08-detail-rempah-batu.jpg',
      alt: {
        id: 'Detail dekat cobek batu berisi rempah bunga kering bersama batu basal gelap dan minyak amber',
        en: 'Close-up of stoneware mortar filled with dried botanicals, basalt stones, and amber oil bottles',
      },
      caption: {
        id: 'Tekstur Rempah — Bunga kering & batu basal hangat',
        en: 'Herbal Texture — Dried florals and smooth basalt stones',
      },
    },
    {
      id: 'detail-tea',
      file: 'assets/images/09-detail-teko-kuningan.jpg',
      alt: {
        id: 'Detail dekat teko hitam bertangkai bambu dan dua cangkir teh hangat di atas nampan kuningan',
        en: 'Close-up of matte black bamboo-handle teapot and two stoneware cups on aged brass tray',
      },
      caption: {
        id: 'Seduhan Jahe & Pandan — Disajikan hangat usai ritual',
        en: 'Ginger & Pandan Infusion — Served warm after every session',
      },
    },
    {
      id: 'detail-sauna',
      file: 'assets/images/10-detail-brass-sauna.jpg',
      alt: {
        id: 'Detail ember kayu gelap, gayung kuningan, dan tumpukan handuk wafel katun krem di bangku sauna',
        en: 'Close-up of dark wooden bucket, brass ladle, and folded cream waffle towels on sauna bench',
      },
      caption: {
        id: 'Perlengkapan Sauna — Handuk wafel & gayung kuningan',
        en: 'Sauna Amenities — Waffle towels and hammered brass ladle',
      },
    },
  ];

  var TREATMENTS = [
    {
      slug: 'sukhapijat-signatures',
      category: 'massage',
      code: '01',
      durationMin: 90,
      priceId: 'Rp 480.000',
      priceNote: { id: 'Harga Demo', en: 'Demo Rate' },
      image: 'assets/images/02-ruang-treatment.jpg',
      title: { id: 'Sukha Signature Massage', en: 'Sukha Signature Massage' },
      categoryLabel: { id: 'Massage', en: 'Massage' },
      summary: {
        id: 'Pijat seluruh tubuh berirama lambat menggunakan minyak hangat melati dan cendana untuk meredakan ketegangan bahu serta punggung.',
        en: 'Slow, rhythmic full-body massage using warmed jasmine and sandalwood oil to release shoulder and back tension.',
      },
      benefits: {
        id: ['Membantu merilekskan otot tegang di bahu dan leher', 'Mendukung kualitas istirahat dan ketenangan napas', 'Tekanan pijat disesuaikan lembut hingga sedang'],
        en: ['Eases tightness across shoulders, neck, and lower back', 'Encourages calmer breathing and deeper rest', 'Pressure tailored from gentle to medium'],
      },
      bodyArea: { id: 'Seluruh tubuh, punggung, bahu & kepala', en: 'Full body, back, shoulders & scalp' },
      steps: {
        id: ['Sambutan handuk hangat & pemilihan aroma minyak', 'Perendaman kaki air garam dan serai', 'Pijat seluruh tubuh dengan tekanan terukur', 'Kompres hangat di area bahu & teh jahe pandan'],
        en: ['Warm towel welcome and oil aroma pairing', 'Lemongrass and sea-salt foot soak', 'Full-body slow rhythmic oil massage', 'Warm shoulder compress and ginger-pandan tea'],
      },
      note: {
        id: 'Mohon beri tahu terapis bila Anda sedang hamil atau memiliki sensitivitas terhadap minyak aromaterapi tertentu. (Data demo layanan).',
        en: 'Please inform your therapist if you are pregnant or sensitive to essential oils. (Illustrative demo service).',
      },
    },
    {
      slug: 'warm-basalt-stone',
      category: 'massage',
      code: '02',
      durationMin: 120,
      priceId: 'Rp 620.000',
      priceNote: { id: 'Harga Demo', en: 'Demo Rate' },
      image: 'assets/images/08-detail-rempah-batu.jpg',
      title: { id: 'Warm Basalt Stone Therapy', en: 'Warm Basalt Stone Therapy' },
      categoryLabel: { id: 'Massage', en: 'Massage' },
      summary: {
        id: 'Perpaduan pijat minyak hangat dan penempatan batu basal sungai halus di sepanjang punggung untuk kehangatan mendalam.',
        en: 'A soothing pairing of warm oil massage and smooth heated basalt stones along the spine for deep warmth.',
      },
      benefits: {
        id: ['Kehangatan batu membantu otot cepat melunak', 'Ideal setelah perjalanan jauh atau jadwal padat', 'Memberi rasa rileks yang menyeluruh'],
        en: ['Radiant stone warmth helps stiff muscles soften faster', 'Ideal after long travel or demanding weeks', 'Leaves a grounded, deeply rested feeling'],
      },
      bodyArea: { id: 'Punggung, kaki, lengan & telapak tangan', en: 'Back, legs, arms & palms' },
      steps: {
        id: ['Konsultasi singkat suhu batu & area fokus', 'Pijat pemanasan dengan minyak wijen ringan', 'Terapi usapan batu basal hangat terukur', 'Istirahat tenang di lounge dengan seduhan herbal'],
        en: ['Quick consultation on stone warmth and focus zones', 'Warm-up strokes with light sesame oil', 'Guided gliding basalt stone therapy', 'Quiet recovery in the herbal tea lounge'],
      },
      note: {
        id: 'Tidak disarankan bagi tamu dengan luka terbuka atau kondisi kulit sensitif panas. (Data demo layanan).',
        en: 'Not recommended for sensitive skin conditions or open cuts. (Illustrative demo service).',
      },
    },
    {
      slug: 'lulur-rempah-keraton',
      category: 'body',
      code: '03',
      durationMin: 90,
      priceId: 'Rp 510.000',
      priceNote: { id: 'Harga Demo', en: 'Demo Rate' },
      image: 'assets/images/03-ritual-botani.jpg',
      title: { id: 'Lulur Rempah & Rendam', en: 'Botanical Scrub & Soak' },
      categoryLabel: { id: 'Body Treatment', en: 'Body Treatment' },
      summary: {
        id: 'Lulur halus beras ketan, temugiring, dan kelopak bunga kering dilanjutkan mandi rendam terazzo hangat bertabur kamboja.',
        en: 'Fine rice, herbal root, and dried floral polish followed by a warm terrazzo soaking bath dotted with frangipani.',
      },
      benefits: {
        id: ['Mengangkat sel kulit kusam secara lembut', 'Menjaga kelembutan kulit tanpa pewangi tajam', 'Dilengkapi sesi rendam bunga 20 menit'],
        en: ['Gently buffs away dull surface skin', 'Leaves skin soft without harsh synthetic fragrance', 'Includes a 20-minute private floral soak'],
      },
      bodyArea: { id: 'Seluruh tubuh (kecuali wajah)', en: 'Full body (excluding face)' },
      steps: {
        id: ['Pijat relaksasi singkat untuk melancarkan persiapan', 'Pengolesan lulur rempah racikan segar', 'Bilas hangat & rendam 20 menit di bak terazzo', 'Losion ringan aroma kenanga'],
        en: ['Brief relaxation strokes to warm the skin', 'Freshly ground botanical scrub application', 'Warm rinse & 20-minute terrazzo bath soak', 'Light ylang-ylang moisturizing veil'],
      },
      note: {
        id: 'Racikan lulur disiapkan per sesi tanpa bahan pengawet. (Data demo layanan).',
        en: 'Scrub blends are prepared per appointment with no harsh preservatives. (Illustrative demo service).',
      },
    },
    {
      slug: 'quiet-botanical-facial',
      category: 'facial',
      code: '04',
      durationMin: 75,
      priceId: 'Rp 440.000',
      priceNote: { id: 'Harga Demo', en: 'Demo Rate' },
      image: 'assets/images/07-detail-minyak-herbal.jpg',
      title: { id: 'Quiet Botanical Facial', en: 'Quiet Botanical Facial' },
      categoryLabel: { id: 'Facial', en: 'Facial' },
      summary: {
        id: 'Perawatan wajah menenangkan dengan pembersihan lembut, pijat limfatik wajah, masker tanah liat krem, dan kompres aromatik.',
        en: 'A calming facial featuring gentle cleansing, slow lymphatic facial massage, ivory clay mask, and aromatic towels.',
      },
      benefits: {
        id: ['Memberi tampilan kulit segar dan terhidrasi', 'Pijat ringan membantu mengendurkan rahang & dahi', 'Cocok untuk kulit lelah akibat ruang ber-AC'],
        en: ['Refreshes and hydrates dry or fatigued skin', 'Slow massage eases tension in the jaw and brow', 'Suited for skin exposed to air-conditioned rooms'],
      },
      bodyArea: { id: 'Wajah, leher & bahu atas', en: 'Face, neck & upper shoulders' },
      steps: {
        id: ['Pembersihan ganda & uap handuk hangat', 'Pijat wajah limfatik berdurasi lembut', 'Masker botani krem dan perawatan bahu atas', 'Pelembap akhir & teh hangat di lounge'],
        en: ['Gentle double cleanse and warm towel steam', 'Slow lymphatic facial sculpting strokes', 'Creamy botanical mask with upper shoulder care', 'Finishing hydration balm and warm lounge tea'],
      },
      note: {
        id: 'Fokus pada relaksasi dan perawatan permukaan kulit, bukan tindakan medis/dermatologi. (Data demo layanan).',
        en: 'Focused on surface care and relaxation, not medical dermatology. (Illustrative demo service).',
      },
    },
    {
      slug: 'kamboja-soak-ritual',
      category: 'ritual',
      code: '05',
      durationMin: 150,
      priceId: 'Rp 790.000',
      priceNote: { id: 'Harga Demo', en: 'Demo Rate' },
      image: 'assets/images/04-kolam-rendam.jpg',
      title: { id: 'Kamboja Soak Ritual', en: 'Frangipani Soak Ritual' },
      categoryLabel: { id: 'Ritual', en: 'Ritual' },
      summary: {
        id: 'Rangkaian lengkap 2,5 jam: sauna hangat, pijat seluruh tubuh, lulur rempah, serta berendam tenang di bak batu terazzo.',
        en: 'A unhurried 2.5-hour journey blending cedar sauna, full-body massage, herbal scrub, and private terrazzo soaking bath.',
      },
      benefits: {
        id: ['Ruang privat lengkap dengan shower & bak rendam', 'Transisi suhu tubuh teratur dari sauna ke pijat', 'Termasuk sajian teh jahe dan camilan ringan'],
        en: ['Private suite including rain shower and soaking tub', 'Gentle thermal transition from sauna to massage', 'Includes warm ginger infusion and light bites'],
      },
      bodyArea: { id: 'Seluruh tubuh dari kepala hingga kaki', en: 'Head-to-toe full ritual' },
      steps: {
        id: ['Sesi sauna kering hangat 15 menit', 'Sukha Signature Massage 60 menit', 'Lulur rempah & rendam bunga kamboja 30 menit', 'Penutup tenang di lounge teh herbal'],
        en: ['15-minute warming cedar sauna session', '60-minute Sukha Signature Massage', 'Botanical scrub & 30-minute frangipani bath', 'Unhurried close in the herbal tea lounge'],
      },
      note: {
        id: 'Disarankan hadir 15 menit lebih awal agar menikmati persiapan tanpa terburu-buru. (Data demo layanan).',
        en: 'Guests are invited to arrive 15 minutes early to settle in without rushing. (Illustrative demo service).',
      },
    },
    {
      slug: 'sauna-herbal-pause',
      category: 'ritual',
      code: '06',
      durationMin: 60,
      priceId: 'Rp 290.000',
      priceNote: { id: 'Harga Demo', en: 'Demo Rate' },
      image: 'assets/images/06-sauna-shower.jpg',
      title: { id: 'Sauna & Herbal Pause', en: 'Sauna & Herbal Pause' },
      categoryLabel: { id: 'Ritual', en: 'Ritual' },
      summary: {
        id: 'Sesi singkat sauna kayu hangat, pancuran hujan kuningan, serta jeda minum teh herbal bagi tamu yang membutuhkan istirahat cepat.',
        en: 'A restorative pause combining dry wood sauna, aged brass rain shower, and herbal tea for busy mid-week resets.',
      },
      benefits: {
        id: ['Waktu fleksibel 60 menit untuk jeda sore', 'Amenities handuk wafel dan sabun botani tersedia', 'Ideal sebelum atau sesudah pertemuan panjang'],
        en: ['Flexible 60-minute reset for busy afternoons', 'Waffle towels and botanical bath amenities included', 'Ideal before or after long workdays'],
      },
      bodyArea: { id: 'Relaksasi suhu seluruh tubuh', en: 'Whole-body thermal relaxation' },
      steps: {
        id: ['Pemanasan ringan sauna 15–20 menit', 'Bilas sejuk di pancuran hujan kuningan', 'Istirahat hangat & teh pandan di lounge'],
        en: ['15–20 minutes gentle dry sauna warmth', 'Refreshing rinse beneath the brass rain shower', 'Quiet pandan tea break in the lounge'],
      },
      note: {
        id: 'Tetap jaga kecukupan air minum sebelum dan sesudah sesi sauna. (Data demo layanan).',
        en: 'Please stay hydrated before and after your sauna session. (Illustrative demo service).',
      },
    },
  ];

  // Pure helper functions
  function filterTreatments(list, category) {
    if (!Array.isArray(list)) return [];
    if (!category || category === 'all') return list.slice();
    return list.filter(function (t) { return t.category === category; });
  }

  function findTreatmentBySlug(list, slug) {
    if (!Array.isArray(list) || !list.length) return null;
    if (!slug) return list[0];
    return list.find(function (t) { return t.slug === slug; }) || list[0];
  }

  function buildWhatsAppUrl(message) {
    var digits = CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
    return 'https://wa.me/' + digits + '?text=' + encodeURIComponent(message || '');
  }

  function normalizeLang(lang) {
    return lang === 'en' ? 'en' : 'id';
  }

  var api = {
    CONFIG: CONFIG,
    PHOTOS: PHOTOS,
    TREATMENTS: TREATMENTS,
    filterTreatments: filterTreatments,
    findTreatmentBySlug: findTreatmentBySlug,
    buildWhatsAppUrl: buildWhatsAppUrl,
    normalizeLang: normalizeLang,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.SUKHA_DATA = api;
})(typeof window !== 'undefined' ? window : globalThis);
