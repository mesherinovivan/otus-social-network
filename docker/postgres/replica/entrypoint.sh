#!/bin/sh
set -eu

: "${PRIMARY_HOST:?PRIMARY_HOST is required}"
: "${POSTGRES_REPLICATION_USER:?POSTGRES_REPLICATION_USER is required}"
: "${POSTGRES_REPLICATION_PASSWORD:?POSTGRES_REPLICATION_PASSWORD is required}"
: "${REPLICATION_SLOT:?REPLICATION_SLOT is required}"
: "${STANDBY_NAME:?STANDBY_NAME is required}"

if [ "$(id -u)" = "0" ]; then
    mkdir -p "${PGDATA}"
    chown -R postgres:postgres "${PGDATA}"
    chmod 0700 "${PGDATA}"
    exec su-exec postgres "$0" "$@"
fi

escaped_password="$(printf '%s' "${POSTGRES_REPLICATION_PASSWORD}" | sed 's/\\/\\\\/g; s/:/\\:/g')"
export PGPASSFILE=/var/lib/postgresql/.pgpass
printf '%s:%s:*:%s:%s\n' \
    "${PRIMARY_HOST}" \
    "5432" \
    "${POSTGRES_REPLICATION_USER}" \
    "${escaped_password}" \
    > "${PGPASSFILE}"
chmod 0600 "${PGPASSFILE}"

if [ ! -s "${PGDATA}/PG_VERSION" ]; then
    until pg_isready --host="${PRIMARY_HOST}" --port=5432; do
        sleep 1
    done

    pg_basebackup \
        --pgdata="${PGDATA}" \
        --dbname="host=${PRIMARY_HOST} port=5432 user=${POSTGRES_REPLICATION_USER} passfile=${PGPASSFILE} application_name=${STANDBY_NAME}" \
        --wal-method=stream \
        --write-recovery-conf \
        --slot="${REPLICATION_SLOT}" \
        --progress
fi

exec postgres -c "cluster_name=${STANDBY_NAME}" "$@"
