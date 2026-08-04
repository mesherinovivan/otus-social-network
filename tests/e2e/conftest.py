import pytest
from httpx import ASGITransport, AsyncClient

from app.database import get_async_session, get_read_session, get_write_session
from app.main import app


@pytest.fixture(scope="session")
async def async_client(test_session):
    """HTTP-клиент для e2e-тестов с переопределённой сессией БД."""

    async def override_get_async_session():
        async for s in test_session():
            yield s

    app.dependency_overrides[get_async_session] = override_get_async_session
    app.dependency_overrides[get_read_session] = override_get_async_session
    app.dependency_overrides[get_write_session] = override_get_async_session

    transport = ASGITransport(app=app)

    async with AsyncClient(transport=transport, base_url="http://test") as client:
        yield client

    app.dependency_overrides.clear()
