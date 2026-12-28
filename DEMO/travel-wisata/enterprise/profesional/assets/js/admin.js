/**
 * NUSA LANGKAH — Panel Admin & CMS Controller (MODE DEMO — localStorage)
 * Untuk produksi, sambungkan ke Supabase Auth & Database sesuai KONFIGURASI_DAN_INTEGRASI.txt
 */
(function () {
  // Check session
  let session = null;
  try {
    session = JSON.parse(sessionStorage.getItem("nl_admin_session") || "null");
  } catch {}
  if (!session || Date.now() > session.expiresAt) {
    sessionStorage.removeItem("nl_admin_session");
    window.location.replace("login.html");
    return;
  }

  const root = document.getElementById("admin-view-root");
  const titleEl = document.getElementById("admin-page-title");
  const bcEl = document.getElementById("admin-breadcrumb");
  let activeTab = "overview";
  let bookingSearch = "";
  let bookingFilter = "all";

  const formatIDR = (n) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(n || 0));
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const getText = (v) => (typeof v === "string" ? v : (v && (v.id || v.en)) || "");

  function load() { return window.NL_STORE.load(); }
  function save(d, logText) {
    if (logText) {
      d.activityLog = d.activityLog || [];
      d.activityLog.unshift({ time: new Date().toISOString().slice(0, 16).replace("T", " "), text: logText });
    }
    window.NL_STORE.save(d);
    updateCounters(d);
  }

  function toast(msg) {
    let el = document.getElementById("nl-admin-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "nl-admin-toast";
      el.className = "nl-toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("is-open");
    clearTimeout(window.__admToast);
    window.__admToast = setTimeout(() => el.classList.remove("is-open"), 2800);
  }

  function helpBox(heading, desc) {
    return `<div class="surface-alt border border-hairline p-4 rounded-sm text-xs text-secondary flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div><strong class="text-primary">${esc(heading)}</strong> — ${esc(desc)}</div>
      <button type="button" class="underline text-accent font-medium bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap" data-jump-guide>Lihat panduan lengkap</button>
    </div>`;
  }

  function updateCounters(d) {
    const newCount = (d.bookings || []).filter((b) => b.status === "pemesanan").length;
    const badge = document.getElementById("nav-new-count");
    if (badge) badge.textContent = newCount ? newCount + " baru" : "";
    const imgBadge = document.getElementById("nav-img-count");
    if (imgBadge) imgBadge.textContent = (d.images || []).length + "/30";
  }

  function downloadFile(name, content, mime) {
    const blob = new Blob([content], { type: mime });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function renderTab(tab) {
    activeTab = tab;
    const d = load();
    updateCounters(d);
    document.querySelectorAll("#admin-nav .admin-nav-btn").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-tab") === tab);
    });

    const titles = {
      overview: "Ringkasan Operasional",
      bookings: "Pesanan & Daftar Peserta",
      departures: "Jadwal Keberangkatan & Kuota",
      packages: "Paket & Penyusun Itinerary",
      pickups: "Titik Penjemputan",
      media: "Galeri & Kompres WebP",
      content: "Promo, Testimoni & FAQ",
      settings: "Pengaturan Identitas & SEO",
      backup: "Riwayat Aktivitas & Cadangan",
      guide: "Panduan Penggunaan Admin"
    };
    titleEl.textContent = titles[tab] || "Panel Admin";
    bcEl.textContent = "Panel Admin / " + (titles[tab] || "");

    if (tab === "overview") renderOverview(d);
    else if (tab === "bookings") renderBookings(d);
    else if (tab === "departures") renderDepartures(d);
    else if (tab === "packages") renderPackages(d);
    else if (tab === "pickups") renderPickups(d);
    else if (tab === "media") renderMedia(d);
    else if (tab === "content") renderContent(d);
    else if (tab === "settings") renderSettings(d);
    else if (tab === "backup") renderBackup(d);
    else if (tab === "guide") renderGuide();

    root.querySelectorAll("[data-jump-guide]").forEach((btn) => btn.addEventListener("click", () => renderTab("guide")));
  }

  function renderOverview(d) {
    const bookings = d.bookings || [];
    const deps = d.departures || [];
    const pending = bookings.filter((b) => b.status === "pemesanan").length;
    const seatsLeft = deps.reduce((acc, x) => acc + Number(x.quotaLeft || 0), 0);
    const estRevenue = bookings.filter((b) => b.status !== "batal").reduce((acc, x) => acc + Number(x.estimatedTotal || 0), 0);
    const topPkg = (d.packages || []).slice().sort((a, b) => (b.bookedCount || 0) - (a.bookedCount || 0))[0];
    const bars = [2, 4, 3, 5, 4, 7, 6, 8, 5, 9, 6, 7];

    root.innerHTML = `
      ${helpBox("Fungsi Ringkasan", "Menampilkan keberangkatan terdekat, sisa kuota kursi, pesanan yang perlu dikonfirmasi, serta paket paling diminati.")}
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div class="surface-card p-5 space-y-1"><div class="text-xs text-muted">Pesanan Perlu Konfirmasi</div><div class="font-display text-4xl font-semibold text-primary tabular-nums">${pending}</div><div class="text-xs text-brass">Total ${bookings.length} data demo</div></div>
        <div class="surface-card p-5 space-y-1"><div class="text-xs text-muted">Sisa Kuota Terjadwal</div><div class="font-display text-4xl font-semibold text-primary tabular-nums">${seatsLeft}</div><div class="text-xs text-muted">${deps.length} jadwal aktif</div></div>
        <div class="surface-card p-5 space-y-1"><div class="text-xs text-muted">Estimasi Nilai Pemesanan</div><div class="font-mono-tabular text-xl font-semibold text-primary pt-2">${formatIDR(estRevenue)}</div><div class="text-xs text-muted">Akumulasi contoh (DEMO)</div></div>
        <div class="surface-card p-5 space-y-1"><div class="text-xs text-muted">Paket Terlaris</div><div class="font-display text-2xl font-semibold text-primary leading-tight pt-1">${esc(topPkg ? getText(topPkg.title) : "—")}</div><div class="text-xs text-accent">${topPkg ? topPkg.bookedCount : 0} peminat (contoh)</div></div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 surface-card p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="font-display text-2xl font-semibold text-primary m-0">Tren Pemesanan 30 Hari (Contoh)</h2>
            <span class="font-mono-tabular text-xs text-muted">Per minggu</span>
          </div>
          <svg viewBox="0 0 480 150" class="w-full h-auto" role="img" aria-label="Grafik tren pemesanan">
            ${bars.map((v, i) => {
              const h = v * 12;
              return `<rect x="${i * 38 + 14}" y="${130 - h}" width="24" height="${h}" rx="2" fill="var(--accent-teal)" opacity="${0.55 + (i / 24)}" />
                      <text x="${i * 38 + 26}" y="146" text-anchor="middle" font-size="9" fill="var(--ink-muted)" font-family="IBM Plex Mono">${i + 1}</text>`;
            }).join("")}
          </svg>
        </div>

        <div class="lg:col-span-5 surface-card p-6 space-y-4">
          <h2 class="font-display text-2xl font-semibold text-primary m-0">Keberangkatan Terdekat</h2>
          <div class="space-y-3 text-sm">
            ${deps.slice(0, 4).map((dep) => {
              const p = (d.packages || []).find((x) => x.id === dep.packageId);
              return `<div class="flex items-center justify-between border-t border-hairline pt-3 gap-3">
                <div class="min-w-0"><div class="font-semibold text-primary truncate">${esc(p ? getText(p.title) : dep.packageId)}</div><div class="font-mono-tabular text-xs text-muted">${esc(dep.date)}</div></div>
                <span class="font-mono-tabular text-xs whitespace-nowrap ${dep.quotaLeft === 0 ? "text-[#9F2A2A]" : "text-accent"}">${dep.quotaLeft}/${dep.quotaTotal} sisa</span>
              </div>`;
            }).join("")}
          </div>
        </div>
      </div>`;
  }

  function renderBookings(d) {
    const statusLabels = { pemesanan: "Pemesanan", dikonfirmasi: "Konfirmasi", berangkat: "Berangkat", selesai: "Selesai" };
    const filtered = (d.bookings || []).filter((b) => {
      const matchS = bookingFilter === "all" || b.status === bookingFilter;
      const q = bookingSearch.toLowerCase();
      const matchQ = !q || (b.code + " " + b.name + " " + b.packageTitle).toLowerCase().includes(q);
      return matchS && matchQ;
    });

    root.innerHTML = `
      ${helpBox("Fungsi Pesanan & Peserta", "Kelola data pemesanan masuk, ubah status alur kerja (Pemesanan → Konfirmasi → Berangkat → Selesai), tambahkan catatan internal, dan ekspor CSV daftar peserta.")}
      <div class="surface-card p-5 flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-2">
          <input id="bk-search" type="search" class="nl-input !w-60 !py-2 text-xs" placeholder="Cari kode, nama, paket..." value="${esc(bookingSearch)}" />
          <select id="bk-filter" class="nl-select !w-44 !py-2 text-xs">
            <option value="all" ${bookingFilter === "all" ? "selected" : ""}>Semua Status</option>
            ${Object.entries(statusLabels).map(([k, v]) => `<option value="${k}" ${bookingFilter === k ? "selected" : ""}>${v}</option>`).join("")}
          </select>
        </div>
        <button type="button" id="bk-export" class="btn-outline !py-2 !text-xs">Ekspor CSV</button>
      </div>

      <div class="surface-card overflow-x-auto">
        <table class="w-full text-sm border-collapse min-w-[760px]">
          <thead>
            <tr class="border-b border-hairline text-left text-xs text-muted">
              <th class="py-3 px-4">Kode</th>
              <th class="py-3 px-4">Pemesan</th>
              <th class="py-3 px-4">Paket &amp; Tanggal</th>
              <th class="py-3 px-4 text-right">Pax / Estimasi</th>
              <th class="py-3 px-4">Status Alur</th>
              <th class="py-3 px-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.length ? filtered.map((b) => `
              <tr class="border-b border-hairline hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
                <td class="py-3 px-4 font-mono-tabular text-xs text-brass">${esc(b.code)}</td>
                <td class="py-3 px-4"><div class="font-semibold text-primary">${esc(b.name)}</div><div class="text-xs text-muted font-mono-tabular">${esc(b.phone)}</div></td>
                <td class="py-3 px-4"><div class="text-primary">${esc(b.packageTitle)}</div><div class="text-xs font-mono-tabular text-muted">${esc(b.date)}</div></td>
                <td class="py-3 px-4 text-right font-mono-tabular"><div class="text-primary">${b.pax} pax</div><div class="text-xs text-muted">${formatIDR(b.estimatedTotal)}</div></td>
                <td class="py-3 px-4">
                  <select class="nl-select !py-1.5 !text-xs" data-status-code="${esc(b.code)}">
                    ${Object.entries(statusLabels).map(([k, v]) => `<option value="${k}" ${b.status === k ? "selected" : ""}>${v}</option>`).join("")}
                  </select>
                </td>
                <td class="py-3 px-4 text-right"><button type="button" class="text-xs text-[#9F2A2A] underline bg-transparent border-0 cursor-pointer" data-del-code="${esc(b.code)}">Hapus</button></td>
              </tr>`).join("") : `<tr><td colspan="6" class="py-8 text-center text-muted">Tidak ada data pesanan yang cocok.</td></tr>`}
          </tbody>
        </table>
      </div>`;

    document.getElementById("bk-search").addEventListener("input", (e) => { bookingSearch = e.target.value; renderBookings(load()); });
    document.getElementById("bk-filter").addEventListener("change", (e) => { bookingFilter = e.target.value; renderBookings(load()); });
    document.getElementById("bk-export").addEventListener("click", () => {
      const rows = [["Kode", "Nama", "Telepon", "Email", "Paket", "Tanggal", "Pax", "Estimasi", "Status", "Catatan"]];
      filtered.forEach((b) => rows.push([b.code, b.name, b.phone, b.email, b.packageTitle, b.date, b.pax, b.estimatedTotal, b.status, (b.notes || "").replace(/,/g, ";")]));
      downloadFile("daftar-pesanan-nusa-langkah.csv", rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n"), "text/csv;charset=utf-8;");
      toast("File CSV pesanan berhasil diunduh.");
    });
    root.querySelectorAll("[data-status-code]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const next = load();
        const item = next.bookings.find((x) => x.code === sel.getAttribute("data-status-code"));
        if (item) {
          item.status = sel.value;
          save(next, `Status ${item.code} diubah menjadi ${sel.value}`);
          toast("Status diperbarui.");
        }
      });
    });
    root.querySelectorAll("[data-del-code]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = load();
        const code = btn.getAttribute("data-del-code");
        const idx = next.bookings.findIndex((x) => x.code === code);
        if (idx >= 0) {
          const [removed] = next.bookings.splice(idx, 1);
          next.deletedItems = next.deletedItems || [];
          next.deletedItems.unshift({ type: "booking", data: removed, deletedAt: new Date().toISOString().slice(0, 16).replace("T", " ") });
          save(next, `Pesanan ${code} dipindahkan ke arsip terhapus`);
          renderBookings(next);
          toast("Dipindahkan ke arsip terhapus (dapat dipulihkan).");
        }
      });
    });
  }

  function renderDepartures(d) {
    root.innerHTML = `
      ${helpBox("Fungsi Jadwal & Kuota", "Atur tanggal keberangkatan dan sisa kursi tiap paket agar tamu hanya memesan jadwal yang masih tersedia.")}
      <form id="dep-add-form" class="surface-card p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
        <div><label class="nl-label">Paket</label><select id="dep-pkg" class="nl-select !py-2 text-xs">${d.packages.map((p) => `<option value="${p.id}">${esc(getText(p.title))}</option>`).join("")}</select></div>
        <div><label class="nl-label">Tanggal Berangkat</label><input id="dep-date" type="date" class="nl-input !py-2 text-xs font-mono-tabular" required /></div>
        <div><label class="nl-label">Total Kuota</label><input id="dep-total" type="number" min="1" max="40" value="12" class="nl-input !py-2 text-xs font-mono-tabular" required /></div>
        <button type="submit" class="btn-primary !py-2 text-xs">Tambah Jadwal</button>
      </form>
      <div class="surface-card overflow-x-auto">
        <table class="w-full text-sm border-collapse min-w-[560px]">
          <thead><tr class="border-b border-hairline text-left text-xs text-muted"><th class="py-3 px-4">ID</th><th class="py-3 px-4">Paket</th><th class="py-3 px-4">Tanggal</th><th class="py-3 px-4">Sisa Kuota</th><th class="py-3 px-4 text-right">Hapus</th></tr></thead>
          <tbody>
            ${(d.departures || []).map((dep) => {
              const p = d.packages.find((x) => x.id === dep.packageId);
              return `<tr class="border-b border-hairline">
                <td class="py-3 px-4 font-mono-tabular text-xs text-brass">${esc(dep.id)}</td>
                <td class="py-3 px-4 text-primary font-medium">${esc(p ? getText(p.title) : dep.packageId)}</td>
                <td class="py-3 px-4 font-mono-tabular text-xs">${esc(dep.date)}</td>
                <td class="py-3 px-4"><input type="number" min="0" max="${dep.quotaTotal}" value="${dep.quotaLeft}" data-dep-quota="${dep.id}" class="nl-input !w-20 !py-1 font-mono-tabular text-xs" /> <span class="text-xs text-muted">/ ${dep.quotaTotal}</span></td>
                <td class="py-3 px-4 text-right"><button type="button" data-dep-del="${dep.id}" class="text-xs text-[#9F2A2A] underline bg-transparent border-0 cursor-pointer">Hapus</button></td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>`;

    document.getElementById("dep-add-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const next = load();
      const pkgId = document.getElementById("dep-pkg").value;
      const date = document.getElementById("dep-date").value;
      const total = Number(document.getElementById("dep-total").value || 12);
      if (next.departures.some((x) => x.packageId === pkgId && x.date === date)) {
        toast("Jadwal ganda dicegah: tanggal tersebut sudah terdaftar untuk paket ini.");
        return;
      }
      next.departures.unshift({ id: "DEP-" + Math.floor(10 + Math.random() * 89), packageId: pkgId, date, quotaTotal: total, quotaLeft: total, status: "available" });
      save(next, `Jadwal keberangkatan baru ditambahkan: ${date}`);
      renderDepartures(next);
      toast("Jadwal berhasil ditambahkan.");
    });
    root.querySelectorAll("[data-dep-quota]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const next = load();
        const dep = next.departures.find((x) => x.id === inp.getAttribute("data-dep-quota"));
        if (dep) {
          dep.quotaLeft = Math.max(0, Math.min(dep.quotaTotal, Number(inp.value || 0)));
          save(next, `Kuota ${dep.id} diperbarui ke ${dep.quotaLeft}`);
          toast("Sisa kuota diperbarui.");
        }
      });
    });
    root.querySelectorAll("[data-dep-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = load();
        next.departures = next.departures.filter((x) => x.id !== btn.getAttribute("data-dep-del"));
        save(next, "Jadwal keberangkatan dihapus");
        renderDepartures(next);
      });
    });
  }

  function renderPackages(d) {
    root.innerHTML = `
      ${helpBox("Fungsi Paket & Penyusun Itinerary", "Perbarui harga indikatif paket perjalanan dan susun rincian aktivitas per hari yang langsung tampil di halaman Detail Paket & Itinerary.")}
      <div class="grid grid-cols-1 gap-5">
        ${(d.packages || []).map((p) => `
          <div class="surface-card p-6 space-y-4">
            <div class="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div class="font-mono-tabular text-xs text-brass">${esc(p.code)} · ${esc(getText(p.destinationLabel))} · ${esc(getText(p.durationLabel))}</div>
                <h3 class="font-display text-2xl font-semibold text-primary m-0">${esc(getText(p.title))}</h3>
              </div>
              <div class="flex items-center gap-2">
                <label class="text-xs text-muted">Harga / org (IDR)</label>
                <input type="number" step="100000" value="${p.pricePerPax}" data-pkg-price="${p.id}" class="nl-input !w-36 !py-1.5 font-mono-tabular text-xs" />
              </div>
            </div>
            <div class="border-t border-hairline pt-4 space-y-2">
              <div class="text-xs font-semibold text-primary">Itinerary Harian (${(p.itinerary || []).length} Hari)</div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-secondary">
                ${(p.itinerary || []).map((day) => `<div class="surface-alt p-2.5 rounded-sm"><strong class="text-primary">H${day.day}:</strong> ${esc(getText(day.title))}</div>`).join("")}
              </div>
              <button type="button" data-add-day="${p.id}" class="btn-outline !py-1.5 !px-3 !text-xs mt-2">+ Tambah Hari Itinerary</button>
            </div>
          </div>`).join("")}
      </div>`;

    root.querySelectorAll("[data-pkg-price]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const next = load();
        const pkg = next.packages.find((x) => x.id === inp.getAttribute("data-pkg-price"));
        if (pkg) {
          pkg.pricePerPax = Number(inp.value || 0);
          save(next, `Harga paket ${pkg.code} diperbarui`);
          toast("Harga indikatif disimpan.");
        }
      });
    });
    root.querySelectorAll("[data-add-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = load();
        const pkg = next.packages.find((x) => x.id === btn.getAttribute("data-add-day"));
        if (pkg) {
          const dayNum = (pkg.itinerary || []).length + 1;
          pkg.itinerary.push({
            day: dayNum,
            coords: "8°29'S 119°52'E",
            title: { id: `Eksplorasi Tambahan Hari ${dayNum}`, en: `Extended Exploration Day ${dayNum}` },
            desc: { id: "Aktivitas kurasi tambahan (ubah di file data.js atau database Supabase).", en: "Optional extended itinerary stop." },
            stay: { id: "Kabin / Hotel Pilihan", en: "Selected Stay" },
            meals: { id: "Sarapan · Makan Siang", en: "Breakfast · Lunch" }
          });
          save(next, `Hari ${dayNum} ditambahkan ke itinerary ${pkg.code}`);
          renderPackages(next);
          toast(`Hari ${dayNum} ditambahkan.`);
        }
      });
    });
  }

  function renderPickups(d) {
    root.innerHTML = `
      ${helpBox("Fungsi Titik Penjemputan", "Kelola daftar meeting point bandara, dermaga, dan stasiun yang muncul di halaman Area Penjemputan serta formulir pemesanan.")}
      <form id="pk-form" class="surface-card p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
        <input id="pk-city" class="nl-input !py-2 text-xs" placeholder="Nama lokasi / bandara" required />
        <input id="pk-region" class="nl-input !py-2 text-xs" placeholder="Provinsi / Wilayah" required />
        <input id="pk-coords" class="nl-input !py-2 text-xs font-mono-tabular" placeholder="-8.4867, 119.8891" required />
        <button type="submit" class="btn-primary !py-2 text-xs">Tambah Titik</button>
      </form>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${(d.pickups || []).map((pk) => `
          <div class="surface-card p-5 space-y-2">
            <div class="flex justify-between text-xs font-mono-tabular"><span class="text-brass">${esc(pk.id)}</span><button type="button" data-pk-del="${pk.id}" class="text-[#9F2A2A] underline bg-transparent border-0 cursor-pointer">Hapus</button></div>
            <div class="font-display text-xl font-semibold text-primary">${esc(getText(pk.city))}</div>
            <div class="text-xs text-muted">${esc(getText(pk.region))} · ${esc(pk.coords)}</div>
          </div>`).join("")}
      </div>`;

    document.getElementById("pk-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const next = load();
      const city = document.getElementById("pk-city").value.trim();
      const region = document.getElementById("pk-region").value.trim();
      const coords = document.getElementById("pk-coords").value.trim();
      next.pickups.push({
        id: "PK-" + Math.floor(10 + Math.random() * 89),
        city: { id: city, en: city },
        region: { id: region, en: region },
        coords,
        time: { id: "07.00 – 18.00", en: "07:00 – 18:00" },
        note: { id: "Titik penjemputan tambahan dari Panel Admin.", en: "Pickup hub added from Admin Panel." },
        mapsUrl: "https://maps.google.com/?q=" + encodeURIComponent(coords)
      });
      save(next, `Titik penjemputan baru: ${city}`);
      renderPickups(next);
      toast("Titik penjemputan ditambahkan.");
    });
    root.querySelectorAll("[data-pk-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = load();
        next.pickups = next.pickups.filter((x) => x.id !== btn.getAttribute("data-pk-del"));
        save(next, "Titik penjemputan dihapus");
        renderPickups(next);
      });
    });
  }

  function renderMedia(d) {
    const count = (d.images || []).length;
    root.innerHTML = `
      ${helpBox("Fungsi Galeri & Kompres WebP", "Pantau batas maksimal 30 foto unik paket Enterprise dan uji konversi gambar otomatis ke format WebP ringan di browser Anda.")}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="surface-card p-6 space-y-3">
          <div class="text-xs font-mono-tabular text-brass">PENGHITUNG BATAS FOTO UNIK</div>
          <div class="font-display text-4xl font-semibold text-primary tabular-nums">${count} / 30</div>
          <div class="h-2 rounded-full bg-black/10 dark:bg-white/15 overflow-hidden"><div style="width:${Math.min(100, Math.round((count / 30) * 100))}%" class="h-full bg-[#0F5156] dark:bg-[#3FA7A3]"></div></div>
          <p class="text-xs text-muted m-0">Foto yang dipakai ulang di banyak halaman tetap dihitung sebagai 1 foto unik.</p>
        </div>

        <div class="surface-card p-6 space-y-3">
          <div class="text-xs font-mono-tabular text-brass">KOMPRESOR WEBP OTOMATIS (CLIENT-SIDE)</div>
          <input type="file" id="webp-input" accept="image/*" class="nl-input text-xs" />
          <div id="webp-output" class="text-xs text-secondary">Pilih gambar JPG/PNG untuk mengompres langsung menjadi WebP siap unggah.</div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        ${(d.images || []).map((img) => `
          <div class="surface-card p-3 space-y-2">
            <div class="img-frame h-44"><img src="../assets/images/${esc(img.file)}" alt="${esc(getText(img.title))}" /></div>
            <div class="flex justify-between items-center text-xs"><strong class="text-primary truncate">${esc(getText(img.title))}</strong><span class="font-mono-tabular text-muted">${esc(img.id)}</span></div>
            <div class="text-[11px] text-muted">${esc(img.pages)}</div>
          </div>`).join("")}
      </div>`;

    document.getElementById("webp-input").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const out = document.getElementById("webp-output");
      const reader = new FileReader();
      reader.onload = (ev) => {
        const image = new Image();
        image.onload = () => {
          const canvas = document.createElement("canvas");
          const maxW = 1400;
          const scale = image.width > maxW ? maxW / image.width : 1;
          canvas.width = Math.round(image.width * scale);
          canvas.height = Math.round(image.height * scale);
          canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
          canvas.toBlob((blob) => {
            if (!blob) return;
            const url = URL.createObjectURL(blob);
            out.innerHTML = `Selesai: <strong>${Math.round(file.size / 1024)} KB</strong> → <strong>${Math.round(blob.size / 1024)} KB (WebP)</strong> · <a href="${url}" download="${file.name.replace(/\.[^.]+$/, "")}.webp" class="underline text-accent font-semibold">Unduh WebP</a>`;
          }, "image/webp", 0.82);
        };
        image.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function renderContent(d) {
    const ann = d.meta.announcement || { active: false, text: { id: "", en: "" } };
    root.innerHTML = `
      ${helpBox("Fungsi Promo, Testimoni & FAQ", "Atur banner pengumuman terjadwal di bagian atas website serta kelola ulasan wisatawan dan tanya-jawab.")}
      <form id="ann-form" class="surface-card p-6 space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="font-display text-2xl font-semibold text-primary m-0">Banner Pengumuman Terjadwal</h2>
          <label class="flex items-center gap-2 text-xs font-medium cursor-pointer"><input type="checkbox" id="ann-active" ${ann.active ? "checked" : ""} /> Aktifkan</label>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label class="nl-label">Teks Bahasa Indonesia</label><input id="ann-id" class="nl-input text-xs" value="${esc(ann.text ? ann.text.id : "")}" /></div>
          <div><label class="nl-label">English Text</label><input id="ann-en" class="nl-input text-xs" value="${esc(ann.text ? ann.text.en : "")}" /></div>
        </div>
        <button type="submit" class="btn-primary !py-2 !text-xs">Simpan Pengumuman</button>
      </form>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="surface-card p-6 space-y-3">
          <h2 class="font-display text-2xl font-semibold text-primary m-0">Daftar Testimoni (${d.testimonials.length})</h2>
          ${d.testimonials.map((t) => `<div class="border-t border-hairline pt-3 text-xs"><strong class="text-primary">${esc(t.name)}</strong><p class="text-secondary m-0 mt-1">${esc(getText(t.quote))}</p></div>`).join("")}
        </div>
        <div class="surface-card p-6 space-y-3">
          <h2 class="font-display text-2xl font-semibold text-primary m-0">Daftar FAQ (${d.faqs.length})</h2>
          ${d.faqs.map((f) => `<div class="border-t border-hairline pt-3 text-xs"><strong class="text-primary">${esc(getText(f.q))}</strong><p class="text-secondary m-0 mt-1">${esc(getText(f.a))}</p></div>`).join("")}
        </div>
      </div>`;

    document.getElementById("ann-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const next = load();
      next.meta.announcement.active = document.getElementById("ann-active").checked;
      next.meta.announcement.text = { id: document.getElementById("ann-id").value, en: document.getElementById("ann-en").value };
      save(next, "Banner pengumuman diperbarui");
      toast("Banner pengumuman disimpan.");
    });
  }

  function renderSettings(d) {
    const m = d.meta;
    root.innerHTML = `
      ${helpBox("Fungsi Pengaturan & SEO", "Ubah kontak bisnis, nomor WhatsApp, alamat kantor, serta lihat ringkasan file SEO yang sudah siap dipasang ke Google Search Console.")}
      <form id="set-form" class="surface-card p-6 space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label class="nl-label">Nomor WhatsApp (tanpa +)</label><input id="st-wa" class="nl-input font-mono-tabular text-xs" value="${esc(m.whatsapp)}" /></div>
          <div><label class="nl-label">Telepon Tampilan</label><input id="st-phone" class="nl-input font-mono-tabular text-xs" value="${esc(m.phone)}" /></div>
          <div><label class="nl-label">Email Bisnis</label><input id="st-email" class="nl-input text-xs" value="${esc(m.email)}" /></div>
          <div><label class="nl-label">Alamat Kantor</label><input id="st-addr" class="nl-input text-xs" value="${esc(m.address)}" /></div>
        </div>
        <button type="submit" class="btn-primary !py-2 !text-xs">Simpan Kontak Website</button>
      </form>
      <div class="surface-card p-6 space-y-2 text-xs text-secondary">
        <h2 class="font-display text-2xl font-semibold text-primary m-0">Status Kelengkapan SEO</h2>
        <ul class="space-y-1.5 pl-5 m-0">
          <li>15 halaman publik memiliki Meta Title, Meta Description, Open Graph, Twitter Card, dan Canonical unik.</li>
          <li>Schema Markup JSON-LD: TravelAgency, TouristDestination, TouristTrip, FAQPage, ImageGallery.</li>
          <li>File <code>sitemap.xml</code>, <code>robots.txt</code>, dan <code>favicon.svg</code> tersedia di folder root.</li>
        </ul>
      </div>`;

    document.getElementById("set-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const next = load();
      next.meta.whatsapp = document.getElementById("st-wa").value.trim();
      next.meta.phone = document.getElementById("st-phone").value.trim();
      next.meta.email = document.getElementById("st-email").value.trim();
      next.meta.address = document.getElementById("st-addr").value.trim();
      save(next, "Pengaturan kontak bisnis diperbarui");
      toast("Kontak bisnis disimpan dan langsung aktif di web.");
    });
  }

  function renderBackup(d) {
    const del = d.deletedItems || [];
    root.innerHTML = `
      ${helpBox("Fungsi Riwayat & Cadangan", "Pantau log perubahan, pulihkan pesanan yang terhapus secara tidak sengaja, unduh backup JSON, atau kembalikan data ke awal.")}
      <div class="flex flex-wrap gap-3">
        <button type="button" id="bk-json" class="btn-primary !py-2 !text-xs">Unduh Cadangan Data (JSON)</button>
        <button type="button" id="bk-reset" class="btn-outline !py-2 !text-xs">Reset ke Data Demo Awal</button>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="surface-card p-6 space-y-3">
          <h2 class="font-display text-2xl font-semibold text-primary m-0">Riwayat Aktivitas</h2>
          <div class="space-y-2 text-xs">
            ${(d.activityLog || []).slice(0, 10).map((l) => `<div class="border-t border-hairline pt-2"><span class="font-mono-tabular text-brass">${esc(l.time)}</span> · <span class="text-secondary">${esc(l.text)}</span></div>`).join("")}
          </div>
        </div>
        <div class="surface-card p-6 space-y-3">
          <h2 class="font-display text-2xl font-semibold text-primary m-0">Arsip Terhapus (${del.length})</h2>
          ${del.length ? del.map((item, i) => `
            <div class="border-t border-hairline pt-2 flex items-center justify-between text-xs">
              <span>${esc(item.data.code || "Item")} — ${esc(item.data.name || "")}</span>
              <button type="button" data-restore="${i}" class="underline text-accent font-semibold bg-transparent border-0 cursor-pointer">Pulihkan</button>
            </div>`).join("") : `<p class="text-xs text-muted m-0">Belum ada konten yang dihapus.</p>`}
        </div>
      </div>`;

    document.getElementById("bk-json").addEventListener("click", () => {
      downloadFile("backup-nusa-langkah.json", JSON.stringify(load(), null, 2), "application/json");
      toast("Cadangan JSON berhasil diunduh.");
    });
    document.getElementById("bk-reset").addEventListener("click", () => {
      window.NL_STORE.reset();
      toast("Data dikembalikan ke kondisi demo awal.");
      renderBackup(load());
    });
    root.querySelectorAll("[data-restore]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-restore"));
        const next = load();
        const [restored] = next.deletedItems.splice(idx, 1);
        if (restored && restored.type === "booking") {
          next.bookings.unshift(restored.data);
          save(next, `Pesanan ${restored.data.code} dipulihkan`);
          renderBackup(next);
          toast("Pesanan berhasil dipulihkan.");
        }
      });
    });
  }

  function renderGuide() {
    root.innerHTML = `
      <div class="surface-card p-6 lg:p-8 space-y-4 text-sm text-secondary">
        <h2 class="font-display text-3xl font-semibold text-primary m-0">Panduan Singkat Penggunaan CMS</h2>
        <p class="m-0">Setiap menu di panel samping dirancang dengan bahasa sederhana agar pemilik bisnis maupun staf admin langsung memahami kegunaannya:</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div class="surface-alt p-4 rounded-sm"><strong class="text-primary">Ringkasan:</strong> Gambaran cepat pesanan baru, sisa kuota, dan grafik 30 hari.</div>
          <div class="surface-alt p-4 rounded-sm"><strong class="text-primary">Pesanan &amp; Peserta:</strong> Ubah status pesanan, cari kode, dan ekspor CSV peserta.</div>
          <div class="surface-alt p-4 rounded-sm"><strong class="text-primary">Jadwal &amp; Kuota:</strong> Tambah tanggal berangkat &amp; cegah kuota berlebih.</div>
          <div class="surface-alt p-4 rounded-sm"><strong class="text-primary">Paket &amp; Itinerary:</strong> Ubah harga indikatif &amp; tambah hari pada timeline perjalanan.</div>
          <div class="surface-alt p-4 rounded-sm"><strong class="text-primary">Galeri &amp; WebP:</strong> Penghitung batas 30 foto unik + kompresor WebP langsung.</div>
          <div class="surface-alt p-4 rounded-sm"><strong class="text-primary">Pengaturan &amp; SEO:</strong> Ganti nomor WhatsApp, alamat, email, dan cek status SEO.</div>
        </div>
        <div class="pt-2"><a href="panduan.html" target="_blank" class="btn-primary !py-2 !text-xs">Buka Buku Panduan Lengkap di Tab Baru ↗</a></div>
      </div>`;
  }

  // Wire global admin controls
  document.querySelectorAll("#admin-nav .admin-nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => renderTab(btn.getAttribute("data-tab")));
  });
  document.getElementById("admin-logout").addEventListener("click", () => {
    sessionStorage.removeItem("nl_admin_session");
    window.location.href = "login.html";
  });
  document.getElementById("admin-theme-btn").addEventListener("click", () => {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("nl_theme", dark ? "dark" : "light");
  });

  // Update session timer
  setInterval(() => {
    const rem = Math.max(0, Math.floor((session.expiresAt - Date.now()) / 60000));
    const el = document.getElementById("session-timer");
    if (el) el.textContent = `Sesi berakhir dlm ${rem} mnt`;
    if (rem <= 0) {
      sessionStorage.removeItem("nl_admin_session");
      window.location.replace("login.html");
    }
  }, 30000);

  renderTab("overview");
})();
