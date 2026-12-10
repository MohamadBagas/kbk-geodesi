-- =====================================================================
-- KBK Geodesi — statistik pengunjung yang menjaga privasi (10 Des 2026)
--
-- Prinsip:
--   * Tidak ada cookie dan tidak ada ID pengunjung. "Kunjungan" = satu sesi tab browser.
--   * Alamat IP TIDAK disimpan. IP hanya dipakai sesaat untuk membatasi spam, dalam bentuk
--     hash ber-garam rahasia yang berganti tiap jam dan dihapus setelah 2 jam.
--   * Yang disimpan hanya angka gabungan per hari (tanggal WIB): jumlah kunjungan, tampilan
--     halaman/tab, bahasa, jenis perangkat, dan domain perujuk (mis. google.com).
--   * Pengunjung yang mengaktifkan Do Not Track / Global Privacy Control tidak dihitung (di browser).
--   * Rincian hanya bisa dibaca admin. Publik hanya mendapat angka total yang dipilih admin.
-- Jalankan SETELAH migrasi 20261208…
-- =====================================================================

create table if not exists public.stats_daily (
  day   date    not null,
  kind  text    not null check (kind in ('visit', 'view', 'page', 'lang', 'device', 'ref')),
  key   text    not null check (char_length(key) between 1 and 80 and key ~ '^[a-z0-9._-]+$'),
  count integer not null default 0 check (count >= 0),
  primary key (day, kind, key)
);

-- Pembatas spam (sementara, tanpa IP asli)
create table if not exists public.stats_ratelimit (
  bucket text primary key,
  hits   integer not null default 0,
  at     timestamptz not null default now()
);

-- Garam rahasia untuk hash pembatas spam (satu baris, tidak bisa dibaca siapa pun lewat API)
create table if not exists public.stats_secret (
  id   integer primary key default 1 check (id = 1),
  salt text not null default md5(random()::text || clock_timestamp()::text || random()::text)
);
insert into public.stats_secret (id) values (1) on conflict do nothing;

-- Pengaturan situs (dipakai untuk memilih statistik yang tampil di website)
create table if not exists public.app_settings (
  key        text primary key check (key ~ '^[a-z_]{1,40}$'),
  value      jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by text
);
insert into public.app_settings (key, value)
values ('stats_public', '{"enabled": true, "show": ["visits_total", "visits_30d", "views_total"]}')
on conflict do nothing;

alter table public.stats_daily     enable row level security;
alter table public.stats_ratelimit enable row level security;
alter table public.stats_secret    enable row level security;
alter table public.app_settings    enable row level security;

revoke all on public.stats_daily, public.stats_ratelimit, public.stats_secret, public.app_settings from anon, authenticated;
grant select on public.stats_daily to authenticated;
grant select, insert, update on public.app_settings to authenticated;

drop policy if exists stats_daily_admin_read on public.stats_daily;
create policy stats_daily_admin_read on public.stats_daily for select to authenticated using (public.is_admin());

drop policy if exists app_settings_admin_read on public.app_settings;
create policy app_settings_admin_read on public.app_settings for select to authenticated using (public.is_admin());
drop policy if exists app_settings_admin_write on public.app_settings;
create policy app_settings_admin_write on public.app_settings for insert to authenticated with check (public.is_admin());
drop policy if exists app_settings_admin_update on public.app_settings;
create policy app_settings_admin_update on public.app_settings for update to authenticated using (public.is_admin()) with check (public.is_admin());

create or replace function public.app_settings_stamp()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  new.updated_at := now();
  new.updated_by := coalesce(auth.jwt() ->> 'email', current_user);
  return new;
end $$;
drop trigger if exists app_settings_stamp on public.app_settings;
create trigger app_settings_stamp before insert or update on public.app_settings
  for each row execute function public.app_settings_stamp();

-- ---------------------------------------------------------------------
-- Pencatatan dari website (boleh dipanggil pengunjung anonim)
-- ---------------------------------------------------------------------
create or replace function public.track_visit(
  p_page text,
  p_lang text default null,
  p_device text default null,
  p_ref text default null,
  p_new_visit boolean default false
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  h      json;
  ip     text;
  v_bucket text;
  n      integer;
  d      date := (now() at time zone 'Asia/Jakarta')::date;
  page   text := lower(coalesce(p_page, ''));
  ref    text := lower(coalesce(p_ref, ''));
begin
  -- Validasi ketat: nilai aneh diabaikan diam-diam
  if page !~ '^[a-z0-9-]{1,40}$' then return; end if;
  if p_lang is not null and p_lang not in ('id', 'en', 'zh', 'ja') then p_lang := null; end if;
  if p_device is not null and p_device not in ('mobile', 'tablet', 'desktop') then p_device := null; end if;
  ref := regexp_replace(ref, '^www\.', '');
  if ref !~ '^[a-z0-9.-]{3,80}$' then ref := 'langsung'; end if;

  -- Batas: 120 peristiwa per jam per alamat (hash ber-garam, dihapus setelah 2 jam)
  begin
    h := current_setting('request.headers', true)::json;
  exception when others then h := null;
  end;
  ip := coalesce(h ->> 'cf-connecting-ip', split_part(coalesce(h ->> 'x-forwarded-for', ''), ',', 1), '');
  v_bucket := md5((select salt from public.stats_secret where id = 1) || '|' || trim(ip) || '|' || to_char(now(), 'YYYYMMDDHH24'));
  delete from public.stats_ratelimit where at < now() - interval '2 hours';
  insert into public.stats_ratelimit as r (bucket, hits) values (v_bucket, 1)
    on conflict (bucket) do update set hits = r.hits + 1
    returning hits into n;
  if n > 120 then return; end if;

  insert into public.stats_daily as s (day, kind, key, count)
  select d, k, v, 1
  from (values ('view', 'all'), ('page', page)) as t(k, v)
  union all
  select d, k, v, 1
  from (values ('visit', 'all'), ('lang', p_lang), ('device', p_device), ('ref', ref)) as t(k, v)
  where p_new_visit and v is not null
  on conflict (day, kind, key) do update set count = s.count + 1;
end
$$;

-- ---------------------------------------------------------------------
-- Angka publik untuk website (hanya total yang dipilih admin)
-- ---------------------------------------------------------------------
create or replace function public.public_stats()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with cfg as (
    select coalesce((select value from public.app_settings where key = 'stats_public'), '{"enabled": false}'::jsonb) v
  ),
  today as (select (now() at time zone 'Asia/Jakarta')::date d),
  agg as (
    select
      coalesce(sum(count) filter (where kind = 'visit'), 0) as visits_total,
      coalesce(sum(count) filter (where kind = 'visit' and day > (select d from today) - 30), 0) as visits_30d,
      coalesce(sum(count) filter (where kind = 'view'), 0) as views_total,
      coalesce(sum(count) filter (where kind = 'view' and day > (select d from today) - 30), 0) as views_30d,
      coalesce(sum(count) filter (where kind = 'visit' and day = (select d from today)), 0) as visits_today,
      min(day) as since
    from public.stats_daily
    where kind in ('visit', 'view')
  )
  select case
    when not coalesce(((select v from cfg) ->> 'enabled')::boolean, false) then jsonb_build_object('enabled', false)
    else (
      select jsonb_strip_nulls(jsonb_build_object(
        'enabled', true,
        'since', a.since,
        'visits_total', case when s ? 'visits_total' then a.visits_total end,
        'visits_30d',   case when s ? 'visits_30d'   then a.visits_30d end,
        'views_total',  case when s ? 'views_total'  then a.views_total end,
        'views_30d',    case when s ? 'views_30d'    then a.views_30d end,
        'visits_today', case when s ? 'visits_today' then a.visits_today end
      ))
      from agg a, (select coalesce((select v from cfg) -> 'show', '[]'::jsonb) s) x
    )
  end
$$;

revoke execute on function public.track_visit(text, text, text, text, boolean), public.public_stats() from public;
grant execute on function public.track_visit(text, text, text, text, boolean), public.public_stats() to anon, authenticated;
revoke execute on function public.app_settings_stamp() from public, anon, authenticated;
