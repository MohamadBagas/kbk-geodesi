// Membangun supabase/seed.sql dari data bawaan website lama + portofolio + terjemahan awal.
// Pemakaian:
//   node scripts/build_seed.mjs <index.html lama> <portfolio_seed.json> scripts/seed_translations.json <keluaran seed_private.sql> > supabase/seed.sql
import fs from "node:fs";
import vm from "node:vm";

const [, , htmlPath, portfolioPath, trPath] = process.argv;
const html = fs.readFileSync(htmlPath, "utf8");
const portfolios = JSON.parse(fs.readFileSync(portfolioPath, "utf8"));
const TR = JSON.parse(fs.readFileSync(trPath, "utf8"));

// --- Ambil konstanta data dari skrip lama (tanpa menjalankan DOM) ---
const start = html.indexOf("const CSV_URLS");
const end = html.indexOf("const T = () =>");
if (start < 0 || end < 0) throw new Error("Blok data tidak ditemukan di " + htmlPath);
const code =
  html.slice(start, end) +
  "\n;({FALLBACK_DATA, ORGANIZATION_DATA, NATIONAL_PARTNERS, INTERNATIONAL_PARTNERS, FACILITIES_DATA, EXPERTISE_AREAS, TAB_BANNERS, I18N})";
const D = vm.runInNewContext(code, { encodeURIComponent });

// --- Helper SQL ---
const q = (s) => (s === null || s === undefined ? "null" : `'${String(s).replace(/'/g, "''")}'`);
const j = (o) => `${q(JSON.stringify(o))}::jsonb`;
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== ""));
const AUTO = { zh: "auto", ja: "auto" };

const ID_WORDS = /\b(dan|untuk|di|dengan|berbasis|pemetaan|analisis|menggunakan|terhadap|sistem|pembuatan|kawasan|penelitian|pengabdian|tahap|wilayah|pulau|kota|desa|kabupaten|berdasarkan|data|model|evaluasi|pengaruh|ketelitian|pergerakan)\b/i;
const EN_WORDS = /\b(the|of|and|for|using|based|on|in|from|with|inferred|investigation|analysis|international|program|community|seminar|participated)\b/i;
function langOf(s) {
  const id = (s.match(new RegExp(ID_WORDS, "gi")) || []).length;
  const en = (s.match(new RegExp(EN_WORDS, "gi")) || []).length;
  return en > id ? "en" : "id";
}
const asI18n = (s) => (s ? { [langOf(s)]: s } : {});
const slugify = (s) =>
  s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 70);

const out = [];
const priv = ["-- DATA INTERNAL — JANGAN di-commit ke GitHub. Jalankan sekali di SQL Editor Supabase setelah seed.sql.", "begin;"];
out.push("-- Dibuat otomatis oleh scripts/build_seed.mjs — data awal KBK Geodesi.");
out.push("-- Aman dijalankan ulang: baris yang sudah ada tidak ditimpa (on conflict do nothing).");
out.push("begin;");

// --- Aktivitas (data bawaan website lama) ---
const CAT = {
  projectNas: ["project", "nasional"], projectInt: ["project", "internasional"],
  researchNas: ["research", "nasional"], researchInt: ["research", "internasional"],
  pengabdianNas: ["pengabdian", "nasional"], pengabdianInt: ["pengabdian", "internasional"],
};
for (const [key, [category, scope]] of Object.entries(CAT)) {
  for (const it of D.FALLBACK_DATA[key]) {
    out.push(
      `insert into public.activities (category, scope, year, year_label, title, authors, venue, link, published, source_key) values (` +
        [q(category), q(scope), it.year, q(it.yearLabel), j(asI18n(it.title)), q(it.author), j(asI18n(it.venue)),
         q(it.link || null), "true", q(`seed:${category}:${slugify(it.title)}`)].join(", ") +
        `) on conflict (source_key) do nothing;`,
    );
  }
}

// --- Lab, ketua, anggota ---
const labSlugs = TR.labs.map((l) => l.slug);
D.ORGANIZATION_DATA.labs.forEach((lab, i) => {
  const t = TR.labs[i];
  const area = D.EXPERTISE_AREAS[i];
  out.push(
    `insert into public.labs (slug, name, area, sort, tr_status) values (${q(t.slug)}, ` +
      `${j({ id: lab.labName_id, en: lab.labName_en, ...t.name })}, ` +
      `${j({ id: area.id, en: area.en, ...t.area })}, ${i}, ${j(AUTO)}) on conflict (slug) do nothing;`,
  );
});
const person = (p, role, labSlug, sort) => {
  const tr = TR.focus[p.focus_en] || {};
  if (!TR.focus[p.focus_en]) console.error("Terjemahan fokus belum ada:", p.focus_en);
  const lab = labSlug ? `(select id from public.labs where slug = ${q(labSlug)})` : "null";
  return (
    `insert into public.people (lab_id, role, name, focus, photo_url, profile_url, sort, tr_status) ` +
    `select ${lab}, ${q(role)}, ${q(p.name)}, ${j({ id: p.focus_id, en: p.focus_en, ...tr })}, ${q(p.photo)}, ${q(p.profileUrl)}, ${sort}, ${j(AUTO)} ` +
    `where not exists (select 1 from public.people where name = ${q(p.name)} and role = ${q(role)} and lab_id is not distinct from ${lab});`
  );
};
out.push(person(D.ORGANIZATION_DATA.chair, "chair", null, 0));
D.ORGANIZATION_DATA.labs.forEach((lab, i) => {
  out.push(person(lab.head, "head", labSlugs[i], 0));
  lab.members.forEach((m, k) => out.push(person(m, "member", labSlugs[i], k + 1)));
});

// --- Fasilitas ---
D.FACILITIES_DATA.forEach((f, i) => {
  const t = TR.facilities[f.id];
  if (!t) throw new Error("Terjemahan fasilitas belum ada: " + f.id);
  const title = clean({ id: f.title || f.title_id, en: f.title || f.title_en, ...t.title });
  const uses = clean({ id: f.uses_id.join("\n"), en: f.uses_en.join("\n"), zh: t.uses.zh.join("\n"), ja: t.uses.ja.join("\n") });
  out.push(
    `insert into public.facilities (slug, icon, title, description, how, uses, photos, sort, tr_status) values (` +
      [q(f.id), q(f.icon), j(title), j({ id: f.desc_id, en: f.desc_en, ...t.description }),
       j({ id: f.how_id, en: f.how_en, ...t.how }), j(uses),
       j(f.photos.map((p) => clean({ src: p.src, credit: p.credit }))), i, j(AUTO)].join(", ") +
      `) on conflict (slug) do nothing;`,
  );
});

// --- Mitra ---
[...D.NATIONAL_PARTNERS.map((p) => [p, "national"]), ...D.INTERNATIONAL_PARTNERS.map((p) => [p, "international"])].forEach(
  ([p, grp], i) => {
    const logo = p.logos.find((u) => /^https:\/\//.test(u) && !u.includes("google.com/s2/favicons")) || null;
    out.push(
      `insert into public.partners (slug, grp, name, full_name, url, logo_url, lon, lat, location_label, country, label_pos, sort) values (` +
        [q(p.id), q(grp), q(p.name), q(p.fullName), q(p.url), q(logo), p.lon, p.lat, q(p.locationLabel), q(p.country),
         j(p.label || [10, -8, "start"]), i].join(", ") +
        `) on conflict (slug) do nothing;`,
    );
  },
);

// --- Teks situs ---
const texts = {
  "about.title": { label: "Judul sambutan (Beranda & Profil)", id: D.I18N.id.aboutTitle, en: D.I18N.en.aboutTitle },
  "about.text": { label: "Paragraf sambutan (Beranda & Profil)", id: D.I18N.id.aboutText, en: D.I18N.en.aboutText },
};
for (const [tab, b] of Object.entries(D.TAB_BANNERS)) {
  texts[`banner.${tab}.title`] = { label: `Judul banner tab ${tab}`, id: b.id, en: b.en };
  if (b.desc_id) texts[`banner.${tab}.desc`] = { label: `Deskripsi banner tab ${tab}`, id: b.desc_id, en: b.desc_en };
}
for (const [k, v] of Object.entries(TR.site_texts_new))
  texts[k] = { label: `Banner ${k.split(".")[1]} (${k.split(".")[2]})`, ...v };
for (const [k, v] of Object.entries(texts)) {
  const { label, ...val } = v;
  out.push(
    `insert into public.site_texts (key, label, value, tr_status) values (${q(k)}, ${q(label)}, ` +
      `${j(clean({ ...val, ...(TR.site_texts[k] || {}) }))}, ${j(TR.site_texts[k] ? AUTO : {})}) on conflict (key) do nothing;`,
  );
}

// --- Portofolio (draf: published=false) ---
const PUB = ["unit", "theme", "projects", "outputs", "facilities", "partners", "outcomes", "synergy"];
for (const p of portfolios) {
  const cols = PUB.map((f) => j(p[f] ? { id: p[f] } : {}));
  out.push(
    `insert into public.portfolios (slug, lead_name, ${PUB.join(", ")}, sort, published) values (` +
      [q(p.slug), q(p.lead_name), ...cols, p.sort, "false"].join(", ") + `) on conflict (slug) do nothing;`,
  );
  priv.push(
    `insert into public.portfolio_private (portfolio_id, funding, ip_status, obstacles, notes, source_file) ` +
      `select id, ${q(p.funding || null)}, ${q(p.ip_status || null)}, ${q(p.obstacles || null)}, ${q(p.notes)}, ${q(p.source_file)} ` +
      `from public.portfolios where slug = ${q(p.slug)} on conflict (portfolio_id) do nothing;`,
  );
}

out.push("commit;");
priv.push("commit;");
process.stdout.write(out.join("\n") + "\n");
if (process.argv[5]) fs.writeFileSync(process.argv[5], priv.join("\n") + "\n");
