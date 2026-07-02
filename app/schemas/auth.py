import re

from pydantic import BaseModel, EmailStr, field_validator

from app.schemas.profile import ProfileCreate


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "Bearer"


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str
    profile: ProfileCreate

    @field_validator("password")
    @staticmethod
    def _validate_password(v: str) -> str:
        if len(v) < 8:
            raise ValueError("password must be at least 8 characters long")
        if not re.search(r"\d", v):
            raise ValueError("password must contain at least one digit")
        if not re.search(r"[^a-zA-Z0-9]", v):
            raise ValueError("password must contain at least one special character")
        return v
