"""Authentication service: JWT tokens and user profile operations."""

from __future__ import annotations

from datetime import UTC, datetime, timedelta
from typing import Any

import asyncpg
from pydantic import BaseModel

from app.config import settings
from app.security.jwt import create_access_token, decode_access_token
from app.security.password import hash_password, verify_password


# --------------- DB operations ---------------


async def register_user(
    conn: asyncpg.Connection,
    email: str,
    password: str,
    first_name: str,
    last_name: str,
    birth_date: str,
    gender: str,
    interests: str,
    city: str,
) -> BaseModel:
    """Register a new user.

    Inserts a row into *user* with hashed password.

    Args:
        conn: Active asyncpg connection.
        email: User email.
        password: Plain-text password (will be hashed).
        first_name: First name.
        last_name: Last name.
        birth_date: Date string (ISO format).
        gender: Gender.
        interests: Interests.
        city: City.

    Returns:
        BaseModel with the newly created user data.
    """
    pw_hash = hash_password(password)
    row = await conn.fetchrow(
        """
        INSERT INTO profile (email, password_hash, first_name, last_name,
                            birth_date, gender, interests, city)
        VALUES ($1, $2, $3, $4, $5::date, $6, $7, $8)
        RETURNING id, email, first_name, last_name,
                  birth_date, gender, interests, city, created_at
        """,
        email,
        pw_hash,
        first_name,
        last_name,
        birth_date,
        gender,
        interests,
        city,
    )
    return row


async def authenticate_user(
    conn: asyncpg.Connection,
    email: str,
    password: str,
) -> BaseModel | None:
    """Authenticate a user by email and password.

    Args:
        conn: Active asyncpg connection.
        email: User email.
        password: Plain-text password.

    Returns:
        BaseModel with profile data, or None if credentials are invalid.
    """
    row = await conn.fetchrow(
        "SELECT id, email, password_hash, first_name, last_name, birth_date, "
        "gender, interests, city, created_at FROM profile WHERE email = $1",
        email,
    )
    if row is None:
        return None
    if not verify_password(password, row["password_hash"]):
        return None
    return row


async def get_profile_by_id(
    conn: asyncpg.Connection,
    profile_id: int,
) -> BaseModel | None:
    """Look up a profile by its primary key.

    Args:
        conn: Active asyncpg connection.
        profile_id: Numeric profile id.

    Returns:
        BaseModel with profile data, or None if not found.
    """
    row = await conn.fetchrow(
        "SELECT id, email, first_name, last_name, birth_date, gender, "
        "interests, city, created_at FROM profile WHERE id = $1",
        profile_id,
    )
    if row is None:
        return None
    return row