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
