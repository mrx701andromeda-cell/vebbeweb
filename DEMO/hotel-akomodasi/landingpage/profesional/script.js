'use strict';
(() => {
  document.documentElement.classList.add('js');
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const config = window.SAGARA_CONFIG || {};
  let lang = 'id';
  let reviewIndex = 0;
  let galleryIndex = 0;
  let galleryItems = [];
  const say = (id, en) => lang === 'id' ? id : en;
  const escapeText = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const reviews = [
    ['Tempat yang membuat kami benar-benar melambat. Pagi yang tenang, ruang yang hangat, dan momen yang ingin kami ulangi.','A place that truly made us slow down. Quiet mornings, welcoming spaces, and moments we would love to relive.','Maya & Aditya','Jakarta, Indonesia'],
    ['Kami menyukai setiap sudutnya. Waktu bersama keluarga terasa lebih bermakna ketika tidak ada yang perlu terburu-buru.','We loved every little corner. Family time felt more meaningful when there was no reason to rush.','Clara & Thomas','Melbourne, Australia'],
    ['Sebuah jeda yang indah. Suasana tropis dan pengalaman bersantai menjadi bagian favorit dari perjalanan kami.','A beautiful pause. The tropical setting and time to unwind were the highlights of our journey.','Nadia','Bandung, Indonesia']
  ];
  const lightbox = $('#lightbox');
  const info = $('#info-dialog');
  function openDialog(dialog) { dialog.showModal(); document.body.classList.add('modal-open'); }
  $$('dialog').forEach(dialog => {
    $('.dialog-close', dialog).addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => document.body.classList.remove('modal-open'));
    dialog.addEventListener('click', event => { if (event.target === dialog) { const box = dialog.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close(); } });
  });
  function renderReview() {
    const r = reviews[reviewIndex];
    $('#testimonial').innerHTML = `<blockquote>${escapeText(r[lang === 'id' ? 0 : 1])}</blockquote><p class="review-author">${escapeText(r[2])}</p><p class="review-origin">${escapeText(r[3])}</p>`;
    $('#review-count').textContent = `0${reviewIndex + 1} / 03`;
  }
  function setLanguage(next) {
    lang = next;
    document.documentElement.lang = lang;
    $$('[data-id][data-en]').forEach(el => { el.innerHTML = el.dataset[lang]; });
    $$('[data-title-id]').forEach(el => { el.title = el.dataset[lang === 'id' ? 'titleId' : 'titleEn']; });
    $$('[data-alt-id]').forEach(el => { el.alt = el.dataset[lang === 'id' ? 'altId' : 'altEn']; });
    $$('[data-aria-id]').forEach(el => { el.setAttribute('aria-label', el.dataset[lang === 'id' ? 'ariaId' : 'ariaEn']); });
    $$('[data-lang]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.lang === lang)));
    document.title = say('Sagara Ubud — Ruang untuk kembali tenang', 'Sagara Ubud — Your space to slow down');
    $('meta[name="description"]').content = say('Temukan ketenangan tropis di Sagara Ubud. Jelajahi kamar, vila, kuliner, dan pengalaman wellness dalam website konsep resort ini.', 'Discover tropical calm at Sagara Ubud. Explore rooms, villas, dining, and wellness in this resort website concept.');
    $('#form-status').textContent = '';
    setDateValidity(); renderReview();
    if (lightbox.open) renderGallery();
    if (info.open) info.close();
    document.body.classList.remove('lang-changing'); requestAnimationFrame(() => document.body.classList.add('lang-changing'));
  }
  $$('[data-lang]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  $('#review-prev').addEventListener('click', () => { reviewIndex = (reviewIndex + 2) % 3; renderReview(); });
  $('#review-next').addEventListener('click', () => { reviewIndex = (reviewIndex + 1) % 3; renderReview(); });
  const menu = $('.menu-toggle');
  function closeMenu() { $('#navigation').classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
  menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); $('#navigation').classList.toggle('open', open); });
  $$('#navigation a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  const mobileQuery = matchMedia('(max-width:960px)'); mobileQuery.addEventListener('change', closeMenu);
  const tabs = $$('[data-room]');
  function activateTab(tab) {
    tabs.forEach(button => { const active = button === tab; button.setAttribute('aria-selected', String(active)); button.tabIndex = active ? 0 : -1; });
    $('#room-panel').setAttribute('aria-labelledby', tab.id);
    $$('[data-room-category]').forEach(card => { card.hidden = tab.dataset.room !== 'all' && card.dataset.roomCategory !== tab.dataset.room; });
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', event => { let next; if (event.key === 'ArrowRight') next = (index + 1) % tabs.length; if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length; if (event.key === 'Home') next = 0; if (event.key === 'End') next = tabs.length - 1; if (next !== undefined) { event.preventDefault(); tabs[next].focus(); activateTab(tabs[next]); } });
  });
  $$('[data-filter]').forEach(button => button.addEventListener('click', () => {
    $$('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    $$('[data-gallery]').forEach(photo => { photo.hidden = button.dataset.filter !== 'all' && photo.dataset.category !== button.dataset.filter; });
  }));
  function renderGallery() {
    const item = galleryItems[galleryIndex]; const image = $('img', item);
    $('#lightbox-image').src = image.src; $('#lightbox-image').alt = image.alt;
    $('#lightbox-caption').textContent = image.alt; $('#lightbox-count').textContent = `${galleryIndex + 1} / ${galleryItems.length}`;
  }
  $$('[data-gallery]').forEach(item => item.addEventListener('click', () => { galleryItems = $$('[data-gallery]').filter(photo => !photo.hidden); galleryIndex = galleryItems.indexOf(item); renderGallery(); openDialog(lightbox); }));
  function advanceGallery(direction) { galleryIndex = (galleryIndex + direction + galleryItems.length) % galleryItems.length; renderGallery(); }
  $('#gallery-prev').addEventListener('click', () => advanceGallery(-1)); $('#gallery-next').addEventListener('click', () => advanceGallery(1));
  lightbox.addEventListener('keydown', event => { if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); advanceGallery(event.key === 'ArrowRight' ? 1 : -1); } });
  const details = { suite: ['Garden Suite','45 m² · 2 tamu · King bed','45 m² · 2 guests · King bed','Ruang istirahat dengan pemandangan taman, kamar mandi pribadi, dan area duduk. Fasilitas merupakan bagian dari konsep desain.','A garden-view retreat with a private bathroom and a sitting area. Amenities are part of the design concept.'], villa: ['Pool Villa','90 m² · 2 tamu · Kolam pribadi','90 m² · 2 guests · Private pool','Privasi dalam ruang yang lapang dengan konsep kolam pribadi dan teras. Konfirmasi fasilitas serta ketersediaan kepada hotel.','An airy private space with a personal pool and terrace concept. Confirm amenities and availability with the hotel.'], room: ['Family Retreat','70 m² · 4 tamu · 2 kamar tidur','70 m² · 4 guests · 2 bedrooms','Pilihan konsep akomodasi keluarga dengan dua kamar tidur dan area berkumpul. Konfirmasi konfigurasi kamar sebelum memesan.','A family accommodation concept with two bedrooms and a shared living area. Confirm room arrangements before booking.'] };
  $$('[data-detail]').forEach(button => button.addEventListener('click', () => { const key = button.dataset.detail; const d = details[key]; $('#info-content').innerHTML = `<img src="assets/images/${key}.webp" alt="${d[0]}" width="1200" height="800"><h2>${d[0]}</h2><p>${say(d[1],d[2])}</p><p>${say(d[3],d[4])}</p><a class="button" href="#contact" id="detail-reserve">${say('Tanyakan kamar ini ↗','Enquire about this room ↗')}</a>`; $('#detail-reserve').addEventListener('click', () => { $('#room-choice').value = d[0]; info.close(); }); openDialog(info); }));
  const today = new Date(); const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0,10);
  $('#arrival').min = localDate; $('#departure').min = localDate;
  function setDateValidity() {
    const arrival = $('#arrival'); const departure = $('#departure');
    departure.setCustomValidity(''); arrival.setCustomValidity('');
    if (arrival.value && arrival.value < localDate) arrival.setCustomValidity(say('Pilih tanggal hari ini atau setelahnya.','Choose today or a later date.'));
    if (arrival.value) { const date = new Date(arrival.value + 'T12:00:00'); date.setDate(date.getDate() + 1); departure.min = `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`; }
    if (arrival.value && departure.value && departure.value <= arrival.value) departure.setCustomValidity(say('Check-out harus setelah check-in.','Check-out must be after check-in.'));
  }
  $('#arrival').addEventListener('input', setDateValidity); $('#departure').addEventListener('input', setDateValidity);
  function demoContact(message) {
    $('#info-content').innerHTML = `<h2>${say('Contoh reservasi','Sample reservation')}</h2><p>${say('Nomor contoh: +62 812-0000-0000. Nomor ini tidak digunakan untuk mengirim pesan. Ganti dengan kontak hotel resmi untuk mengaktifkan WhatsApp.','Sample number: +62 812-0000-0000. No message will be sent to this number. Replace it with the official hotel contact to enable WhatsApp.')}</p>${message ? `<p>${say('Draf pesan Anda (belum dikirim):','Your message draft (not sent):')}</p><textarea readonly aria-label="${say('Draf reservasi','Reservation draft')}">${escapeText(message)}</textarea>` : ''}`;
    openDialog(info);
  }
  function contact(message) {
    const number = String(config.whatsapp || '').replace(/\D/g,'');
    if (config.demoMode !== false || !/^[1-9]\d{7,14}$/.test(number)) { demoContact(message); return; }
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message || say('Halo, saya ingin informasi menginap di Sagara Ubud.','Hello, I would like information about staying at Sagara Ubud.'))}`, '_blank', 'noopener,noreferrer');
  }
  $('#floating-wa').addEventListener('click', () => contact(''));
  $('#reservation-form').addEventListener('submit', event => {
    event.preventDefault(); setDateValidity(); const form = event.currentTarget;
    $('#name').setCustomValidity($('#name').value.trim().length < 2 ? say('Masukkan nama minimal dua karakter.','Enter a name of at least two characters.') : '');
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const labels = lang === 'id' ? ['Permintaan reservasi Sagara Ubud','Nama','Email','Check-in','Check-out','Tamu','Akomodasi','Pesan'] : ['Sagara Ubud reservation enquiry','Name','Email','Check-in','Check-out','Guests','Accommodation','Message'];
    const message = labels[0] + '\n' + ['name','email','arrival','departure','guests','room','message'].map((key,i) => `${labels[i+1]}: ${String(data.get(key) || '').trim()}`).join('\n');
    contact(message); $('#form-status').textContent = say('Draf disiapkan. Permintaan belum dikirim dan belum merupakan konfirmasi reservasi.','Draft prepared. The request has not been sent and is not a booking confirmation.');
  });
  $('#name').addEventListener('input', () => $('#name').setCustomValidity(''));
  $('#privacy').addEventListener('click', () => { $('#info-content').innerHTML = `<h2>${say('Privasi Anda','Your privacy')}</h2><p>${say('Website statis ini tidak menyimpan formulir, tidak menggunakan pelacakan, dan tidak memproses pembayaran. Dalam mode contoh, data hanya ditampilkan sebagai draf di perangkat Anda.','This static website does not store forms, use tracking, or process payments. In sample mode, data is only displayed as a draft on your device.')}</p><p>${say('Ketika kontak resmi diaktifkan, informasi yang Anda isi disiapkan untuk WhatsApp. Anda tetap harus mengirim pesan sendiri; penggunaan WhatsApp tunduk pada kebijakan privasinya. Tautan Google Maps dan media sosial membuka layanan pihak ketiga.','When an official contact is enabled, your information is prepared for WhatsApp. You must send the message yourself; WhatsApp use is subject to its privacy policy. Google Maps and social links open third-party services.')}</p>`; openDialog(info); });
  [['instagram','Instagram'],['facebook','Facebook']].forEach(([key,label]) => { try { const url = new URL(config[key]); if (url.protocol !== 'https:') return; const a = document.createElement('a'); a.href = url.href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = label + ' ↗'; $('#social-links').append(a); } catch { /* Optional link not configured. */ } });
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email || '')) { const a=document.createElement('a'); a.href='mailto:'+config.email; a.textContent=config.email; $('#social-links').append(a); }
  if (config.siteUrl) { try { const site = new URL(config.siteUrl); if (site.protocol === 'https:') { const link = document.createElement('link'); link.rel='canonical'; link.href=site.href; document.head.append(link); $('meta[property="og:image"]').content = new URL('assets/images/hero.webp', site.href.replace(/\/?$/,'/')).href; const script=document.createElement('script'); script.type='application/ld+json'; script.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Hotel',name:'Sagara Ubud',url:site.href,description:'Boutique resort website concept',image:new URL('assets/images/hero.webp',site.href.replace(/\/?$/,'/')).href}); document.head.append(script); } } catch { /* Await a valid public URL. */ } }
  if ('IntersectionObserver' in window) { const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold:.07 }); $$('.reveal').forEach(el => observer.observe(el)); } else $$('.reveal').forEach(el => el.classList.add('visible'));
  const updateScroll = () => $('.back-top').classList.toggle('visible', window.scrollY > 650); window.addEventListener('scroll', updateScroll, {passive:true}); updateScroll();
  setLanguage('id');
})();
