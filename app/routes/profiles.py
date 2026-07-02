"""
Маршрут для получения анкеты пользователя по ID.
"""

from __future__ import annotations

import asyncpg
from litestar import Response, get
from litestar.status_codes import HTTP_200_OK, HTTP_404_NOT_FOUND

from app.services.auth import get_profile_by_id


@get("/profile/get/{profile_id:int}")
async def get_profile(
    profile_id: int,
    db: asyncpg.Connection,
) -> Response[dict] | Response[None]:
    """Получение анкеты пользователя по ID."""
    user = await get_profile_by_id(db, profile_id)
    if user is None:
        return Response(
            content={"detail": "Пользователь не найден"},
            status_code=HTTP_404_NOT_FOUND,
        )
    return Response(content=user, status_code=HTTP_200_OK)
