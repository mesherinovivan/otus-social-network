"""E2E tests for the Social Network API.

Uses Litestar TestClient with a real PostgreSQL database
running in Docker Compose (test_db service).

Run with:
    uv run pytest tests/e2e/ -v
"""

from __future__ import annotations

import os
import sys

import pytest
from litestar.testing import TestClient

# --- Force fresh import of app modules BEFORE any other imports ---

os.environ["DATABASE_URL"] = "postgresql://postgres:postgres@localhost:5433/social_test"

for mod_name in list(sys.modules.keys()):
    if mod_name.startswith("app."):
        del sys.modules[mod_name]

# --- Import app AFTER env is patched ---
from app.main import app  # noqa: E402


@pytest.fixture(scope="module")
def test_client() -> TestClient:
    """Create a test client connected to Docker PostgreSQL."""
    with TestClient(app=app) as client:
        yield client


# --------------- Registration ---------------


def test_register_success(test_client: TestClient) -> None:
    """Successful registration returns 201 with user id and email."""
    payload = {
        "email": "e2e_user@test.com",
        "password": "testpass123",
        "first_name": "Антон",
        "last_name": "Иванов",
        "birth_date": "1995-06-15",
        "gender": "male",
        "interests": "coding, chess",
        "city": "Kazan",
    }
    resp = test_client.post("/profile/register", json=payload)
    assert resp.status_code == 201
    data = resp.json()
    assert "id" in data
    assert data["email"] == "e2e_user@test.com"


def test_register_duplicate_email(test_client: TestClient) -> None:
    """Registering the same email twice returns 409."""
    payload = {
        "email": "e2e_duplicate@test.com",
        "password": "testpass123",
        "first_name": "Первый",
        "last_name": "Пользователь",
        "birth_date": "1990-01-01",
        "gender": "female",
        "interests": "books",
        "city": "Omsk",
    }
    test_client.post("/profile/register", json=payload)
    resp = test_client.post("/profile/register", json=payload)
    assert resp.status_code == 409
    assert "email уже зарегистрирован" in resp.json()["detail"]


# --------------- Login ---------------


def test_login_success(test_client: TestClient) -> None:
    """Login with correct credentials returns JWT token."""
    test_client.post(
        "/profile/register",
        json={
            "email": "login_user@test.com",
            "password": "password456",
            "first_name": "Виктор",
            "last_name": "Сидоров",
            "birth_date": "1988-03-20",
            "gender": "male",
            "interests": "sport",
            "city": "Novosibirsk",
        },
    )
    resp = test_client.post(
        "/login",
        json={"email": "login_user@test.com", "password": "password456"},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


def test_login_wrong_password(test_client: TestClient) -> None:
    """Login with wrong password returns 401."""
    test_client.post(
        "/profile/register",
        json={
            "email": "badpass_user@test.com",
            "password": "correct",
            "first_name": "Тест",
            "last_name": "Польз",
            "birth_date": "2000-01-01",
            "gender": "male",
            "interests": "hobby",
            "city": "Ufa",
        },
    )
    resp = test_client.post(
        "/login",
        json={"email": "badpass_user@test.com", "password": "wrong"},
    )
    assert resp.status_code == 401
    assert "Неверный email или пароль" in resp.json()["detail"]


def test_login_nonexistent_user(test_client: TestClient) -> None:
    """Login with unknown email returns 401."""
    resp = test_client.post(
        "/login",
        json={"email": "ghost@test.com", "password": "never"},
    )
    assert resp.status_code == 401
    assert "Неверный email или пароль" in resp.json()["detail"]


# --------------- Get Profile ---------------


def test_get_profile_success(test_client: TestClient) -> None:
    """Get existing profile returns 200 with user data."""
    test_client.post(
        "/profile/register",
        json={
            "email": "get_profile_user@test.com",
            "password": "secret",
            "first_name": "Елена",
            "last_name": "Козлова",
            "birth_date": "1992-11-30",
            "gender": "female",
            "interests": "art, music",
            "city": "St Petersburg",
        },
    )
    resp = test_client.get("/profile/get/1")
    assert resp.status_code == 200
    data = resp.json()
    assert data["email"] == "get_profile_user@test.com"
    assert data["first_name"] == "Елена"
    assert data["city"] == "St Petersburg"


def test_get_profile_not_found(test_client: TestClient) -> None:
    """Get non-existent profile returns 404."""
    resp = test_client.get("/profile/get/9999")
    assert resp.status_code == 404
    assert "Пользователь не найден" in resp.json()["detail"]
