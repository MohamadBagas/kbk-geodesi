// KBK Geodesi — panel admin.
//
// Catatan keamanan:
//   * Panel ini hanya antarmuka. Semua hak akses ditegakkan di database (Row Level Security):
//     walau seseorang memodifikasi file ini, ia tetap tidak bisa menulis tanpa akun admin.
//   * Semua data ditampilkan lewat textContent / setAttribute (bukan innerHTML),
//     sehingga isi database tidak pernah dieksekusi sebagai HTML/skrip.
//   * Foto dikompres ulang di browser (canvas → WebP), sekaligus membuang metadata EXIF/GPS.
"use strict";

(() => {
  const CONFIG = window.KBK_CONFIG || {};
  const LANGS = ["id", "en", "zh", "ja"];
  const LANG_LABEL = { id: "ID", en: "EN", zh: "中文", ja: "日本語" };
  const LANG_NAME = { id: "Indonesia", en: "Inggris", zh: "Mandarin", ja: "Jepang" };
  const IDLE_LOGOUT_MIN = 60;
  const MAX_UPLOAD_MB = 5;
  const app = document.getElementById("app");

  // -------------------------------------------------------------------
  // Utilitas DOM aman
  // -------------------------------------------------------------------
  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
      else if (k === "value") node.value = v;
      else if (k === "checked") node.checked = !!v;
      else if (k === "dataset") Object.assign(node.dataset, v);
      else node.setAttribute(k, v === true ? "" : String(v));
    }
    for (const c of children.flat(Infinity)) {
      if (c === null || c === undefined || c === false) continue;
      node.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return node;
  }
  const icon = (name) => el("i", { class: name.startsWith("fa-brands") ? name : `fa-solid ${name}`, "aria-hidden": "true" });
  const clear = (node) => {
    while (node.firstChild) node.firstChild.remove();
    return node;
  };

  let toastT;
  function toast(msg, isErr = false) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.className = `toast show${isErr ? " err" : ""}`;
    clearTimeout(toastT);
    toastT = setTimeout(() => (t.className = "toast"), isErr ? 7000 : 3500);
  }
  const fail = (e, ctx) => {
    console.error(ctx, e);
    const msg = e?.message || String(e);
    if (/JWT|expired|401/i.test(msg)) toast("Sesi berakhir. Silakan login ulang.", true);
    else if (/permission|row-level|42501|403/i.test(msg)) toast("Ditolak: akun ini tidak punya izin untuk tindakan tersebut.", true);
    else if (/check constraint|23514/i.test(msg)) toast(`Data tidak valid (${ctx}). Periksa URL dan panjang teks.`, true);
    else if (/duplicate|23505/i.test(msg)) toast("Data dengan kunci/slug yang sama sudah ada.", true);
    else toast(`${ctx}: ${msg}`, true);
  };
  const fmtDate = (s) => (s ? new Date(s).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }) : "");
  const slugify = (s) =>
    String(s || "")
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/[\s_]+/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 60);
  const firstText = (o) => (o && typeof o === "object" ? o.id || o.en || o.zh || o.ja || "" : o || "");
  const isUrl = (u) => !u || /^https?:\/\/[^\s"<>]+$/i.test(u);

  // -------------------------------------------------------------------
  // Supabase
  // -------------------------------------------------------------------
  if (!CONFIG.supabaseUrl || !CONFIG.supabaseAnonKey || !window.supabase) {
    app.append(
      el("div", { class: "card p-8 max-w-2xl mx-auto mt-10" },
        el("h1", { class: "text-xl font-bold text-slate-900", text: "Supabase belum dikonfigurasi" }),
        el("p", { class: "mt-3 text-sm text-slate-600", text: "Isi supabaseUrl dan supabaseAnonKey di assets/config.js, lalu muat ulang halaman ini. Lihat SETUP.md." }),
      ),
    );
    return;
  }
  const sb = window.supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseAnonKey, {
    auth: { flowType: "pkce", persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
  });

  const S = { user: null, isAdmin: false, isOwner: false, view: "activities", labs: [] };

  // -------------------------------------------------------------------
  // Definisi entitas (form generik)
  // -------------------------------------------------------------------
  const CATS = [["project", "Proyek"], ["research", "Riset & Publikasi"], ["pengabdian", "Pengabdian"]];
  const SCOPES = [["nasional", "Nasional"], ["internasional", "Internasional"]];
  const ICONS = ["fa-crosshairs", "fa-satellite-dish", "fa-tower-broadcast", "fa-cube", "fa-route", "fa-water", "fa-ship", "fa-plane", "fa-helicopter", "fa-desktop", "fa-ruler-combined", "fa-map", "fa-compass", "fa-microchip", "fa-toolbox"];

  const ENT = {
    activities: {
      table: "activities",
      title: "Kegiatan",
      icon: "fa-list-check",
      desc: "Proyek, riset & publikasi, serta pengabdian masyarakat.",
      order: [["year", false], ["updated_at", false]],
      search: (r) => `${firstText(r.title)} ${r.authors || ""} ${firstText(r.venue)}`,
      filters: [{ name: "category", label: "Kategori", options: CATS }, { name: "scope", label: "Skala", options: SCOPES }],
      cols: [
        ["Tahun", (r) => r.year_label || r.year || "—"],
        ["Judul", (r) => firstText(r.title)],
        ["Kategori", (r) => `${(CATS.find((c) => c[0] === r.category) || [])[1] || r.category} · ${r.scope}`],
        ["Status", (r) => statusBadges(r)],
      ],
      fields: [
        { name: "category", label: "Kategori", type: "select", options: CATS, required: true, default: "project", half: true },
        { name: "scope", label: "Skala", type: "select", options: SCOPES, default: "nasional", half: true },
        { name: "year", label: "Tahun", type: "number", min: 1950, max: 2100, default: new Date().getFullYear(), half: true },
        { name: "year_label", label: "Label tahun (opsional)", type: "text", max: 40, help: 'Mis. "2021–2024". Kosongkan untuk memakai tahun.', half: true },
        { name: "title", label: "Judul", type: "i18n", required: true, max: 600 },
        { name: "authors", label: "Penulis / dosen", type: "textarea", max: 1500, help: "Pisahkan beberapa nama dengan •" },
        { name: "venue", label: "Jurnal / skema / penyelenggara", type: "i18n", max: 400 },
        { name: "link", label: "Tautan referensi (DOI, Scholar, dsb.)", type: "url" },
        { name: "image_url", label: "Foto kegiatan", type: "image", help: "Jika kosong, website memakai foto ilustrasi sesuai tema." },
        { name: "abstract", label: "Abstrak", type: "i18n-long", max: 8000 },
        { name: "method", label: "Metode", type: "i18n-long", max: 8000 },
        { name: "result", label: "Hasil", type: "i18n-long", max: 8000 },
        { name: "is_highlight", label: "Jadikan highlight", type: "checkbox", half: true },
        { name: "highlight_rank", label: "Urutan highlight (kecil = lebih dulu)", type: "number", min: 0, max: 1000, default: 100, half: true },
        { name: "published", label: "Tayangkan di website", type: "checkbox", default: true },
      ],
    },
    portfolios: {
      table: "portfolios",
      title: "Portofolio",
      icon: "fa-briefcase",
      desc: "Portofolio grup riset. Kolom bergaris merah bersifat INTERNAL dan tidak pernah dikirim ke pengunjung.",
      order: [["sort", true]],
      search: (r) => `${firstText(r.unit)} ${r.lead_name || ""}`,
      cols: [
        ["#", (r) => r.sort],
        ["Unit / grup", (r) => firstText(r.unit)],
        ["Penanggung jawab", (r) => r.lead_name || "—"],
        ["Status", (r) => statusBadges(r)],
      ],
      fields: [
        { name: "slug", label: "Slug (ID unik)", type: "slug", from: "unit", required: true, half: true },
        { name: "sort", label: "Urutan", type: "number", default: 0, half: true },
        { name: "unit", label: "Unit / KBK / grup / pusat kajian", type: "i18n", required: true, max: 600 },
        { name: "lead_name", label: "Penanggung jawab", type: "text", max: 300, half: true },
        { name: "period", label: "Periode", type: "text", max: 40, default: "2022–2026", half: true },
        { name: "theme", label: "Tema kepakaran & kapasitas SDM", type: "i18n-long", max: 3000 },
        { name: "projects", label: "Proyek (TANPA nilai dana) — satu per baris", type: "i18n-long", max: 6000 },
        { name: "outputs", label: "Luaran terpilih (yang sudah terbit) — satu per baris", type: "i18n-long", max: 6000 },
        { name: "facilities", label: "Laboratorium, alat, utilisasi", type: "i18n-long", max: 3000 },
        { name: "partners", label: "Mitra & lokasi PkM", type: "i18n-long", max: 3000 },
        { name: "outcomes", label: "Outcome / dampak terukur", type: "i18n-long", max: 4000 },
        { name: "synergy", label: "Peluang sinergi", type: "i18n-long", max: 3000 },
        { name: "published", label: "Tayangkan di website (pastikan tidak ada data sensitif di kolom publik)", type: "checkbox", default: false },
      ],
      private: {
        table: "portfolio_private",
        key: "portfolio_id",
        fields: [
          { name: "funding", label: "Pendanaan & nilai kontrak", type: "textarea", max: 8000 },
          { name: "ip_status", label: "HKI / paten yang belum terdaftar", type: "textarea", max: 4000 },
          { name: "obstacles", label: "Hambatan (penilaian internal)", type: "textarea", max: 4000 },
          { name: "notes", label: "Catatan & teks asli dokumen", type: "textarea", long: true, max: 8000 },
          { name: "source_file", label: "Sumber dokumen", type: "text", readonly: true },
        ],
      },
    },
    people: {
      table: "people",
      title: "Dosen & struktur",
      icon: "fa-users",
      desc: "Ketua KBK, kepala lab, dan anggota.",
      order: [["role", true], ["sort", true]],
      search: (r) => `${r.name} ${firstText(r.focus)}`,
      filters: [{ name: "role", label: "Peran", options: [["chair", "Ketua KBK"], ["head", "Kepala lab"], ["member", "Anggota"]] }],
      cols: [
        ["Nama", (r) => r.name],
        ["Peran", (r) => ({ chair: "Ketua KBK", head: "Kepala lab", member: "Anggota" })[r.role]],
        ["Lab", (r) => firstText((S.labs.find((l) => l.id === r.lab_id) || {}).name) || "—"],
        ["Status", (r) => statusBadges(r)],
      ],
      fields: [
        { name: "name", label: "Nama lengkap & gelar", type: "text", required: true, max: 200 },
        { name: "role", label: "Peran", type: "select", options: [["chair", "Ketua KBK"], ["head", "Kepala lab"], ["member", "Anggota"]], default: "member", half: true },
        { name: "lab_id", label: "Laboratorium", type: "lab", half: true },
        { name: "focus", label: "Bidang keahlian", type: "i18n", max: 400 },
        { name: "photo_url", label: "Foto", type: "image" },
        { name: "profile_url", label: "Tautan profil", type: "url" },
        { name: "sort", label: "Urutan", type: "number", default: 0, half: true },
        { name: "published", label: "Tayangkan", type: "checkbox", default: true, half: true },
      ],
    },
    labs: {
      table: "labs",
      title: "Laboratorium",
      icon: "fa-flask",
      desc: "Nama lab dan bidang keahlian (tampil di Beranda & Profil).",
      order: [["sort", true]],
      search: (r) => firstText(r.name),
      cols: [["#", (r) => r.sort], ["Nama lab", (r) => firstText(r.name)], ["Bidang", (r) => firstText(r.area)], ["Status", (r) => statusBadges(r)]],
      fields: [
        { name: "slug", label: "Slug", type: "slug", from: "name", required: true, half: true },
        { name: "sort", label: "Urutan", type: "number", default: 0, half: true },
        { name: "name", label: "Nama laboratorium", type: "i18n", required: true, max: 200 },
        { name: "area", label: "Bidang keahlian", type: "i18n", max: 200 },
        { name: "published", label: "Tayangkan", type: "checkbox", default: true },
      ],
    },
    facilities: {
      table: "facilities",
      title: "Fasilitas",
      icon: "fa-toolbox",
      desc: "Peralatan laboratorium beserta foto dan penjelasannya.",
      order: [["sort", true]],
      search: (r) => firstText(r.title),
      cols: [["#", (r) => r.sort], ["Alat", (r) => firstText(r.title)], ["Foto", (r) => `${(r.photos || []).length} foto`], ["Status", (r) => statusBadges(r)]],
      fields: [
        { name: "slug", label: "Slug", type: "slug", from: "title", required: true, half: true },
        { name: "icon", label: "Ikon", type: "icon", default: "fa-solid fa-toolbox", half: true },
        { name: "title", label: "Nama alat", type: "i18n", required: true, max: 200 },
        { name: "description", label: "Deskripsi singkat", type: "i18n-long", max: 2000 },
        { name: "how", label: "Cara kerja", type: "i18n-long", max: 4000 },
        { name: "uses", label: "Penggunaan di KBK — satu per baris", type: "i18n-long", max: 2000 },
        { name: "photos", label: "Galeri foto", type: "images", max: 12 },
        { name: "sort", label: "Urutan", type: "number", default: 0, half: true },
        { name: "published", label: "Tayangkan", type: "checkbox", default: true, half: true },
      ],
    },
    partners: {
      table: "partners",
      title: "Mitra",
      icon: "fa-handshake",
      desc: "Mitra pada peta jejaring dan deretan logo.",
      order: [["grp", true], ["sort", true]],
      search: (r) => `${r.name} ${r.full_name}`,
      filters: [{ name: "grp", label: "Grup", options: [["national", "Nasional"], ["international", "Internasional"]] }],
      cols: [["Singkatan", (r) => r.name], ["Nama", (r) => r.full_name], ["Lokasi", (r) => r.location_label || ""], ["Status", (r) => statusBadges(r)]],
      fields: [
        { name: "slug", label: "Slug", type: "slug", from: "name", required: true, half: true },
        { name: "grp", label: "Grup", type: "select", options: [["national", "Nasional"], ["international", "Internasional"]], default: "national", half: true },
        { name: "name", label: "Nama singkat", type: "text", required: true, max: 80, half: true },
        { name: "full_name", label: "Nama lengkap", type: "text", required: true, max: 200, half: true },
        { name: "url", label: "Situs resmi", type: "url" },
        { name: "logo_url", label: "Logo", type: "image" },
        { name: "lat", label: "Lintang (lat)", type: "number", step: "any", min: -90, max: 90, required: true, half: true },
        { name: "lon", label: "Bujur (lon)", type: "number", step: "any", min: -180, max: 180, required: true, half: true },
        { name: "location_label", label: "Label lokasi", type: "text", max: 120, half: true },
        { name: "country", label: "Kode negara (2 huruf)", type: "text", max: 2, upper: true, half: true },
        { name: "sort", label: "Urutan", type: "number", default: 0, half: true },
        { name: "published", label: "Tayangkan", type: "checkbox", default: true, half: true },
      ],
    },
    site_texts: {
      table: "site_texts",
      pk: "key",
      title: "Teks situs",
      icon: "fa-font",
      desc: "Judul & deskripsi banner tiap tab serta teks sambutan.",
      order: [["key", true]],
      search: (r) => `${r.key} ${r.label || ""} ${firstText(r.value)}`,
      cols: [["Kunci", (r) => r.key], ["Keterangan", (r) => r.label || ""], ["Isi", (r) => firstText(r.value).slice(0, 90)], ["Terjemahan", (r) => trBadges(r)]],
      fields: [
        { name: "key", label: "Kunci", type: "text", required: true, readonlyOnEdit: true, help: "Huruf kecil, angka, titik. Mis. banner.project.title" },
        { name: "label", label: "Keterangan untuk admin", type: "text" },
        { name: "value", label: "Isi teks", type: "i18n-long", max: 6000 },
      ],
    },
  };

  // -------------------------------------------------------------------
  // Badge status
  // -------------------------------------------------------------------
  function trBadges(r) {
    const tr = r.tr_status || {};
    const wrap = el("span", { class: "flex flex-wrap gap-1" });
    for (const l of ["en", "zh", "ja"]) {
      if (tr[l] === "auto") wrap.append(el("span", { class: "badge badge-amber", title: `${LANG_NAME[l]}: terjemahan mesin, belum ditinjau`, text: `${LANG_LABEL[l]} ⚙` }));
    }
    return wrap;
  }
  function statusBadges(r) {
    const wrap = el("span", { class: "flex flex-wrap gap-1" });
    wrap.append(r.published ? el("span", { class: "badge badge-green", text: "Tayang" }) : el("span", { class: "badge", text: "Draf" }));
    if (r.is_highlight) wrap.append(el("span", { class: "badge badge-blue", text: `★ ${r.highlight_rank}` }));
    wrap.append(trBadges(r));
    return wrap;
  }

  // -------------------------------------------------------------------
  // Login & sesi
  // -------------------------------------------------------------------
  async function refreshAuth() {
    const { data } = await sb.auth.getSession();
    S.user = data.session?.user || null;
    S.isAdmin = false;
    S.isOwner = false;
    if (S.user) {
      const [a, o] = await Promise.all([sb.rpc("is_admin"), sb.rpc("is_owner")]);
      S.isAdmin = a.data === true;
      S.isOwner = o.data === true;
    }
    renderUserBox();
    route();
  }

  function renderUserBox() {
    const box = clear(document.getElementById("user-box"));
    if (!S.user) return;
    box.append(
      el("span", { class: "hidden sm:inline text-blue-100/90", text: S.user.email }),
      S.isOwner ? el("span", { class: "badge badge-amber", text: "owner" }) : S.isAdmin ? el("span", { class: "badge", text: "editor" }) : null,
      el("button", { class: "btn btn-sm", type: "button", onclick: logout }, icon("fa-right-from-bracket"), "Keluar"),
    );
  }

  async function login() {
    const redirectTo = location.origin + location.pathname;
    const { error } = await sb.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo, queryParams: { prompt: "select_account" } },
    });
    if (error) fail(error, "Login");
  }
  async function logout() {
    await sb.auth.signOut();
    location.replace(location.pathname);
  }

  // Keluar otomatis bila tidak ada aktivitas
  let idleT;
  const resetIdle = () => {
    clearTimeout(idleT);
    if (S.user) idleT = setTimeout(() => { toast("Keluar otomatis karena tidak ada aktivitas."); logout(); }, IDLE_LOGOUT_MIN * 60000);
  };
  ["click", "keydown", "mousemove", "touchstart"].forEach((ev) => document.addEventListener(ev, resetIdle, { passive: true }));

  function renderLogin() {
    clear(app).append(
      el("div", { class: "card p-8 max-w-md mx-auto mt-12 text-center" },
        el("div", { class: "w-14 h-14 mx-auto rounded-2xl bg-[#eef3f9] text-[#003366] grid place-items-center text-xl" }, icon("fa-lock")),
        el("h1", { class: "text-xl font-bold text-slate-900 mt-4", text: "Masuk ke panel admin" }),
        el("p", { class: "text-sm text-slate-600 mt-2", text: "Gunakan akun Google UGM (@ugm.ac.id) yang sudah didaftarkan sebagai admin." }),
        el("button", { class: "btn btn-primary mt-6 w-full justify-center", type: "button", onclick: login }, icon("fa-brands fa-google"), "Masuk dengan Google"),
        el("p", { class: "text-xs text-slate-400 mt-4", text: "Akun yang tidak terdaftar akan ditolak oleh server." }),
        el("a", { class: "text-xs text-[#003366] underline mt-2 inline-block", href: "../privacy.html", text: "Kebijakan Privasi / Privacy Policy" }),
      ),
    );
  }

  function renderDenied() {
    clear(app).append(
      el("div", { class: "card p-8 max-w-md mx-auto mt-12 text-center" },
        el("div", { class: "w-14 h-14 mx-auto rounded-2xl bg-red-50 text-red-700 grid place-items-center text-xl" }, icon("fa-ban")),
        el("h1", { class: "text-xl font-bold text-slate-900 mt-4", text: "Akses ditolak" }),
        el("p", { class: "text-sm text-slate-600 mt-2", text: `Akun ${S.user.email} tidak terdaftar sebagai admin KBK Geodesi. Hubungi owner admin untuk didaftarkan.` }),
        el("button", { class: "btn mt-6", type: "button", onclick: logout }, "Keluar"),
      ),
    );
  }

  // -------------------------------------------------------------------
  // Tata letak & navigasi
  // -------------------------------------------------------------------
  const NAV = [
    ["activities", "Kegiatan", "fa-list-check"],
    ["highlights", "Highlight", "fa-star"],
    ["portfolios", "Portofolio", "fa-briefcase"],
    ["people", "Dosen & struktur", "fa-users"],
    ["labs", "Laboratorium", "fa-flask"],
    ["facilities", "Fasilitas", "fa-toolbox"],
    ["partners", "Mitra", "fa-handshake"],
    ["site_texts", "Teks situs", "fa-font"],
    ["translate", "Terjemahan massal", "fa-language"],
    ["import", "Impor Google Sheets", "fa-file-import"],
    ["audit", "Log aktivitas", "fa-clock-rotate-left"],
    ["admins", "Kelola admin", "fa-user-shield", "owner"],
  ];

  function shell() {
    const main = el("main", { class: "min-w-0" });
    const nav = el("nav", { class: "card p-2 space-y-1 h-max lg:sticky lg:top-4", "aria-label": "Menu admin" },
      NAV.filter((n) => n[3] !== "owner" || S.isOwner).map(([id, label, ic]) =>
        el("button", { type: "button", class: `nav-item${S.view === id ? " on" : ""}`, onclick: () => go(id) }, icon(ic), label),
      ),
      el("a", { class: "nav-item", href: "../", target: "_blank", rel: "noopener" }, icon("fa-arrow-up-right-from-square"), "Lihat website"),
    );
    clear(app).append(el("div", { class: "grid lg:grid-cols-[220px_1fr] gap-6" }, nav, main));
    return main;
  }

  function go(view) {
    S.view = view;
    history.replaceState(null, "", `#${view}`);
    route();
  }

  async function route() {
    if (!S.user) return renderLogin();
    if (!S.isAdmin) return renderDenied();
    const main = shell();
    const v = S.view;
    try {
      if (ENT[v]) await renderList(main, v);
      else if (v === "highlights") await renderHighlights(main);
      else if (v === "translate") await renderBatchTranslate(main);
      else if (v === "import") renderImport(main);
      else if (v === "audit") await renderAudit(main);
      else if (v === "admins" && S.isOwner) await renderAdmins(main);
      else go("activities");
    } catch (e) {
      fail(e, "Memuat");
    }
  }

  const heading = (title, desc, ...actions) =>
    el("div", { class: "flex flex-wrap items-end justify-between gap-4 mb-5" },
      el("div", {}, el("h1", { class: "text-2xl font-bold text-slate-900 tracking-tight", text: title }), desc ? el("p", { class: "text-sm text-slate-500 mt-1", text: desc }) : null),
      el("div", { class: "flex flex-wrap gap-2" }, actions),
    );

  // -------------------------------------------------------------------
  // Daftar data
  // -------------------------------------------------------------------
  async function loadLabs() {
    const { data, error } = await sb.from("labs").select("id,name,sort").order("sort");
    if (!error) S.labs = data;
  }

  async function fetchAll(ent) {
    let q = sb.from(ent.table).select("*");
    for (const [col, asc] of ent.order || []) q = q.order(col, { ascending: asc });
    const { data, error } = await q.limit(2000);
    if (error) throw error;
    return data;
  }

  async function renderList(main, key) {
    const ent = ENT[key];
    if (key === "people") await loadLabs();
    const rows = await fetchAll(ent);
    const filt = {};
    let term = "";
    const tbody = el("tbody");
    const count = el("span", { class: "text-sm text-slate-500" });

    function draw() {
      clear(tbody);
      const t = term.toLowerCase();
      const shown = rows.filter((r) => (!t || ent.search(r).toLowerCase().includes(t)) && Object.entries(filt).every(([k, v]) => !v || r[k] === v));
      count.textContent = `${shown.length} dari ${rows.length} data`;
      for (const r of shown) {
        tbody.append(el("tr", { class: "row", onclick: () => openForm(key, r) }, ent.cols.map(([, fn]) => el("td", {}, fn(r)))));
      }
      if (!shown.length) tbody.append(el("tr", {}, el("td", { colspan: ent.cols.length, class: "text-center text-slate-400 py-10", text: "Tidak ada data." })));
    }

    main.append(
      heading(ent.title, ent.desc, el("button", { class: "btn btn-primary", type: "button", onclick: () => openForm(key, null) }, icon("fa-plus"), "Tambah")),
      el("div", { class: "card overflow-hidden" },
        el("div", { class: "flex flex-wrap items-center gap-3 p-3 border-b border-slate-100" },
          el("div", { class: "relative flex-1 min-w-[200px]" },
            el("input", { class: "inp pl-9", type: "search", placeholder: "Cari…", "aria-label": "Cari", oninput: (e) => { term = e.target.value; draw(); } }),
            el("span", { class: "absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" }, icon("fa-magnifying-glass")),
          ),
          (ent.filters || []).map((f) =>
            el("select", { class: "inp w-auto", "aria-label": f.label, onchange: (e) => { filt[f.name] = e.target.value; draw(); } },
              el("option", { value: "", text: `Semua ${f.label.toLowerCase()}` }),
              f.options.map(([v, l]) => el("option", { value: v, text: l })),
            ),
          ),
          count,
        ),
        el("div", { class: "overflow-x-auto max-h-[70vh]" },
          el("table", { class: "list" }, el("thead", {}, el("tr", {}, ent.cols.map(([h]) => el("th", { text: h })))), tbody),
        ),
      ),
    );
    draw();
  }

  // -------------------------------------------------------------------
  // Form generik
  // -------------------------------------------------------------------
  async function openForm(key, row) {
    const ent = ENT[key];
    const pk = ent.pk || "id";
    const isNew = !row;
    if (key === "people") await loadLabs();
    const data = structuredClone(row || {});
    for (const f of ent.fields) if (isNew && f.default !== undefined) data[f.name] = f.default;
    let priv = {};
    if (ent.private && !isNew) {
      const { data: p, error } = await sb.from(ent.private.table).select("*").eq(ent.private.key, row.id).maybeSingle();
      if (error) return fail(error, "Memuat data internal");
      priv = p || {};
    }
    const tr = { ...(data.tr_status || {}) };
    let lang = "id";
    const i18nInputs = []; // { field, lang, input }
    const getters = {}; // name → () => value

    const main = shell();
    const langTabs = el("div", { class: "lang-tabs", role: "tablist", "aria-label": "Bahasa isian" });
    const hasI18n = ent.fields.some((f) => f.type.startsWith("i18n"));

    function refreshLangTabs() {
      clear(langTabs);
      for (const l of LANGS) {
        const filled = i18nInputs.some((x) => x.lang === l && x.input.value.trim());
        const dot = el("span", { class: `dot${filled ? (tr[l] === "auto" ? " auto" : " filled") : ""}` });
        langTabs.append(el("button", { type: "button", role: "tab", "aria-selected": String(l === lang), class: l === lang ? "on" : "", onclick: () => setLang(l), title: LANG_NAME[l] }, LANG_LABEL[l], dot));
      }
    }
    function setLang(l) {
      lang = l;
      for (const x of i18nInputs) x.wrap.hidden = x.lang !== l;
      refreshLangTabs();
      reviewBox.hidden = l === "id" || tr[l] !== "auto";
    }

    const reviewChk = el("input", { type: "checkbox", id: "rv", onchange: (e) => { tr[lang] = e.target.checked ? "reviewed" : "auto"; refreshLangTabs(); } });
    const reviewBox = el("label", { class: "flex items-center gap-2 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2", for: "rv" },
      reviewChk, "Terjemahan mesin. Centang jika sudah ditinjau.");
    reviewBox.hidden = true;

    function fieldBlock(f, src) {
      const id = `f_${f.name}`;
      const wrap = el("div", { class: `field${f.half ? "" : " md:col-span-2"}` });
      const lbl = el("label", { class: `lbl${f.required ? " req" : ""}`, for: id, text: f.label });
      const readonly = f.readonly || (f.readonlyOnEdit && !isNew);
      const v = src[f.name];
      let input;
      switch (f.type) {
        case "i18n":
        case "i18n-long": {
          wrap.append(lbl);
          const obj = (v && typeof v === "object") ? v : {};
          for (const l of LANGS) {
            const inp = f.type === "i18n"
              ? el("input", { class: "inp", id: l === "id" ? id : null, type: "text", value: obj[l] || "", maxlength: f.max, lang: l })
              : el("textarea", { class: "inp long", id: l === "id" ? id : null, maxlength: f.max, lang: l, text: obj[l] || "" });
            inp.addEventListener("input", () => { if (l !== "id" && tr[l] === "auto") { tr[l] = "reviewed"; reviewChk.checked = true; } refreshLangTabs(); });
            const w = el("div", {}, inp);
            w.hidden = l !== lang;
            i18nInputs.push({ field: f.name, lang: l, input: inp, wrap: w });
            wrap.append(w);
          }
          getters[f.name] = () => {
            const o = {};
            for (const x of i18nInputs) if (x.field === f.name && x.input.value.trim()) o[x.lang] = x.input.value.trim();
            return o;
          };
          break;
        }
        case "select":
        case "lab": {
          const opts = f.type === "lab" ? [["", "— tanpa lab —"], ...S.labs.map((l) => [l.id, firstText(l.name)])] : f.options;
          input = el("select", { class: "inp", id, disabled: readonly }, opts.map(([val, l]) => el("option", { value: val, text: l })));
          input.value = v ?? "";
          getters[f.name] = () => input.value || null;
          wrap.append(lbl, input);
          break;
        }
        case "icon": {
          const cur = String(v || "fa-solid fa-toolbox").replace("fa-solid ", "");
          const preview = el("span", { class: "w-10 h-10 rounded-lg bg-[#eef3f9] text-[#003366] grid place-items-center shrink-0" }, icon(cur));
          input = el("select", { class: "inp", id, onchange: () => { clear(preview).append(icon(input.value)); } },
            [...new Set([cur, ...ICONS])].map((i) => el("option", { value: i, text: i.replace("fa-", "") })));
          input.value = cur;
          getters[f.name] = () => `fa-solid ${input.value}`;
          wrap.append(lbl, el("div", { class: "flex gap-3 items-center" }, preview, input));
          break;
        }
        case "checkbox": {
          input = el("input", { type: "checkbox", id, checked: !!v, class: "w-4 h-4 accent-[#003366]" });
          getters[f.name] = () => input.checked;
          wrap.append(el("label", { class: "flex items-center gap-2 text-sm font-semibold text-slate-700 mt-6", for: id }, input, f.label));
          break;
        }
        case "number": {
          input = el("input", { class: "inp", id, type: "number", value: v ?? "", min: f.min, max: f.max, step: f.step || 1 });
          getters[f.name] = () => (input.value === "" ? null : Number(input.value));
          wrap.append(lbl, input);
          break;
        }
        case "textarea": {
          input = el("textarea", { class: `inp${f.long ? " long" : ""}`, id, maxlength: f.max, text: v || "", readonly });
          getters[f.name] = () => input.value.trim() || null;
          wrap.append(lbl, input);
          break;
        }
        case "image": {
          const ctl = imageControl(v || "", f.name);
          getters[f.name] = ctl.get;
          wrap.append(lbl, ctl.node);
          break;
        }
        case "images": {
          const ctl = imagesControl(Array.isArray(v) ? v : [], f.max || 12);
          getters[f.name] = ctl.get;
          wrap.append(lbl, ctl.node);
          break;
        }
        default: {
          // text, url, slug
          input = el("input", { class: "inp", id, type: f.type === "url" ? "url" : "text", value: v ?? "", maxlength: f.max, readonly, placeholder: f.type === "url" ? "https://…" : f.type === "slug" ? "otomatis dari judul" : null });
          if (f.upper) input.addEventListener("input", () => (input.value = input.value.toUpperCase()));
          getters[f.name] = () => {
            let val = input.value.trim();
            if (f.type === "slug" && !val) val = slugify(firstText(getters[f.from]?.()));
            if (f.type === "slug") val = slugify(val);
            return val || null;
          };
          wrap.append(lbl, input);
        }
      }
      if (f.help) wrap.append(el("div", { class: "help", text: f.help }));
      return wrap;
    }

    const grid = el("div", { class: "grid md:grid-cols-2 gap-5" }, ent.fields.map((f) => fieldBlock(f, data)));
    const privGetters = {};
    let privBox = null;
    if (ent.private) {
      const g = el("div", { class: "grid md:grid-cols-2 gap-5 mt-4" });
      for (const f of ent.private.fields) {
        const block = fieldBlock({ ...f, name: `__p_${f.name}` }, { [`__p_${f.name}`]: priv[f.name] });
        privGetters[f.name] = getters[`__p_${f.name}`];
        g.append(block);
      }
      privBox = el("section", { class: "private-box mt-8" },
        el("div", { class: "flex items-center gap-2 text-red-800 font-bold" }, icon("fa-user-lock"), "INTERNAL — hanya terlihat oleh admin"),
        el("p", { class: "text-sm text-red-700/80 mt-1", text: "Disimpan di tabel terpisah tanpa akses publik. Jangan salin isi bagian ini ke kolom publik di atas." }),
        g,
      );
    }

    const saveBtn = el("button", { class: "btn btn-primary", type: "button", onclick: save }, icon("fa-floppy-disk"), "Simpan");
    const trBtn = el("button", { class: "btn btn-gold", type: "button", onclick: autoTranslate }, icon("fa-language"), "Terjemahkan otomatis");
    const overwrite = el("input", { type: "checkbox", id: "ow" });
    const backBtn = el("button", { class: "btn", type: "button", onclick: () => go(key) }, icon("fa-arrow-left"), "Kembali");
    const delBtn = isNew ? null : el("button", { class: "btn btn-danger", type: "button", onclick: remove }, icon("fa-trash"), "Hapus");

    main.append(
      heading(isNew ? `Tambah ${ent.title.toLowerCase()}` : `Ubah ${ent.title.toLowerCase()}`,
        isNew ? "" : `Terakhir diubah ${fmtDate(data.updated_at)}${data.updated_by ? ` oleh ${data.updated_by}` : ""}`, backBtn, delBtn, saveBtn),
      el("div", { class: "card p-6" },
        hasI18n
          ? el("div", { class: "flex flex-wrap items-center justify-between gap-3 mb-6 pb-5 border-b border-slate-100" },
              el("div", { class: "flex flex-wrap items-center gap-3" }, langTabs, reviewBox),
              el("div", { class: "flex flex-wrap items-center gap-3" },
                el("label", { class: "flex items-center gap-2 text-xs text-slate-600", for: "ow" }, overwrite, "Timpa terjemahan yang sudah ada"),
                trBtn,
              ),
            )
          : null,
        hasI18n ? el("p", { class: "help -mt-3 mb-5", text: "Isi bahasa Indonesia (atau bahasa sumber yang sedang dibuka), lalu tekan “Terjemahkan otomatis” untuk mengisi bahasa lainnya. Titik hijau = terisi, kuning = terjemahan mesin." }) : null,
        grid,
        privBox,
      ),
    );
    refreshLangTabs();

    async function autoTranslate() {
      const src = lang;
      const items = [];
      for (const x of i18nInputs) if (x.lang === src && x.input.value.trim()) items.push({ key: x.field, text: x.input.value.trim() });
      if (!items.length) return toast(`Isi dulu teks bahasa ${LANG_NAME[src]} sebagai sumber.`, true);
      const targets = LANGS.filter((l) => l !== src);
      trBtn.disabled = true;
      trBtn.prepend(el("span", { class: "spinner" }));
      try {
        const { data: res, error } = await sb.functions.invoke("translate", { body: { items, targets, source: src } });
        if (error) throw error;
        if (res?.error) throw new Error(res.error);
        let n = 0;
        for (const x of i18nInputs) {
          const t = res.translations?.[x.field]?.[x.lang];
          if (!t || x.lang === src) continue;
          if (x.input.value.trim() && !overwrite.checked) continue;
          x.input.value = t;
          tr[x.lang] = "auto";
          n++;
        }
        refreshLangTabs();
        setLang(lang);
        toast(n ? `${n} isian diterjemahkan. Tinjau lalu simpan.` : "Semua bahasa sudah terisi. Centang “Timpa” untuk menerjemahkan ulang.");
      } catch (e) {
        fail(e, "Terjemahan");
      } finally {
        trBtn.disabled = false;
        trBtn.querySelector(".spinner")?.remove();
      }
    }

    function collect() {
      const out = {};
      for (const f of ent.fields) out[f.name] = getters[f.name]();
      for (const f of ent.fields) {
        if (f.required) {
          const v = out[f.name];
          const empty = v === null || v === "" || (typeof v === "object" && !Array.isArray(v) && !Object.keys(v).length);
          if (empty) throw new Error(`“${f.label}” wajib diisi.`);
        }
        if (f.type === "url" && !isUrl(out[f.name])) throw new Error(`“${f.label}” harus diawali http:// atau https://`);
      }
      if (out.title && typeof out.title === "object" && !out.title.id && !out.title.en && key === "activities")
        throw new Error("Judul harus diisi setidaknya dalam bahasa Indonesia atau Inggris.");
      if (hasI18n) {
        // bahasa yang sudah tidak punya isi otomatis dihapus statusnya
        for (const l of LANGS) if (!i18nInputs.some((x) => x.lang === l && x.input.value.trim())) delete tr[l];
        out.tr_status = tr;
      }
      if (!isNew && ent.fields.some((f) => f.readonlyOnEdit)) for (const f of ent.fields) if (f.readonlyOnEdit) delete out[f.name];
      return out;
    }

    async function save() {
      let payload;
      try {
        payload = collect();
      } catch (e) {
        return toast(e.message, true);
      }
      saveBtn.disabled = true;
      try {
        let saved;
        if (isNew) {
          const { data: d, error } = await sb.from(ent.table).insert(payload).select().single();
          if (error) throw error;
          saved = d;
        } else {
          // Kunci optimistis: tolak bila data sudah diubah admin lain sejak dibuka
          let q = sb.from(ent.table).update(payload).eq(pk, row[pk]);
          if (row.updated_at) q = q.eq("updated_at", row.updated_at);
          const { data: d, error } = await q.select();
          if (error) throw error;
          if (!d.length) {
            toast("Data ini baru saja diubah admin lain. Muat ulang lalu ulangi perubahan Anda.", true);
            saveBtn.disabled = false;
            return;
          }
          saved = d[0];
        }
        if (ent.private) {
          const p = { [ent.private.key]: saved.id };
          for (const f of ent.private.fields) if (!f.readonly) p[f.name] = privGetters[f.name]();
          const { error } = await sb.from(ent.private.table).upsert(p);
          if (error) throw error;
        }
        toast("Tersimpan.");
        openForm(key, saved);
      } catch (e) {
        fail(e, "Menyimpan");
        saveBtn.disabled = false;
      }
    }

    async function remove() {
      const name = firstText(row.title || row.unit || row.name || row.full_name || row.key);
      if (!confirm(`Hapus “${name}”? Tindakan ini tidak bisa dibatalkan (tetapi tercatat di log aktivitas).`)) return;
      const { error } = await sb.from(ent.table).delete().eq(pk, row[pk]);
      if (error) return fail(error, "Menghapus");
      toast("Dihapus.");
      go(key);
    }
  }

  // -------------------------------------------------------------------
  // Unggah foto: kompres ulang ke WebP (maks 1600 px) → membuang EXIF/GPS
  // -------------------------------------------------------------------
  async function reencode(file) {
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) throw new Error("Hanya JPG, PNG, atau WebP.");
    if (file.size > 20 * 1024 * 1024) throw new Error("File terlalu besar (maks 20 MB sebelum kompresi).");
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * scale);
    c.height = Math.round(bmp.height * scale);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    bmp.close?.();
    const blob = await new Promise((r) => c.toBlob(r, "image/webp", 0.85));
    if (!blob) throw new Error("Gagal memproses gambar.");
    if (blob.size > MAX_UPLOAD_MB * 1024 * 1024) throw new Error(`Hasil kompresi masih > ${MAX_UPLOAD_MB} MB.`);
    return blob;
  }
  async function upload(file, folder) {
    const blob = await reencode(file);
    const path = `${folder}/${crypto.randomUUID()}.webp`;
    const { error } = await sb.storage.from("media").upload(path, blob, { contentType: "image/webp", cacheControl: "31536000", upsert: false });
    if (error) throw error;
    return sb.storage.from("media").getPublicUrl(path).data.publicUrl;
  }

  function imageControl(initial, folder) {
    let url = initial;
    const img = el("img", { class: "thumb", alt: "" });
    const urlInp = el("input", { class: "inp", type: "url", placeholder: "https://… atau unggah file", value: url });
    const file = el("input", { type: "file", accept: "image/jpeg,image/png,image/webp", class: "hidden" });
    const status = el("span", { class: "text-xs text-slate-500" });
    const setPreview = () => {
      url = urlInp.value.trim();
      img.hidden = !url || !isUrl(url);
      if (!img.hidden) img.src = url;
    };
    urlInp.addEventListener("change", setPreview);
    file.addEventListener("change", async () => {
      if (!file.files[0]) return;
      status.textContent = "Mengunggah…";
      try {
        urlInp.value = await upload(file.files[0], folder);
        setPreview();
        status.textContent = "Terunggah ✓";
      } catch (e) {
        status.textContent = "";
        fail(e, "Unggah");
      }
      file.value = "";
    });
    setPreview();
    const node = el("div", { class: "flex gap-3 items-start" }, img,
      el("div", { class: "flex-1 space-y-2" }, urlInp,
        el("div", { class: "flex items-center gap-3" },
          el("button", { class: "btn btn-sm", type: "button", onclick: () => file.click() }, icon("fa-upload"), "Unggah foto"),
          url ? el("button", { class: "btn btn-sm btn-danger", type: "button", onclick: () => { urlInp.value = ""; setPreview(); } }, "Kosongkan") : null,
          status, file),
        el("div", { class: "help", text: `JPG/PNG/WebP. Otomatis dikompres ke WebP ≤ 1600 px, metadata lokasi dihapus. Maks ${MAX_UPLOAD_MB} MB.` }),
      ),
    );
    return { node, get: () => (urlInp.value.trim() || null) };
  }

  function imagesControl(initial, max) {
    const list = initial.map((p) => ({ src: p.src, credit: p.credit || "" }));
    const box = el("div", { class: "space-y-2" });
    const file = el("input", { type: "file", accept: "image/jpeg,image/png,image/webp", multiple: true, class: "hidden" });
    function draw() {
      clear(box);
      list.forEach((p, i) => {
        const credit = el("input", { class: "inp", type: "text", value: p.credit, placeholder: "Kredit foto (opsional)", maxlength: 120, oninput: (e) => (p.credit = e.target.value) });
        box.append(el("div", { class: "flex gap-3 items-center" },
          el("img", { class: "thumb", src: p.src, alt: "" }),
          el("div", { class: "flex-1 min-w-0" }, el("div", { class: "text-xs text-slate-500 truncate", text: p.src }), credit),
          el("div", { class: "flex flex-col gap-1" },
            el("button", { class: "btn btn-sm", type: "button", disabled: i === 0, onclick: () => { [list[i - 1], list[i]] = [list[i], list[i - 1]]; draw(); }, "aria-label": "Naik" }, icon("fa-arrow-up")),
            el("button", { class: "btn btn-sm btn-danger", type: "button", onclick: () => { list.splice(i, 1); draw(); }, "aria-label": "Hapus" }, icon("fa-xmark")),
          ),
        ));
      });
      if (list.length < max)
        box.append(el("button", { class: "btn btn-sm", type: "button", onclick: () => file.click() }, icon("fa-upload"), "Tambah foto"));
    }
    file.addEventListener("change", async () => {
      for (const f of [...file.files].slice(0, max - list.length)) {
        try {
          list.push({ src: await upload(f, "facilities"), credit: "" });
          draw();
        } catch (e) {
          fail(e, "Unggah");
        }
      }
      file.value = "";
    });
    draw();
    return { node: el("div", {}, box, file), get: () => list.filter((p) => isUrl(p.src)).map((p) => (p.credit ? { src: p.src, credit: p.credit } : { src: p.src })) };
  }

  // -------------------------------------------------------------------
  // Highlight
  // -------------------------------------------------------------------
  async function renderHighlights(main) {
    const { data: rows, error } = await sb.from("activities").select("id,category,scope,year,year_label,title,authors,is_highlight,highlight_rank,published,updated_at").order("year", { ascending: false }).limit(2000);
    if (error) throw error;
    const changed = new Map();
    let cat = "project";
    const body = el("div");
    const saveBtn = el("button", { class: "btn btn-primary", type: "button", onclick: saveAll, disabled: true }, icon("fa-floppy-disk"), "Simpan urutan");

    function mark(r) {
      changed.set(r.id, r);
      saveBtn.disabled = false;
    }
    function draw() {
      clear(body);
      const inCat = rows.filter((r) => r.category === cat && r.published);
      const picked = inCat.filter((r) => r.is_highlight).sort((a, b) => a.highlight_rank - b.highlight_rank);
      const rest = inCat.filter((r) => !r.is_highlight);
      body.append(
        el("div", { class: "card p-5 mb-5" },
          el("h2", { class: "font-bold text-slate-900", text: `Highlight terpilih (${picked.length})` }),
          el("p", { class: "text-sm text-slate-500 mt-1", text: picked.length ? "Maksimal 5 teratas tampil di tab ini; 6 teratas dari semua kategori tampil di Beranda." : "Belum ada yang dipilih — website memilih otomatis 5 kegiatan terbaru dari dosen yang berbeda." }),
          el("ol", { class: "mt-4 space-y-2" },
            picked.map((r, i) =>
              el("li", { class: `flex items-center gap-3 p-3 rounded-xl border ${i < 5 ? "border-[#003366]/30 bg-[#eef3f9]" : "border-slate-200"}` },
                el("span", { class: "text-xs font-bold text-[#F2A900] w-6", text: String(i + 1).padStart(2, "0") }),
                el("div", { class: "flex-1 min-w-0" }, el("div", { class: "text-sm font-semibold text-slate-900", text: firstText(r.title) }), el("div", { class: "text-xs text-slate-500", text: `${r.year_label || r.year} · ${r.scope} · ${r.authors || ""}` })),
                el("button", { class: "btn btn-sm", type: "button", disabled: i === 0, "aria-label": "Naik", onclick: () => { swap(picked, i, i - 1); } }, icon("fa-arrow-up")),
                el("button", { class: "btn btn-sm", type: "button", disabled: i === picked.length - 1, "aria-label": "Turun", onclick: () => { swap(picked, i, i + 1); } }, icon("fa-arrow-down")),
                el("button", { class: "btn btn-sm btn-danger", type: "button", onclick: () => { r.is_highlight = false; mark(r); draw(); } }, "Lepas"),
              ),
            ),
          ),
        ),
        el("div", { class: "card overflow-hidden" },
          el("div", { class: "px-5 py-3 border-b border-slate-100 text-sm font-bold text-slate-700", text: "Kegiatan lain yang sudah tayang" }),
          el("ul", { class: "divide-y divide-slate-100 max-h-[55vh] overflow-y-auto" },
            rest.map((r) =>
              el("li", { class: "flex items-center gap-3 px-5 py-2.5" },
                el("span", { class: "text-xs font-bold text-slate-400 w-10", text: String(r.year || "") }),
                el("span", { class: "flex-1 text-sm text-slate-800", text: firstText(r.title) }),
                el("button", { class: "btn btn-sm", type: "button", onclick: () => { r.is_highlight = true; r.highlight_rank = picked.length ? picked[picked.length - 1].highlight_rank + 1 : 1; mark(r); draw(); } }, icon("fa-star"), "Pilih"),
              ),
            ),
          ),
        ),
      );
    }
    function swap(list, a, b) {
      list.forEach((r, i) => { if (r.highlight_rank !== i + 1) { r.highlight_rank = i + 1; mark(r); } });
      [list[a].highlight_rank, list[b].highlight_rank] = [list[b].highlight_rank, list[a].highlight_rank];
      mark(list[a]);
      mark(list[b]);
      draw();
    }
    async function saveAll() {
      saveBtn.disabled = true;
      let failed = 0;
      for (const r of changed.values()) {
        const { data: d, error } = await sb.from("activities").update({ is_highlight: r.is_highlight, highlight_rank: r.highlight_rank }).eq("id", r.id).select("updated_at");
        if (error || !d.length) failed++;
        else r.updated_at = d[0].updated_at;
      }
      changed.clear();
      toast(failed ? `${failed} perubahan gagal disimpan.` : "Highlight tersimpan.", !!failed);
    }

    const tabs = el("div", { class: "lang-tabs mb-5" });
    const drawTabs = () => {
      clear(tabs);
      CATS.forEach(([v, l]) => tabs.append(el("button", { type: "button", class: v === cat ? "on" : "", onclick: () => { cat = v; drawTabs(); draw(); } }, l)));
    };
    main.append(heading("Highlight", "Pilih dan urutkan kegiatan unggulan per kategori.", saveBtn), tabs, body);
    drawTabs();
    draw();
  }

  // -------------------------------------------------------------------
  // Terjemahan massal
  // -------------------------------------------------------------------
  const I18N_FIELDS = {
    activities: ["title", "venue", "abstract", "method", "result"],
    portfolios: ["unit", "theme", "projects", "outputs", "facilities", "partners", "outcomes", "synergy"],
    people: ["focus"],
    labs: ["name", "area"],
    facilities: ["title", "description", "how", "uses"],
    site_texts: ["value"],
  };

  async function renderBatchTranslate(main) {
    const log = el("ol", { class: "text-sm text-slate-600 space-y-1 mt-4 max-h-[50vh] overflow-y-auto" });
    const tableSel = el("select", { class: "inp w-auto" }, Object.keys(I18N_FIELDS).map((t) => el("option", { value: t, text: ENT[t].title })));
    const info = el("span", { class: "text-sm text-slate-500" });
    const run = el("button", { class: "btn btn-gold", type: "button" }, icon("fa-language"), "Isi terjemahan yang kosong");
    let rows = [];
    const pkOf = (t) => ENT[t].pk || "id";

    async function scan() {
      const t = tableSel.value;
      const { data, error } = await sb.from(t).select(`${pkOf(t)},${I18N_FIELDS[t].join(",")},tr_status,updated_at`).limit(2000);
      if (error) return fail(error, "Memindai");
      rows = data.filter((r) => I18N_FIELDS[t].some((f) => { const o = r[f] || {}; const src = o.id || o.en; return src && LANGS.some((l) => !o[l]); }));
      info.textContent = `${rows.length} baris punya bahasa yang masih kosong.`;
      run.disabled = !rows.length;
    }
    tableSel.addEventListener("change", scan);
    run.addEventListener("click", async () => {
      const t = tableSel.value;
      if (!confirm(`Terjemahkan otomatis ${rows.length} baris ${ENT[t].title}? Hasilnya ditandai “terjemahan mesin” untuk ditinjau.`)) return;
      run.disabled = true;
      clear(log);
      let ok = 0;
      for (const r of rows) {
        const items = [];
        const targets = new Set();
        let source = "id";
        for (const f of I18N_FIELDS[t]) {
          const o = r[f] || {};
          const src = o.id ? "id" : o.en ? "en" : null;
          if (!src) continue;
          source = src;
          const missing = LANGS.filter((l) => !o[l]);
          if (!missing.length) continue;
          missing.forEach((l) => targets.add(l));
          items.push({ key: f, text: o[src] });
        }
        if (!items.length) continue;
        const label = firstText(r.title || r.unit || r.name || r.value || r.focus).slice(0, 70) || r[pkOf(t)];
        try {
          const { data: res, error } = await sb.functions.invoke("translate", { body: { items, targets: [...targets].filter((l) => l !== source), source } });
          if (error || res?.error) throw error || new Error(res.error);
          const patch = { tr_status: { ...(r.tr_status || {}) } };
          for (const it of items) {
            const o = { ...(r[it.key] || {}) };
            for (const [l, s] of Object.entries(res.translations[it.key] || {})) if (!o[l] && s) { o[l] = s; patch.tr_status[l] = "auto"; }
            patch[it.key] = o;
          }
          const { error: e2 } = await sb.from(t).update(patch).eq(pkOf(t), r[pkOf(t)]);
          if (e2) throw e2;
          ok++;
          log.append(el("li", { text: `✓ ${label}` }));
        } catch (e) {
          log.append(el("li", { class: "text-red-700", text: `✗ ${label}: ${e.message || e}` }));
        }
      }
      toast(`${ok} baris diterjemahkan.`);
      scan();
    });

    main.append(
      heading("Terjemahan massal", "Mengisi bahasa yang masih kosong (EN, 中文, 日本語) dari teks Indonesia/Inggris. Teks yang sudah ada tidak ditimpa."),
      el("div", { class: "card p-6" },
        el("div", { class: "flex flex-wrap items-center gap-3" }, tableSel, run, info),
        el("p", { class: "help mt-3", text: "Hasil terjemahan mesin ditandai kuning di daftar data. Buka datanya untuk meninjau dan mencentang “sudah ditinjau”." }),
        log,
      ),
    );
    scan();
  }

  // -------------------------------------------------------------------
  // Impor dari Google Sheets (sekali jalan, tanpa proxy pihak ketiga)
  // -------------------------------------------------------------------
  const SHEETS = [
    ["project", "Proyek", "https://docs.google.com/spreadsheets/d/e/2PACX-1vTsCtGSYO95FZmP7jFUWERQszcwwTDpdKH2zFnQU2J1zVobRzn2ilcMAsEqRH3gfnOeH14u6hJo_tpl/pub?gid=1507634450&single=true&output=csv"],
    ["pengabdian", "Pengabdian", "https://docs.google.com/spreadsheets/d/e/2PACX-1vTkxN7OKGj4pqX4Oi3d4aHgl7nLb4T2hD6hME1Y9p3v-yqXZ2jY6yFAYO-6ffJIYH6Amg82Am-r6GcW/pub?gid=399975298&single=true&output=csv"],
    ["research:internasional", "Publikasi internasional", "https://docs.google.com/spreadsheets/d/e/2PACX-1vSDJD3Kl28ytKFn64M6s4zEx17GZZAhpPSsZ9BSrxAzpj621KIC5iPT1lcZrqPgW62ehOIrIDy0uzK1/pub?gid=568571798&single=true&output=csv"],
    ["research:nasional", "Publikasi nasional", "https://docs.google.com/spreadsheets/d/e/2PACX-1vSFrRyvhiayQnBfM58rqPLJuLCHT-BrA-T5Jgk96zdeOrGEdJ6YagvPJYc8fXruZQK7rpLUQGlz_7at/pub?gid=1982392076&single=true&output=csv"],
  ];

  function parseCSV(text) {
    const rows = [];
    let row = [], cell = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i], nx = text[i + 1];
      if (ch === '"') {
        if (q && nx === '"') { cell += '"'; i++; } else q = !q;
      } else if (ch === "," && !q) { row.push(cell); cell = ""; }
      else if ((ch === "\n" || ch === "\r") && !q) {
        if (ch === "\r" && nx === "\n") i++;
        if (cell.length || row.length) { row.push(cell); rows.push(row); row = []; cell = ""; }
      } else cell += ch;
    }
    if (cell.length || row.length) { row.push(cell); rows.push(row); }
    if (rows.length < 2) return [];
    const head = rows[0].map((h, i) => h.replace(/\s+/g, " ").trim().toLowerCase() || `col_${i}`);
    return rows.slice(1).map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] || "").replace(/\s+/g, " ").trim()]))).filter((o) => Object.values(o).some(Boolean));
  }
  function pickF(row, cands) {
    for (const c of cands) if (row[c]) return row[c];
    const keys = Object.keys(row);
    for (const c of cands) { const k = keys.find((k) => k.includes(c) && row[k]); if (k) return row[k]; }
    return "";
  }
  const INTL = /\b(international|internasional|global|maritime|south china sea|vietnam|philippine|mobility|e-training|academic cooperation|elsevier|springer|mdpi)\b/i;
  const ENG = /\b(the|of|and|for|using|based|on|in|from|with|inferred|analysis|international|program|community)\b/gi;
  const IND = /\b(dan|untuk|di|dengan|berbasis|pemetaan|analisis|menggunakan|terhadap|sistem|pembuatan|kawasan|penelitian|berdasarkan)\b/gi;
  const langOf = (s) => ((s.match(ENG) || []).length > (s.match(IND) || []).length ? "en" : "id");

  function mapSheetRows(kind, rows) {
    const [category, fixedScope] = kind.split(":");
    return rows.map((r) => {
      const title = pickF(r, ["judul penelitian", "judul pengabdian", "judul publikasi", "judul", "title", "nama proyek", "kegiatan", "nama kegiatan", "topik"]);
      if (!title) return null;
      const yearRaw = pickF(r, ["tahun penelitian", "tahun pengabdian", "tahun", "year", "periode", "tanggal"]);
      const ym = yearRaw.match(/\b(19|20)\d{2}\b/);
      const venue = category === "research"
        ? [pickF(r, ["journal", "jurnal", "prosiding", "media"]), pickF(r, ["publisher", "penerbit"])].filter(Boolean).join(" • ")
        : pickF(r, ["skema", "sumber dana", "skala", "jenis", "kategori", "tingkat", "journal", "institusi"]);
      const authors = [...new Set([pickF(r, ["author", "penulis", "nama dosen", "dosen"]), pickF(r, ["co-author", "co author", "anggota"])].filter(Boolean))].join(" • ");
      const link = pickF(r, ["link scholar", "link", "url", "doi", "tautan"]);
      const img = pickF(r, ["gambar", "foto", "image", "ilustrasi", "dokumentasi", "thumbnail"]);
      const abs = pickF(r, ["abstrak", "abstract"]), met = pickF(r, ["metode", "method", "metodologi"]), res = pickF(r, ["hasil", "result", "luaran"]);
      const L = (s) => (s ? { [langOf(s)]: s } : {});
      return {
        category,
        scope: fixedScope || (INTL.test(`${title} ${venue}`) ? "internasional" : "nasional"),
        year: ym ? Number(ym[0]) : null,
        year_label: yearRaw.slice(0, 40) || null,
        title: L(title.slice(0, 600)),
        authors: authors.slice(0, 1500) || null,
        venue: L(venue.slice(0, 400)),
        link: /^https?:\/\//i.test(link) ? link : null,
        image_url: /^https:\/\//i.test(img) ? img : null,
        abstract: L(abs.slice(0, 8000)), method: L(met.slice(0, 8000)), result: L(res.slice(0, 8000)),
        published: true,
        source_key: `sheet:${category}:${slugify(title)}`,
      };
    }).filter(Boolean);
  }

  function renderImport(main) {
    const log = el("ol", { class: "text-sm space-y-1 mt-4" });
    const blocks = SHEETS.map(([kind, label, url]) => {
      const inp = el("input", { class: "inp", type: "url", value: url });
      const file = el("input", { type: "file", accept: ".csv,text/csv", class: "text-sm" });
      return { kind, label, inp, file, node: el("div", { class: "field" }, el("label", { class: "lbl", text: label }), inp, el("div", { class: "flex items-center gap-2 mt-1 text-xs text-slate-500" }, "atau unggah CSV:", file)) };
    });
    const btn = el("button", { class: "btn btn-primary", type: "button" }, icon("fa-file-import"), "Impor");
    btn.addEventListener("click", async () => {
      btn.disabled = true;
      clear(log);
      for (const b of blocks) {
        try {
          let text;
          if (b.file.files[0]) text = await b.file.files[0].text();
          else {
            if (!/^https:\/\/docs\.google\.com\//.test(b.inp.value)) throw new Error("URL harus dari docs.google.com");
            const r = await fetch(b.inp.value, { credentials: "omit", cache: "no-store" });
            if (!r.ok) throw new Error(`HTTP ${r.status}`);
            text = await r.text();
          }
          if (/^\s*<!DOCTYPE/i.test(text)) throw new Error("Bukan CSV (Sheet belum dipublikasikan sebagai CSV?)");
          const rows = mapSheetRows(b.kind, parseCSV(text));
          const { data, error } = await sb.from("activities").upsert(rows, { onConflict: "source_key", ignoreDuplicates: true }).select("id");
          if (error) throw error;
          log.append(el("li", { class: "text-emerald-700", text: `✓ ${b.label}: ${rows.length} baris dibaca, ${data.length} baris baru ditambahkan.` }));
        } catch (e) {
          log.append(el("li", { class: "text-red-700", text: `✗ ${b.label}: ${e.message || e}. Jika diblokir browser (CORS), unduh Sheet sebagai CSV lalu unggah filenya.` }));
        }
      }
      btn.disabled = false;
    });
    main.append(
      heading("Impor Google Sheets", "Memindahkan data dari 4 Google Sheets lama ke database. Aman dijalankan berulang: judul yang sama tidak diduplikasi."),
      el("div", { class: "card p-6 space-y-4" }, blocks.map((b) => b.node), el("div", {}, btn), log,
        el("p", { class: "help", text: "Setelah impor selesai dan dicek, sebaiknya hentikan publikasi (Unpublish) keempat Google Sheets agar data tidak lagi terbuka penuh di internet." })),
    );
  }

  // -------------------------------------------------------------------
  // Log aktivitas
  // -------------------------------------------------------------------
  async function renderAudit(main) {
    const { data, error } = await sb.from("audit_log").select("*").order("at", { ascending: false }).limit(200);
    if (error) throw error;
    const diffKeys = (r) => {
      if (r.op !== "UPDATE") return "";
      return Object.keys(r.after || {}).filter((k) => !["updated_at", "updated_by"].includes(k) && JSON.stringify(r.before?.[k]) !== JSON.stringify(r.after?.[k])).join(", ");
    };
    const OP = { INSERT: ["Tambah", "badge-green"], UPDATE: ["Ubah", "badge-blue"], DELETE: ["Hapus", "badge-red"] };
    main.append(
      heading("Log aktivitas", "200 perubahan terakhir oleh admin."),
      el("div", { class: "card overflow-x-auto" },
        el("table", { class: "list" },
          el("thead", {}, el("tr", {}, ["Waktu", "Admin", "Tabel", "Aksi", "Data", "Kolom diubah"].map((h) => el("th", { text: h })))),
          el("tbody", {}, data.map((r) => {
            const rec = r.after || r.before || {};
            return el("tr", {},
              el("td", { class: "whitespace-nowrap", text: fmtDate(r.at) }),
              el("td", { text: r.actor || "" }),
              el("td", { text: r.tbl }),
              el("td", {}, el("span", { class: `badge ${OP[r.op]?.[1] || ""}`, text: OP[r.op]?.[0] || r.op })),
              el("td", { text: firstText(rec.title || rec.unit || rec.name || rec.full_name || rec.value || rec.email || "").slice(0, 80) || r.row_id }),
              el("td", { class: "text-xs text-slate-500", text: diffKeys(r) }),
            );
          })),
        ),
      ),
    );
  }

  // -------------------------------------------------------------------
  // Kelola admin (owner)
  // -------------------------------------------------------------------
  async function renderAdmins(main) {
    const { data, error } = await sb.from("admins").select("*").order("created_at");
    if (error) throw error;
    const email = el("input", { class: "inp", type: "email", placeholder: "nama@ugm.ac.id", "aria-label": "Email" });
    const name = el("input", { class: "inp", type: "text", placeholder: "Nama (opsional)", "aria-label": "Nama" });
    const role = el("select", { class: "inp w-auto", "aria-label": "Peran" }, el("option", { value: "editor", text: "editor" }), el("option", { value: "owner", text: "owner" }));
    const add = el("button", { class: "btn btn-primary", type: "button" }, icon("fa-user-plus"), "Tambah admin");
    add.addEventListener("click", async () => {
      const em = email.value.trim().toLowerCase();
      if (!/^[a-z0-9._%+-]+@(mail\.)?ugm\.ac\.id$/.test(em)) return toast("Hanya email @ugm.ac.id atau @mail.ugm.ac.id.", true);
      const { error: e } = await sb.from("admins").insert({ email: em, role: role.value, name: name.value.trim() || null, added_by: S.user.email });
      if (e) return fail(e, "Menambah admin");
      toast("Admin ditambahkan. Ia bisa login dengan akun Google tersebut.");
      go("admins");
    });
    main.append(
      heading("Kelola admin", "Hanya email UGM. Editor bisa mengelola konten; owner juga bisa mengelola admin."),
      el("div", { class: "card p-5 mb-5 flex flex-wrap gap-3 items-center" }, email, name, role, add),
      el("div", { class: "card overflow-x-auto" },
        el("table", { class: "list" },
          el("thead", {}, el("tr", {}, ["Email", "Nama", "Peran", "Ditambahkan", ""].map((h) => el("th", { text: h })))),
          el("tbody", {}, data.map((a) => {
            const sel = el("select", { class: "inp w-auto", "aria-label": "Peran" }, el("option", { value: "editor", text: "editor" }), el("option", { value: "owner", text: "owner" }));
            sel.value = a.role;
            sel.addEventListener("change", async () => {
              const { error: e } = await sb.from("admins").update({ role: sel.value }).eq("email", a.email);
              if (e) { sel.value = a.role; return fail(e, "Mengubah peran"); }
              toast("Peran diperbarui.");
            });
            const del = el("button", { class: "btn btn-sm btn-danger", type: "button" }, "Hapus");
            del.addEventListener("click", async () => {
              if (!confirm(`Cabut akses admin ${a.email}?`)) return;
              const { error: e } = await sb.from("admins").delete().eq("email", a.email);
              if (e) return fail(e, "Menghapus admin");
              toast("Akses dicabut.");
              go("admins");
            });
            return el("tr", {}, el("td", { text: a.email }), el("td", { text: a.name || "" }), el("td", {}, sel), el("td", { class: "text-xs text-slate-500", text: `${fmtDate(a.created_at)}${a.added_by ? ` · ${a.added_by}` : ""}` }), el("td", {}, a.email === S.user.email ? null : del));
          })),
        ),
      ),
      el("p", { class: "help mt-3", text: "Mencabut admin tidak memutus sesi yang sedang aktif seketika, tetapi semua penulisan langsung ditolak database." }),
    );
  }

  // -------------------------------------------------------------------
  // Mulai
  // -------------------------------------------------------------------
  const initial = location.hash.replace("#", "");
  if (initial && (ENT[initial] || NAV.some((n) => n[0] === initial))) S.view = initial;
  window.addEventListener("hashchange", () => {
    const v = location.hash.replace("#", "");
    if (v && v !== S.view && (ENT[v] || NAV.some((n) => n[0] === v))) {
      S.view = v;
      route();
    }
  });
  sb.auth.onAuthStateChange((event) => {
    if (event === "SIGNED_IN" || event === "SIGNED_OUT") refreshAuth();
  });
  refreshAuth().then(resetIdle);
})();
