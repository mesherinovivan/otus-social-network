from dataclasses import field
from datetime import date
from typing import Literal

from pydantic import BaseModel, field_validator


class ProfileCreate(BaseModel):
    first_name: str | None = None
    last_name: str | None = None
    birth_date: date | None = None
    gender: Literal["male", "female", "other"] | None = None
    interests: list[str] | None = None
    city: str | None = None

    @field_validator("interests")
    @classmethod
    def validate_interests(cls, v: list[str] | None) -> list[str] | None:
        if v is None:
            return v
        if len(v) > 20:
            raise ValueError("interests must have at most 20 items")
        for item in v:
            if len(item) > 50:
                raise ValueError("each interest must have at most 50 characters")
        return v


class ProfileRead(BaseModel):
    id: str
    first_name: str | None = None
    last_name: str | None = None
    birth_date: date | None = None
    gender: str | None = None
    interests: list[str] = field(default_factory=list)
    city: str | None = None

    model_config = {"from_attributes": True}
