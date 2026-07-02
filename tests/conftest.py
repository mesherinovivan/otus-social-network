import pytest
from httpx import ASGITransport, AsyncClient
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from app.database import Base, get_async_session
from app.main import app

DATABASE_URL = "sqlite+aiosqlite:///file::memory:?cache=shared"

_test_engine = None
_test_session_maker = None


@pytest.fixture(scope="session", autouse=True)
async def setup_database():
    """Создаём таблицы один раз для всех e2e тестов."""
    global _test_engine, _test_session_maker
    if _test_engine is not None:
        yield
        return

    _test_engine = create_async_engine(
        DATABASE_URL,
        echo=False,
        connect_args={"check_same_thread": False},
    )
    _test_session_maker = async_sessionmaker(
        _test_engine,
        class_=AsyncSession,
        expire_on_commit=False,
    )

    async with _test_engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    yield

    async with _test_engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
    await _test_engine.dispose()


@pytest.fixture(scope="session")
def test_session():
    async def _get_session():
        async with _test_session_maker() as session:
            yield session

    return _get_session


@pytest.fixture(scope="session")
async def async_client(test_session):
    async def override_get_async_session():
        async for s in test_session():
            yield s

    app.dependency_overrides[get_async_session] = override_get_async_session

    transport = ASGITransport(app=app)

    async with AsyncClient(transport=transport, base_url="http://test") as client:
        yield client

    app.dependency_overrides.clear()
