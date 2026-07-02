"""Pydantic schemas for the Social Network API."""

from __future__ import annotations

from pydantic import BaseModel, EmailStr, field_validator


class TokenResponse(BaseModel):
    """Response body for user login."""

    access_token: str


class ProfileRead(BaseModel):
    """Public profile data returned to the client."""

    id: int
    email: EmailStr
    first_name: str
    last_name: str
    birth_date: str
    gender: str
    interests: str
    city: str
    created_at: str


class LoginRequest(BaseModel):
    """Request body for user login."""

    email: EmailStr
    password: str

    @field_validator("password")
    @classmethod
    def password_not_empty(cls, v: str) -> str:
        if not v or not v.strip():
            raise ValueError("Пароль не может быть пустым")
        return v


class RegisterRequest(BaseModel):
    """Request body for user registration."""

    email: EmailStr
    password: str
    first_name: str
    last_name: str
    birth_date: str
    gender: str
    interests: str
    city: str

    @field_validator("password")
    @classmethod
    def password_min_length(cls, v: str) -> str:
        if len(v) < 8:
            raise ValueError("Пароль должен содержать минимум 8 символов")
        return v

    @field_validator("first_name", "last_name")
    @classmethod
    def names_not_empty(cls, v: str) -> str:
        if not v or not v.strip():
            raise ValueError("Имя не может быть пустым")
        return v

    @field_validator("gender")
    @classmethod
    def valid_gender(cls, v: str) -> str:
        allowed = {"male", "female"}
        if v not in allowed:
            raise ValueError("Пол должен быть 'male' или 'female'")
        return v
