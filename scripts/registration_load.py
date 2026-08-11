#!/usr/bin/env python3
"""Нагрузка на регистрацию и проверка подтверждённых записей после failover."""

from __future__ import annotations

import argparse
import json
import secrets
import subprocess
import threading
import time
from collections import Counter
from concurrent.futures import Future, ThreadPoolExecutor
from dataclasses import asdict, dataclass
from datetime import UTC, datetime
from pathlib import Path
from typing import IO, Any
from uuid import UUID, uuid4

import httpx


@dataclass(frozen=True)
class MetricsSnapshot:
    attempts: int
    succeeded: int
    failed: int
    total_latency_seconds: float
    statuses: dict[str, int]


class LoadStats:
    """Потокобезопасная статистика HTTP-запросов."""

    def __init__(self) -> None:
        self._lock = threading.Lock()
        self._attempts = 0
        self._succeeded = 0
        self._failed = 0
        self._total_latency_seconds = 0.0
        self._statuses: Counter[str] = Counter()

    def record_success(self, latency_seconds: float) -> None:
        with self._lock:
            self._attempts += 1
            self._succeeded += 1
            self._total_latency_seconds += latency_seconds
            self._statuses["201"] += 1

    def record_failure(self, status: str, latency_seconds: float) -> None:
        with self._lock:
            self._attempts += 1
            self._failed += 1
            self._total_latency_seconds += latency_seconds
            self._statuses[status] += 1

    def snapshot(self) -> MetricsSnapshot:
        with self._lock:
            return MetricsSnapshot(
                attempts=self._attempts,
                succeeded=self._succeeded,
                failed=self._failed,
                total_latency_seconds=self._total_latency_seconds,
                statuses=dict(self._statuses),
            )


class SuccessJournal:
    """JSONL-журнал регистраций, подтверждённых ответом HTTP 201."""

    def __init__(self, path: Path, overwrite: bool) -> None:
        self._path = path
        self._mode = "w" if overwrite else "x"
        self._lock = threading.Lock()
        self._file: IO[str] | None = None

    def __enter__(self) -> SuccessJournal:
        self._path.parent.mkdir(parents=True, exist_ok=True)
        self._file = self._path.open(self._mode, encoding="utf-8", buffering=1)
        return self

    def __exit__(self, *_args: object) -> None:
        if self._file is not None:
            self._file.close()

    def append(self, user_id: str, email: str) -> None:
        record = {
            "id": user_id,
            "email": email,
            "accepted_at": datetime.now(UTC).isoformat(),
        }
        with self._lock:
            if self._file is None:
                raise RuntimeError("Журнал успешных регистраций не открыт")
            self._file.write(json.dumps(record, ensure_ascii=False) + "\n")
            self._file.flush()


def build_registration_payload(run_id: str) -> dict[str, Any]:
    """Создать уникальные валидные данные регистрации."""
    request_id = uuid4().hex
    return {
        "email": f"load-{run_id}-{request_id}@example.com",
        "password": f"Load-{secrets.token_urlsafe(12)}-7!",
        "profile": {
            "first_name": f"Load-{request_id[:8]}",
            "last_name": "Failover",
            "birth_date": "1990-01-01",
            "gender": "other",
            "interests": ["postgresql", "failover"],
            "city": "Test",
        },
    }


def load_success_ids(report_path: Path) -> list[str]:
    """Прочитать и проверить уникальные UUID из JSONL-журнала."""
    ids: list[str] = []
    seen: set[str] = set()
    with report_path.open(encoding="utf-8") as report:
        for line_number, line in enumerate(report, start=1):
            if not line.strip():
                continue
            try:
                record = json.loads(line)
                user_id = str(UUID(record["id"]))
            except (json.JSONDecodeError, KeyError, TypeError, ValueError) as error:
                msg = f"Некорректная строка {line_number} в {report_path}: {error}"
                raise ValueError(msg) from error
            if user_id not in seen:
                seen.add(user_id)
                ids.append(user_id)
    return ids


def build_verify_query(user_ids: list[str]) -> str:
    """Построить запрос наличия пользователей вместе с анкетами."""
    values = ", ".join(f"'{UUID(user_id)}'" for user_id in user_ids)
    return f"SELECT u.id FROM users AS u JOIN profiles AS p ON p.user_id = u.id WHERE u.id IN ({values}) ORDER BY u.id;"


def _load_worker(
    url: str,
    timeout_seconds: float,
    run_id: str,
    stop_event: threading.Event,
    stats: LoadStats,
    journal: SuccessJournal,
) -> None:
    with httpx.Client(timeout=timeout_seconds) as client:
        while not stop_event.is_set():
            payload = build_registration_payload(run_id)
            started_at = time.monotonic()
            try:
                response = client.post(url, json=payload)
                latency = time.monotonic() - started_at
                if response.status_code != httpx.codes.CREATED:
                    stats.record_failure(str(response.status_code), latency)
                    continue

                user_id = str(UUID(str(response.json()["id"])))
                journal.append(user_id, str(payload["email"]))
                stats.record_success(latency)
            except (httpx.HTTPError, json.JSONDecodeError, KeyError, TypeError, ValueError) as error:
                stats.record_failure(type(error).__name__, time.monotonic() - started_at)


def _print_interval_metrics(
    snapshot: MetricsSnapshot,
    previous: MetricsSnapshot,
    interval_seconds: float,
    elapsed_seconds: float,
) -> None:
    attempts_rps = (snapshot.attempts - previous.attempts) / interval_seconds
    success_rps = (snapshot.succeeded - previous.succeeded) / interval_seconds
    average_latency_ms = snapshot.total_latency_seconds / snapshot.attempts * 1000 if snapshot.attempts else 0.0
    print(
        f"[load] elapsed={elapsed_seconds:.1f}s "
        f"attempt_rps={attempts_rps:.2f} success_rps={success_rps:.2f} "
        f"accepted={snapshot.succeeded} failed={snapshot.failed} "
        f"avg_latency_ms={average_latency_ms:.1f}",
        flush=True,
    )


def _raise_worker_error(futures: list[Future[None]]) -> None:
    for future in futures:
        if future.done() and future.exception() is not None:
            future.result()


def run_load(args: argparse.Namespace) -> int:
    """Запустить нагрузку до истечения duration или Ctrl+C."""
    if args.workers < 1:
        raise ValueError("--workers должен быть больше нуля")
    if args.duration < 0 or args.metrics_interval <= 0 or args.timeout <= 0:
        raise ValueError("duration не может быть отрицательным, интервалы и timeout должны быть положительными")

    report_path = Path(args.report)
    summary_path = Path(f"{report_path}.summary.json")
    run_id = f"{datetime.now(UTC):%Y%m%d%H%M%S}-{secrets.token_hex(4)}"
    stop_event = threading.Event()
    stats = LoadStats()
    started_at = time.monotonic()
    previous_at = started_at
    previous = stats.snapshot()

    print(
        f"[load] url={args.url} workers={args.workers} "
        f"duration={'до Ctrl+C' if args.duration == 0 else f'{args.duration:g}s'} report={report_path}",
        flush=True,
    )

    try:
        with (
            SuccessJournal(report_path, args.overwrite) as journal,
            ThreadPoolExecutor(max_workers=args.workers, thread_name_prefix="registration-load") as executor,
        ):
            futures = [
                executor.submit(
                    _load_worker,
                    args.url,
                    args.timeout,
                    run_id,
                    stop_event,
                    stats,
                    journal,
                )
                for _ in range(args.workers)
            ]
            try:
                while not stop_event.is_set():
                    elapsed = time.monotonic() - started_at
                    if args.duration and elapsed >= args.duration:
                        break
                    wait_seconds = args.metrics_interval
                    if args.duration:
                        wait_seconds = min(wait_seconds, args.duration - elapsed)
                    stop_event.wait(wait_seconds)
                    now = time.monotonic()
                    snapshot = stats.snapshot()
                    _print_interval_metrics(snapshot, previous, now - previous_at, now - started_at)
                    previous = snapshot
                    previous_at = now
                    _raise_worker_error(futures)
            except KeyboardInterrupt:
                print("\n[load] Получен Ctrl+C, завершаю запросы...", flush=True)
            finally:
                stop_event.set()
            for future in futures:
                future.result()
    finally:
        stop_event.set()

    elapsed_seconds = time.monotonic() - started_at
    final = stats.snapshot()
    summary = {
        **asdict(final),
        "elapsed_seconds": elapsed_seconds,
        "attempt_rps": final.attempts / elapsed_seconds if elapsed_seconds else 0.0,
        "success_rps": final.succeeded / elapsed_seconds if elapsed_seconds else 0.0,
        "report": str(report_path),
        "run_id": run_id,
    }
    summary_path.write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"[load] Итого: {json.dumps(summary, ensure_ascii=False)}", flush=True)
    return 0 if final.succeeded else 1


def _query_existing_ids(args: argparse.Namespace, user_ids: list[str]) -> set[str]:
    command_prefix = ["docker", "compose"]
    if args.project_name:
        command_prefix.extend(["--project-name", args.project_name])
    command_prefix.extend(["--file", args.compose_file])

    existing: set[str] = set()
    for offset in range(0, len(user_ids), args.batch_size):
        batch = user_ids[offset : offset + args.batch_size]
        command = [
            *command_prefix,
            "exec",
            "-T",
            "--user",
            "postgres",
            args.primary_service,
            "psql",
            "--no-psqlrc",
            "--tuples-only",
            "--no-align",
            "--set",
            "ON_ERROR_STOP=1",
            "--username",
            args.postgres_user,
            "--dbname",
            args.postgres_db,
            "--command",
            build_verify_query(batch),
        ]
        result = subprocess.run(command, check=True, capture_output=True, text=True)
        existing.update(line.strip() for line in result.stdout.splitlines() if line.strip())
    return existing


def run_verify(args: argparse.Namespace) -> int:
    """Проверить подтверждённые регистрации непосредственно на новом primary."""
    if args.batch_size < 1:
        raise ValueError("--batch-size должен быть больше нуля")

    report_path = Path(args.report)
    expected_ids = load_success_ids(report_path)
    existing_ids = _query_existing_ids(args, expected_ids) if expected_ids else set()
    missing_ids = sorted(set(expected_ids) - existing_ids)
    missing_path = Path(args.missing_report or f"{report_path}.missing.txt")
    missing_path.write_text("".join(f"{user_id}\n" for user_id in missing_ids), encoding="utf-8")

    result = {
        "confirmed_by_api": len(expected_ids),
        "found_on_new_primary": len(existing_ids),
        "lost_transactions": len(missing_ids),
        "missing_report": str(missing_path),
    }
    print(f"[verify] {json.dumps(result, ensure_ascii=False)}", flush=True)
    return 1 if missing_ids else 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description=__doc__)
    subparsers = parser.add_subparsers(dest="command", required=True)

    load_parser = subparsers.add_parser("load", help="Генерировать запросы регистрации")
    load_parser.add_argument("--url", default="http://localhost:8000/user/register")
    load_parser.add_argument("--workers", type=int, default=8, help="Количество потоков")
    load_parser.add_argument("--duration", type=float, default=0, help="Секунды; 0 — до Ctrl+C")
    load_parser.add_argument("--metrics-interval", type=float, default=1.0)
    load_parser.add_argument("--timeout", type=float, default=10.0)
    load_parser.add_argument("--report", default="registration-success.jsonl")
    load_parser.add_argument("--overwrite", action="store_true")
    load_parser.set_defaults(handler=run_load)

    verify_parser = subparsers.add_parser("verify", help="Проверить ID на новом primary")
    verify_parser.add_argument("--report", default="registration-success.jsonl")
    verify_parser.add_argument("--compose-file", default="docker-compose-sync.yml")
    verify_parser.add_argument("--project-name")
    verify_parser.add_argument("--primary-service", required=True)
    verify_parser.add_argument("--postgres-user", default="social")
    verify_parser.add_argument("--postgres-db", default="social")
    verify_parser.add_argument("--batch-size", type=int, default=500)
    verify_parser.add_argument("--missing-report")
    verify_parser.set_defaults(handler=run_verify)
    return parser


def main() -> int:
    args = build_parser().parse_args()
    handler = args.handler
    return handler(args)


if __name__ == "__main__":
    raise SystemExit(main())
