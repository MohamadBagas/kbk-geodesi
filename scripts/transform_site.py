"""
Mengubah index.html lama (satu file, data dari Google Sheets lewat proxy) menjadi:
  index.html            — markup + CSP, tanpa skrip/gaya inline
  assets/app.js         — logika website (data dari Supabase, 4 bahasa, highlight admin, portofolio)
  assets/site.src.css   — gaya kustom + direktif Tailwind (dibangun menjadi assets/site.css)

Pemakaian: python3 scripts/transform_site.py <index.html lama> <folder proyek>
Setiap penggantian diperiksa; jika pola tidak ditemukan, skrip berhenti.
"""
import json
import re
import sys
from pathlib import Path

src_path, root = Path(sys.argv[1]), Path(sys.argv[2])
html = src_path.read_text(encoding="utf-8")
here = Path(__file__).parent


def rep(text, old, new, count=1, label=""):
    n = text.count(old)
    if n != count:
        raise SystemExit(f"[{label or old[:60]!r}] ditemukan {n}x, diharapkan {count}x")
    return text.replace(old, new)


def rex(text, pattern, new, count, label, backrefs=False):
    out, n = re.subn(pattern, new if backrefs else (lambda _m: new), text, flags=re.S)
    if n != count:
        raise SystemExit(f"[{label}] regex cocok {n}x, diharapkan {count}x")
    return out


# ---------------------------------------------------------------------------
# 1. Pisahkan <style> dan <script>
# ---------------------------------------------------------------------------
m_style = re.search(r"\n\s*<style>\n(.*?)\n\s*</style>", html, re.S)
m_script = re.search(r"\n\s*<script>\n(.*?)\n\s*</script>", html, re.S)
css, js = m_style.group(1), m_script.group(1)

# ---------------------------------------------------------------------------
# 2. CSS
# ---------------------------------------------------------------------------
css = rep(css, """      .lang-switch span {
        font-size: 12px;
        font-weight: 700;
        padding: 4px 10px;""", """      .lang-switch button {
        font-size: 12px;
        font-weight: 700;
        padding: 4px 9px;
        line-height: 1.4;""", label="css lang")
css = rep(css, ".lang-switch span.on {", ".lang-switch button.on {", label="css lang on")
css_extra = """
      /* ---------- Bahasa Mandarin & Jepang ---------- */
      :lang(zh) body { font-family: "Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", "Source Han Sans SC", sans-serif; }
      :lang(ja) body { font-family: "Plus Jakarta Sans", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif; }
      :lang(zh) .eyebrow, :lang(ja) .eyebrow { letter-spacing: 0.06em; }
      .lang-switch { cursor: default; }
      .lang-switch button { cursor: pointer; transition: all 0.2s ease; }
      .lang-switch button:focus-visible { outline: 2px solid var(--gold, #F2A900); outline-offset: 1px; }
      .pf-details > summary { list-style: none; }
      .pf-details > summary::-webkit-details-marker { display: none; }
      .pf-details > summary::after { content: " +"; }
      .pf-details[open] > summary::after { content: " −"; }
"""
(root / "assets/site.src.css").write_text(
    "@tailwind base;\n@tailwind components;\n@tailwind utilities;\n\n" + css + "\n" + css_extra, encoding="utf-8"
)

# ---------------------------------------------------------------------------
# 3. JavaScript
# ---------------------------------------------------------------------------
# 3a. Hapus sumber Google Sheets
js = rex(js, r"      const CSV_URLS = \{.*?\n      \};\n",
         '      const CONFIG = window.KBK_CONFIG || {};\n      const LANGS = ["id", "en", "zh", "ja"];\n', 1, "CSV_URLS")

# 3b. Tab baru (4 bahasa + Portofolio)
js = rex(js, r"      const TABS = \[.*?\n      \];\n", '''      const TABS = [
        { id: "home", label: { id: "Beranda", en: "Home", zh: "首页", ja: "ホーム" } },
        { id: "project", label: { id: "Proyek", en: "Projects", zh: "项目", ja: "プロジェクト" } },
        {
          id: "research",
          label: { id: "Riset & Publikasi", en: "Research & Publications", zh: "研究与出版物", ja: "研究・出版物" },
        },
        {
          id: "pengabdian",
          label: { id: "Pengabdian Masyarakat", en: "Community Service", zh: "社会服务", ja: "社会貢献" },
        },
        { id: "portofolio", label: { id: "Portofolio", en: "Portfolio", zh: "研究组合", ja: "ポートフォリオ" } },
        {
          id: "profile",
          label: { id: "Profil & Mitra", en: "Profile & Partners", zh: "简介与合作伙伴", ja: "概要・パートナー" },
        },
        {
          id: "fasilitas",
          label: { id: "Fasilitas Lab", en: "Lab Facilities", zh: "实验室设施", ja: "研究室設備" },
        },
      ];
''', 1, "TABS")

# 3c. Banner zh/ja + portofolio, terjemahan bawaan, kamus antarmuka
tr = json.loads((here / "seed_translations.json").read_text(encoding="utf-8"))
banner_zhja = {}
for k, v in tr["site_texts"].items():
    if k.startswith("banner."):
        _, tab, kind = k.split(".")
        for lang, s in v.items():
            banner_zhja.setdefault(tab, {})[(lang if kind == "title" else f"desc_{lang}")] = s
new_tab = tr["site_texts_new"]
banner_zhja["portofolio"].update({
    "id": new_tab["banner.portofolio.title"]["id"], "en": new_tab["banner.portofolio.title"]["en"],
    "desc_id": new_tab["banner.portofolio.desc"]["id"], "desc_en": new_tab["banner.portofolio.desc"]["en"],
})
builtin = {
    "facilities": tr["facilities"],
    "focus": tr["focus"],
    "labs": [{"name": l["name"], "area": l["area"]} for l in tr["labs"]],
}
i18n_extra = (here / "i18n_extra.js").read_text(encoding="utf-8")
js = rep(js, "      const T = () => I18N[state.lang];\n", f"""
      // ---- Bahasa Mandarin & Jepang, kunci baru ----
{i18n_extra}
      I18N.zh = I18N_ZH;
      I18N.ja = I18N_JA;
      for (const l of LANGS) Object.assign(I18N[l], I18N_NEW[l] || {{}});
      const T = () => I18N[state.lang] || I18N.id;

      // Banner tab dalam 4 bahasa (dapat ditimpa admin lewat tabel site_texts)
      for (const [tab, v] of Object.entries({json.dumps(banner_zhja, ensure_ascii=False)}))
        TAB_BANNERS[tab] = {{ ...(TAB_BANNERS[tab] || {{}}), ...v }};

      // Terjemahan zh/ja untuk data bawaan (dipakai sebelum/ tanpa basis data)
      (function applyBuiltinTranslations(TRX) {{
        for (const f of FACILITIES_DATA) {{
          if (f.title) {{ f.title_id = f.title_en = f.title; delete f.title; }}
          const t = TRX.facilities[f.id];
          if (!t) continue;
          for (const l of ["zh", "ja"]) {{
            f[`title_${{l}}`] = t.title[l];
            f[`desc_${{l}}`] = t.description[l];
            f[`how_${{l}}`] = t.how[l];
            f[`uses_${{l}}`] = t.uses[l];
          }}
        }}
        const people = [ORGANIZATION_DATA.chair, ...ORGANIZATION_DATA.labs.flatMap((lab) => [lab.head, ...lab.members])];
        for (const p of people) Object.assign(p, {{ focus_zh: TRX.focus[p.focus_en]?.zh, focus_ja: TRX.focus[p.focus_en]?.ja }});
        ORGANIZATION_DATA.labs.forEach((lab, i) => {{
          lab.labName_zh = TRX.labs[i]?.name.zh;
          lab.labName_ja = TRX.labs[i]?.name.ja;
          Object.assign(EXPERTISE_AREAS[i], {{ zh: TRX.labs[i]?.area.zh, ja: TRX.labs[i]?.area.ja }});
        }});
      }})({json.dumps(builtin, ensure_ascii=False)});
""", label="T()")

# 3d. State tambahan
js = rep(js, "        view: {},\n        syncCount: null,\n", "        view: {},\n        syncCount: null,\n        texts: {},\n        portfolios: [],\n        rawActivities: null,\n", label="state")

# 3e. Helper bahasa + fallback gambar tanpa onerror inline (agar CSP ketat bisa dipakai)
js = rep(js, "      const pad2 = (n) => String(n).padStart(2, \"0\");\n", '''      const pad2 = (n) => String(n).padStart(2, "0");

      // Ambil teks sesuai bahasa aktif dari objek {id, en, zh, ja}; cadangan: en → id.
      const hasVal = (v) => (Array.isArray(v) ? v.length > 0 : !!v);
      function tx(o) {
        if (!o) return "";
        if (typeof o === "string") return o;
        for (const l of [state.lang, "en", "id"]) if (hasVal(o[l])) return o[l];
        return "";
      }
      // Sama seperti tx(), untuk objek berkolom datar: focus_id, focus_en, focus_zh, focus_ja
      const pick = (obj, base) =>
        tx({ id: obj[`${base}_id`], en: obj[`${base}_en`], zh: obj[`${base}_zh`], ja: obj[`${base}_ja`] });
      // Teks yang bisa diubah admin (tabel site_texts); jika kosong pakai bawaan
      const siteText = (key, fallback) => tx(state.texts[key]) || fallback;

      // Pengganti atribut onerror="..." (dilarang oleh Content-Security-Policy)
      document.addEventListener(
        "error",
        (e) => {
          const img = e.target;
          if (!(img instanceof HTMLImageElement)) return;
          switch (img.dataset.fallback) {
            case "avatar":
              return avatarFallback(img);
            case "logo":
              return logoNext(img);
            case "remove":
              return img.remove();
            case "hide":
              img.style.display = "none";
              return;
            case "fade":
              img.style.opacity = "0";
              return;
            case "brand":
              img.style.display = "none";
              if (img.nextElementSibling) img.nextElementSibling.style.display = "grid";
              return;
          }
        },
        true,
      );
''', label="pad2")

for old, new in [
    ('onerror="avatarFallback(this)"', 'data-fallback="avatar"'),
    ('onerror="logoNext(this)"', 'data-fallback="logo"'),
    ("onerror=\"this.style.display='none'\"", 'data-fallback="hide"'),
    ('onerror="this.style.opacity=0"', 'data-fallback="fade"'),
]:
    js = rep(js, old, new, label=old)
js = rep(js, 'onerror="this.remove()"', 'data-fallback="remove"', count=2, label="onerror remove")

# 3f. Ganti sinkronisasi Google Sheets (dengan proxy pihak ketiga) → Supabase
js = rex(js, r"      function parseCSVRobust\(csvText\) \{.*?\n      function renderSyncIndicator\(\) \{",
         r'''      // Data dibaca dari Supabase memakai kunci "anon" yang memang publik.
      // Keamanan dijamin oleh Row Level Security: pengunjung hanya bisa membaca baris
      // yang published = true, dan tidak bisa menulis apa pun.
      const hasRemote = () =>
        /^https:\/\/[^/\s]+$/.test(CONFIG.supabaseUrl || "") && !!CONFIG.supabaseAnonKey;

      async function sbSelect(table, query) {
        const key = CONFIG.supabaseAnonKey;
        const headers = { apikey: key };
        if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;
        const res = await fetch(`${CONFIG.supabaseUrl}/rest/v1/${table}?${query}`, {
          headers,
          cache: "no-store",
          credentials: "omit",
        });
        if (!res.ok) throw new Error(`${table}: HTTP ${res.status}`);
        return res.json();
      }

      const flatI18n = (target, base, o) => {
        for (const l of LANGS) target[`${base}_${l}`] = (o && o[l]) || "";
        return target;
      };

      function localizeActivities() {
        if (!state.rawActivities) return;
        const next = {};
        for (const k of Object.keys(state.data)) next[k] = [];
        for (const r of state.rawActivities) {
          const key = getCategoryKey(r.category, r.scope);
          if (!next[key]) continue;
          const year = r.year || new Date().getFullYear();
          next[key].push({
            id: r.id,
            year,
            yearLabel: r.year_label || String(year),
            title: tx(r.title),
            author: r.authors || "KBK Geodesi FT UGM",
            venue: tx(r.venue),
            link: r.link || "",
            abstract: tx(r.abstract),
            method: tx(r.method),
            result: tx(r.result),
            image: normalizeImageUrl(r.image_url || ""),
            isHighlight: !!r.is_highlight,
            highlightRank: r.highlight_rank ?? 100,
          });
        }
        Object.assign(state.data, next);
      }

      function applyOrganization(labs, people) {
        if (!labs.length) return;
        const person = (p) =>
          flatI18n(
            { name: p.name, photo: p.photo_url || "", profileUrl: p.profile_url || "https://geodesi.ugm.ac.id/dosen/" },
            "focus",
            p.focus,
          );
        const chair = people.find((p) => p.role === "chair");
        if (chair) ORGANIZATION_DATA.chair = person(chair);
        ORGANIZATION_DATA.labs = labs.map((l) => {
          const head = people.find((p) => p.role === "head" && p.lab_id === l.id);
          return {
            ...flatI18n({}, "labName", l.name),
            head: head ? person(head) : null,
            members: people.filter((p) => p.role === "member" && p.lab_id === l.id).map(person),
          };
        });
        EXPERTISE_AREAS.splice(0, EXPERTISE_AREAS.length, ...labs.map((l) => ({ ...l.area })));
      }

      function applyFacilities(rows) {
        if (!rows.length) return;
        const list = rows.map((f) => {
          const o = {
            id: f.slug,
            icon: f.icon,
            photos: (Array.isArray(f.photos) ? f.photos : []).filter((p) => p && /^https:\/\//.test(p.src)),
          };
          flatI18n(o, "title", f.title);
          flatI18n(o, "desc", f.description);
          flatI18n(o, "how", f.how);
          for (const l of LANGS)
            o[`uses_${l}`] = String((f.uses && f.uses[l]) || "")
              .split("\n")
              .map((s) => s.trim())
              .filter(Boolean);
          if (!o.photos.length) o.photos = [FREE_PHOTOS.totalStation];
          return o;
        });
        FACILITIES_DATA.splice(0, FACILITIES_DATA.length, ...list);
        for (const k of Object.keys(facilityPhotoCache)) delete facilityPhotoCache[k];
      }

      function applyPartners(rows) {
        if (!rows.length) return;
        const list = rows.map((p) => {
          let host = "";
          try {
            host = p.url ? new URL(p.url).hostname : "";
          } catch (_e) {}
          return {
            id: p.slug,
            name: p.name,
            fullName: p.full_name,
            url: p.url || "",
            logos: [LOGO_DIR + p.slug + ".png", p.logo_url, host && favicon(host)].filter(Boolean),
            lon: Number(p.lon),
            lat: Number(p.lat),
            locationLabel: p.location_label || "",
            country: p.country || "",
            label: Array.isArray(p.label_pos) ? p.label_pos : [10, -8, "start"],
            group: p.grp,
          };
        });
        NATIONAL_PARTNERS.splice(0, NATIONAL_PARTNERS.length, ...list.filter((p) => p.group === "national"));
        INTERNATIONAL_PARTNERS.splice(0, INTERNATIONAL_PARTNERS.length, ...list.filter((p) => p.group !== "national"));
        ALL_PARTNERS.splice(0, ALL_PARTNERS.length, ...list);
      }

      async function loadRemoteData() {
        if (!hasRemote()) {
          state.syncCount = 0;
          renderSyncIndicator();
          return;
        }
        const P = "published=eq.true";
        const jobs = {
          activities: sbSelect("activities", `select=id,category,scope,year,year_label,title,authors,venue,link,abstract,method,result,image_url,is_highlight,highlight_rank&${P}&order=year.desc`),
          labs: sbSelect("labs", `select=id,slug,name,area,sort&${P}&order=sort`),
          people: sbSelect("people", `select=lab_id,role,name,focus,photo_url,profile_url,sort&${P}&order=sort`),
          facilities: sbSelect("facilities", `select=slug,icon,title,description,how,uses,photos,sort&${P}&order=sort`),
          partners: sbSelect("partners", `select=slug,grp,name,full_name,url,logo_url,lon,lat,location_label,country,label_pos,sort&${P}&order=sort`),
          texts: sbSelect("site_texts", "select=key,value"),
          portfolios: sbSelect("portfolios", `select=slug,unit,lead_name,theme,projects,outputs,facilities,partners,outcomes,synergy,period,sort&${P}&order=sort`),
        };
        const names = Object.keys(jobs);
        const settled = await Promise.allSettled(Object.values(jobs));
        const R = {};
        settled.forEach((s, i) => {
          if (s.status === "fulfilled" && Array.isArray(s.value)) R[names[i]] = s.value;
          else console.warn("Gagal memuat", names[i], s.reason);
        });
        if (R.activities && R.activities.length) {
          state.rawActivities = R.activities;
          localizeActivities();
        }
        if (R.labs && R.people) applyOrganization(R.labs, R.people);
        if (R.facilities) applyFacilities(R.facilities);
        if (R.partners) applyPartners(R.partners);
        if (R.texts) state.texts = Object.fromEntries(R.texts.map((r) => [r.key, r.value]));
        if (R.portfolios) state.portfolios = R.portfolios;
        state.syncCount = Object.keys(R).length;
        renderAll();
      }

      function renderSyncIndicator() {''', 1, "sync block")
js = rep(js, "if (state.syncCount === 4) {", "if (state.syncCount === 7) {", label="sync 7")
js = rep(js, 'live: "Data spreadsheet tersinkron",', 'live: "Data tersinkron dari basis data",', label="sync id")
js = rep(js, 'partial: (n) => `${n}/4 sumber tersinkron · sisanya data bawaan`,', 'partial: (n) => `${n}/7 sumber tersinkron · sisanya data bawaan`,', label="sync id partial")
js = rep(js, 'live: "Spreadsheet data synced",', 'live: "Synced with database",', label="sync en")
js = rep(js, 'partial: (n) => `${n}/4 sources synced · rest from local data`,', 'partial: (n) => `${n}/7 sources synced · rest from local data`,', label="sync en partial")

# 3g. Pola bilingual → 4 bahasa
js = rex(js, r"en\s*\?\s*([\w.]+)\.(\w+)_en\s*:\s*\1\.\2_id", r'pick(\1, "\2")', 12, "en?x_en:x_id", backrefs=True)
js = rex(js, r"en\s*\?\s*(\w+)\.en\s*:\s*\1\.id", r"tx(\1)", 6, "en?a.en:a.id", backrefs=True)
js = rex(js, r"CATEGORY_LABEL\[(\w+)\._tab\]\[lang\]", r"tx(CATEGORY_LABEL[\1._tab])", 3, "CATEGORY_LABEL", backrefs=True)
js = rep(js, "t.label[L]", "tx(t.label)", count=3, label="t.label[L]")
js = rep(js, "TABS.find((x) => x.id === t).label[lang]", "tx(TABS.find((x) => x.id === t).label)", label="TABS.find label")
js = rep(js, 'project: { id: "Proyek", en: "Project" },', 'project: { id: "Proyek", en: "Project", zh: "项目", ja: "プロジェクト" },', label="cat project")
js = rep(js, 'research: { id: "Publikasi", en: "Publication" },', 'research: { id: "Publikasi", en: "Publication", zh: "出版物", ja: "出版物" },', label="cat research")
js = rep(js, 'pengabdian: { id: "Pengabdian", en: "Service" },', 'pengabdian: { id: "Pengabdian", en: "Service", zh: "社会服务", ja: "社会貢献" },', label="cat pengabdian")
js = rep(js, 'return f.title || (state.lang === "en" ? f.title_en : f.title_id);', 'return pick(f, "title") || f.title || "";', label="facilityTitle")
for a, z, j in [("Hydrography Lab", "水文测量实验室", "水路測量研究室"),
                ("Geometric & Physical Geodesy Lab", "几何与物理大地测量实验室", "幾何・物理測地学研究室"),
                ("Surveying & Mapping Lab", "测量与制图实验室", "測量・地図作成研究室")]:
    js = rep(js, f'lab_en: "{a}",', f'lab_en: "{a}",\n          lab_zh: "{z}",\n          lab_ja: "{j}",', label=a)
js = rep(js, "${distanceKm(UGM, d).toLocaleString()} km ${esc(T().fromUgm)}",
         "${esc(T().fromUgm(distanceKm(UGM, d).toLocaleString()))}", label="fromUgm d")
js = rep(js, "${distanceKm(UGM, p).toLocaleString()} km ${esc(T().fromUgm)}",
         "${esc(T().fromUgm(distanceKm(UGM, p).toLocaleString()))}", label="fromUgm p")

# Banner & teks sambutan dari site_texts
js = rex(js, r"      function renderBanner\(\) \{.*?\n      \}\n", '''      function renderBanner() {
        const tab = state.activeMainTab;
        const b = TAB_BANNERS[tab];
        if (!b) return;
        const title = siteText(`banner.${tab}.title`, tx(b));
        const desc = siteText(`banner.${tab}.desc`, pick(b, "desc"));
        document.getElementById("page-head").classList.toggle("hidden", tab === "home");
        document.getElementById("page-crumb").textContent = title;
        document.getElementById("section-banner-title").textContent = title;
        document.getElementById("section-banner-desc").textContent = desc;
      }
''', 1, "renderBanner")
js = rep(js, "${L.aboutTitle}", '${esc(siteText("about.title", L.aboutTitle))}', count=2, label="aboutTitle")
js = rep(js, "${L.aboutText}", '${esc(siteText("about.text", L.aboutText))}', count=2, label="aboutText")

js = rex(js, r"      function applyLanguageTexts\(\) \{.*?\n      \}\n", '''      function applyLanguageTexts() {
        document.documentElement.lang = state.lang === "zh" ? "zh-CN" : state.lang;
        document.querySelectorAll("[data-en]").forEach((el) => {
          el.textContent = el.getAttribute(`data-${state.lang}`) || el.getAttribute("data-en");
        });
      }
''', 1, "applyLanguageTexts")
js = rep(js, '''        document.getElementById("lang-id").classList.toggle("on", L === "id");
        document.getElementById("lang-en").classList.toggle("on", L === "en");''', '''        document.querySelectorAll("[data-lang]").forEach((b) => {
          const on = b.dataset.lang === L;
          b.classList.toggle("on", on);
          b.setAttribute("aria-pressed", String(on));
        });''', label="nav lang")

# Detail modal: teks cadangan dalam 4 bahasa
js = rex(js, r"      function buildDetailSections\(item\) \{.*?\n      \}\n\n      let lastFocus", r'''      function buildDetailSections(item) {
        const venue = item.venue || "KBK Geodesi FT UGM";
        const author = item.author || "KBK Geodesi FT UGM";
        const year = item.yearLabel || item.year;
        const t = String(item.title || "").toLowerCase();
        const kind = /gnss|cors|inacors|sesar|deformasi|strain|gempa|geoid|gayaberat|insar|tectonic|earthquake/.test(t)
          ? "gnss"
          : /maritime|batas|laut|pesisir|hidrografi|abrasi|fisheries|vietnam|south china sea/.test(t)
            ? "marine"
            : /laser scanner|tls|lidar|jembatan|stasiun|topografi|jalan|kependudukan|banjir|longsor|total station/.test(t)
              ? "eng"
              : "base";
        const TPL = {
          base: {
            id: [`Pengumpulan dan pengolahan data geospasial (pengamatan GNSS/CORS, pengukuran terestris/fotogrametri, atau analisis spasial) oleh ${author} dalam kerangka ${venue}.`, `Pemodelan, analisis spasial, dan temuan teknis yang terdokumentasi pada ${venue}.`],
            en: [`Geospatial data acquisition and processing (GNSS/CORS observations, terrestrial/photogrammetric measurements, or spatial analysis) by ${author} within ${venue}.`, `Spatial models, analyses, and technical findings documented in ${venue}.`],
            zh: [`由 ${author} 在 ${venue} 框架下开展地理空间数据采集与处理（GNSS/CORS 观测、地面/摄影测量或空间分析）。`, `记录于 ${venue} 的建模、空间分析与技术成果。`],
            ja: [`${author} による ${venue} の枠組みでの地理空間データの取得と処理（GNSS/CORS観測、地上・写真測量、空間解析など）。`, `${venue} にまとめられたモデリング、空間解析、技術的知見。`],
          },
          gnss: {
            id: [`Pengolahan data GNSS kontinu/multi-epoch, analisis deret waktu posisi atau regangan, serta pemodelan geodinamika dan medan gayaberat oleh ${author}.`, `Parameter pergerakan, pola regangan, atau model geoid/deformasi untuk pemantauan tektonik, infrastruktur, dan mitigasi bencana.`],
            en: [`Processing of continuous/multi-epoch GNSS data, position or strain time-series analysis, and geodynamic or gravity-field modeling by ${author}.`, `Displacement parameters, strain patterns, or geoid/deformation models for tectonic monitoring, infrastructure, and disaster mitigation.`],
            zh: [`由 ${author} 进行连续/多期 GNSS 数据处理、位置或应变时间序列分析，以及地球动力学和重力场建模。`, `用于构造监测、基础设施和防灾减灾的位移参数、应变模式或大地水准面/形变模型。`],
            ja: [`${author} による連続・多時期GNSSデータの処理、位置・ひずみ時系列解析、地球ダイナミクス・重力場モデリング。`, `地殻変動モニタリング、インフラ、防災のための変位パラメータ、ひずみパターン、ジオイド・変形モデル。`],
          },
          marine: {
            id: [`Kajian aspek geospasial kelautan, analisis batas maritim, atau pemetaan wilayah pesisir dan perairan oleh ${author}.`, `Rekomendasi geospasial, peta pesisir/maritim, dan penguatan kapasitas tata kelola wilayah perairan.`],
            en: [`Study of marine geospatial aspects, maritime boundary analysis, or coastal and water-area mapping by ${author}.`, `Geospatial recommendations, coastal/maritime maps, and strengthened capacity for marine governance.`],
            zh: [`由 ${author} 开展海洋地理空间研究、海洋边界分析或海岸与水域测绘。`, `地理空间政策建议、海岸/海洋地图，以及海洋治理能力的提升。`],
            ja: [`${author} による海洋の地理空間的側面の研究、海洋境界の分析、沿岸・水域のマッピング。`, `地理空間的な提言、沿岸・海洋地図、海域ガバナンス能力の強化。`],
          },
          eng: {
            id: [`Survei lapangan, pemindaian 3D atau pembangunan sistem informasi geospasial, disertai evaluasi keteknikan oleh ${author}.`, `Model spasial, evaluasi geometrik/struktural, atau sistem informasi pendukung pengelolaan kawasan dan mitigasi risiko.`],
            en: [`Field surveys, 3D scanning or geospatial information system development, with engineering evaluation by ${author}.`, `Spatial models, geometric/structural evaluations, or information systems supporting area management and risk mitigation.`],
            zh: [`由 ${author} 开展野外测量、三维扫描或地理空间信息系统建设，并进行工程评估。`, `支持区域管理和风险减缓的空间模型、几何/结构评估或信息系统。`],
            ja: [`${author} による現地測量、3次元スキャン、地理空間情報システムの構築と工学的評価。`, `地域管理とリスク軽減を支える空間モデル、幾何・構造評価、情報システム。`],
          },
        };
        const [method, result] = TPL[kind][state.lang] || TPL[kind].en;
        return {
          abstract: item.abstract || `${item.title} (${year}) — ${author}. ${venue}.`,
          method: item.method || method,
          result: item.result || result,
        };
      }

      let lastFocus''', 1, "buildDetailSections")

# Highlight pilihan admin (jika ada), selain itu otomatis
js = rep(js, '''      function getDistinctLecturerHighlights(items) {
        const sorted''', '''      function getDistinctLecturerHighlights(items) {
        // Highlight yang dipilih admin diutamakan (urut berdasarkan peringkat)
        const picked = items
          .filter((i) => i.isHighlight)
          .sort((a, b) => a.highlightRank - b.highlightRank || b.year - a.year);
        if (picked.length) return picked.slice(0, HIGHLIGHT_MAX);
        const sorted''', label="highlights")
js = rep(js, '''      function getHomeFeatures() {
''', '''      function getHomeFeatures() {
        const picked = DATA_TABS.flatMap(allItemsOf)
          .filter((i) => i.isHighlight)
          .sort((a, b) => a.highlightRank - b.highlightRank || b.year - a.year);
        if (picked.length) return picked.slice(0, FEATURE_COUNT);
''', label="home features")

# Kepala lab bisa kosong jika belum diisi admin
js = rep(js, "${esc(lab.head.name)}", "${esc(lab.head ? lab.head.name : \"\")}", label="lab.head.name")
js = rep(js, "leader(lab.head, L.head, 1.8 + i * 2.4) + memberList(lab.members)",
         "(lab.head ? leader(lab.head, L.head, 1.8 + i * 2.4) : \"\") + memberList(lab.members)", label="leader head")

# Peta dunia dari file lokal (bukan CDN)
js = rep(js, '"https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json",', '"assets/vendor/geo/countries-50m.json",', label="atlas50")
js = rep(js, '"https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json",', '"assets/vendor/geo/countries-110m.json",', label="atlas110")

# Portofolio
js = rep(js, "      function renderFacilities() {", '''      // =====================================================================
      // Portofolio grup riset (hanya kolom publik; kolom internal tidak pernah dikirim)
      // =====================================================================
      function linkify(escaped) {
        return escaped.replace(
          /https?:\\/\\/[^\\s<]+[^\\s<.,;:)]/g,
          (u) => `<a href="${u}" target="_blank" rel="noopener noreferrer" class="text-[#003366] underline break-all">${u}</a>`,
        );
      }

      function bulletList(text) {
        const lines = String(text || "")
          .split("\\n")
          .map((s) => s.trim())
          .filter(Boolean);
        if (lines.length <= 1)
          return `<p class="text-sm text-slate-600 leading-relaxed">${linkify(esc(lines[0] || ""))}</p>`;
        return `<ul class="space-y-1.5">${lines
          .map(
            (l) => `<li class="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                    <span class="mt-2 w-1.5 h-1.5 rounded-full bg-[#F2A900] shrink-0"></span><span class="min-w-0">${linkify(esc(l))}</span></li>`,
          )
          .join("")}</ul>`;
      }

      function renderPortfolio() {
        const panel = document.getElementById("panel-portofolio");
        if (!panel) return;
        const P = T().portfolio;
        const list = state.portfolios;
        if (!list.length) {
          panel.innerHTML = `<div class="bg-white border border-slate-200 rounded-2xl p-8 text-sm text-slate-500">${esc(P.empty)}</div>`;
          return;
        }
        const sec = (label, val) => {
          const s = tx(val);
          return s ? `<div><h4 class="eyebrow mb-2">${esc(label)}</h4>${bulletList(s)}</div>` : "";
        };
        panel.innerHTML = `
                <div class="flex items-center justify-end gap-4 mb-5">
                    <span class="text-sm font-semibold text-slate-500">${esc(P.count(list.length))}</span>
                </div>
                <div class="grid lg:grid-cols-2 gap-5 items-start">
                ${list
                  .map(
                    (p, i) => `
                    <article class="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                        <div class="h-1 bg-[#F2A900]"></div>
                        <div class="p-6">
                            <div class="flex items-center gap-3 text-xs font-bold">
                                <span class="text-[#F2A900] tabular">${pad2(i + 1)}</span>
                                ${p.period ? `<span class="text-slate-400 uppercase tracking-[.12em]">${esc(P.period)} ${esc(p.period)}</span>` : ""}
                            </div>
                            <h3 class="text-lg font-bold text-slate-900 leading-snug mt-2">${esc(tx(p.unit))}</h3>
                            ${p.lead_name ? `<p class="text-sm text-slate-600 mt-1"><span class="text-slate-400">${esc(P.lead)}:</span> ${esc(p.lead_name)}</p>` : ""}
                            <div class="mt-4">${bulletList(tx(p.theme))}</div>
                            <details class="pf-details mt-5 border-t border-slate-100 pt-4">
                                <summary class="cursor-pointer text-sm font-semibold text-[#003366] select-none">${esc(P.more)}</summary>
                                <div class="mt-4 space-y-5">
                                    ${sec(P.projects, p.projects)}${sec(P.outputs, p.outputs)}${sec(P.facilities, p.facilities)}
                                    ${sec(P.partners, p.partners)}${sec(P.outcomes, p.outcomes)}${sec(P.synergy, p.synergy)}
                                </div>
                            </details>
                        </div>
                    </article>`,
                  )
                  .join("")}
                </div>`;
      }

      function renderFacilities() {''', label="renderFacilities")
js = rep(js, "        renderFacilities();\n        if (MAP.ready) drawOverlay();", "        renderFacilities();\n        renderPortfolio();\n        if (MAP.ready) drawOverlay();", label="renderAll portfolio")

# Ganti bahasa
js = rex(js, r"      function toggleLanguage\(\) \{.*?\n      \}\n", '''      function setLanguage(l) {
        if (!LANGS.includes(l) || l === state.lang) return;
        state.lang = l;
        try {
          localStorage.setItem("kbk-lang", l);
        } catch (_e) {}
        localizeActivities();
        renderAll();
      }
''', 1, "toggleLanguage")
js = rep(js, "[data-lang-toggle]", "[data-lang]", label="selector lang")
js = rep(js, 'if (el.hasAttribute("data-lang-toggle")) return toggleLanguage();', "if (el.dataset.lang) return setLanguage(el.dataset.lang);", label="lang handler")
js = rep(js, '''          const saved = localStorage.getItem("kbk-lang");
          if (saved === "en" || saved === "id") state.lang = saved;''', '''          // ?lang=zh di URL (untuk tautan yang dibagikan), lalu pilihan tersimpan
          const fromUrl = new URLSearchParams(location.search).get("lang");
          const saved = localStorage.getItem("kbk-lang");
          if (LANGS.includes(fromUrl)) state.lang = fromUrl;
          else if (LANGS.includes(saved)) state.lang = saved;''', label="init lang")
js = rep(js, "        syncGoogleSheetsData();\n", "        loadRemoteData();\n", label="init load")
js = rep(js, "        renderAll();\n        bindEvents();\n", """        renderAll();
        bindEvents();
        // Gambar yang sudah gagal dimuat sebelum skrip ini berjalan → terapkan cadangan
        document.querySelectorAll("img[data-fallback]").forEach((img) => {
          if (img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event("error"));
        });
""", label="init fallback")
js = rep(js, "\n      //commencommen", "", label="stray comment")

# Hilangkan indentasi 6 spasi warisan dari <script> inline
js = "\n".join(l[6:] if l.startswith("      ") else l for l in js.split("\n"))
header = """// KBK Geodesi — logika website publik.
// Data: Supabase (dibaca dengan kunci anon publik; dilindungi Row Level Security).
// Jika assets/config.js belum diisi, website memakai data bawaan di bawah ini.
"use strict";
"""
(root / "assets/app.js").write_text(header + js + "\n", encoding="utf-8")

# ---------------------------------------------------------------------------
# 4. HTML
# ---------------------------------------------------------------------------
out = html[: m_style.start()] + html[m_style.end():]
m_script2 = re.search(r"\n\s*<script>\n.*?\n\s*</script>", out, re.S)
out = out[: m_script2.start()] + """
    <script src="assets/config.js"></script>
    <script src="assets/vendor/d3.min.js"></script>
    <script src="assets/vendor/topojson-client.min.js"></script>
    <script src="assets/app.js"></script>""" + out[m_script2.end():]

csp = ("default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
       "font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; "
       "connect-src 'self' https://*.supabase.co; object-src 'none'; base-uri 'self'; form-action 'none'; "
       "frame-src 'none'; upgrade-insecure-requests")
out = rex(out, r'    <script src="https://cdn\.tailwindcss\.com"></script>\n    <link\n      rel="stylesheet"\n      href="https://cdnjs\.cloudflare\.com/ajax/libs/font-awesome/6\.4\.0/css/all\.min\.css"\n    />\n    <script src="https://cdn\.jsdelivr\.net/npm/d3@7"></script>\n    <script src="https://cdn\.jsdelivr\.net/npm/topojson-client@3"></script>\n',
          f'''    <link rel="stylesheet" href="assets/vendor/fontawesome/css/all.min.css" />
    <link rel="stylesheet" href="assets/site.css" />
''', 1, "head cdn")
out = rep(out, '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n',
          f'''    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="Content-Security-Policy" content="{csp}" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />
    <meta name="description" content="KBK Geodesi — Departemen Teknik Geodesi, Fakultas Teknik, Universitas Gadjah Mada." />
''', label="meta")

out = rex(out, r'          <button\n            type="button"\n            class="lang-switch"\n            data-lang-toggle\n            aria-label="Ganti bahasa / Switch language"\n          >\n            <span id="lang-id" class="on">ID</span>\n            <span id="lang-en">EN</span>\n          </button>',
          '''          <div class="lang-switch" role="group" aria-label="Bahasa / Language / 语言 / 言語">
            <button type="button" data-lang="id" lang="id" class="on" aria-pressed="true" title="Bahasa Indonesia">ID</button>
            <button type="button" data-lang="en" lang="en" aria-pressed="false" title="English">EN</button>
            <button type="button" data-lang="zh" lang="zh" aria-pressed="false" title="中文">中文</button>
            <button type="button" data-lang="ja" lang="ja" aria-pressed="false" title="日本語">日本語</button>
          </div>''', 1, "lang switch")
out = rex(out, r'              onerror="\n                this\.style\.display = \'none\';\n                this\.nextElementSibling\.style\.display = \'grid\';\n              "\n',
          '              data-fallback="brand"\n', 1, "brand onerror")
out = rep(out, '      <section id="panel-pengabdian" class="tab-panel hidden"></section>\n',
          '      <section id="panel-pengabdian" class="tab-panel hidden"></section>\n      <section id="panel-portofolio" class="tab-panel hidden"></section>\n', label="panel portofolio")

STATIC = {
    "Universitas Gadjah Mada · Faculty of Engineering · Department of Geodetic Engineering": ("加札马达大学 · 工学院 · 大地测量工程系", "ガジャ・マダ大学 · 工学部 · 測地工学科"),
    "Department of Geodetic Engineering · FT UGM": ("大地测量工程系 · UGM 工学院", "測地工学科 · UGM工学部"),
    "Geodesy Expertise Group": ("大地测量专业领域组", "測地学専門分野グループ"),
    "Home": ("首页", "ホーム"),
    "Organization": ("组织", "組織"),
    "KBK Geodesi Organizational Structure": ("KBK Geodesi 组织结构", "KBK Geodesi 組織図"),
    "Network": ("网络", "ネットワーク"),
    "Partner Network Map": ("合作伙伴网络地图", "パートナーネットワーク地図"),
    "Each line connects Geodesi UGM in Yogyakarta with a partner. Select a partner to focus the map.":
        ("每条线连接日惹的 UGM 大地测量系与一个合作伙伴。选择合作伙伴即可将地图聚焦于该处。", "各線はジョグジャカルタのUGM測地学科と各パートナーを結んでいます。パートナーを選ぶと地図がその位置に移動します。"),
    "National & International": ("国内与国际", "国内・海外"),
    "Collaboration Partners": ("合作伙伴", "連携パートナー"),
    "Laboratory Facilities": ("实验室设施", "研究室設備"),
    "Instruments and infrastructure for geospatial data acquisition, processing, and analysis.":
        ("支持地理空间数据采集、处理与分析的仪器和基础设施。", "地理空間データの取得・処理・解析を支える機器とインフラ。"),
    "Survey Equipment": ("测量设备", "測量機器"),
    "Department of Geodetic Engineering, Faculty of Engineering, Universitas Gadjah Mada": ("加札马达大学工学院大地测量工程系", "ガジャ・マダ大学 工学部 測地工学科"),
    "Pages": ("页面", "ページ"),
    "Links": ("链接", "リンク"),
    "Department of Geodetic Engineering FT UGM": ("UGM 工学院大地测量工程系", "UGM工学部 測地工学科"),
    "Lab PC Booking": ("实验室电脑预约", "研究室PCの予約"),
    "Abstract": ("摘要", "概要"),
    "Method": ("方法", "方法"),
    "Result": ("结果", "結果"),
    "Open reference link": ("打开参考链接", "参考リンクを開く"),
    "Photos": ("照片", "写真"),
    "How it works": ("工作原理", "仕組み"),
    "Used for": ("用途", "用途"),
}
found = set(re.findall(r'data-en="([^"]*)"', out))
missing = [s for s in found if s.replace("&amp;", "&") not in STATIC]
if missing:
    raise SystemExit(f"Teks statis tanpa terjemahan zh/ja: {missing}")
out = re.sub(r'data-en="([^"]*)"',
             lambda m: f'data-en="{m.group(1)}" data-zh="{STATIC[m.group(1).replace("&amp;", "&")][0]}" data-ja="{STATIC[m.group(1).replace("&amp;", "&")][1]}"',
             out)
# Tautan kebijakan privasi di footer (dibutuhkan Google untuk login admin)
_anchor = '            <ul class="space-y-2 text-sm text-blue-100/85">\n              <li>\n                <a\n                  href="https://geodesi.ugm.ac.id/"'
_link = ('            <ul class="space-y-2 text-sm text-blue-100/85">\n              <li>\n'
         '                <a href="privacy.html" class="hover:text-white hover:underline"\n'
         '                  data-id="Kebijakan Privasi" data-en="Privacy Policy" data-zh="隐私政策" data-ja="プライバシーポリシー">Kebijakan Privasi</a>\n'
         '              </li>\n              <li>\n                <a\n                  href="https://geodesi.ugm.ac.id/"')
out = rep(out, _anchor, _link, label="privacy link")
(root / "index.html").write_text(out, encoding="utf-8")
print("OK: index.html, assets/app.js, assets/site.src.css")
