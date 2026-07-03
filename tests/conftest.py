import sys
from pathlib import Path

import pytest_asyncio
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

DATABASE_URL = "sqlite+aiosqlite:///file::memory:?cache=shared"

BASE_DIR = Path(__file__).resolve().parent.parent

_ALEMBIC_SYNC_URL = "sqlite:///file::memory:?cache=shared"


def _ensure_sys_path() -> None:
    """Добавляем корень проекта в sys.path, если его там нет."""
    if str(BASE_DIR) not in sys.path:
        sys.path.insert(0, str(BASE_DIR))


def _run_migrations() -> None:
    """Применяем все миграции через alembic (sync)."""
    _ensure_sys_path()
    from alembic.config import Config

    from alembic import command

    config = Config(str(BASE_DIR / "alembic.ini"))
    config.set_main_option("sqlalchemy.url", _ALEMBIC_SYNC_URL)
    command.upgrade(config, "head")


def _drop_migrations() -> None:
    """Откатываем все миграции через alembic (sync)."""
    _ensure_sys_path()
    from alembic.config import Config

    from alembic import command

    config = Config(str(BASE_DIR / "alembic.ini"))
    config.set_main_option("sqlalchemy.url", _ALEMBIC_SYNC_URL)
    command.downgrade(config, "base")


@pytest_asyncio.fixture(scope="session", autouse=True)
async def engine():
    """Асинхронный SQLAlchemy engine для тестов."""
    eng = create_async_engine(
        DATABASE_URL,
        echo=False,
        connect_args={"check_same_thread": False},
    )
    _run_migrations()
    yield eng
    _drop_migrations()
    await eng.dispose()

    # Убираем физический файл shared cache, который создал sqlite
    sqlite_file = Path("file::memory:")
    if sqlite_file.exists():
        sqlite_file.unlink()


@pytest_asyncio.fixture(scope="session")
def session_factory(engine):
    """Фабрика сессий, привязанная к engine."""
    factory = async_sessionmaker(
        engine,
        class_=AsyncSession,
        expire_on_commit=False,
    )
    return factory


@pytest_asyncio.fixture(scope="session")
def test_session(session_factory):
    """Генератор асинхронных сессий для dependency override."""

    async def _get_session():
        async with session_factory() as session:
            yield session

    return _get_session
