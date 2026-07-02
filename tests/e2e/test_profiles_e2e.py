import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_get_profile_with_jwt(async_client: AsyncClient):
    # Регистрация
    reg_resp = await async_client.post(
        "/api/v1/auth/register",
        json={
            "email": "profile_test@example.com",
            "password": "StrongPass123!",
            "profile": {
                "first_name": "Анна",
                "last_name": "Иванова",
                "birth_date": "1992-03-20",
                "gender": "female",
                "interests": ["чтение", "спорт"],
                "city": "Санкт-Петербург",
            },
        },
    )
    reg_data = reg_resp.json()
    user_id = reg_data["id"]

    # Логин для получения токена
    login_resp = await async_client.post(
        "/api/v1/auth/login",
        json={
            "email": "profile_test@example.com",
            "password": "StrongPass123!",
        },
    )
    token = login_resp.json()["access_token"]

    # Получение профиля
    response = await async_client.get(
        f"/api/v1/profiles/{user_id}",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["first_name"] == "Анна"
    assert data["city"] == "Санкт-Петербург"


@pytest.mark.asyncio
async def test_get_profile_without_jwt(async_client: AsyncClient):
    response = await async_client.get("/api/v1/profiles/some-id")
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_get_profile_not_found(async_client: AsyncClient):
    # Логин для получения токена
    await async_client.post(
        "/api/v1/auth/register",
        json={
            "email": "nftest@example.com",
            "password": "StrongPass123!",
            "profile": {},
        },
    )
    login_resp = await async_client.post(
        "/api/v1/auth/login",
        json={
            "email": "nftest@example.com",
            "password": "StrongPass123!",
        },
    )
    token = login_resp.json()["access_token"]

    response = await async_client.get(
        "/api/v1/profiles/00000000-0000-0000-0000-000000000000",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert response.status_code == 404


@pytest.mark.asyncio
async def test_get_profile_minimal_data(async_client: AsyncClient):
    reg_resp = await async_client.post(
        "/api/v1/auth/register",
        json={
            "email": "minimal@example.com",
            "password": "StrongPass123!",
            "profile": {},  # пустой профиль
        },
    )
    reg_data = reg_resp.json()
    user_id = reg_data["id"]

    login_resp = await async_client.post(
        "/api/v1/auth/login",
        json={
            "email": "minimal@example.com",
            "password": "StrongPass123!",
        },
    )
    token = login_resp.json()["access_token"]

    response = await async_client.get(
        f"/api/v1/profiles/{user_id}",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert response.status_code == 200
    data = response.json()
    assert "id" in data
