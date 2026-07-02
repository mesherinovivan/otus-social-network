"""
Database connectivity and lifecycle management for asyncpg.
"""

from __future__ import annotations

import logging
from contextlib import asynccontextmanager

import asyncpg

from app.config import settings
from app.models.profile import PROFILE_TABLE_DDL

logger = logging.getLogger(__name__)

# Global connection pool shared across the application.
_pool: asyncpg.Pool | None = None


async def init_db() -> None:
    """Create the connection pool and run initial DDL (table creation)."""
    global _pool
    logger.info("Creating database connection pool…")
    _pool = await asyncpg.create_pool(dsn=settings.database_url)

    async with _pool.acquire() as conn:
        await conn.execute(PROFILE_TABLE_DDL)
        logger.info("Table 'profiles' is ready.")


async def close_db() -> None:
    """Close the connection pool."""
    global _pool
    if _pool is not None:
        logger.info("Closing database connection pool…")
        await _pool.close()
        _pool = None


async def get_connection() -> asyncpg.Connection:
    """Get a connection from the pool. Raises if pool is not initialized."""
    global _pool
    if _pool is None:
        raise RuntimeError("Database pool not initialized — call init_db() first")
    return await _pool.acquire()


async def release_connection(conn: asyncpg.Connection) -> None:
    """Release a connection back to the pool."""
    global _pool
    if _pool is not None:
        await _pool.release(conn)


async def provide_db() -> asyncpg.Connection:
    """Dependency injection: get asyncpg connection from pool."""
    return await get_connection()