#!/usr/bin/env bash

set -Eeuo pipefail
export LC_ALL=C

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd -- "${SCRIPT_DIR}/.." && pwd)"

COMPOSE_FILE="${COMPOSE_FILE:-${PROJECT_DIR}/docker-compose-sync.yml}"
PRIMARY_SERVICE="${PRIMARY_SERVICE:-db}"
REPLICA_SERVICES="${REPLICA_SERVICES:-db-replica-1 db-replica-2 db-replica-3}"
POSTGRES_USER="${POSTGRES_USER:-social}"
POSTGRES_DB="${POSTGRES_DB:-social}"
POSTGRES_DATA_DIR="${POSTGRES_DATA_DIR:-/var/lib/postgresql/data}"
FOLLOWER_WAIT_SECONDS="${FOLLOWER_WAIT_SECONDS:-30}"

compose=(docker compose -f "${COMPOSE_FILE}")
read -r -a replica_services <<<"${REPLICA_SERVICES}"

log() {
    printf '[failover] %s\n' "$*"
}

fail() {
    printf '[failover] ОШИБКА: %s\n' "$*" >&2
    exit 1
}

service_is_running() {
    local service="$1"
    [[ -n "$("${compose[@]}" ps --status running -q "${service}")" ]]
}

query_node() {
    local service="$1"
    local sql="$2"

    "${compose[@]}" exec -T --user postgres "${service}" \
        psql --no-psqlrc --tuples-only --no-align \
        --username "${POSTGRES_USER}" --dbname "${POSTGRES_DB}" \
        --command "${sql}"
}

validate_name() {
    local value="$1"
    local description="$2"

    [[ "${value}" =~ ^[a-zA-Z0-9_.-]+$ ]] || \
        fail "Недопустимое значение ${description}: ${value}"
}

wait_for_follower() {
    local follower="$1"
    local new_primary="$2"
    local elapsed=0
    local state

    while ((elapsed < FOLLOWER_WAIT_SECONDS)); do
        state="$(query_node "${new_primary}" \
            "SELECT COALESCE((SELECT state FROM pg_stat_replication WHERE application_name = '${follower}'), '');" \
            2>/dev/null || true)"
        if [[ "${state}" == "streaming" ]]; then
            return 0
        fi
        sleep 1
        ((elapsed += 1))
    done

    return 1
}

command -v docker >/dev/null 2>&1 || fail "Команда docker не найдена"
[[ -f "${COMPOSE_FILE}" ]] || fail "Compose-файл не найден: ${COMPOSE_FILE}"
docker info >/dev/null 2>&1 || fail "Docker daemon недоступен"
validate_name "${PRIMARY_SERVICE}" "PRIMARY_SERVICE"
[[ "${FOLLOWER_WAIT_SECONDS}" =~ ^[0-9]+$ ]] || \
    fail "FOLLOWER_WAIT_SECONDS должен быть целым неотрицательным числом"

if service_is_running "${PRIMARY_SERVICE}"; then
    fail "Старый primary ${PRIMARY_SERVICE} всё ещё запущен. Остановите его перед failover"
fi

best_replica=""
best_lsn=""
best_lsn_key=""
available_replicas=()

log "Проверяю доступные реплики и их replay LSN"
for replica in "${replica_services[@]}"; do
    validate_name "${replica}" "имени реплики"

    if ! service_is_running "${replica}"; then
        log "Пропускаю ${replica}: контейнер не запущен"
        continue
    fi

    state="$(query_node "${replica}" "
        WITH replay AS (
            SELECT COALESCE(pg_last_wal_replay_lsn(), '0/0'::pg_lsn) AS lsn
        )
        SELECT pg_is_in_recovery(),
               lsn,
               upper(
                   lpad(split_part(lsn::text, '/', 1), 8, '0') ||
                   lpad(split_part(lsn::text, '/', 2), 8, '0')
               )
        FROM replay;
    " 2>/dev/null || true)"

    IFS='|' read -r in_recovery replay_lsn replay_lsn_key <<<"${state}"
    if [[ "${in_recovery}" == "f" ]]; then
        fail "${replica} уже является primary; повторный failover создаст split-brain"
    fi
    if [[ "${in_recovery}" != "t" || -z "${replay_lsn_key}" ]]; then
        log "Пропускаю ${replica}: узел недоступен"
        continue
    fi

    available_replicas+=("${replica}")
    log "${replica}: replay LSN ${replay_lsn}"
    if [[ -z "${best_lsn_key}" || "${replay_lsn_key}" > "${best_lsn_key}" ]]; then
        best_replica="${replica}"
        best_lsn="${replay_lsn}"
        best_lsn_key="${replay_lsn_key}"
    fi
done

[[ -n "${best_replica}" ]] || fail "Не найдено ни одной доступной standby-реплики"

log "Самая свежая реплика: ${best_replica}, replay LSN ${best_lsn}"
log "Промоутирую ${best_replica}"
"${compose[@]}" exec -T --user postgres "${best_replica}" \
    pg_ctl promote --pgdata "${POSTGRES_DATA_DIR}" --wait

promoted_state="$(query_node "${best_replica}" "SELECT pg_is_in_recovery();")"
[[ "${promoted_state}" == "f" ]] || fail "${best_replica} не перешёл в режим primary"

query_node "${best_replica}" "ALTER SYSTEM RESET primary_conninfo;" >/dev/null
query_node "${best_replica}" "ALTER SYSTEM RESET primary_slot_name;" >/dev/null

hba_file="$(query_node "${best_replica}" "SHOW hba_file;")"
[[ "${hba_file}" == /* ]] || fail "PostgreSQL вернул недопустимый путь hba_file: ${hba_file}"
"${compose[@]}" exec -T --user postgres "${best_replica}" \
    sh -eu -c '
        hba_file="$1"
        ipv4_rule="host replication all 0.0.0.0/0 scram-sha-256"
        ipv6_rule="host replication all ::/0 scram-sha-256"
        grep -Fqx "${ipv4_rule}" "${hba_file}" || printf "%s\n" "${ipv4_rule}" >> "${hba_file}"
        grep -Fqx "${ipv6_rule}" "${hba_file}" || printf "%s\n" "${ipv6_rule}" >> "${hba_file}"
    ' sh "${hba_file}"
query_node "${best_replica}" "SELECT pg_reload_conf();" >/dev/null

followers=()
for replica in "${available_replicas[@]}"; do
    [[ "${replica}" == "${best_replica}" ]] && continue

    slot="$("${compose[@]}" exec -T "${replica}" printenv REPLICATION_SLOT | tr -d '\r')"
    replication_user="$("${compose[@]}" exec -T "${replica}" \
        printenv POSTGRES_REPLICATION_USER | tr -d '\r')"
    validate_name "${slot}" "REPLICATION_SLOT у ${replica}"
    validate_name "${replication_user}" "POSTGRES_REPLICATION_USER у ${replica}"

    log "Создаю слот ${slot} на ${best_replica}"
    query_node "${best_replica}" "
        SELECT pg_create_physical_replication_slot('${slot}')
        WHERE NOT EXISTS (
            SELECT FROM pg_replication_slots WHERE slot_name = '${slot}'
        );
    " >/dev/null

    log "Переключаю ${replica} на ${best_replica}"
    "${compose[@]}" exec -T --user postgres "${replica}" \
        sh -eu -c '
            escaped_password="$(printf "%s" "${POSTGRES_REPLICATION_PASSWORD}" | sed "s/\\\\/\\\\\\\\/g; s/:/\\\\:/g")"
            printf "%s:%s:*:%s:%s\n" "$1" "5432" \
                "${POSTGRES_REPLICATION_USER}" "${escaped_password}" \
                >> /var/lib/postgresql/.pgpass
            chmod 0600 /var/lib/postgresql/.pgpass
        ' sh "${best_replica}"

    query_node "${replica}" "
        ALTER SYSTEM SET primary_conninfo =
            'host=${best_replica} port=5432 user=${replication_user} passfile=/var/lib/postgresql/.pgpass application_name=${replica}';
    " >/dev/null
    query_node "${replica}" "ALTER SYSTEM SET primary_slot_name = '${slot}';" >/dev/null
    query_node "${replica}" "SELECT pg_reload_conf();" >/dev/null
    followers+=("${replica}")
done

for follower in "${followers[@]}"; do
    if wait_for_follower "${follower}" "${best_replica}"; then
        log "${follower} подключён к ${best_replica} (streaming)"
    else
        fail "${follower} не подключился к новому primary за ${FOLLOWER_WAIT_SECONDS} с"
    fi
done

log "Failover завершён. Новый primary: ${best_replica}"
log "Не запускайте старый ${PRIMARY_SERVICE}: сначала пересоздайте его как standby"
