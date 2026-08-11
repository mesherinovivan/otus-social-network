import json
from pathlib import Path
from typing import Any
from uuid import UUID

import pytest

from scripts.registration_load import LoadStats, build_registration_payload, build_verify_query, load_success_ids


def test_build_registration_payload_creates_unique_valid_data() -> None:
    first = build_registration_payload("run")
    second = build_registration_payload("run")

    assert first["email"] != second["email"]
    assert first["email"].endswith("@example.com")
    assert len(first["password"]) >= 8
    assert first["profile"]["gender"] == "other"


def test_load_stats_counts_results() -> None:
    stats = LoadStats()

    stats.record_success(0.1)
    stats.record_failure("500", 0.2)

    snapshot = stats.snapshot()
    assert snapshot.attempts == 2
    assert snapshot.succeeded == 1
    assert snapshot.failed == 1
    assert snapshot.total_latency_seconds == pytest.approx(0.3)
    assert snapshot.statuses == {"201": 1, "500": 1}


def test_load_success_ids_validates_and_deduplicates(tmp_path: Path) -> None:
    user_id = "12345678-1234-5678-1234-567812345678"
    report = tmp_path / "success.jsonl"
    records: list[dict[str, Any]] = [{"id": user_id}, {"id": user_id}]
    report.write_text("".join(json.dumps(record) + "\n" for record in records), encoding="utf-8")

    assert load_success_ids(report) == [user_id]


def test_build_verify_query_uses_validated_ids() -> None:
    user_id = "12345678-1234-5678-1234-567812345678"

    query = build_verify_query([user_id])

    assert str(UUID(user_id)) in query
    assert "JOIN profiles" in query
