/**
 * RENDRA AJI — Admin CMS Controller (DEMO Mode: localStorage)
 * Modul khusus Portofolio Pribadi: Brief Inquiries, Proyek & Studi Kasus,
 * Keahlian & Pengalaman, Status Ketersediaan & CV, Galeri + WebP, Konten, SEO, Backup & Sampah.
 */
(function () {
  const SESSION_KEY = "ra_admin_session";
  const TIMEOUT_MS = ((window.RA_CONFIG && window.RA_CONFIG.SESSION_TIMEOUT_MINUTES) || 30) * 60 * 1000;

  let session = null;
  try { session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); } catch (e) {}
  if (!session || !session.expiresAt || Date.now() >= session.expiresAt) {
    localStorage.removeItem(SESSION_KEY);
    location.href = "login.html";
    return;
  }
  session.expiresAt = Date.now() + TIMEOUT_MS;
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));

  const STAGES = [
    { key: "masuk", label: "Pesan masuk" },
    { key: "dibalas", label: "Dibalas" },
    { key: "diskusi", label: "Diskusi" },
    { key: "kerjasama", label: "Kerja sama" }
  ];

  let activeTab = "ringkasan";
  let inqFilter = "all";
  let inqSearch = "";

  const getData = () => window.RA_STORE.load();
  function saveData(next, logText) {
    if (logText) {
      const now = new Date();
      const pad = (n) => String(n).padStart(2, "0");
      next.activityLog = next.activityLog || [];
      next.activityLog.unshift({ time: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`, text: logText });
      if (next.activityLog.length > 50) next.activityLog.length = 50;
    }
    window.RA_STORE.save(next);
    updateBadges(next);
  }
  const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const stageLabel = (k) => (STAGES.find((s) => s.key === k) || { label: k }).label;

  function toast(msg, type) {
    const box = document.getElementById("ra-toast-box");
    const el = document.createElement("div");
    el.className = `px-4 py-3 text-xs bg-[var(--bg-surface)] border ${type === "error" ? "border-[var(--danger)] text-[var(--danger)]" : "border-[var(--accent)]"} shadow-lg`;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; setTimeout(() => el.remove(), 300); }, 3000);
  }

  function confirmAction(title, msg, fn) {
    const m = document.getElementById("ra-confirm");
    document.getElementById("ra-c-title").textContent = title;
    document.getElementById("ra-c-msg").textContent = msg;
    m.classList.remove("hidden");
    const ok = document.getElementById("ra-c-ok");
    const no = document.getElementById("ra-c-cancel");
    const done = () => { m.classList.add("hidden"); ok.onclick = null; no.onclick = null; };
    ok.onclick = () => { done(); fn(); };
    no.onclick = done;
  }

  function updateBadges(d) {
    document.getElementById("badge-inq").textContent = String((d.inquiries || []).length);
    document.getElementById("badge-proj").textContent = String((d.projects || []).length);
    document.getElementById("badge-img").textContent = `${(d.images || []).length}/30`;
  }

  function setNav(tab) {
    document.querySelectorAll(".admin-nav-btn").forEach((b) => {
      const cur = b.getAttribute("data-tab") === tab;
      b.classList.toggle("bg-[var(--accent-soft)]", cur);
      b.classList.toggle("text-accent", cur);
      b.classList.toggle("font-semibold", cur);
    });
    const titles = {
      ringkasan: "Ringkasan Dashboard",
      pesan: "Pesan & Tawaran Kerja Sama",
      proyek: "CMS Proyek & Studi Kasus",
      profil: "Keahlian & Pengalaman Kerja",
      cv: "CV & Status Ketersediaan",
      galeri: "Galeri Foto & Kompresor WebP",
      konten: "Pengumuman, Testimoni, Artikel & FAQ",
      pengaturan: "Identitas Studio & SEO",
      sistem: "Log Aktivitas, Backup & Sampah",
      panduan: "Panduan Penggunaan Panel Admin"
    };
    document.getElementById("page-title").textContent = titles[tab] || "Dashboard";
  }

  function render() {
    const d = getData();
    updateBadges(d);
    setNav(activeTab);
    const root = document.getElementById("admin-content");
    if (activeTab === "ringkasan") viewOverview(root, d);
    else if (activeTab === "pesan") viewInquiries(root, d);
    else if (activeTab === "proyek") viewProjects(root, d);
    else if (activeTab === "profil") viewProfile(root, d);
    else if (activeTab === "cv") viewCV(root, d);
    else if (activeTab === "galeri") viewGallery(root, d);
    else if (activeTab === "konten") viewContent(root, d);
    else if (activeTab === "pengaturan") viewSettings(root, d);
    else if (activeTab === "sistem") viewSystem(root, d);
    else if (activeTab === "panduan") viewGuide(root);
  }

  function viewOverview(root, d) {
    const inq = d.inquiries || [];
    const newCount = inq.filter((i) => i.status === "masuk").length;
    const pubProj = (d.projects || []).filter((p) => p.status === "terbit").length;
    const av = d.meta.availability || { code: "open", label: { id: "Tersedia" } };
    const bars = [2, 3, 1, 4, 2, 5, 3, 4, 6, 3, 5, 7];

    root.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="surface-card p-5"><div class="font-mono-idx text-[10px] uppercase text-muted">Pesan Baru</div><div class="font-display text-4xl mt-1">${newCount}</div><div class="text-xs text-secondary">${inq.length} total tawaran</div></div>
        <div class="surface-card p-5"><div class="font-mono-idx text-[10px] uppercase text-muted">Karya Terbit</div><div class="font-display text-4xl mt-1">${pubProj}</div><div class="text-xs text-secondary">dari ${(d.projects || []).length} total proyek</div></div>
        <div class="surface-card p-5"><div class="font-mono-idx text-[10px] uppercase text-muted">Status Ketersediaan</div><div class="font-display text-2xl mt-2 text-accent">${esc(av.label.id)}</div><button data-goto="cv" class="text-[11px] font-mono-idx underline mt-1 cursor-pointer">Ubah Status</button></div>
        <div class="surface-card p-5"><div class="font-mono-idx text-[10px] uppercase text-muted">Kuota Foto</div><div class="font-display text-4xl mt-1">${(d.images || []).length}<span class="text-xl text-muted">/30</span></div><div class="text-xs text-secondary">${(d.videos || []).length}/3 video embed</div></div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-7 surface-card p-6 space-y-4">
          <div class="flex justify-between items-center"><h2 class="font-display text-2xl">Aktivitas Kunjungan &amp; Brief (30 Hari · Demo)</h2></div>
          <div class="flex items-end gap-2 h-36 pt-4">
            ${bars.map((v, i) => `<div class="flex-1 flex flex-col items-center gap-1"><div class="w-full bg-[var(--accent)]/85" style="height:${v * 14}px"></div><span class="font-mono-idx text-[9px] text-muted">${i + 1}</span></div>`).join("")}
          </div>
          <div class="flex flex-wrap gap-2 pt-3 border-t border-hairline">
            ${STAGES.map((st) => `<span class="px-2.5 py-1 border border-hairline font-mono-idx text-[10px]">${st.label}: <strong>${inq.filter((x) => x.status === st.key).length}</strong></span>`).join("")}
          </div>
        </div>
        <div class="lg:col-span-5 surface-card p-6 space-y-3">
          <div class="flex justify-between items-center"><h2 class="font-display text-2xl">Log Terbaru</h2><button data-goto="sistem" class="font-mono-idx text-[10px] underline cursor-pointer">Semua →</button></div>
          <div class="divide-y divide-hairline text-xs">
            ${(d.activityLog || []).slice(0, 5).map((l) => `<div class="py-2.5"><div class="font-mono-idx text-[10px] text-muted">${esc(l.time)}</div><div>${esc(l.text)}</div></div>`).join("")}
          </div>
        </div>
      </div>
    `;
    root.querySelectorAll("[data-goto]").forEach((b) => b.addEventListener("click", () => { activeTab = b.getAttribute("data-goto"); render(); }));
  }

  function viewInquiries(root, d) {
    const all = d.inquiries || [];
    const list = all.filter((i) => {
      const okS = inqFilter === "all" || i.status === inqFilter;
      const q = inqSearch.toLowerCase();
      return okS && (!q || `${i.code} ${i.name} ${i.company} ${i.service}`.toLowerCase().includes(q));
    });

    root.innerHTML = `
      <div class="surface-card p-5 flex flex-wrap justify-between gap-3">
        <div class="flex flex-wrap gap-2">
          <input id="inq-search" type="search" value="${esc(inqSearch)}" placeholder="Cari kode, nama, brand..." class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline w-60" />
          <select id="inq-filter" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline">
            <option value="all" ${inqFilter === "all" ? "selected" : ""}>Semua (${all.length})</option>
            ${STAGES.map((s) => `<option value="${s.key}" ${inqFilter === s.key ? "selected" : ""}>${s.label}</option>`).join("")}
          </select>
        </div>
        <button id="export-csv" class="px-3.5 py-2 font-mono-idx text-[11px] uppercase border border-hairline hover:border-[var(--accent)] cursor-pointer">Ekspor CSV</button>
      </div>

      <div class="surface-card overflow-x-auto">
        <table class="w-full text-left text-xs min-w-[760px]">
          <thead class="bg-[var(--bg-surface-alt)] border-b border-hairline font-mono-idx text-[10px] uppercase text-muted">
            <tr><th class="p-3.5">Kode &amp; Pengirim</th><th class="p-3.5">Layanan &amp; Anggaran</th><th class="p-3.5">Catatan Brief</th><th class="p-3.5">Tahapan</th><th class="p-3.5 text-right">Aksi</th></tr>
          </thead>
          <tbody class="divide-y divide-hairline">
            ${list.map((i) => {
              const wa = String(i.phone || "").replace(/[^0-9]/g, "").replace(/^0/, "62");
              return `<tr>
                <td class="p-3.5"><div class="font-mono-idx text-[10px] text-accent">${esc(i.code)}</div><div class="font-semibold">${esc(i.name)}</div><div class="text-muted">${esc(i.company)} · ${esc(i.email)}</div></td>
                <td class="p-3.5"><div class="font-medium">${esc(i.service)}</div><div class="text-muted font-mono-idx text-[11px]">${esc(i.budget)}</div></td>
                <td class="p-3.5 max-w-xs text-secondary">${esc(i.notes)}</td>
                <td class="p-3.5">
                  <select data-inq-st="${esc(i.code)}" class="px-2 py-1 text-xs bg-[var(--bg-canvas)] border border-hairline">
                    ${STAGES.map((s) => `<option value="${s.key}" ${i.status === s.key ? "selected" : ""}>${s.label}</option>`).join("")}
                  </select>
                </td>
                <td class="p-3.5 text-right space-x-2 whitespace-nowrap">
                  <a href="https://wa.me/${wa}?text=${encodeURIComponent(`Halo ${i.name}, terima kasih atas brief proyek (${i.code}) kepada Rendra Aji.`)}" target="_blank" rel="noopener noreferrer" class="text-[var(--success)] font-semibold hover:underline">WA</a>
                  <button data-del-inq="${esc(i.code)}" class="text-[var(--danger)] cursor-pointer">Hapus</button>
                </td>
              </tr>`;
            }).join("") || `<tr><td colspan="5" class="p-8 text-center text-muted">Tidak ada pesan.</td></tr>`}
          </tbody>
        </table>
      </div>
    `;

    root.querySelector("#inq-search").addEventListener("input", (e) => { inqSearch = e.target.value; render(); });
    root.querySelector("#inq-filter").addEventListener("change", (e) => { inqFilter = e.target.value; render(); });
    root.querySelectorAll("[data-inq-st]").forEach((sel) => sel.addEventListener("change", () => {
      const code = sel.getAttribute("data-inq-st");
      const next = getData();
      const x = next.inquiries.find((i) => i.code === code);
      if (x) { x.status = sel.value; saveData(next, `Status pesan ${code} → ${stageLabel(sel.value)}`); toast("Tahap diperbarui."); render(); }
    }));
    root.querySelectorAll("[data-del-inq]").forEach((btn) => btn.addEventListener("click", () => {
      const code = btn.getAttribute("data-del-inq");
      confirmAction("Pindahkan ke Sampah?", `Pesan ${code} dapat dipulihkan dari menu Log, Backup & Sampah.`, () => {
        const next = getData();
        const idx = next.inquiries.findIndex((i) => i.code === code);
        if (idx > -1) {
          const rm = next.inquiries.splice(idx, 1)[0];
          next.deletedItems = next.deletedItems || [];
          next.deletedItems.unshift({ type: "inquiry", label: `${rm.code} — ${rm.name}`, payload: rm });
          saveData(next, `Pesan ${code} dipindahkan ke sampah`);
          render();
        }
      });
    }));
    root.querySelector("#export-csv").addEventListener("click", () => {
      const head = ["Kode", "Nama", "Brand", "Email", "Telepon", "Layanan", "Anggaran", "Tahap", "Catatan"];
      const rows = list.map((i) => [i.code, i.name, i.company, i.email, i.phone, i.service, i.budget, stageLabel(i.status), i.notes]);
      const csv = [head, ...rows].map((r) => r.map((v) => `"${String(v || "").replace(/"/g, '""')}"`).join(",")).join("\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
      a.download = "rendra-aji-pesan.csv";
      a.click();
      toast("CSV berhasil diunduh.");
    });
  }

  function viewProjects(root, d) {
    root.innerHTML = `
      <div class="surface-card p-5 flex justify-between items-center gap-3 flex-wrap">
        <div><h2 class="font-display text-2xl">Karya &amp; Studi Kasus</h2><p class="text-xs text-secondary">Kelola urutan, status terbit/draft, dan konten portofolio.</p></div>
        <button id="toggle-proj-form" class="btn-primary py-2 px-4 text-[11px]">+ Tambah Proyek</button>
      </div>
      <form id="add-proj-form" class="hidden surface-card p-5 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <input name="title" required placeholder="Judul Proyek" class="px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
        <input name="client" required placeholder="Nama Klien" class="px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
        <select name="category" class="px-3 py-2 bg-[var(--bg-canvas)] border border-hairline"><option value="branding">Identitas Brand</option><option value="digital">Produk Digital</option><option value="packaging">Kemasan</option><option value="exhibition">Pameran</option></select>
        <input name="year" value="2027" placeholder="Tahun" class="px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
        <input name="summary" required placeholder="Ringkasan singkat" class="px-3 py-2 bg-[var(--bg-canvas)] border border-hairline md:col-span-2" />
        <button type="submit" class="btn-primary py-2 text-[11px] md:col-span-3 sm:w-auto">Simpan Proyek Baru</button>
      </form>
      <div class="space-y-3">
        ${(d.projects || []).map((p) => `
          <div class="surface-card p-4 flex flex-col md:flex-row gap-4 items-start md:items-center">
            <img src="../assets/images/${esc(p.image)}" class="w-full md:w-28 h-20 object-cover border border-hairline shrink-0" />
            <div class="flex-1 min-w-0">
              <div class="font-mono-idx text-[10px] text-accent">${esc(p.num)} · ${esc(p.year)} · ${esc(p.client)}</div>
              <div class="font-display text-2xl truncate">${esc(p.title.id)}</div>
            </div>
            <div class="flex items-center gap-2">
              <select data-proj-st="${esc(p.id)}" class="px-2.5 py-1.5 text-xs bg-[var(--bg-canvas)] border border-hairline">
                <option value="terbit" ${p.status === "terbit" ? "selected" : ""}>Terbit</option>
                <option value="draft" ${p.status === "draft" ? "selected" : ""}>Draft</option>
              </select>
              <button data-del-proj="${esc(p.id)}" class="px-2.5 py-1.5 text-xs text-[var(--danger)] border border-[var(--danger)]/30 cursor-pointer">Hapus</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;
    root.querySelector("#toggle-proj-form").addEventListener("click", () => root.querySelector("#add-proj-form").classList.toggle("hidden"));
    root.querySelector("#add-proj-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const next = getData();
      const title = String(fd.get("title")).trim();
      const cat = String(fd.get("category"));
      const catMap = { branding: { id: "Identitas Brand", en: "Brand Identity" }, digital: { id: "Produk Digital", en: "Digital Product" }, packaging: { id: "Kemasan & Produk", en: "Packaging" }, exhibition: { id: "Pameran & Grafis", en: "Exhibition" } };
      const sum = String(fd.get("summary")).trim();
      next.projects.unshift({
        id: title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString().slice(-3),
        num: "0" + (next.projects.length + 1),
        year: String(fd.get("year") || "2027"),
        client: String(fd.get("client")),
        category: cat,
        categoryLabel: catMap[cat],
        role: { id: "Creative Director", en: "Creative Director" },
        duration: "8 Minggu",
        status: "draft",
        image: "02-proyek-identitas-monograf.jpg",
        title: { id: title, en: title },
        summary: { id: sum, en: sum },
        tools: ["Figma", "Illustrator"],
        metric: { id: "Draft baru", en: "New draft" },
        challenge: { id: sum, en: sum },
        approach: { id: "Diisi melalui editor data.", en: "Updated via data editor." },
        beforeNote: { id: "Sebelum pembaruan.", en: "Before redesign." },
        afterNote: { id: "Sesudah pembaruan.", en: "After redesign." }
      });
      saveData(next, `Proyek baru ditambahkan (Draft): ${title}`);
      toast("Proyek baru tersimpan sebagai Draft.");
      render();
    });
    root.querySelectorAll("[data-proj-st]").forEach((s) => s.addEventListener("change", () => {
      const next = getData();
      const p = next.projects.find((x) => x.id === s.getAttribute("data-proj-st"));
      if (p) { p.status = s.value; saveData(next, `Status proyek ${p.num} → ${s.value}`); toast("Status proyek disimpan."); }
    }));
    root.querySelectorAll("[data-del-proj]").forEach((b) => b.addEventListener("click", () => {
      const id = b.getAttribute("data-del-proj");
      confirmAction("Pindahkan Proyek ke Sampah?", "Proyek dapat dipulihkan dari tab Sistem.", () => {
        const next = getData();
        const idx = next.projects.findIndex((p) => p.id === id);
        if (idx > -1) {
          const rm = next.projects.splice(idx, 1)[0];
          next.deletedItems = next.deletedItems || [];
          next.deletedItems.unshift({ type: "project", label: `${rm.num} — ${rm.title.id}`, payload: rm });
          saveData(next, `Proyek ${rm.num} dipindahkan ke sampah`);
          render();
        }
      });
    }));
  }

  function viewProfile(root, d) {
    root.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div class="surface-card p-5 space-y-4">
          <h2 class="font-display text-2xl">Keahlian &amp; Tools</h2>
          <form id="add-skill" class="space-y-2 text-xs pb-3 border-b border-hairline">
            <input name="name" required placeholder="Nama keahlian" class="w-full px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
            <div class="grid grid-cols-2 gap-2">
              <input name="group" required placeholder="Kategori" class="px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
              <input name="level" type="number" min="1" max="100" value="90" class="px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
            </div>
            <input name="tools" placeholder="Tools pendukung" class="w-full px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
            <button type="submit" class="btn-primary py-1.5 px-4 text-[10px]">+ Tambah Keahlian</button>
          </form>
          <div class="space-y-2 text-xs">${(d.skills || []).map((s, i) => `<div class="p-3 border border-hairline flex justify-between"><div><strong>${esc(s.name)}</strong><div class="text-muted">${esc(s.group)} · ${s.level}%</div></div><button data-del-sk="${i}" class="text-[var(--danger)] cursor-pointer">Hapus</button></div>`).join("")}</div>
        </div>
        <div class="surface-card p-5 space-y-4">
          <h2 class="font-display text-2xl">Pengalaman Kerja</h2>
          <form id="add-exp" class="space-y-2 text-xs pb-3 border-b border-hairline">
            <input name="role" required placeholder="Jabatan / Peran" class="w-full px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
            <div class="grid grid-cols-2 gap-2">
              <input name="org" required placeholder="Organisasi / Studio" class="px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
              <input name="period" required placeholder="cth: 2024 – 2026" class="px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
            </div>
            <input name="summary" required placeholder="Ringkasan tanggung jawab" class="w-full px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
            <button type="submit" class="btn-primary py-1.5 px-4 text-[10px]">+ Tambah Pengalaman</button>
          </form>
          <div class="space-y-2 text-xs">${(d.experiences || []).map((e, i) => `<div class="p-3 border border-hairline flex justify-between gap-2"><div><strong>${esc(e.role)}</strong><div class="text-muted">${esc(e.org)} · ${esc(e.period)}</div></div><button data-del-exp="${i}" class="text-[var(--danger)] cursor-pointer shrink-0">Hapus</button></div>`).join("")}</div>
        </div>
      </div>
    `;
    root.querySelector("#add-skill").addEventListener("submit", (e) => {
      e.preventDefault(); const fd = new FormData(e.target); const next = getData();
      next.skills.push({ id: "sk-" + Date.now(), name: String(fd.get("name")), group: String(fd.get("group")), level: Number(fd.get("level")), tools: String(fd.get("tools")) });
      saveData(next, "Keahlian baru ditambahkan"); toast("Keahlian disimpan."); render();
    });
    root.querySelectorAll("[data-del-sk]").forEach((b) => b.addEventListener("click", () => { const next = getData(); next.skills.splice(Number(b.getAttribute("data-del-sk")), 1); saveData(next, "Keahlian dihapus"); render(); }));
    root.querySelector("#add-exp").addEventListener("submit", (e) => {
      e.preventDefault(); const fd = new FormData(e.target); const next = getData(); const s = String(fd.get("summary"));
      next.experiences.unshift({ id: "exp-" + Date.now(), role: String(fd.get("role")), org: String(fd.get("org")), period: String(fd.get("period")), summary: { id: s, en: s } });
      saveData(next, "Pengalaman kerja ditambahkan"); toast("Pengalaman disimpan."); render();
    });
    root.querySelectorAll("[data-del-exp]").forEach((b) => b.addEventListener("click", () => { const next = getData(); next.experiences.splice(Number(b.getAttribute("data-del-exp")), 1); saveData(next, "Pengalaman dihapus"); render(); }));
  }

  function viewCV(root, d) {
    const av = d.meta.availability || { code: "open", label: { id: "", en: "" } };
    const cv = d.meta.cv || {};
    root.innerHTML = `
      <form id="cv-avail-form" class="surface-card p-6 space-y-4 text-xs">
        <h2 class="font-display text-2xl">Status Ketersediaan Live &amp; Informasi CV</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block font-mono-idx text-[10px] uppercase text-muted mb-1">Status Lampu Header</label>
            <select name="code" class="w-full px-3 py-2 bg-[var(--bg-canvas)] border border-hairline">
              <option value="open" ${av.code === "open" ? "selected" : ""}>Hijau — Tersedia Proyek Baru</option>
              <option value="limited" ${av.code === "limited" ? "selected" : ""}>Kuning — Slot Terbatas</option>
              <option value="booked" ${av.code === "booked" ? "selected" : ""}>Merah — Jadwal Penuh</option>
            </select>
          </div>
          <div>
            <label class="block font-mono-idx text-[10px] uppercase text-muted mb-1">Label Tampil (ID)</label>
            <input name="labelId" value="${esc(av.label.id)}" class="w-full px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
          </div>
          <div>
            <label class="block font-mono-idx text-[10px] uppercase text-muted mb-1">Judul Dokumen CV</label>
            <input name="cvTitle" value="${esc(cv.title)}" class="w-full px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
          </div>
          <div>
            <label class="block font-mono-idx text-[10px] uppercase text-muted mb-1">Tautan PDF CV (URL)</label>
            <input name="cvUrl" value="${esc(cv.url || "")}" placeholder="https://.../cv-rendra.pdf" class="w-full px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
          </div>
        </div>
        <button type="submit" class="btn-primary py-2 px-5 text-[11px]">Simpan Status &amp; CV</button>
      </form>
    `;
    root.querySelector("#cv-avail-form").addEventListener("submit", (e) => {
      e.preventDefault(); const fd = new FormData(e.target); const next = getData();
      const lbl = String(fd.get("labelId")).trim();
      next.meta.availability = { code: String(fd.get("code")), label: { id: lbl, en: lbl }, note: next.meta.availability.note };
      next.meta.cv = { title: String(fd.get("cvTitle")).trim(), url: String(fd.get("cvUrl")).trim(), size: cv.size || "PDF", updated: new Date().toISOString().slice(0, 10) };
      saveData(next, `Status ketersediaan diperbarui: ${lbl}`); toast("Status & CV berhasil diperbarui.");
    });
  }

  function viewGallery(root, d) {
    root.innerHTML = `
      <div class="surface-card p-6 space-y-4">
        <div class="flex flex-wrap justify-between items-center gap-2">
          <div><h2 class="font-display text-2xl">Kompresor Foto ke WebP (Client-Side)</h2><p class="text-xs text-secondary">Konversi foto JPG/PNG ke WebP ringan langsung di browser sebelum diunggah.</p></div>
          <span class="font-mono-idx text-xs border border-hairline px-3 py-1">Foto: <strong>${(d.images || []).length}/30</strong></span>
        </div>
        <input id="webp-in" type="file" accept="image/*" class="text-xs" />
        <div id="webp-out" class="hidden pt-3 border-t border-hairline flex flex-wrap gap-4 items-center text-xs">
          <img id="webp-img" class="w-36 h-24 object-cover border border-hairline" />
          <div class="space-y-2"><div id="webp-info" class="font-mono-idx"></div><a id="webp-dl" download="rendra-aji.webp" class="btn-primary py-1.5 px-4 text-[10px]">Unduh .WebP</a></div>
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${(d.images || []).map((im) => `<div class="surface-card overflow-hidden"><img src="../assets/images/${esc(im.file)}" class="w-full h-40 object-cover" /><div class="p-3 text-xs"><div class="font-mono-idx text-[10px] text-accent">${esc(im.id)} · ${esc(im.category)}</div><strong>${esc(im.title.id)}</strong></div></div>`).join("")}
      </div>
    `;
    root.querySelector("#webp-in").addEventListener("change", (e) => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const s = Math.min(1, 1600 / img.width);
          const c = document.createElement("canvas");
          c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          c.toBlob((blob) => {
            if (!blob) return;
            const url = URL.createObjectURL(blob);
            root.querySelector("#webp-img").src = url;
            root.querySelector("#webp-dl").href = url;
            root.querySelector("#webp-info").textContent = `${Math.round(f.size / 1024)} KB → ${Math.round(blob.size / 1024)} KB (${c.width}×${c.height}px)`;
            root.querySelector("#webp-out").classList.remove("hidden");
            toast("Berhasil dikonversi ke WebP.");
          }, "image/webp", 0.82);
        };
        img.src = ev.target.result;
      };
      r.readAsDataURL(f);
    });
  }

  function viewContent(root, d) {
    const ann = d.meta.announcement || { active: false, text: { id: "", en: "" } };
    root.innerHTML = `
      <form id="ann-form" class="surface-card p-6 space-y-3 text-xs">
        <div class="flex justify-between items-center"><h2 class="font-display text-2xl">Pita Pengumuman Atas</h2><label class="flex items-center gap-2"><input name="active" type="checkbox" ${ann.active ? "checked" : ""} /> Aktif</label></div>
        <input name="textId" value="${esc(ann.text.id)}" class="w-full px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
        <button type="submit" class="btn-primary py-1.5 px-4 text-[10px]">Simpan Pengumuman</button>
      </form>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 text-xs">
        <div class="surface-card p-5 space-y-3">
          <h3 class="font-display text-xl">Testimoni (${(d.testimonials || []).length})</h3>
          ${(d.testimonials || []).map((t, i) => `<div class="p-3 border border-hairline flex justify-between gap-2"><div><strong>${esc(t.name)}</strong><div class="text-muted">${esc(t.quote.id)}</div></div><button data-dt="${i}" class="text-[var(--danger)] cursor-pointer shrink-0">Hapus</button></div>`).join("")}
        </div>
        <div class="surface-card p-5 space-y-3">
          <h3 class="font-display text-xl">Artikel &amp; Insight (${(d.articles || []).length})</h3>
          <form id="add-art" class="space-y-2 pb-2 border-b border-hairline">
            <input name="title" required placeholder="Judul artikel baru" class="w-full px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
            <input name="excerpt" required placeholder="Ringkasan singkat" class="w-full px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
            <button type="submit" class="btn-primary py-1.5 px-3 text-[10px]">+ Tambah Artikel</button>
          </form>
          ${(d.articles || []).map((a, i) => `<div class="p-3 border border-hairline flex justify-between gap-2"><div><strong>${esc(a.title.id)}</strong><div class="text-muted">${esc(a.date)}</div></div><button data-da="${i}" class="text-[var(--danger)] cursor-pointer shrink-0">Hapus</button></div>`).join("")}
        </div>
      </div>
    `;
    root.querySelector("#ann-form").addEventListener("submit", (e) => {
      e.preventDefault(); const fd = new FormData(e.target); const next = getData(); const txt = String(fd.get("textId"));
      next.meta.announcement = { active: fd.get("active") === "on", text: { id: txt, en: txt }, link: "pages/kontak-kolaborasi.html" };
      saveData(next, "Pengumuman atas diperbarui"); toast("Pengumuman tersimpan.");
    });
    root.querySelector("#add-art").addEventListener("submit", (e) => {
      e.preventDefault(); const fd = new FormData(e.target); const next = getData(); const t = String(fd.get("title")), ex = String(fd.get("excerpt"));
      next.articles.unshift({ id: "art-" + Date.now(), date: new Date().toISOString().slice(0, 10), category: "Catatan", image: "05-studio-ruang-kerja.jpg", title: { id: t, en: t }, excerpt: { id: ex, en: ex }, body: { id: ex, en: ex } });
      saveData(next, `Artikel ditambahkan: ${t}`); render();
    });
    root.querySelectorAll("[data-dt]").forEach((b) => b.addEventListener("click", () => { const n = getData(); n.testimonials.splice(Number(b.getAttribute("data-dt")), 1); saveData(n, "Testimoni dihapus"); render(); }));
    root.querySelectorAll("[data-da]").forEach((b) => b.addEventListener("click", () => { const n = getData(); n.articles.splice(Number(b.getAttribute("data-da")), 1); saveData(n, "Artikel dihapus"); render(); }));
  }

  function viewSettings(root, d) {
    const m = d.meta;
    root.innerHTML = `
      <form id="set-form" class="surface-card p-6 space-y-4 text-xs">
        <h2 class="font-display text-2xl">Identitas &amp; Kontak Utama</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input name="brandName" value="${esc(m.brandName)}" placeholder="Nama" class="px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
          <input name="whatsapp" value="${esc(m.whatsapp)}" placeholder="WhatsApp 628..." class="px-3 py-2 font-mono-idx bg-[var(--bg-canvas)] border border-hairline" />
          <input name="email" value="${esc(m.email)}" placeholder="Email" class="px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
          <input name="location" value="${esc(m.location)}" placeholder="Lokasi" class="px-3 py-2 bg-[var(--bg-canvas)] border border-hairline" />
        </div>
        <button type="submit" class="btn-primary py-2 px-5 text-[11px]">Simpan Pengaturan</button>
      </form>
      <div class="surface-card p-6 text-xs grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div class="p-3 border border-hairline"><strong class="text-[var(--success)]">✓ 15 Halaman SEO Unik</strong><br/><span class="text-muted">Title, Meta, Canonical, OG, Twitter</span></div>
        <div class="p-3 border border-hairline"><strong class="text-[var(--success)]">✓ Schema.org JSON-LD</strong><br/><span class="text-muted">Person &amp; ImageGallery terpasang</span></div>
        <div class="p-3 border border-hairline"><strong class="text-[var(--success)]">✓ robots.txt &amp; sitemap.xml</strong><br/><span class="text-muted">Siap daftar Google Search Console</span></div>
      </div>
    `;
    root.querySelector("#set-form").addEventListener("submit", (e) => {
      e.preventDefault(); const fd = new FormData(e.target); const next = getData();
      next.meta.brandName = String(fd.get("brandName")); next.meta.whatsapp = String(fd.get("whatsapp")); next.meta.email = String(fd.get("email")); next.meta.location = String(fd.get("location"));
      saveData(next, "Pengaturan identitas diperbarui"); toast("Pengaturan tersimpan.");
    });
  }

  function viewSystem(root, d) {
    const trash = d.deletedItems || [];
    root.innerHTML = `
      <div class="surface-card p-6 space-y-4">
        <h2 class="font-display text-2xl">Backup JSON &amp; Reset Demo</h2>
        <div class="flex flex-wrap gap-3 text-xs">
          <button id="btn-bak" class="btn-primary py-2 px-4 text-[11px]">Unduh Backup JSON</button>
          <label class="btn-outline py-2 px-4 text-[11px]">Impor JSON<input id="in-bak" type="file" accept=".json" class="hidden" /></label>
          <button id="btn-rst" class="px-4 py-2 font-mono-idx text-[11px] uppercase border border-[var(--danger)]/40 text-[var(--danger)] cursor-pointer">Reset Data Demo</button>
        </div>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 text-xs">
        <div class="surface-card p-5 space-y-2"><h3 class="font-display text-xl">Tempat Sampah (${trash.length})</h3>
          ${trash.map((x, i) => `<div class="p-3 border border-hairline flex justify-between"><span>${esc(x.label)}</span><button data-res="${i}" class="text-[var(--success)] font-semibold cursor-pointer">Pulihkan</button></div>`).join("") || `<div class="text-muted">Kosong.</div>`}
        </div>
        <div class="surface-card p-5 space-y-2"><h3 class="font-display text-xl">Log Aktivitas</h3>
          <div class="max-h-72 overflow-y-auto divide-y divide-hairline">${(d.activityLog || []).map((l) => `<div class="py-2"><div class="font-mono-idx text-[10px] text-muted">${esc(l.time)}</div><div>${esc(l.text)}</div></div>`).join("")}</div>
        </div>
      </div>
    `;
    root.querySelector("#btn-bak").addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(getData(), null, 2)], { type: "application/json" }));
      a.download = "rendra-aji-backup.json"; a.click();
    });
    root.querySelector("#in-bak").addEventListener("change", (e) => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = (ev) => {
        try { const p = JSON.parse(ev.target.result); if (!p.projects) throw new Error(); saveData(p, "Backup JSON diimpor"); toast("Data dipulihkan."); render(); }
        catch { toast("File JSON tidak valid.", "error"); }
      };
      r.readAsText(f);
    });
    root.querySelector("#btn-rst").addEventListener("click", () => confirmAction("Reset Data Demo?", "Seluruh perubahan lokal dikembalikan ke kondisi awal.", () => { window.RA_STORE.reset(); toast("Reset selesai."); render(); }));
    root.querySelectorAll("[data-res]").forEach((b) => b.addEventListener("click", () => {
      const n = getData(); const it = n.deletedItems.splice(Number(b.getAttribute("data-res")), 1)[0];
      if (!it) return;
      if (it.type === "inquiry") n.inquiries.unshift(it.payload);
      else if (it.type === "project") n.projects.unshift(it.payload);
      saveData(n, `Pulihkan: ${it.label}`); render();
    }));
  }

  function viewGuide(root) {
    root.innerHTML = `
      <div class="surface-card p-6 space-y-4">
        <div class="flex flex-wrap justify-between items-center gap-3">
          <div><h2 class="font-display text-3xl">Panduan Ringkas Panel Admin</h2><p class="text-xs text-secondary">Penjelasan singkat kegunaan setiap menu di sidebar.</p></div>
          <a href="panduan.html" target="_blank" rel="noopener noreferrer" class="btn-primary py-2 px-4 text-[11px]">Buka Buku Panduan ↗</a>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-4 border border-hairline"><strong>Ringkasan Dashboard:</strong> Pantau pesan baru, status ketersediaan, karya terbit, dan grafik 30 hari.</div>
          <div class="p-4 border border-hairline"><strong>Pesan &amp; Tawaran:</strong> Kelola brief masuk (Masuk → Dibalas → Diskusi → Kerja sama) + ekspor CSV.</div>
          <div class="p-4 border border-hairline"><strong>Proyek &amp; Studi Kasus:</strong> Tambah karya, atur status Terbit/Draft, dan kelola indeks portofolio.</div>
          <div class="p-4 border border-hairline"><strong>Keahlian &amp; Pengalaman:</strong> Sunting daftar skill/tools dan lini masa karier.</div>
          <div class="p-4 border border-hairline"><strong>CV &amp; Status Ketersediaan:</strong> Ganti lampu status di header web dan perbarui tautan PDF CV.</div>
          <div class="p-4 border border-hairline"><strong>Galeri &amp; Kompres WebP:</strong> Cek kuota foto 6/30 dan kompres JPG/PNG menjadi WebP ringan otomatis.</div>
        </div>
      </div>
    `;
  }

  document.querySelectorAll(".admin-nav-btn").forEach((b) => b.addEventListener("click", () => {
    activeTab = b.getAttribute("data-tab");
    const nav = document.getElementById("admin-nav");
    nav.classList.add("hidden"); nav.classList.remove("flex");
    render();
  }));
  document.getElementById("mob-nav-btn").addEventListener("click", () => {
    const nav = document.getElementById("admin-nav");
    nav.classList.toggle("hidden"); nav.classList.toggle("flex");
  });
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const d = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("ra_theme", d ? "dark" : "light"); } catch (e) {}
  });
  document.getElementById("logout-btn").addEventListener("click", () => { localStorage.removeItem(SESSION_KEY); location.href = "login.html"; });
  const tick = () => { const el = document.getElementById("sess-timer"); if (el) el.textContent = `· Sesi ${Math.max(0, Math.floor((session.expiresAt - Date.now()) / 60000))} mnt`; };
  tick(); setInterval(tick, 60000);

  render();
})();
