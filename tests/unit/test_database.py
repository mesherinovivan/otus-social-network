"""Tests for database utilities."""

from unittest.mock import AsyncMock, MagicMock

import pytest

from app.database import get_connection, init_db


class TestGetConnection:
    """Tests for database connection management."""

    def test_get_connection_raises_before_init(self) -> None:
        """Should raise RuntimeError if pool is not initialized."""
        from app import database as db_mod

        original_pool = db_mod._pool
        try:
            db_mod._pool = None
            with pytest.raises(RuntimeError, match="Database pool not initialized"):
                import asyncio

                asyncio.run(get_connection())
        finally:
            db_mod._pool = original_pool

    @pytest.mark.asyncio
    async def test_get_connection_returns_conn_when_initialized(self) -> None:
        """Should return a connection when pool is initialized."""
        from app import database as db_mod

        original_pool = db_mod._pool
        try:
            mock_conn = AsyncMock()
            mock_acquire = AsyncMock(return_value=mock_conn)

            mock_pool = MagicMock()
            mock_pool.acquire = mock_acquire
            mock_pool.get_size = MagicMock(return_value=1)

            db_mod._pool = mock_pool

            conn = await get_connection()
            assert conn == mock_conn
            mock_acquire.assert_called_once()
        finally:
            db_mod._pool = original_pool


class TestInitDB:
    """Tests for database initialization."""

    @pytest.mark.asyncio
    async def test_init_db_sets_pool(self) -> None:
        """init_db should set the global _pool and execute DDL."""
        from app import database as db_mod

        original_pool = db_mod._pool
        try:
            mock_conn = AsyncMock()

            # asyncpg.Pool.acquire() returns a ContextManager, not a coroutine.
            # We need to mock the return value of acquire() to be an async context manager.
            class AcquireContextManager:
                """Mock of asyncpg.Pool.acquire() return value."""

                def __init__(self, conn):
                    self.conn = conn

                async def __aenter__(self):
                    return self.conn

                async def __aexit__(self, *a):
                    pass

            # acquire() must NOT be async def — it must return the CM directly
            def make_acquire(conn):
                def acquire():
                    return AcquireContextManager(conn)

                return acquire

            mock_pool = MagicMock()
            mock_pool.acquire = make_acquire(mock_conn)

            async def fake_create_pool(*args, **kwargs):
                return mock_pool

            with patch("app.database.asyncpg.create_pool", fake_create_pool):
                await init_db()

            assert db_mod._pool is mock_pool
            # Verify DDL was executed
            mock_conn.execute.assert_called_once()
            sql = mock_conn.execute.call_args[0][0]
            assert "profile" in sql.lower()
        finally:
            db_mod._pool = original_pool
