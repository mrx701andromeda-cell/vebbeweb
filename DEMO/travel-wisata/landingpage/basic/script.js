const translations = {
  id: {
    navHome:"Beranda",navAbout:"Tentang",navPackages:"Paket Wisata",navGallery:"Galeri",navContact:"Kontak",navExplore:"Jelajahi",
    heroEyebrow:"PERJALANAN DIMULAI DI SINI",heroTitle:'Temukan cerita<br><em>di setiap perjalanan.</em>',heroDesc:"Jelajahi pesona Indonesia dengan perjalanan yang dirancang untuk menjadi kenangan tak terlupakan.",heroButton:'Lihat Paket Wisata <span>↗</span>',heroSecondary:'Kenali JejakNusa <span>↓</span>',heroNote:"Temukan tempat baru, bawa pulang cerita.",heroLocation:"BALI, INDONESIA & SEKITARNYA",
    aboutLabel:"TENTANG KAMI",aboutTitle:'Bukan sekadar pergi.<br><span>Ini tentang merasakan.</span>',aboutDesc:"JejakNusa Trip mengajakmu mengenal Indonesia lebih dekat. Dari garis pantai yang menenangkan hingga lanskap alam yang memukau, kami membantu merancang perjalanan yang terasa personal, nyaman, dan penuh cerita.",aboutLink:'Rencanakan perjalanan <span>↗</span>',statOne:"Destinasi pilihan",statTwo:"Cerita autentik",
    packageLabel:"PILIH PETUALANGAN",packageTitle:'Perjalanan yang<br><span>menunggumu.</span>',packageDesc:"Tiga cara untuk menikmati keindahan Nusantara. Pilih suasana yang paling sesuai dengan ceritamu.",tagNature:"ALAM & BUDAYA",tagIsland:"PULAU & LAUT",tagAdventure:"PETUALANGAN",durationOne:"3 HARI 2 MALAM",durationTwo:"2 HARI 1 MALAM",durationThree:"4 HARI 3 MALAM",packageOne:"Ubud Escape",packageOneDesc:"Rasakan sisi tenang Bali melalui sawah hijau, seni lokal, dan suasana desa yang hangat.",packageTwo:"Nusa Island",packageTwoDesc:"Jelajahi pantai bertebing, air laut jernih, dan panorama pulau yang memanjakan mata.",packageThree:"Komodo Journey",packageThreeDesc:"Temukan lanskap savana, pulau eksotis, dan pengalaman bahari di Nusa Tenggara.",from:"Mulai dari",popular:"FAVORIT",details:'Tanya paket <span>↗</span>',priceNote:"*Harga merupakan contoh estimasi per orang dan dapat disesuaikan dengan tanggal serta kebutuhan perjalanan.",
    quote:"Tempat boleh menjadi tujuan, tetapi pengalamanlah yang akan selalu kita bawa pulang.",galleryLabel:"POTRET PERJALANAN",galleryTitle:'Sekilas keindahan<br><span>Nusantara.</span>',galleryDesc:"Setiap sudut punya kisah. Ini beberapa pemandangan yang bisa menjadi awal petualanganmu.",captionOne:"Warna laut yang memanggil",captionTwo:"Tenangnya alam Bali",captionThree:"Menepi ke pulau kecil",
    reviewLabel:"CERITA PELANGGAN",reviewText:"“Perjalanannya terasa santai dan tertata. Kami bisa menikmati setiap tempat tanpa terburu-buru. Pengalaman yang ingin kami ulang lagi.”",reviewMeta:"Wisatawan • Jakarta",
    ctaEyebrow:"LANGKAH PERTAMA MENUJU CERITA BARU",ctaTitle:'Sudah siap<br><em>menjelajah?</em>',ctaDesc:"Ceritakan perjalanan impianmu. Kami siap membantu menemukan rute dan pengalaman yang tepat.",ctaButton:'Konsultasi via WhatsApp <span>↗</span>',footerText:"Temukan tempat baru, bawa pulang cerita.",footerAbout:"Tentang",footerPackages:"Paket Wisata",footerContact:"Kontak",rights:"Seluruh hak cipta dilindungi."
  },
  en: {
    navHome:"Home",navAbout:"About",navPackages:"Our Trips",navGallery:"Gallery",navContact:"Contact",navExplore:"Explore",
    heroEyebrow:"YOUR JOURNEY STARTS HERE",heroTitle:'Find a story<br><em>in every journey.</em>',heroDesc:"Discover the beauty of Indonesia through thoughtfully crafted journeys made to become lasting memories.",heroButton:'Explore Our Trips <span>↗</span>',heroSecondary:'Meet JejakNusa <span>↓</span>',heroNote:"Find new places, bring home stories.",heroLocation:"BALI, INDONESIA & BEYOND",
    aboutLabel:"WHO WE ARE",aboutTitle:'It is more than going.<br><span>It is about feeling.</span>',aboutDesc:"JejakNusa Trip invites you to experience Indonesia more closely. From calming coastlines to breathtaking natural landscapes, we help shape journeys that feel personal, comfortable, and full of stories.",aboutLink:'Plan your journey <span>↗</span>',statOne:"Curated destinations",statTwo:"Authentic stories",
    packageLabel:"CHOOSE YOUR ADVENTURE",packageTitle:'Journeys that<br><span>are waiting for you.</span>',packageDesc:"Three ways to enjoy the beauty of the archipelago. Choose the atmosphere that feels right for your story.",tagNature:"NATURE & CULTURE",tagIsland:"ISLAND & SEA",tagAdventure:"ADVENTURE",durationOne:"3 DAYS 2 NIGHTS",durationTwo:"2 DAYS 1 NIGHT",durationThree:"4 DAYS 3 NIGHTS",packageOne:"Ubud Escape",packageOneDesc:"Experience Bali's quieter side through green rice terraces, local art, and warm village life.",packageTwo:"Nusa Island",packageTwoDesc:"Explore dramatic coastal cliffs, clear blue waters, and breathtaking island views.",packageThree:"Komodo Journey",packageThreeDesc:"Discover savanna landscapes, exotic islands, and unforgettable ocean experiences in East Nusa Tenggara.",from:"Starting from",popular:"POPULAR",details:'Ask about this trip <span>↗</span>',priceNote:"*Prices are sample estimates per person and may vary depending on travel dates and requirements.",
    quote:"A place may be the destination, but experiences are what we always bring home.",galleryLabel:"JOURNEY MOMENTS",galleryTitle:'A glimpse of the<br><span>archipelago.</span>',galleryDesc:"Every corner has a story. Here are a few views that could be the beginning of your adventure.",captionOne:"The ocean is calling",captionTwo:"Bali's peaceful nature",captionThree:"A quiet island escape",
    reviewLabel:"GUEST STORIES",reviewText:"“The trip felt relaxed and well organised. We enjoyed every place without feeling rushed. It is an experience we would love to repeat.”",reviewMeta:"Travellers • Jakarta",
    ctaEyebrow:"THE FIRST STEP TOWARD A NEW STORY",ctaTitle:'Ready to<br><em>explore?</em>',ctaDesc:"Tell us about your dream journey. We are ready to help you find the right route and experience.",ctaButton:'Chat on WhatsApp <span>↗</span>',footerText:"Find new places, bring home stories.",footerAbout:"About",footerPackages:"Our Trips",footerContact:"Contact",rights:"All rights reserved."
  }
};
let currentLanguage = "id";
const languageSwitch = document.getElementById("languageSwitch");
function setLanguage(lang) {
  currentLanguage = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-id]").forEach(el => {
    const key = el.dataset.id;
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  languageSwitch.textContent = lang === "id" ? "EN" : "ID";
  languageSwitch.setAttribute("aria-label", lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia");
}
languageSwitch.addEventListener("click", () => setLanguage(currentLanguage === "id" ? "en" : "id"));
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Replace this demo number with the business owner's WhatsApp number (country code, digits only).
const WHATSAPP_NUMBER = "6281234567890";
document.querySelectorAll(".whatsapp-link").forEach(link => {
  const packageName = link.dataset.package || "Konsultasi perjalanan";
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(currentLanguage === "id" ? `Halo JejakNusa Trip, saya ingin bertanya tentang ${packageName}.` : `Hello JejakNusa Trip, I would like to ask about ${packageName}.`)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});
languageSwitch.addEventListener("click", () => {
  document.querySelectorAll(".whatsapp-link").forEach(link => {
    const packageName = link.dataset.package || "Konsultasi perjalanan";
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(currentLanguage === "id" ? `Halo JejakNusa Trip, saya ingin bertanya tentang ${packageName}.` : `Hello JejakNusa Trip, I would like to ask about ${packageName}.`)}`;
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
