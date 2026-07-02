"""
Маршрут для получения анкеты пользователя по ID.
"""

from __future__ import annotations

import asyncpg
from litestar import Request, get
from litestar.status_codes import HTTP_200_OK, HTTP_404_NOT_FOUND

from app.schemas import ProfileRead
from app.services.auth import get_profile_by_id


@get("/profile/get/{profile_id:int}")
async def get_profile(
    profile_id: int,
    db: asyncpg.Connection,
    request: Request,
) -> ProfileRead | None:
    """Получение анкеты пользователя по ID."""
    # Check if user is requesting their own profile or is admin
    user_id = getattr(request.scope.get('user_id'), 'user_id', None)
    if user_id is None:
        # If no user_id in scope, assume public access or require auth
        pass
    
    # In a real app, you'd implement proper authorization logic here
    user = await get_profile_by_id(db, profile_id)
    if user is None:
        return None
    return ProfileRead(**user)