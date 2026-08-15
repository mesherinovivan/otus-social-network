from collections.abc import AsyncIterator, Awaitable, Callable
from typing import Any, TypeVar

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from jose import JWTError, jwt
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import settings
from app.database import get_read_session, get_write_session
from app.models.domain import User as DomainUser
from app.repositories.user_repo import UserRepository

security = HTTPBearer()

T = TypeVar("T")
SessionDependency = Callable[[], AsyncIterator[AsyncSession]]


def get_service[T](
    service_class: type[T],
    *,
    session_dependency: SessionDependency = get_write_session,
    **dependencies: Any,
) -> Callable[..., Awaitable[T]]:
    """Factory function to create a service instance with dependencies.

    Callable dependencies (classes, functions) will be called with db as argument.
    Returns an async function that FastAPI can use as a dependency.
    """

    async def _factory(db: AsyncSession = Depends(session_dependency)) -> T:
        resolved_deps = {}
        for key, value in dependencies.items():
            if callable(value):
                resolved_deps[key] = value(db)
            else:
                resolved_deps[key] = value
        return service_class(**resolved_deps)

    return _factory


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncSession = Depends(get_read_session),
) -> DomainUser:
    token = credentials.credentials
    try:
        payload = jwt.decode(
            token,
            settings.JWT_SECRET_KEY,
            algorithms=[settings.JWT_ALGORITHM],
        )
        user_id: str = payload.get("sub")
        token_type: str = payload.get("type")

        if token_type != "access" or not user_id:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Недействительный токен",
                headers={"WWW-Authenticate": "Bearer"},
            )
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Неверный или истёкший токен",
            headers={"WWW-Authenticate": "Bearer"},
        )

    user_repo = UserRepository(db)
    user = await user_repo.get_by_id(user_id)
    if not user or not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Пользователь не найден или заблокирован",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return user
