/**
 * TUMBUH ESTATE — Admin CRM & CMS Controller (DEMO Mode: localStorage)
 * Fitur lengkap: Pipeline, Leads CRM + CSV, Unit Status Live, Jadwal Survei Anti-Bentrok,
 * Brosur, Galeri + Kompresor WebP Client-Side, Pengumuman/Artikel/FAQ, Pengaturan & SEO,
 * Log Aktivitas, Recycle Bin (Restore), Backup/Restore JSON, dan Panduan Penggunaan.
 */
(function () {
  const SESSION_KEY = "te_admin_session";
  const TIMEOUT_MS = ((window.TE_CONFIG && window.TE_CONFIG.SESSION_TIMEOUT_MINUTES) || 30) * 60 * 1000;

  // Guard session
  let session = null;
  try {
    session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch (e) {}
  if (!session || !session.expiresAt || Date.now() >= session.expiresAt) {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = "login.html";
    return;
  }
  // Extend session smoothly on active use
  session.expiresAt = Date.now() + TIMEOUT_MS;
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));

  const STAGES = [
    { key: "calon", label: "Calon Pembeli" },
    { key: "survei", label: "Survei" },
    { key: "negosiasi", label: "Negosiasi" },
    { key: "dipesan", label: "Dipesan" },
    { key: "terjual", label: "Terjual" }
  ];

  const UNIT_STATUS = [
    { key: "tersedia", label: "Tersedia", cls: "text-[var(--success)] border-[var(--success)]/40 bg-[var(--success)]/10" },
    { key: "dipesan", label: "Dipesan", cls: "text-[var(--warning)] border-[var(--warning)]/40 bg-[var(--warning)]/10" },
    { key: "terjual", label: "Terjual", cls: "text-[var(--danger)] border-[var(--danger)]/40 bg-[var(--danger)]/10" }
  ];

  let activeTab = "ringkasan";
  let leadFilterStage = "all";
  let leadSearchQuery = "";

  function getData() {
    return window.TE_STORE.load();
  }

  function saveData(next, logText) {
    if (logText) {
      const now = new Date();
      const pad = (n) => String(n).padStart(2, "0");
      const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
      next.activityLog = next.activityLog || [];
      next.activityLog.unshift({ time: stamp, text: logText });
      if (next.activityLog.length > 50) next.activityLog.length = 50;
    }
    window.TE_STORE.save(next);
    updateBadges(next);
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatIDR(num) {
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
  }

  function stageLabel(key) {
    const f = STAGES.find((s) => s.key === key);
    return f ? f.label : key;
  }

  function statusBadge(key) {
    const f = UNIT_STATUS.find((s) => s.key === key) || UNIT_STATUS[0];
    return `<span class="inline-block px-2 py-0.5 text-[11px] font-mono-tabular uppercase border rounded ${f.cls}">${esc(f.label)}</span>`;
  }

  function toast(msg, type) {
    const wrap = document.getElementById("te-toast-container");
    if (!wrap) return;
    const el = document.createElement("div");
    const color =
      type === "error"
        ? "border-[var(--danger)] text-[var(--danger)]"
        : "border-[var(--accent-moss)] text-[var(--ink-primary)]";
    el.className = `px-4 py-3 text-xs font-medium bg-[var(--bg-surface)] border ${color} rounded shadow-lg transition-opacity duration-300`;
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      setTimeout(() => el.remove(), 320);
    }, 3200);
  }

  function confirmAction(title, msg, onConfirm) {
    const modal = document.getElementById("te-confirm-modal");
    document.getElementById("te-confirm-title").textContent = title;
    document.getElementById("te-confirm-msg").textContent = msg;
    modal.classList.remove("hidden");

    const okBtn = document.getElementById("te-confirm-ok");
    const cancelBtn = document.getElementById("te-confirm-cancel");
    const cleanup = () => {
      modal.classList.add("hidden");
      okBtn.onclick = null;
      cancelBtn.onclick = null;
    };
    okBtn.onclick = () => { cleanup(); onConfirm(); };
    cancelBtn.onclick = cleanup;
  }

  function updateBadges(d) {
    const leads = d.leads || [];
    const props = d.properties || [];
    const imgs = d.images || [];
    const bl = document.getElementById("badge-leads-count");
    const bu = document.getElementById("badge-units-count");
    const bp = document.getElementById("badge-photos-count");
    if (bl) bl.textContent = String(leads.length);
    if (bu) bu.textContent = String(props.length);
    if (bp) bp.textContent = `${imgs.length}/30`;
  }

  function setActiveNav(tab) {
    document.querySelectorAll(".admin-nav-btn").forEach((btn) => {
      const isCurrent = btn.getAttribute("data-tab") === tab;
      btn.classList.toggle("bg-[var(--accent-moss-soft)]", isCurrent);
      btn.classList.toggle("text-[var(--accent-moss)]", isCurrent);
      btn.classList.toggle("font-semibold", isCurrent);
      btn.classList.toggle("border", isCurrent);
      btn.classList.toggle("border-[var(--accent-moss)]/30", isCurrent);
    });
    const titles = {
      ringkasan: "Ringkasan & Pipeline",
      prospek: "CRM Prospek / Leads",
      unit: "Unit & Status Live",
      survei: "Jadwal Survei Lokasi",
      brosur: "Manajemen Brosur PDF",
      galeri: "Galeri Foto & Kompresor WebP",
      konten: "Pengumuman, Artikel & FAQ",
      pengaturan: "Pengaturan Brand & SEO",
      sistem: "Log Aktivitas, Backup & Sampah",
      panduan: "Panduan Penggunaan Admin"
    };
    const h = document.getElementById("admin-page-title");
    if (h) h.textContent = titles[tab] || "Dashboard Admin";
  }

  function render() {
    const d = getData();
    updateBadges(d);
    setActiveNav(activeTab);
    const root = document.getElementById("admin-content");
    if (!root) return;

    if (activeTab === "ringkasan") renderOverview(root, d);
    else if (activeTab === "prospek") renderLeads(root, d);
    else if (activeTab === "unit") renderUnits(root, d);
    else if (activeTab === "survei") renderSurveys(root, d);
    else if (activeTab === "brosur") renderBrochures(root, d);
    else if (activeTab === "galeri") renderGallery(root, d);
    else if (activeTab === "konten") renderContent(root, d);
    else if (activeTab === "pengaturan") renderSettings(root, d);
    else if (activeTab === "sistem") renderSystem(root, d);
    else if (activeTab === "panduan") renderGuide(root);
  }

  // ---------- 1. OVERVIEW ----------
  function renderOverview(root, d) {
    const leads = d.leads || [];
    const props = d.properties || [];
    const available = props.filter((p) => p.status === "tersedia").length;
    const booked = props.filter((p) => p.status === "dipesan").length;
    const sold = props.filter((p) => p.status === "terjual").length;
    const totalValue = props.reduce((s, p) => s + Number(p.price || 0), 0);

    const counts = STAGES.map((st) => ({
      ...st,
      count: leads.filter((l) => l.stage === st.key).length
    }));
    const maxCount = Math.max(1, ...counts.map((c) => c.count));

    root.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="surface-card p-5 space-y-1">
          <div class="font-mono-tabular text-[11px] uppercase text-muted">Total Prospek</div>
          <div class="font-display text-3xl font-semibold tabular-nums">${leads.length}</div>
          <div class="text-xs text-secondary">${leads.filter((l) => l.stage === "survei").length} jadwal survei aktif</div>
        </div>
        <div class="surface-card p-5 space-y-1">
          <div class="font-mono-tabular text-[11px] uppercase text-muted">Unit Tersedia</div>
          <div class="font-display text-3xl font-semibold tabular-nums text-[var(--success)]">${available}</div>
          <div class="text-xs text-secondary">${booked} dipesan · ${sold} terjual</div>
        </div>
        <div class="surface-card p-5 space-y-1">
          <div class="font-mono-tabular text-[11px] uppercase text-muted">Nilai Inventori (Demo)</div>
          <div class="font-display text-2xl font-semibold tabular-nums">${formatIDR(totalValue)}</div>
          <div class="text-xs text-secondary">${props.length} total unit terdaftar</div>
        </div>
        <div class="surface-card p-5 space-y-1">
          <div class="font-mono-tabular text-[11px] uppercase text-muted">Kuota Foto &amp; Video</div>
          <div class="font-display text-3xl font-semibold tabular-nums">${(d.images || []).length}<span class="text-lg text-muted">/30</span></div>
          <div class="text-xs text-secondary">${(d.videos || []).length}/3 slot video embed</div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-7 surface-card p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="font-display text-lg font-semibold">Corong Pipeline Pembeli</h2>
            <button data-goto="prospek" class="text-xs text-accent font-medium hover:underline cursor-pointer">Kelola Prospek →</button>
          </div>
          <div class="space-y-3">
            ${counts.map((c) => {
              const pct = Math.round((c.count / maxCount) * 100);
              return `
                <div class="space-y-1">
                  <div class="flex justify-between text-xs">
                    <span class="font-medium">${esc(c.label)}</span>
                    <span class="font-mono-tabular text-muted">${c.count} prospek</span>
                  </div>
                  <div class="h-2.5 w-full bg-[var(--bg-surface-alt)] rounded overflow-hidden">
                    <div class="h-full bg-[var(--accent-moss)] transition-all" style="width:${pct}%"></div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <div class="lg:col-span-5 surface-card p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="font-display text-lg font-semibold">Aktivitas Terbaru</h2>
            <button data-goto="sistem" class="text-xs text-accent font-medium hover:underline cursor-pointer">Lihat Semua →</button>
          </div>
          <div class="space-y-3 divide-y divide-hairline">
            ${(d.activityLog || []).slice(0, 5).map((log) => `
              <div class="pt-2.5 first:pt-0">
                <div class="font-mono-tabular text-[11px] text-muted">${esc(log.time)}</div>
                <div class="text-xs text-secondary mt-0.5">${esc(log.text)}</div>
              </div>
            `).join("") || `<div class="text-xs text-muted">Belum ada catatan aktivitas.</div>`}
          </div>
        </div>
      </div>

      <div class="border border-[var(--accent-bronze)]/40 bg-[var(--accent-bronze-soft)] p-5 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-1">
          <div class="font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--accent-bronze)]">Baru Pertama Kali Menggunakan Panel Ini?</div>
          <p class="text-xs text-secondary">Buka panduan singkat yang menjelaskan kegunaan tiap menu dan alur kerja harian tim marketing.</p>
        </div>
        <button data-goto="panduan" class="px-4 py-2 text-xs font-semibold bg-[var(--accent-bronze)] text-white rounded hover:opacity-90 shrink-0 cursor-pointer">
          Baca Panduan
        </button>
      </div>
    `;

    root.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.getAttribute("data-goto");
        render();
      });
    });
  }

  // ---------- 2. CRM LEADS ----------
  function renderLeads(root, d) {
    const allLeads = d.leads || [];
    const filtered = allLeads.filter((l) => {
      const okStage = leadFilterStage === "all" || l.stage === leadFilterStage;
      const q = leadSearchQuery.toLowerCase();
      const okQ =
        !q ||
        (l.name || "").toLowerCase().includes(q) ||
        (l.code || "").toLowerCase().includes(q) ||
        (l.propertyTitle || "").toLowerCase().includes(q) ||
        (l.phone || "").toLowerCase().includes(q);
      return okStage && okQ;
    });

    root.innerHTML = `
      <div class="surface-card p-5 space-y-4">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div class="flex flex-wrap gap-2 flex-1">
            <input id="lead-search" type="search" value="${esc(leadSearchQuery)}" placeholder="Cari nama, kode, unit, HP..."
              class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded w-full sm:w-64 focus:outline-none focus:border-[var(--accent-moss)]" />
            <select id="lead-filter" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded">
              <option value="all" ${leadFilterStage === "all" ? "selected" : ""}>Semua Tahapan (${allLeads.length})</option>
              ${STAGES.map((s) => `<option value="${s.key}" ${leadFilterStage === s.key ? "selected" : ""}>${esc(s.label)}</option>`).join("")}
            </select>
          </div>
          <div class="flex gap-2">
            <button id="export-leads-csv" class="px-3 py-2 text-xs font-medium border border-hairline rounded hover:border-[var(--accent-moss)] cursor-pointer">Ekspor CSV</button>
            <button id="toggle-add-lead" class="px-3 py-2 text-xs font-semibold bg-[var(--accent-moss)] text-[#F4F5F2] rounded hover:bg-[var(--accent-moss-hover)] cursor-pointer">+ Tambah Prospek</button>
          </div>
        </div>

        <form id="add-lead-form" class="hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-hairline">
          <input name="name" required placeholder="Nama lengkap prospek" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
          <input name="phone" required placeholder="No. WhatsApp (cth: 0812...)" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
          <input name="email" type="email" placeholder="Email (opsional)" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
          <select name="propertyId" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded">
            ${(d.properties || []).map((p) => `<option value="${esc(p.id)}">${esc(p.title.id)}</option>`).join("")}
          </select>
          <input name="visitDate" type="date" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
          <input name="visitTime" type="time" value="10:00" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
          <select name="scheme" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded">
            <option value="KPR">KPR</option>
            <option value="Tunai Bertahap">Tunai Bertahap</option>
            <option value="Tunai Keras">Tunai Keras</option>
          </select>
          <button type="submit" class="px-4 py-2 text-xs font-semibold bg-[var(--accent-moss)] text-[#F4F5F2] rounded cursor-pointer">Simpan Prospek</button>
        </form>
      </div>

      <div class="surface-card overflow-x-auto">
        <table class="w-full text-left border-collapse min-w-[780px] text-xs">
          <thead class="bg-[var(--bg-surface-alt)] border-b border-hairline font-mono-tabular text-[11px] uppercase text-muted">
            <tr>
              <th class="p-3.5">Kode &amp; Nama</th>
              <th class="p-3.5">Unit Diminati</th>
              <th class="p-3.5">Jadwal Survei</th>
              <th class="p-3.5">Skema</th>
              <th class="p-3.5">Tahapan CRM</th>
              <th class="p-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-hairline">
            ${filtered.map((l) => {
              const waPhone = String(l.phone || "").replace(/[^0-9]/g, "").replace(/^0/, "62");
              const waText = encodeURIComponent(`Halo ${l.name}, menindaklanjuti minat Anda (${l.code}) untuk unit ${l.propertyTitle} di Tumbuh Estate.`);
              return `
                <tr class="hover:bg-[var(--bg-surface-alt)]/50">
                  <td class="p-3.5">
                    <div class="font-mono-tabular text-[11px] text-bronze">${esc(l.code)}</div>
                    <div class="font-semibold text-primary">${esc(l.name)}</div>
                    <div class="text-muted">${esc(l.phone)}</div>
                  </td>
                  <td class="p-3.5">${esc(l.propertyTitle || "-")}</td>
                  <td class="p-3.5 font-mono-tabular">${esc(l.visitDate || "-")} ${esc(l.visitTime || "")}</td>
                  <td class="p-3.5">${esc(l.scheme || "-")}</td>
                  <td class="p-3.5">
                    <select data-lead-stage="${esc(l.code)}" class="px-2 py-1 text-xs bg-[var(--bg-canvas)] border border-hairline rounded">
                      ${STAGES.map((s) => `<option value="${s.key}" ${l.stage === s.key ? "selected" : ""}>${esc(s.label)}</option>`).join("")}
                    </select>
                  </td>
                  <td class="p-3.5 text-right space-x-2 whitespace-nowrap">
                    <a href="https://wa.me/${waPhone}?text=${waText}" target="_blank" rel="noopener noreferrer" class="text-[var(--success)] font-medium hover:underline">WA</a>
                    <button data-del-lead="${esc(l.code)}" class="text-[var(--danger)] hover:underline cursor-pointer">Hapus</button>
                  </td>
                </tr>
              `;
            }).join("") || `<tr><td colspan="6" class="p-8 text-center text-muted">Tidak ada prospek yang cocok dengan filter.</td></tr>`}
          </tbody>
        </table>
      </div>
    `;

    root.querySelector("#lead-search").addEventListener("input", (e) => {
      leadSearchQuery = e.target.value;
      render();
    });
    root.querySelector("#lead-filter").addEventListener("change", (e) => {
      leadFilterStage = e.target.value;
      render();
    });
    root.querySelector("#toggle-add-lead").addEventListener("click", () => {
      root.querySelector("#add-lead-form").classList.toggle("hidden");
    });

    root.querySelector("#add-lead-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const next = getData();
      const pid = fd.get("propertyId");
      const prop = (next.properties || []).find((p) => p.id === pid);
      const vDate = fd.get("visitDate") || "";
      const vTime = fd.get("visitTime") || "";

      if (vDate && vTime) {
        const conflict = (next.leads || []).find((l) => l.propertyId === pid && l.visitDate === vDate && l.visitTime === vTime);
        if (conflict) {
          toast(`Bentrok jadwal! Unit tersebut sudah dijadwalkan untuk ${conflict.name} (${conflict.code}).`, "error");
          return;
        }
      }

      const code = `TE-2026-${Math.floor(3200 + Math.random() * 6700)}`;
      next.leads.unshift({
        code,
        name: String(fd.get("name")).trim(),
        phone: String(fd.get("phone")).trim(),
        email: String(fd.get("email") || "").trim(),
        propertyId: pid,
        propertyTitle: prop ? prop.title.id : pid,
        visitDate: vDate,
        visitTime: vTime,
        stage: vDate ? "survei" : "calon",
        scheme: fd.get("scheme"),
        notes: "Ditambahkan manual melalui panel admin.",
        createdAt: new Date().toISOString()
      });
      saveData(next, `Prospek baru ditambahkan: ${code}`);
      toast(`Prospek ${code} berhasil disimpan.`);
      render();
    });

    root.querySelectorAll("[data-lead-stage]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const code = sel.getAttribute("data-lead-stage");
        const next = getData();
        const item = (next.leads || []).find((l) => l.code === code);
        if (item) {
          item.stage = sel.value;
          saveData(next, `Tahap prospek ${code} diubah menjadi ${stageLabel(sel.value)}`);
          toast(`Status ${code} diperbarui.`);
          render();
        }
      });
    });

    root.querySelectorAll("[data-del-lead]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.getAttribute("data-del-lead");
        confirmAction("Pindahkan ke Tempat Sampah?", `Data prospek ${code} akan dipindahkan ke tempat sampah dan tetap bisa dipulihkan.`, () => {
          const next = getData();
          const idx = next.leads.findIndex((l) => l.code === code);
          if (idx > -1) {
            const removed = next.leads.splice(idx, 1)[0];
            next.deletedItems = next.deletedItems || [];
            next.deletedItems.unshift({ type: "lead", label: `${removed.code} — ${removed.name}`, payload: removed });
            saveData(next, `Prospek ${code} dipindahkan ke tempat sampah`);
            toast(`${code} dipindahkan ke tempat sampah.`);
            render();
          }
        });
      });
    });

    root.querySelector("#export-leads-csv").addEventListener("click", () => {
      const headers = ["Kode", "Nama", "Telepon", "Email", "Unit", "Tanggal Survei", "Jam", "Skema", "Tahap"];
      const rows = filtered.map((l) => [l.code, l.name, l.phone, l.email, l.propertyTitle, l.visitDate, l.visitTime, l.scheme, stageLabel(l.stage)]);
      const csv = [headers, ...rows].map((r) => r.map((v) => `"${String(v || "").replace(/"/g, '""')}"`).join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "tumbuh-estate-prospek.csv";
      a.click();
      URL.revokeObjectURL(url);
      toast("File CSV prospek berhasil diunduh.");
    });
  }

  // ---------- 3. UNITS & LIVE STATUS ----------
  function renderUnits(root, d) {
    const props = d.properties || [];
    root.innerHTML = `
      <div class="surface-card p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="font-display text-lg font-semibold">Inventori Unit Properti</h2>
          <p class="text-xs text-secondary">Perubahan harga &amp; status langsung tampil pada halaman Katalog dan Detail publik.</p>
        </div>
        <button id="toggle-add-unit" class="px-3.5 py-2 text-xs font-semibold bg-[var(--accent-moss)] text-[#F4F5F2] rounded cursor-pointer">+ Tambah Unit</button>
      </div>

      <form id="add-unit-form" class="hidden surface-card p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <input name="code" required placeholder="Kode (cth: TE-NEW-07)" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
        <input name="title" required placeholder="Nama tipe unit" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
        <select name="type" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded">
          <option value="rumah">Rumah Tapak</option>
          <option value="apartemen">Apartemen</option>
          <option value="tanah">Tanah Kavling</option>
          <option value="komersial">Komersial</option>
        </select>
        <input name="location" required placeholder="Klaster / Lokasi" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
        <input name="price" type="number" required placeholder="Harga IDR" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
        <input name="landArea" type="number" required placeholder="Luas Tanah (m²)" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
        <input name="buildingArea" type="number" required placeholder="Luas Bangunan (m²)" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
        <button type="submit" class="px-4 py-2 text-xs font-semibold bg-[var(--accent-moss)] text-[#F4F5F2] rounded cursor-pointer">Simpan Unit</button>
      </form>

      <div class="grid grid-cols-1 gap-4">
        ${props.map((p) => `
          <div class="surface-card p-4 flex flex-col md:flex-row gap-4 items-start md:items-center">
            <img src="../assets/images/${esc(p.image)}" alt="${esc(p.title.id)}" class="w-full md:w-28 h-24 object-cover rounded border border-hairline shrink-0" />
            <div class="flex-1 min-w-0 space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-mono-tabular text-[11px] text-bronze">${esc(p.code)}</span>
                ${statusBadge(p.status)}
              </div>
              <div class="font-display font-semibold text-base truncate">${esc(p.title.id)}</div>
              <div class="text-xs text-muted">${esc(p.location)} · LT ${p.landArea} m² · LB ${p.buildingArea} m² · ${esc(p.certificate)}</div>
            </div>
            <div class="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <input data-unit-price="${esc(p.id)}" type="number" value="${p.price}" class="w-36 px-2.5 py-1.5 text-xs font-mono-tabular bg-[var(--bg-canvas)] border border-hairline rounded" />
              <select data-unit-status="${esc(p.id)}" class="px-2.5 py-1.5 text-xs bg-[var(--bg-canvas)] border border-hairline rounded">
                ${UNIT_STATUS.map((s) => `<option value="${s.key}" ${p.status === s.key ? "selected" : ""}>${esc(s.label)}</option>`).join("")}
              </select>
              <button data-save-unit="${esc(p.id)}" class="px-3 py-1.5 text-xs font-semibold bg-[var(--accent-moss)] text-[#F4F5F2] rounded cursor-pointer">Simpan</button>
              <button data-del-unit="${esc(p.id)}" class="px-2.5 py-1.5 text-xs text-[var(--danger)] border border-[var(--danger)]/30 rounded cursor-pointer">Hapus</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;

    root.querySelector("#toggle-add-unit").addEventListener("click", () => {
      root.querySelector("#add-unit-form").classList.toggle("hidden");
    });

    root.querySelector("#add-unit-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const next = getData();
      const title = String(fd.get("title")).trim();
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Math.floor(Math.random() * 99);
      const typeMap = {
        rumah: { id: "Rumah Tapak", en: "Landed House" },
        apartemen: { id: "Apartemen", en: "Apartment" },
        tanah: { id: "Tanah Kavling", en: "Land Plot" },
        komersial: { id: "Komersial", en: "Commercial" }
      };
      const t = fd.get("type");
      next.properties.push({
        id,
        code: String(fd.get("code")).trim(),
        title: { id: title, en: title },
        type: t,
        typeLabel: typeMap[t] || typeMap.rumah,
        location: String(fd.get("location")).trim(),
        coords: "6°18'S 106°39'E",
        price: Number(fd.get("price")),
        landArea: Number(fd.get("landArea")),
        buildingArea: Number(fd.get("buildingArea")),
        bedrooms: 3,
        bathrooms: 2,
        carport: 2,
        floors: 2,
        certificate: "SHM (Contoh)",
        status: "tersedia",
        image: "01-tumbuh-residence-hero.jpg",
        summary: { id: "Unit baru ditambahkan melalui Admin CMS.", en: "Newly added unit via Admin CMS." },
        specs: { id: ["Spesifikasi dapat disesuaikan melalui JSON/SQL"], en: ["Specifications customizable via JSON/SQL"] }
      });
      saveData(next, `Unit baru ditambahkan: ${title}`);
      toast("Unit properti baru berhasil ditambahkan.");
      render();
    });

    root.querySelectorAll("[data-save-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-save-unit");
        const next = getData();
        const u = next.properties.find((p) => p.id === id);
        if (!u) return;
        const priceEl = root.querySelector(`[data-unit-price="${id}"]`);
        const statusEl = root.querySelector(`[data-unit-status="${id}"]`);
        u.price = Number(priceEl.value || u.price);
        u.status = statusEl.value;
        saveData(next, `Unit ${u.code} diperbarui (${u.status}, ${formatIDR(u.price)})`);
        toast(`Status & harga ${u.code} tersimpan.`);
        render();
      });
    });

    root.querySelectorAll("[data-del-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-del-unit");
        confirmAction("Hapus Unit dari Katalog?", "Unit akan dipindahkan ke Tempat Sampah dan dapat dipulihkan kapan saja.", () => {
          const next = getData();
          const idx = next.properties.findIndex((p) => p.id === id);
          if (idx > -1) {
            const removed = next.properties.splice(idx, 1)[0];
            next.deletedItems = next.deletedItems || [];
            next.deletedItems.unshift({ type: "property", label: `${removed.code} — ${removed.title.id}`, payload: removed });
            saveData(next, `Unit ${removed.code} dipindahkan ke tempat sampah`);
            toast("Unit dipindahkan ke tempat sampah.");
            render();
          }
        });
      });
    });
  }

  // ---------- 4. SURVEY CALENDAR ----------
  function renderSurveys(root, d) {
    const visits = (d.leads || [])
      .filter((l) => l.visitDate)
      .sort((a, b) => (a.visitDate + a.visitTime).localeCompare(b.visitDate + b.visitTime));

    root.innerHTML = `
      <div class="surface-card p-5 space-y-2">
        <h2 class="font-display text-lg font-semibold">Kalender Kunjungan Lokasi</h2>
        <p class="text-xs text-secondary">Proteksi anti-bentrok aktif: sistem menolak jadwal ganda pada unit, tanggal, dan jam yang persis sama.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${visits.map((v) => {
          const waPhone = String(v.phone || "").replace(/[^0-9]/g, "").replace(/^0/, "62");
          const msg = encodeURIComponent(`Halo ${v.name}, ini pengingat jadwal survei unit ${v.propertyTitle} di Tumbuh Estate pada ${v.visitDate} pukul ${v.visitTime}. Sampai bertemu di Galeri Pemasaran!`);
          return `
            <div class="surface-card p-5 space-y-3">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <div class="font-mono-tabular text-xs text-bronze">${esc(v.visitDate)} · ${esc(v.visitTime)} WIB</div>
                  <div class="font-display text-lg font-semibold">${esc(v.name)}</div>
                </div>
                <span class="px-2 py-0.5 text-[10px] font-mono-tabular uppercase border border-hairline rounded">${esc(stageLabel(v.stage))}</span>
              </div>
              <div class="text-xs text-secondary">
                <div><strong>Unit:</strong> ${esc(v.propertyTitle)}</div>
                <div><strong>Kode:</strong> ${esc(v.code)} · <strong>Skema:</strong> ${esc(v.scheme || "-")}</div>
                <div class="text-muted mt-1">${esc(v.notes || "")}</div>
              </div>
              <div class="pt-2 border-t border-hairline flex items-center justify-between text-xs">
                <a href="https://wa.me/${waPhone}?text=${msg}" target="_blank" rel="noopener noreferrer" class="text-[var(--success)] font-semibold hover:underline">Kirim Pengingat WA →</a>
                <span class="font-mono-tabular text-muted">${esc(v.phone)}</span>
              </div>
            </div>
          `;
        }).join("") || `<div class="surface-card p-8 text-center text-sm text-muted md:col-span-2">Belum ada jadwal survei terjadwal.</div>`}
      </div>
    `;
  }

  // ---------- 5. BROCHURES ----------
  function renderBrochures(root, d) {
    const list = d.brochures || [];
    root.innerHTML = `
      <div class="surface-card p-5 space-y-4">
        <div>
          <h2 class="font-display text-lg font-semibold">Dokumen &amp; Brosur PDF</h2>
          <p class="text-xs text-secondary">Tambahkan tautan PDF brosur asli Anda (misalnya tautan publik Supabase Storage atau Google Drive).</p>
        </div>
        <form id="add-brochure-form" class="grid grid-cols-1 md:grid-cols-4 gap-3 pt-3 border-t border-hairline">
          <input name="title" required placeholder="Judul brosur" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded md:col-span-2" />
          <input name="size" required placeholder="Ukuran (cth: 3.5 MB · PDF)" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
          <input name="url" placeholder="URL PDF (opsional)" class="px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
          <button type="submit" class="md:col-span-4 sm:w-auto px-4 py-2 text-xs font-semibold bg-[var(--accent-moss)] text-[#F4F5F2] rounded cursor-pointer">+ Tambah Brosur</button>
        </form>
      </div>

      <div class="space-y-3">
        ${list.map((b) => `
          <div class="surface-card p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="font-mono-tabular text-[11px] text-bronze">${esc(b.id)} · Diperbarui ${esc(b.updated)}</div>
              <div class="font-semibold text-sm">${esc(b.title)}</div>
              <div class="text-xs text-muted">${esc(b.size)}</div>
            </div>
            <button data-del-brochure="${esc(b.id)}" class="px-3 py-1.5 text-xs text-[var(--danger)] border border-[var(--danger)]/30 rounded cursor-pointer">Hapus</button>
          </div>
        `).join("")}
      </div>
    `;

    root.querySelector("#add-brochure-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const next = getData();
      const id = `BR-0${(next.brochures || []).length + 1}`;
      next.brochures.push({
        id,
        title: String(fd.get("title")).trim(),
        size: String(fd.get("size")).trim(),
        updated: new Date().toISOString().slice(0, 10),
        url: String(fd.get("url") || "#").trim()
      });
      saveData(next, `Brosur baru ditambahkan: ${id}`);
      toast("Brosur berhasil ditambahkan.");
      render();
    });

    root.querySelectorAll("[data-del-brochure]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-del-brochure");
        const next = getData();
        next.brochures = next.brochures.filter((b) => b.id !== id);
        saveData(next, `Brosur ${id} dihapus`);
        toast("Brosur dihapus.");
        render();
      });
    });
  }

  // ---------- 6. GALLERY & WEBP COMPRESSOR ----------
  function renderGallery(root, d) {
    const imgs = d.images || [];
    const vids = d.videos || [];
    root.innerHTML = `
      <div class="surface-card p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="font-display text-lg font-semibold">Kompresor Foto ke WebP (Otomatis di Browser)</h2>
            <p class="text-xs text-secondary">Unggah foto properti JPG/PNG agar otomatis dikecilkan dan dikonversi ke WebP (kualitas 82%) sebelum di-upload ke hosting.</p>
          </div>
          <span class="font-mono-tabular text-xs px-2.5 py-1 border border-hairline rounded">Foto Aktif: <strong>${imgs.length} / 30</strong></span>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <input id="webp-file-input" type="file" accept="image/*" class="text-xs" />
          <span id="webp-status" class="text-xs text-muted"></span>
        </div>
        <div id="webp-preview" class="hidden pt-3 border-t border-hairline flex flex-wrap items-center gap-4">
          <img id="webp-img-el" class="w-40 h-28 object-cover rounded border border-hairline" alt="Pratinjau WebP" />
          <div class="space-y-2 text-xs">
            <div id="webp-meta" class="font-mono-tabular text-secondary"></div>
            <a id="webp-download" download="tumbuh-estate-optimized.webp" class="inline-block px-4 py-2 bg-[var(--accent-moss)] text-[#F4F5F2] rounded font-semibold">Unduh File .WebP</a>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${imgs.map((im) => `
          <div class="surface-card overflow-hidden">
            <img src="../assets/images/${esc(im.file)}" alt="${esc(im.alt.id)}" class="w-full h-40 object-cover" />
            <div class="p-3.5 space-y-1">
              <div class="font-mono-tabular text-[11px] text-bronze">${esc(im.id)} · ${esc(im.category)}</div>
              <div class="font-semibold text-sm">${esc(im.title.id)}</div>
              <div class="text-[11px] text-muted">Digunakan di: ${esc(im.pages)}</div>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="surface-card p-5 space-y-3">
        <h3 class="font-display text-base font-semibold">Slot Video Embed (${vids.length} / 3)</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          ${vids.map((v) => `
            <div class="p-3 border border-hairline rounded bg-[var(--bg-canvas)] space-y-1">
              <div class="font-mono-tabular text-bronze">${esc(v.id)} · ${esc(v.provider)} · ${esc(v.duration)}</div>
              <div class="font-semibold">${esc(v.title.id)}</div>
              <div class="text-muted truncate">${esc(v.embedUrl)}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    root.querySelector("#webp-file-input").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const status = root.querySelector("#webp-status");
      status.textContent = "Memproses gambar...";
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const maxW = 1600;
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          canvas.toBlob((blob) => {
            if (!blob) {
              status.textContent = "Gagal mengonversi gambar.";
              return;
            }
            const url = URL.createObjectURL(blob);
            root.querySelector("#webp-img-el").src = url;
            root.querySelector("#webp-download").href = url;
            const origKB = Math.round(file.size / 1024);
            const newKB = Math.round(blob.size / 1024);
            root.querySelector("#webp-meta").textContent = `${origKB} KB → ${newKB} KB (hemat ${Math.max(0, 100 - Math.round((newKB / Math.max(1, origKB)) * 100))}%) · ${canvas.width}×${canvas.height}px`;
            root.querySelector("#webp-preview").classList.remove("hidden");
            status.textContent = "Selesai dikonversi ke WebP!";
            toast("Foto berhasil dikompresi ke WebP.");
          }, "image/webp", 0.82);
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // ---------- 7. ANNOUNCEMENT, ARTICLES, FAQ ----------
  function renderContent(root, d) {
    const ann = (d.meta && d.meta.announcement) || { active: false, text: { id: "", en: "" } };
    root.innerHTML = `
      <form id="announcement-form" class="surface-card p-6 space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="font-display text-lg font-semibold">Pita Pengumuman Atas Website</h2>
          <label class="flex items-center gap-2 text-xs font-medium cursor-pointer">
            <input name="active" type="checkbox" ${ann.active ? "checked" : ""} /> Aktifkan Pita
          </label>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label class="block text-[11px] uppercase text-muted mb-1">Teks Bahasa Indonesia</label>
            <input name="textId" value="${esc(ann.text.id)}" class="w-full px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
          </div>
          <div>
            <label class="block text-[11px] uppercase text-muted mb-1">Teks Bahasa Inggris</label>
            <input name="textEn" value="${esc(ann.text.en)}" class="w-full px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
          </div>
        </div>
        <button type="submit" class="px-4 py-2 text-xs font-semibold bg-[var(--accent-moss)] text-[#F4F5F2] rounded cursor-pointer">Simpan Pengumuman</button>
      </form>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div class="surface-card p-5 space-y-3">
          <h3 class="font-display text-base font-semibold">Daftar Artikel Edukasi (${(d.articles || []).length})</h3>
          <form id="add-article-form" class="space-y-2 pb-3 border-b border-hairline">
            <input name="title" required placeholder="Judul artikel baru" class="w-full px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
            <input name="excerpt" required placeholder="Ringkasan singkat SEO" class="w-full px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
            <button type="submit" class="px-3 py-1.5 text-xs font-semibold bg-[var(--accent-moss)] text-[#F4F5F2] rounded cursor-pointer">+ Tambah Artikel</button>
          </form>
          <div class="space-y-2 text-xs">
            ${(d.articles || []).map((a) => `
              <div class="p-3 border border-hairline rounded flex justify-between gap-2">
                <div>
                  <div class="font-mono-tabular text-[10px] text-bronze">${esc(a.date)} · ${esc(a.category)}</div>
                  <div class="font-semibold">${esc(a.title.id)}</div>
                </div>
                <button data-del-art="${esc(a.id)}" class="text-[var(--danger)] shrink-0 cursor-pointer">Hapus</button>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="surface-card p-5 space-y-3">
          <h3 class="font-display text-base font-semibold">Daftar FAQ &amp; Legalitas (${(d.faqs || []).length})</h3>
          <form id="add-faq-form" class="space-y-2 pb-3 border-b border-hairline">
            <input name="q" required placeholder="Pertanyaan baru" class="w-full px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
            <input name="a" required placeholder="Jawaban jelas &amp; singkat" class="w-full px-3 py-2 text-xs bg-[var(--bg-canvas)] border border-hairline rounded" />
            <button type="submit" class="px-3 py-1.5 text-xs font-semibold bg-[var(--accent-moss)] text-[#F4F5F2] rounded cursor-pointer">+ Tambah FAQ</button>
          </form>
          <div class="space-y-2 text-xs">
            ${(d.faqs || []).map((f, i) => `
              <div class="p-3 border border-hairline rounded flex justify-between gap-2">
                <div>
                  <div class="font-semibold">${esc(f.q.id)}</div>
                  <div class="text-muted mt-0.5">${esc(f.a.id)}</div>
                </div>
                <button data-del-faq="${i}" class="text-[var(--danger)] shrink-0 cursor-pointer">Hapus</button>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    root.querySelector("#announcement-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const next = getData();
      next.meta.announcement = {
        active: fd.get("active") === "on",
        text: { id: String(fd.get("textId")), en: String(fd.get("textEn")) },
        link: "pages/jadwalkan-survei-kontak.html"
      };
      saveData(next, "Pita pengumuman website diperbarui");
      toast("Pita pengumuman berhasil disimpan.");
    });

    root.querySelector("#add-article-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const next = getData();
      const title = String(fd.get("title")).trim();
      const excerpt = String(fd.get("excerpt")).trim();
      next.articles.unshift({
        id: "ART-" + Date.now().toString().slice(-4),
        date: new Date().toISOString().slice(0, 10),
        category: "Wawasan",
        image: "03-tumbuh-estate-aerial.jpg",
        title: { id: title, en: title },
        excerpt: { id: excerpt, en: excerpt }
      });
      saveData(next, `Artikel baru ditambahkan: ${title}`);
      toast("Artikel baru berhasil ditambahkan.");
      render();
    });

    root.querySelectorAll("[data-del-art]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-del-art");
        const next = getData();
        next.articles = next.articles.filter((a) => a.id !== id);
        saveData(next, `Artikel ${id} dihapus`);
        render();
      });
    });

    root.querySelector("#add-faq-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const next = getData();
      const q = String(fd.get("q")).trim();
      const a = String(fd.get("a")).trim();
      next.faqs.push({ cat: "umum", q: { id: q, en: q }, a: { id: a, en: a } });
      saveData(next, "FAQ baru ditambahkan");
      toast("FAQ berhasil ditambahkan.");
      render();
    });

    root.querySelectorAll("[data-del-faq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-del-faq"));
        const next = getData();
        next.faqs.splice(idx, 1);
        saveData(next, "FAQ dihapus");
        render();
      });
    });
  }

  // ---------- 8. SETTINGS & SEO ----------
  function renderSettings(root, d) {
    const m = d.meta || {};
    root.innerHTML = `
      <form id="settings-form" class="surface-card p-6 space-y-4">
        <h2 class="font-display text-lg font-semibold">Identitas &amp; Kontak Utama</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label class="block text-[11px] uppercase text-muted mb-1">Nama Brand</label>
            <input name="brandName" value="${esc(m.brandName)}" class="w-full px-3 py-2 bg-[var(--bg-canvas)] border border-hairline rounded" />
          </div>
          <div>
            <label class="block text-[11px] uppercase text-muted mb-1">Nomor WhatsApp (628...)</label>
            <input name="whatsapp" value="${esc(m.whatsapp)}" class="w-full px-3 py-2 font-mono-tabular bg-[var(--bg-canvas)] border border-hairline rounded" />
          </div>
          <div>
            <label class="block text-[11px] uppercase text-muted mb-1">Telepon Tampilan</label>
            <input name="phone" value="${esc(m.phone)}" class="w-full px-3 py-2 font-mono-tabular bg-[var(--bg-canvas)] border border-hairline rounded" />
          </div>
          <div>
            <label class="block text-[11px] uppercase text-muted mb-1">Email Pemasaran</label>
            <input name="email" type="email" value="${esc(m.email)}" class="w-full px-3 py-2 bg-[var(--bg-canvas)] border border-hairline rounded" />
          </div>
          <div class="md:col-span-2">
            <label class="block text-[11px] uppercase text-muted mb-1">Alamat Galeri Pemasaran</label>
            <input name="address" value="${esc(m.address)}" class="w-full px-3 py-2 bg-[var(--bg-canvas)] border border-hairline rounded" />
          </div>
        </div>
        <button type="submit" class="px-4 py-2 text-xs font-semibold bg-[var(--accent-moss)] text-[#F4F5F2] rounded cursor-pointer">Simpan Pengaturan</button>
      </form>

      <div class="surface-card p-6 space-y-3">
        <h2 class="font-display text-lg font-semibold">Ringkasan Kesiapan SEO Tingkat Tinggi</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          <div class="p-3 border border-hairline rounded bg-[var(--bg-canvas)]"><strong class="text-[var(--success)]">✓ 15 Halaman HTML Unik</strong><br/><span class="text-muted">Title &amp; Meta Description khusus per halaman.</span></div>
          <div class="p-3 border border-hairline rounded bg-[var(--bg-canvas)]"><strong class="text-[var(--success)]">✓ Schema.org JSON-LD</strong><br/><span class="text-muted">RealEstateAgent, Residence, FAQPage, ImageGallery.</span></div>
          <div class="p-3 border border-hairline rounded bg-[var(--bg-canvas)]"><strong class="text-[var(--success)]">✓ Canonical, OG &amp; Twitter Card</strong><br/><span class="text-muted">Siap dibagikan rapi ke WhatsApp &amp; media sosial.</span></div>
          <div class="p-3 border border-hairline rounded bg-[var(--bg-canvas)]"><strong class="text-[var(--success)]">✓ robots.txt &amp; sitemap.xml</strong><br/><span class="text-muted">Siap didaftarkan ke Google Search Console.</span></div>
          <div class="p-3 border border-hairline rounded bg-[var(--bg-canvas)]"><strong class="text-[var(--success)]">✓ Bilingual ID / EN</strong><br/><span class="text-muted">Ramah pengunjung domestik maupun ekspatriat.</span></div>
          <div class="p-3 border border-hairline rounded bg-[var(--bg-canvas)]"><strong class="text-[var(--warning)]">! Domain Contoh</strong><br/><span class="text-muted">Ganti domain di canonical &amp; sitemap saat live.</span></div>
        </div>
      </div>
    `;

    root.querySelector("#settings-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const next = getData();
      next.meta.brandName = String(fd.get("brandName")).trim();
      next.meta.whatsapp = String(fd.get("whatsapp")).trim();
      next.meta.phone = String(fd.get("phone")).trim();
      next.meta.email = String(fd.get("email")).trim();
      next.meta.address = String(fd.get("address")).trim();
      saveData(next, "Pengaturan brand & kontak diperbarui");
      toast("Pengaturan utama tersimpan.");
    });
  }

  // ---------- 9. SYSTEM (LOG, RECYCLE BIN, BACKUP, RESET) ----------
  function renderSystem(root, d) {
    const trash = d.deletedItems || [];
    root.innerHTML = `
      <div class="surface-card p-6 space-y-4">
        <h2 class="font-display text-lg font-semibold">Backup, Pulihkan &amp; Reset Data Demo</h2>
        <div class="flex flex-wrap gap-3">
          <button id="btn-backup-json" class="px-4 py-2 text-xs font-semibold bg-[var(--accent-moss)] text-[#F4F5F2] rounded cursor-pointer">Unduh Backup JSON</button>
          <label class="px-4 py-2 text-xs font-medium border border-hairline rounded cursor-pointer hover:border-[var(--accent-moss)]">
            Impor Backup JSON
            <input id="input-import-json" type="file" accept=".json" class="hidden" />
          </label>
          <button id="btn-reset-demo" class="px-4 py-2 text-xs font-semibold border border-[var(--danger)]/40 text-[var(--danger)] rounded hover:bg-[var(--danger)]/10 cursor-pointer">Reset ke Data Demo Awal</button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div class="surface-card p-5 space-y-3">
          <h3 class="font-display text-base font-semibold">Tempat Sampah (${trash.length})</h3>
          <div class="space-y-2 text-xs">
            ${trash.map((item, i) => `
              <div class="p-3 border border-hairline rounded flex items-center justify-between gap-2">
                <div>
                  <span class="font-mono-tabular text-[10px] uppercase text-bronze">${esc(item.type)}</span>
                  <div class="font-medium">${esc(item.label)}</div>
                </div>
                <div class="flex gap-2 shrink-0">
                  <button data-restore="${i}" class="text-[var(--success)] font-semibold cursor-pointer">Pulihkan</button>
                  <button data-purge="${i}" class="text-[var(--danger)] cursor-pointer">Hapus Permanen</button>
                </div>
              </div>
            `).join("") || `<div class="text-muted">Tempat sampah kosong.</div>`}
          </div>
        </div>

        <div class="surface-card p-5 space-y-3">
          <h3 class="font-display text-base font-semibold">Log Aktivitas (${(d.activityLog || []).length})</h3>
          <div class="space-y-2 max-h-80 overflow-y-auto pr-1 divide-y divide-hairline text-xs">
            ${(d.activityLog || []).map((l) => `
              <div class="pt-2 first:pt-0">
                <div class="font-mono-tabular text-[10px] text-muted">${esc(l.time)}</div>
                <div>${esc(l.text)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    root.querySelector("#btn-backup-json").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(getData(), null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `tumbuh-estate-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast("Backup JSON berhasil diunduh.");
    });

    root.querySelector("#input-import-json").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (!parsed.properties || !parsed.leads) throw new Error("Format tidak valid");
          saveData(parsed, "Backup JSON berhasil diimpor");
          toast("Data berhasil dipulihkan dari JSON.");
          render();
        } catch (err) {
          toast("File JSON tidak valid untuk Tumbuh Estate.", "error");
        }
      };
      reader.readAsText(file);
    });

    root.querySelector("#btn-reset-demo").addEventListener("click", () => {
      confirmAction("Reset Semua Data Demo?", "Semua perubahan lokal di browser akan dikembalikan ke data contoh awal.", () => {
        window.TE_STORE.reset();
        toast("Data demo berhasil dikembalikan ke kondisi awal.");
        render();
      });
    });

    root.querySelectorAll("[data-restore]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-restore"));
        const next = getData();
        const item = next.deletedItems.splice(idx, 1)[0];
        if (!item) return;
        if (item.type === "lead") next.leads.unshift(item.payload);
        else if (item.type === "property") next.properties.push(item.payload);
        saveData(next, `Data dipulihkan dari sampah: ${item.label}`);
        toast("Data berhasil dipulihkan.");
        render();
      });
    });

    root.querySelectorAll("[data-purge]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-purge"));
        const next = getData();
        const item = next.deletedItems.splice(idx, 1)[0];
        saveData(next, `Data dihapus permanen: ${item ? item.label : ""}`);
        render();
      });
    });
  }

  // ---------- 10. BUILT-IN GUIDE ----------
  function renderGuide(root) {
    root.innerHTML = `
      <div class="surface-card p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="font-display text-2xl font-semibold">Panduan Singkat Penggunaan Dashboard</h2>
            <p class="text-sm text-secondary">Penjelasan sederhana tiap menu dan kegunaannya dalam operasional harian.</p>
          </div>
          <a href="panduan.html" target="_blank" rel="noopener noreferrer" class="px-4 py-2 text-xs font-semibold bg-[var(--accent-bronze)] text-white rounded">Buka Panduan Lengkap ↗</a>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm pt-2">
          <div class="p-4 border border-hairline rounded"><strong>Ringkasan &amp; Pipeline:</strong> Pantau total prospek, corong konversi, unit tersedia, dan aktivitas terbaru.</div>
          <div class="p-4 border border-hairline rounded"><strong>CRM Prospek / Leads:</strong> Kelola data calon pembeli, ganti status tahapan, follow up via WhatsApp, atau ekspor CSV.</div>
          <div class="p-4 border border-hairline rounded"><strong>Unit &amp; Status Live:</strong> Update status <em>Tersedia / Dipesan / Terjual</em> dan harga indikatif agar langsung sinkron dengan katalog web.</div>
          <div class="p-4 border border-hairline rounded"><strong>Jadwal Survei:</strong> Daftar kunjungan lokasi lengkap fitur anti-bentrok dan tombol pengingat WhatsApp.</div>
          <div class="p-4 border border-hairline rounded"><strong>Brosur PDF:</strong> Atur tautan dokumen brosur masterplan, denah, dan panduan KPR terbaru.</div>
          <div class="p-4 border border-hairline rounded"><strong>Galeri &amp; Kompres WebP:</strong> Pantau kuota maksimal 30 foto unik dan ubah foto besar menjadi WebP ringan otomatis.</div>
          <div class="p-4 border border-hairline rounded"><strong>Pengumuman, Artikel &amp; FAQ:</strong> Edit pita promo atas, tambah artikel edukasi SEO, dan perbarui tanya jawab legalitas.</div>
          <div class="p-4 border border-hairline rounded"><strong>Pengaturan, Log &amp; Backup:</strong> Ganti kontak utama, lihat status SEO, pulihkan data dari sampah, dan simpan backup JSON.</div>
        </div>
      </div>
    `;
  }

  // Bind navigation & global controls
  document.querySelectorAll(".admin-nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTab = btn.getAttribute("data-tab");
      document.getElementById("admin-nav").classList.add("hidden");
      document.getElementById("admin-nav").classList.remove("flex");
      render();
    });
  });

  const mobileToggle = document.getElementById("mobile-nav-toggle");
  if (mobileToggle) {
    mobileToggle.addEventListener("click", () => {
      const nav = document.getElementById("admin-nav");
      nav.classList.toggle("hidden");
      nav.classList.toggle("flex");
    });
  }

  document.getElementById("admin-theme-toggle").addEventListener("click", () => {
    const dark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("te_theme", dark ? "dark" : "light"); } catch (e) {}
  });

  document.getElementById("admin-logout-btn").addEventListener("click", () => {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = "login.html";
  });

  // Session countdown display
  function tickTimer() {
    const el = document.getElementById("session-timer");
    if (!el) return;
    const rem = Math.max(0, Math.floor((session.expiresAt - Date.now()) / 60000));
    el.textContent = `· Sesi aktif ${rem} mnt`;
  }
  tickTimer();
  setInterval(tickTimer, 60000);

  render();
})();
