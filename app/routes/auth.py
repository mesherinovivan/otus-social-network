"""
Маршруты для аутентификации: регистрация и вход.
"""

from __future__ import annotations

import asyncpg
from asyncpg import UniqueViolationError
from litestar import Response, post
from litestar.status_codes import HTTP_201_CREATED, HTTP_401_UNAUTHORIZED, HTTP_409_CONFLICT

from app.schemas import LoginRequest, RegisterRequest, TokenResponse
from app.services.auth import (
    authenticate_user,
    create_access_token,
    register_user,
)


@post("/profile/register", status_code=HTTP_201_CREATED)
async def register(
    data: RegisterRequest,
    db: asyncpg.Connection,
) -> Response[dict]:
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
        return Response(
            content={"id": user["id"], "email": user["email"]},
            status_code=HTTP_201_CREATED,
        )
    except UniqueViolationError:
        return Response(
            content={"detail": "Указанный email уже зарегистрирован"},
            status_code=HTTP_409_CONFLICT,
        )


@post("/login")
async def login(
    data: LoginRequest,
    db: asyncpg.Connection,
) -> TokenResponse | Response[dict]:
    """Авторизация пользователя."""
    user = await authenticate_user(db, data.email, data.password)
    if user is None:
        return Response(
            content={"detail": "Неверный email или пароль"},
            status_code=HTTP_401_UNAUTHORIZED,
        )  # type: ignore[return-value]

    token = create_access_token(user_id=user["id"])
    return TokenResponse(access_token=token)
