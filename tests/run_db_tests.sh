#!/usr/bin/env bash
# Uji migrasi + RLS di Postgres lokal (butuh PostgreSQL 15+).
set -euo pipefail
PGBIN=${PGBIN:-/usr/lib/postgresql/16/bin}
DIR=$(cd "$(dirname "$0")/.." && pwd)
DATA=$(mktemp -d)
chown postgres "$DATA" 2>/dev/null || true
run() { if [ "$(id -u)" = 0 ]; then su postgres -c "$*"; else bash -c "$*"; fi; }
run "$PGBIN/initdb -D $DATA -A trust >/dev/null"
run "$PGBIN/pg_ctl -D $DATA -o '-p 54330 -k /tmp' -l $DATA/log start >/dev/null"
trap 'run "$PGBIN/pg_ctl -D $DATA stop >/dev/null"' EXIT
sleep 2
P="psql -h /tmp -p 54330 -U postgres -v ON_ERROR_STOP=1 -q"
$P -f "$DIR/tests/supabase_shim.sql" -f "$DIR/supabase/migrations/"*.sql
$P -t -A -f "$DIR/tests/rls_test.sql" | grep -E '^(PASS|FAIL)|^[0-9]+\|'
$P -f "$DIR/supabase/seed.sql" && echo "seed OK"
[ -f "$DIR/../PRIVATE/seed_private.sql" ] && $P -f "$DIR/../PRIVATE/seed_private.sql" && echo "seed privat OK"
$P -t -A -c "set role anon; select 'anon melihat portofolio draf: ' || count(*) from public.portfolios where slug <> 'p1';"
