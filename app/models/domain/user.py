"""Domain model for User."""

from dataclasses import dataclass
from datetime import datetime


@dataclass(frozen=True)
class User:
    """Domain model representing a user.

    This is a thin abstraction over the ORM User entity,
    independent of SQLAlchemy and other infrastructure concerns.

    Note: hashed_password is NOT included here for security reasons."""

    id: str
    email: str
    created_at: datetime

    # Business fields from ORM (not relationships)
    is_active: bool = True

    def __hash__(self) -> int:
        return hash(self.id)
