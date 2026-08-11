#!/bin/sh
set -eu

: "${POSTGRES_REPLICATION_USER:?POSTGRES_REPLICATION_USER is required}"
: "${POSTGRES_REPLICATION_PASSWORD:?POSTGRES_REPLICATION_PASSWORD is required}"

psql --set=ON_ERROR_STOP=1 \
    --username "${POSTGRES_USER}" \
    --dbname "${POSTGRES_DB}" \
    --set=replication_user="${POSTGRES_REPLICATION_USER}" \
    --set=replication_password="${POSTGRES_REPLICATION_PASSWORD}" <<-'SQL'
SET synchronous_commit = off;

SELECT format(
    'CREATE ROLE %I WITH REPLICATION LOGIN PASSWORD %L',
    :'replication_user',
    :'replication_password'
)
WHERE NOT EXISTS (
    SELECT FROM pg_roles WHERE rolname = :'replication_user'
) \gexec

SELECT format(
    'ALTER ROLE %I WITH REPLICATION LOGIN PASSWORD %L',
    :'replication_user',
    :'replication_password'
) \gexec

SELECT pg_create_physical_replication_slot('replica_1_slot')
WHERE NOT EXISTS (
    SELECT FROM pg_replication_slots WHERE slot_name = 'replica_1_slot'
);

SELECT pg_create_physical_replication_slot('replica_2_slot')
WHERE NOT EXISTS (
    SELECT FROM pg_replication_slots WHERE slot_name = 'replica_2_slot'
);

SELECT pg_create_physical_replication_slot('replica_3_slot')
WHERE NOT EXISTS (
    SELECT FROM pg_replication_slots WHERE slot_name = 'replica_3_slot'
);

ALTER SYSTEM SET synchronous_standby_names =
    'ANY 2 ("db-replica-1", "db-replica-2", "db-replica-3")';
SELECT pg_reload_conf();
SQL
