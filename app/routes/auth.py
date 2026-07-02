"""
Маршруты для аутентификации: регистрация и вход.
"""

from __future__ import annotations

import asyncpg
from asyncpg import UniqueViolationError
from litestar import post
from litestar.status_codes import HTTP_201_CREATED, HTTP_401_UNAUTHORIZED, HTTP_409_CONFLICT

from app.schemas import LoginRequest, RegisterRequest, TokenResponse, ProfileRead
from app.security.jwt import create_access_token
from app.services.auth import (
    authenticate_user,
    register_user,
)


@post("/profile/register", status_code=HTTP_201_CREATED)
async def register(
    data: RegisterRequest,
    db: asyncpg.Connection,
) -> ProfileRead:
    """Регистрация нового пользователя."""
    try:
        user = await register_user(
            conn=db,
            email=data.email,
            password=data.password,
            first_name=data.first_name,
            last_name=data.last_name,
            birth_date=data.birth_date,
            gender=data.gender,
            interests=data.interests,
            city=data.city,
        )
        return ProfileRead(id=user["id"], email=user["email"], first_name=user["first_name"], last_name=user["last_name"], 
                          birth_date=user["birth_date"], gender=user["gender"], interests=user["interests"], city=user["city"],
                          created_at=user["created_at"])
    except UniqueViolationError:
        # Handle the unique violation error locally
        from litestar import Response
        from litestar.status_codes import HTTP_409_CONFLICT
        raise Response(
            content={"detail": "Указанный email уже зарегистрирован"},
            status_code=HTTP_409_CONFLICT
        )


@post("/login")
async def login(
    data: LoginRequest,
    db: asyncpg.Connection,
) -> TokenResponse:
    """Авторизация пользователя."""
    user = await authenticate_user(db, data.email, data.password)
    if user is None:
        raise ValueError("Неверный email или пароль")

    token = create_access_token(user_id=user["id"])
    return TokenResponse(access_token=token)