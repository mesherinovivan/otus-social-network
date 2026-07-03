from __future__ import annotations

import json
from collections.abc import Mapping
from dataclasses import dataclass, field
from datetime import date, datetime


@dataclass
class ProfileRow:
    id: str
    user_id: str
    created_at: datetime
    updated_at: datetime
    first_name: str | None = None
    last_name: str | None = None
    birth_date: date | None = None
    gender: str | None = None
    interests: list[str] = field(default_factory=list)
    city: str | None = None

    @classmethod
    def from_row(cls, row: Mapping) -> ProfileRow:
        raw_interests = row.get("interests")
        if isinstance(raw_interests, str):
            raw_interests = json.loads(raw_interests)
        return cls(
            id=row["id"],
            user_id=row["user_id"],
            created_at=row["created_at"],
            updated_at=row["updated_at"],
            first_name=row.get("first_name"),
            last_name=row.get("last_name"),
            birth_date=row.get("birth_date"),
            gender=row.get("gender"),
            interests=raw_interests or [],
            city=row.get("city"),
        )
