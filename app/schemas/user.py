from dataclasses import field
from datetime import date, datetime

from pydantic import BaseModel, EmailStr, Field


class UserCreate(BaseModel):
    email: EmailStr
    password: str


class UserRead(BaseModel):
    id: str
    email: str
    is_active: bool
    created_at: datetime

    model_config = {"from_attributes": True}


class SearchRequest(BaseModel):
    first_name: str = Field(..., min_length=1, description="Часть имени для поиска")
    last_name: str = Field(..., min_length=1, description="Часть фамилии для поиска")


class ProfileSearchItem(BaseModel):
    id: str
    user_id: str
    first_name: str
    last_name: str
    first_name: str | None = None
    last_name: str | None = None
    birth_date: date | None = None
    gender: str | None = None
    interests: list[str] = field(default_factory=list)
    city: str | None = None

    model_config = {"from_attributes": True}
