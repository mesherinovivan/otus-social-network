from datetime import date, datetime
from typing import TypedDict


class UserRow(TypedDict):
    id: str
    email: str
    hashed_password: str
    is_active: bool
    created_at: datetime
    updated_at: datetime


class ProfileRow(TypedDict):
    id: str
    user_id: str
    first_name: str | None
    last_name: str | None
    birth_date: date | None
    gender: str | None
    interests: list[str]
    city: str | None
    created_at: datetime
    updated_at: datetime
