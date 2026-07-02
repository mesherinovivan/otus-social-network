import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_register_success(async_client: AsyncClient):
    response = await async_client.post(
        "/api/v1/auth/register",
        json={
            "email": "test@example.com",
            "password": "StrongPass123!",
            "profile": {
                "first_name": "Иван",
                "last_name": "Петров",
                "birth_date": "1990-05-15",
                "gender": "male",
                "interests": ["музыка", "программирование"],
                "city": "Москва",
            },
        },
    )
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "test@example.com"
    assert "id" in data
    assert "profile" in data
    assert data["profile"]["first_name"] == "Иван"


@pytest.mark.asyncio
async def test_register_duplicate_email(async_client: AsyncClient):
    # Первая регистрация
    await async_client.post(
        "/api/v1/auth/register",
        json={
            "email": "dup@example.com",
            "password": "StrongPass123!",
            "profile": {"first_name": "Test"},
        },
    )
    # Дубликат
    response = await async_client.post(
        "/api/v1/auth/register",
        json={
            "email": "dup@example.com",
            "password": "StrongPass123!",
            "profile": {"first_name": "Test2"},
        },
    )
    assert response.status_code == 409


@pytest.mark.asyncio
async def test_login_success(async_client: AsyncClient):
    # Сначала зарегистрируем
    await async_client.post(
        "/api/v1/auth/register",
        json={
            "email": "login_test@example.com",
            "password": "StrongPass123!",
            "profile": {"first_name": "Login"},
        },
    )
    # Логин
    response = await async_client.post(
        "/api/v1/auth/login",
        json={
            "email": "login_test@example.com",
            "password": "StrongPass123!",
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert "refresh_token" in data
    assert data["token_type"] == "Bearer"


@pytest.mark.asyncio
async def test_login_wrong_password(async_client: AsyncClient):
    await async_client.post(
        "/api/v1/auth/register",
        json={
            "email": "wrong@example.com",
            "password": "StrongPass123!",
            "profile": {},
        },
    )
    response = await async_client.post(
        "/api/v1/auth/login",
        json={
            "email": "wrong@example.com",
            "password": "WrongPassword123!",
        },
    )
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_login_invalid_body(async_client: AsyncClient):
    """Невалидный request body (422)"""
    response = await async_client.post(
        "/api/v1/auth/login",
        json={
            "email": "not-an-email",
            "password": "test",  # too short
        },
    )
    assert response.status_code == 422
