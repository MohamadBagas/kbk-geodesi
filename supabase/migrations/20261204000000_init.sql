-- =====================================================================
-- KBK Geodesi — skema database, hak akses (RLS), dan penyimpanan foto
-- Jalankan sekali di Supabase: Dashboard → SQL Editor → Run,
-- atau `supabase db push` bila memakai Supabase CLI.
--
-- Prinsip keamanan:
--   * Pengunjung (anon) HANYA bisa membaca baris yang published = true.
--   * Semua penulisan hanya untuk admin: email ada di tabel public.admins
--     DAN login lewat Google. Dicek di database (RLS), bukan di browser.
--   * Data portofolio sensitif (dana, HKI belum terdaftar, hambatan)
--     disimpan di tabel terpisah yang sama sekali tidak bisa dibaca anon.
--   * Setiap perubahan tercatat di audit_log.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 0. Fungsi bantu
-- ---------------------------------------------------------------------

-- Validasi kolom terjemahan: {"id": "...", "en": "...", "zh": "...", "ja": "..."}
create or replace function public.is_i18n(v jsonb, maxlen int default 20000)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select v is null or (
    jsonb_typeof(v) = 'object'
    and not exists (
      select 1 from jsonb_each(v) e
      where e.key not in ('id', 'en', 'zh', 'ja')
         or jsonb_typeof(e.value) <> 'string'
         or length(e.value #>> '{}') > maxlen
    )
  )
$$;

-- URL harus http(s) — mencegah javascript:, data:, dsb.
create or replace function public.is_web_url(u text)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select u is null or u = '' or (u ~* '^https?://[^\s"<>]+$' and length(u) <= 2000)
$$;

-- ---------------------------------------------------------------------
-- 1. Daftar admin (allowlist)
-- ---------------------------------------------------------------------
create table public.admins (
  email      text primary key
             check (email = lower(email)
                    and email ~ '^[a-z0-9._%+-]+@(mail\.)?ugm\.ac\.id$'),
  role       text not null default 'editor' check (role in ('editor', 'owner')),
  name       text check (length(name) <= 200),
  added_by   text,
  created_at timestamptz not null default now()
);

comment on table public.admins is
  'Allowlist admin. Hanya email UGM. role=owner boleh menambah/menghapus admin.';

-- Admin = email di allowlist + login via Google (bukan email/password).
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'provider', '') = 'google'
     and exists (
       select 1 from public.admins a
       where a.email = lower(coalesce(auth.jwt() ->> 'email', ''))
     )
$$;

create or replace function public.is_owner()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.is_admin() and exists (
    select 1 from public.admins a
    where a.email = lower(coalesce(auth.jwt() ->> 'email', ''))
      and a.role = 'owner'
  )
$$;

-- Owner terakhir tidak boleh dihapus/diturunkan (agar tidak terkunci).
create or replace function public.protect_last_owner()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if old.role = 'owner'
     and (tg_op = 'DELETE' or new.role <> 'owner')
     and (select count(*) from public.admins where role = 'owner') <= 1 then
    raise exception 'Tidak bisa menghapus/menurunkan owner terakhir.';
  end if;
  return case when tg_op = 'DELETE' then old else new end;
end
$$;

create trigger admins_protect_last_owner
  before update or delete on public.admins
  for each row execute function public.protect_last_owner();

-- ---------------------------------------------------------------------
-- 2. Tabel konten
-- ---------------------------------------------------------------------

-- Proyek, riset/publikasi, pengabdian
create table public.activities (
  id             uuid primary key default gen_random_uuid(),
  category       text not null check (category in ('project', 'research', 'pengabdian')),
  scope          text not null default 'nasional' check (scope in ('nasional', 'internasional')),
  year           int  check (year between 1950 and 2100),
  year_label     text check (length(year_label) <= 40),
  title          jsonb not null default '{}'
                 check (public.is_i18n(title, 600)
                        and coalesce(nullif(title ->> 'id', ''), nullif(title ->> 'en', '')) is not null),
  authors        text check (length(authors) <= 1500),
  venue          jsonb not null default '{}' check (public.is_i18n(venue, 400)),
  link           text check (public.is_web_url(link)),
  abstract       jsonb not null default '{}' check (public.is_i18n(abstract, 8000)),
  method         jsonb not null default '{}' check (public.is_i18n(method, 8000)),
  result         jsonb not null default '{}' check (public.is_i18n(result, 8000)),
  image_url      text check (public.is_web_url(image_url)),
  is_highlight   boolean not null default false,
  highlight_rank int not null default 100 check (highlight_rank between 0 and 1000),
  published      boolean not null default false,
  tr_status      jsonb not null default '{}' check (jsonb_typeof(tr_status) = 'object'),
  source_key     text unique,          -- untuk deduplikasi saat impor
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  updated_by     text
);
create index activities_list_idx on public.activities (category, scope, year desc);

-- Laboratorium
create table public.labs (
  id         uuid primary key default gen_random_uuid(),
  slug       text unique not null check (slug ~ '^[a-z0-9-]{1,60}$'),
  name       jsonb not null default '{}' check (public.is_i18n(name, 200)),
  area       jsonb not null default '{}' check (public.is_i18n(area, 200)),  -- bidang keahlian
  sort       int not null default 0,
  published  boolean not null default true,
  tr_status  jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  updated_by text
);

-- Dosen / struktur organisasi
create table public.people (
  id          uuid primary key default gen_random_uuid(),
  lab_id      uuid references public.labs (id) on delete set null,
  role        text not null default 'member' check (role in ('chair', 'head', 'member')),
  name        text not null check (length(name) between 2 and 200),
  focus       jsonb not null default '{}' check (public.is_i18n(focus, 400)),
  photo_url   text check (public.is_web_url(photo_url)),
  profile_url text check (public.is_web_url(profile_url)),
  sort        int not null default 0,
  published   boolean not null default true,
  tr_status   jsonb not null default '{}',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  updated_by  text
);

-- Fasilitas laboratorium
create table public.facilities (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null check (slug ~ '^[a-z0-9-]{1,60}$'),
  icon        text not null default 'fa-solid fa-toolbox'
              check (icon ~ '^fa-(solid|regular|brands) fa-[a-z0-9-]{1,40}$'),
  title       jsonb not null default '{}' check (public.is_i18n(title, 200)),
  description jsonb not null default '{}' check (public.is_i18n(description, 2000)),
  how         jsonb not null default '{}' check (public.is_i18n(how, 4000)),
  uses        jsonb not null default '{}' check (public.is_i18n(uses, 2000)),  -- satu kegunaan per baris
  photos      jsonb not null default '[]' check (jsonb_typeof(photos) = 'array' and jsonb_array_length(photos) <= 12),
  sort        int not null default 0,
  published   boolean not null default true,
  tr_status   jsonb not null default '{}',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  updated_by  text
);

-- Mitra (peta jejaring)
create table public.partners (
  id             uuid primary key default gen_random_uuid(),
  slug           text unique not null check (slug ~ '^[a-z0-9-]{1,60}$'),
  grp            text not null default 'national' check (grp in ('national', 'international')),
  name           text not null check (length(name) between 1 and 80),
  full_name      text not null check (length(full_name) between 1 and 200),
  url            text check (public.is_web_url(url)),
  logo_url       text check (public.is_web_url(logo_url)),
  lon            numeric(9, 5) not null check (lon between -180 and 180),
  lat            numeric(8, 5) not null check (lat between -90 and 90),
  location_label text check (length(location_label) <= 120),
  country        text check (country ~ '^[A-Z]{2}$'),
  label_pos      jsonb not null default '[10,-8,"start"]',
  sort           int not null default 0,
  published      boolean not null default true,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  updated_by     text
);

-- Teks situs bebas (sambutan, banner, dsb.) — kunci tetap, isi 4 bahasa
create table public.site_texts (
  key        text primary key check (key ~ '^[a-z0-9_.]{1,80}$'),
  label      text,                       -- penjelasan untuk admin
  value      jsonb not null default '{}' check (public.is_i18n(value, 6000)),
  tr_status  jsonb not null default '{}',
  updated_at timestamptz not null default now(),
  updated_by text
);

-- Portofolio grup riset — HANYA kolom yang aman untuk publik
create table public.portfolios (
  id         uuid primary key default gen_random_uuid(),
  slug       text unique not null check (slug ~ '^[a-z0-9-]{1,80}$'),
  unit       jsonb not null default '{}' check (public.is_i18n(unit, 600)),
  lead_name  text check (length(lead_name) <= 300),
  theme      jsonb not null default '{}' check (public.is_i18n(theme, 3000)),
  projects   jsonb not null default '{}' check (public.is_i18n(projects, 6000)),
  outputs    jsonb not null default '{}' check (public.is_i18n(outputs, 6000)),
  facilities jsonb not null default '{}' check (public.is_i18n(facilities, 3000)),
  partners   jsonb not null default '{}' check (public.is_i18n(partners, 3000)),
  outcomes   jsonb not null default '{}' check (public.is_i18n(outcomes, 4000)),
  synergy    jsonb not null default '{}' check (public.is_i18n(synergy, 3000)),
  period     text default '2022–2026' check (length(period) <= 40),
  sort       int not null default 0,
  published  boolean not null default false,  -- wajib ditinjau admin sebelum tayang
  tr_status  jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  updated_by text
);

-- Portofolio — kolom INTERNAL (tidak pernah bisa dibaca pengunjung)
create table public.portfolio_private (
  portfolio_id uuid primary key references public.portfolios (id) on delete cascade,
  funding      text check (length(funding) <= 8000),   -- nilai kontrak/pendanaan, usulan dana
  ip_status    text check (length(ip_status) <= 4000), -- HKI/paten yang belum terdaftar
  obstacles    text check (length(obstacles) <= 4000), -- hambatan (penilaian internal)
  notes        text check (length(notes) <= 8000),
  source_file  text,
  updated_at   timestamptz not null default now(),
  updated_by   text
);

-- Jejak audit
create table public.audit_log (
  id     bigint generated always as identity primary key,
  at     timestamptz not null default now(),
  actor  text,
  tbl    text not null,
  op     text not null,
  row_id text,
  before jsonb,
  after  jsonb
);

-- ---------------------------------------------------------------------
-- 3. Trigger: updated_at/updated_by + audit
-- ---------------------------------------------------------------------
create or replace function public.touch_row()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  new.updated_by := coalesce(lower(auth.jwt() ->> 'email'), current_user);
  return new;
end
$$;

create or replace function public.write_audit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  rid text;
begin
  rid := coalesce(
    to_jsonb(case when tg_op = 'DELETE' then old else new end) ->> 'id',
    to_jsonb(case when tg_op = 'DELETE' then old else new end) ->> 'portfolio_id',
    to_jsonb(case when tg_op = 'DELETE' then old else new end) ->> 'key',
    to_jsonb(case when tg_op = 'DELETE' then old else new end) ->> 'email'
  );
  insert into public.audit_log (actor, tbl, op, row_id, before, after)
  values (
    coalesce(lower(auth.jwt() ->> 'email'), current_user),
    tg_table_name,
    tg_op,
    rid,
    case when tg_op in ('UPDATE', 'DELETE') then to_jsonb(old) end,
    case when tg_op in ('INSERT', 'UPDATE') then to_jsonb(new) end
  );
  return null;
end
$$;

do $$
declare
  t text;
begin
  foreach t in array array['activities', 'labs', 'people', 'facilities', 'partners',
                           'site_texts', 'portfolios', 'portfolio_private']
  loop
    execute format(
      'create trigger %1$s_touch before insert or update on public.%1$s
         for each row execute function public.touch_row()', t);
  end loop;
  foreach t in array array['activities', 'labs', 'people', 'facilities', 'partners',
                           'site_texts', 'portfolios', 'portfolio_private', 'admins']
  loop
    execute format(
      'create trigger %1$s_audit after insert or update or delete on public.%1$s
         for each row execute function public.write_audit()', t);
  end loop;
end
$$;

-- ---------------------------------------------------------------------
-- 4. Row Level Security
-- ---------------------------------------------------------------------
alter table public.admins            enable row level security;
alter table public.activities        enable row level security;
alter table public.labs              enable row level security;
alter table public.people            enable row level security;
alter table public.facilities        enable row level security;
alter table public.partners          enable row level security;
alter table public.site_texts        enable row level security;
alter table public.portfolios        enable row level security;
alter table public.portfolio_private enable row level security;
alter table public.audit_log         enable row level security;

-- Mulai dari nol: cabut semua hak bawaan, lalu beri seperlunya.
revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;

grant select on public.activities, public.labs, public.people, public.facilities,
                public.partners, public.site_texts, public.portfolios
  to anon, authenticated;
grant insert, update, delete on public.activities, public.labs, public.people,
                public.facilities, public.partners, public.site_texts, public.portfolios
  to authenticated;
grant select, insert, update, delete on public.portfolio_private to authenticated;
grant select on public.audit_log to authenticated;
grant select, insert, update, delete on public.admins to authenticated;

-- Konten publik: pengunjung melihat yang published; admin melihat semua.
do $$
declare
  t text;
begin
  foreach t in array array['activities', 'labs', 'people', 'facilities', 'partners', 'portfolios']
  loop
    execute format(
      'create policy "%1$s: baca publik" on public.%1$s
         for select to anon, authenticated
         using (published or public.is_admin())', t);
    execute format(
      'create policy "%1$s: admin tambah" on public.%1$s
         for insert to authenticated with check (public.is_admin())', t);
    execute format(
      'create policy "%1$s: admin ubah" on public.%1$s
         for update to authenticated using (public.is_admin()) with check (public.is_admin())', t);
    execute format(
      'create policy "%1$s: admin hapus" on public.%1$s
         for delete to authenticated using (public.is_admin())', t);
  end loop;
end
$$;

create policy "site_texts: baca publik" on public.site_texts
  for select to anon, authenticated using (true);
create policy "site_texts: admin tambah" on public.site_texts
  for insert to authenticated with check (public.is_admin());
create policy "site_texts: admin ubah" on public.site_texts
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "site_texts: admin hapus" on public.site_texts
  for delete to authenticated using (public.is_admin());

-- Portofolio internal: tidak ada kebijakan untuk anon sama sekali.
create policy "portfolio_private: hanya admin" on public.portfolio_private
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "audit_log: admin baca" on public.audit_log
  for select to authenticated using (public.is_admin());

-- Admin: semua admin boleh melihat daftar; hanya owner yang boleh mengubah.
create policy "admins: admin baca" on public.admins
  for select to authenticated using (public.is_admin());
create policy "admins: owner tambah" on public.admins
  for insert to authenticated with check (public.is_owner());
create policy "admins: owner ubah" on public.admins
  for update to authenticated using (public.is_owner()) with check (public.is_owner());
create policy "admins: owner hapus" on public.admins
  for delete to authenticated using (public.is_owner());

-- Fungsi yang boleh dipanggil lewat API
revoke execute on function public.protect_last_owner(), public.touch_row(), public.write_audit()
  from public, anon, authenticated;
grant execute on function public.is_admin(), public.is_owner() to anon, authenticated;

-- ---------------------------------------------------------------------
-- 5. Hook pendaftaran: hanya email di allowlist yang bisa punya akun
--    Aktifkan di Dashboard → Authentication → Hooks → "Before User Created"
--    → Postgres function → public.hook_before_user_created
-- ---------------------------------------------------------------------
create or replace function public.hook_before_user_created(event jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  em text := lower(coalesce(event -> 'user' ->> 'email', ''));
begin
  if em = '' or not exists (select 1 from public.admins where email = em) then
    return jsonb_build_object('error', jsonb_build_object(
      'http_code', 403,
      'message', 'Akun ini tidak terdaftar sebagai admin KBK Geodesi.'));
  end if;
  return '{}'::jsonb;
end
$$;

revoke execute on function public.hook_before_user_created(jsonb) from public, anon, authenticated;
grant execute on function public.hook_before_user_created(jsonb) to supabase_auth_admin;
grant usage on schema public to supabase_auth_admin;

-- ---------------------------------------------------------------------
-- 6. Penyimpanan foto (Supabase Storage)
--    Bucket publik untuk dibaca; unggah/ubah/hapus hanya admin.
--    Maks 5 MB, hanya JPEG/PNG/WebP (SVG ditolak karena bisa berisi skrip).
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create policy "media: admin lihat daftar" on storage.objects
  for select to authenticated using (bucket_id = 'media' and public.is_admin());
create policy "media: admin unggah" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
create policy "media: admin ubah" on storage.objects
  for update to authenticated using (bucket_id = 'media' and public.is_admin())
  with check (bucket_id = 'media' and public.is_admin());
create policy "media: admin hapus" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and public.is_admin());
