"""Domain model for Profile."""

from dataclasses import dataclass
from datetime import date


@dataclass(frozen=True)
class Profile:
    """Domain model representing a user profile.

    This is a thin abstraction over the ORM Profile entity,
    independent of SQLAlchemy and other infrastructure concerns."""

    id: str
    user_id: str
    first_name: str
    last_name: str
    birth_date: date | None = None
    gender: str | None = None
    interests: list[str] = None
    city: str | None = None

    def __hash__(self) -> int:
        return hash(self.id)
