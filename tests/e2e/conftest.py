import pytest
from httpx import ASGITransport, AsyncClient

from app.main import app

# Импортируем fixtures из родительского conftest.py


@pytest.fixture(scope="session")
async def async_client(test_session):
    """Пересоздаём async_client с правильным engine override."""
    from app.database import get_async_session

    async def override_get_async_session():
        async for s in test_session():
            yield s

    app.dependency_overrides[get_async_session] = override_get_async_session

    transport = ASGITransport(app=app)

    async with AsyncClient(transport=transport, base_url="http://test") as client:
        yield client

    app.dependency_overrides.clear()
