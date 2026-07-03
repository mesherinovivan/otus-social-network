from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime

from sqlalchemy.engine.row import Row


@dataclass
class UserRow:
    id: str
    email: str
    hashed_password: str
    is_active: bool
    created_at: datetime
    updated_at: datetime

    @classmethod
    def from_row(cls, row: Row) -> UserRow:
        return cls(
            id=row.id,
            email=row.email,
            hashed_password=row.hashed_password,
            is_active=row.is_active,
            created_at=row.created_at,
            updated_at=row.updated_at,
        )
