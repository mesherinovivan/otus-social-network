from collections.abc import AsyncGenerator
from itertools import cycle
from typing import cast

from sqlalchemy import text
from sqlalchemy.engine import Connection, Engine
from sqlalchemy.ext.asyncio import AsyncEngine, AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy.orm import DeclarativeBase, Session
from sqlalchemy.sql import ClauseElement

from app.config import settings


def create_database_engine(database_url: str) -> AsyncEngine:
    return create_async_engine(
        database_url,
        echo=False,
        pool_pre_ping=True,
        pool_size=settings.DATABASE_POOL_SIZE,
        max_overflow=settings.DATABASE_MAX_OVERFLOW,
        pool_timeout=settings.DATABASE_POOL_TIMEOUT_SECONDS,
        pool_recycle=settings.DATABASE_POOL_RECYCLE_SECONDS,
        pool_use_lifo=settings.DATABASE_POOL_USE_LIFO,
    )


engine = create_database_engine(settings.DATABASE_URL)

replica_engines: tuple[AsyncEngine, ...] = tuple(
    create_database_engine(database_url) for database_url in settings.database_replica_urls
)
_read_engines = replica_engines or (engine,)
_read_bind_cycle = cycle(replica_engine.sync_engine for replica_engine in _read_engines)


class RoutingSession(Session):
    def get_bind(
        self,
        mapper: object | None = None,
        *,
        clause: ClauseElement | None = None,
        bind: Engine | Connection | None = None,
        **kwargs: object,
    ) -> Engine | Connection:
        if bind is not None:
            return bind
        if not self.info.get("read_only", False):
            return engine.sync_engine

        replica_bind = self.info.get("replica_bind")
        if replica_bind is None:
            replica_bind = next(_read_bind_cycle)
            self.info["replica_bind"] = replica_bind
        return cast(Engine, replica_bind)


async_session_maker = async_sessionmaker(
    class_=AsyncSession,
    sync_session_class=RoutingSession,
)


class Base(DeclarativeBase):
    pass


async def get_write_session() -> AsyncGenerator[AsyncSession]:
    async with async_session_maker(info={"read_only": False}) as session:
        yield session


async def get_read_session() -> AsyncGenerator[AsyncSession]:
    async with async_session_maker(info={"read_only": True}) as session:
        await session.execute(text("SET TRANSACTION READ ONLY"))
        yield session


async def get_async_session() -> AsyncGenerator[AsyncSession]:
    """Совместимый alias: неразмеченные операции всегда выполняются на primary."""
    async for session in get_write_session():
        yield session


async def dispose_database_engines() -> None:
    await engine.dispose()
    for replica_engine in replica_engines:
        await replica_engine.dispose()
