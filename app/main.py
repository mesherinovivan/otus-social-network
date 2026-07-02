"""
Litestar application entry point for the Social Network API.
"""

from __future__ import annotations

from collections.abc import AsyncGenerator
from contextlib import asynccontextmanager

from asyncpg import UniqueViolationError
from litestar import Litestar
from litestar.config.cors import CORSConfig
from litestar.di import Provide
from litestar.openapi import OpenAPIConfig

from app.database import close_db, provide_db
from app.handlers import unique_violation_handler
from app.routes.auth import login, register
from app.routes.profiles import get_profile
from app.security.rate_limit import rate_limit_middleware
from app.security.token_validation import TokenValidationMiddleware


@asynccontextmanager
async def lifespan(_app: object) -> AsyncGenerator[None, None]:
    """Initialize and teardown the database connection pool."""
    from app.database import init_db

    await init_db()
    yield
    await close_db()


app = Litestar(
    route_handlers=[register, login, get_profile],
    lifespan=[lifespan],
    dependencies={"db": Provide(provide_db)},
    exception_handlers={
        UniqueViolationError: unique_violation_handler,
    },
    middleware=[rate_limit_middleware, TokenValidationMiddleware],
    cors_config=CORSConfig(allow_origins=["http://localhost:3000"]),
    openapi_config=OpenAPIConfig(
        title="Social Network API",
        version="0.1.0",
        description="API социальной сети — регистрация, авторизация, просмотр анкет",
    ),
)