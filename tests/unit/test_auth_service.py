"""Tests for app.services.auth — JWT tokens and DB-independent functions."""

from unittest.mock import AsyncMock, MagicMock, patch

import pytest

from app.services.auth import (
    authenticate_user,
    create_access_token,
    decode_access_token,
    register_user,
)


class TestJwtTokens:
    """Unit tests for JWT token creation and decoding."""

    def test_create_access_token_returns_string(self) -> None:
        """create_access_token возвращает строку."""
        token = create_access_token(42)
        assert isinstance(token, str)
        assert len(token) > 0

    def test_decode_valid_token(self) -> None:
        """decode_access_token возвращает payload для валидного токена."""
        token = create_access_token(42)
        payload = decode_access_token(token)
        assert payload is not None
        assert payload["sub"] == "42"

    def test_decode_invalid_token(self) -> None:
        """decode_access_token возвращает None для невалидного токена."""
        result = decode_access_token("invalid.token.here")
        assert result is None


class TestDbOperations:
    """Unit tests for register_user and authenticate_user (mocked DB)."""

    @pytest.mark.asyncio
    async def test_register_user_calls_insert(self) -> None:
        """register_user вызывает INSERT и возвращает профиль."""
        mock_conn = MagicMock()
        mock_row = {
            "id": 1,
            "email": "test@example.com",
            "first_name": "Ivan",
            "last_name": "Ivanov",
            "birth_date": "1990-01-01",
            "gender": "male",
            "interests": "coding",
            "city": "Moscow",
            "created_at": "2024-01-01T00:00:00",
        }
        mock_conn.fetchrow = AsyncMock(return_value=mock_row)

        with patch("app.services.auth.hash_password", return_value="$2b$12$hash"):
            result = await register_user(
                conn=mock_conn,
                email="test@example.com",
                password="secret",
                first_name="Ivan",
                last_name="Ivanov",
                birth_date="1990-01-01",
                gender="male",
                interests="coding",
                city="Moscow",
            )

        mock_conn.fetchrow.assert_awaited_once()
        assert isinstance(result, dict)
        assert result["email"] == "test@example.com"

    @pytest.mark.asyncio
    async def test_authenticate_user_success(self) -> None:
        """authenticate_user возвращает профиль при верном пароле."""
        mock_conn = MagicMock()
        mock_row = {
            "id": 1,
            "email": "test@example.com",
            "password_hash": "$2b$12$hash",
            "first_name": "Ivan",
            "last_name": "Ivanov",
            "birth_date": "1990-01-01",
            "gender": "male",
            "interests": "coding",
            "city": "Moscow",
            "created_at": "2024-01-01T00:00:00",
        }
        mock_conn.fetchrow = AsyncMock(return_value=mock_row)

        with patch("app.services.auth.verify_password", return_value=True):
            result = await authenticate_user(
                conn=mock_conn,
                email="test@example.com",
                password="some_password",
            )

        assert result is not None
        assert result["email"] == "test@example.com"

    @pytest.mark.asyncio
    async def test_authenticate_user_wrong_password(self) -> None:
        """authenticate_user возвращает None при неверном пароле."""
        mock_conn = MagicMock()
        mock_row = {
            "id": 1,
            "email": "test@example.com",
            "password_hash": "$2b$12$hash",
            "first_name": "Ivan",
            "last_name": "Ivanov",
            "birth_date": "1990-01-01",
            "gender": "male",
            "interests": "coding",
            "city": "Moscow",
            "created_at": "2024-01-01T00:00:00",
        }
        mock_conn.fetchrow = AsyncMock(return_value=mock_row)

        with patch("app.services.auth.verify_password", return_value=False):
            result = await authenticate_user(
                conn=mock_conn,
                email="test@example.com",
                password="wrong_password",
            )

        assert result is None

    @pytest.mark.asyncio
    async def test_authenticate_user_user_not_found(self) -> None:
        """authenticate_user возвращает None, если пользователь не найден."""
        mock_conn = MagicMock()
        mock_conn.fetchrow = AsyncMock(return_value=None)

        result = await authenticate_user(
            conn=mock_conn,
            email="unknown@example.com",
            password="some_password",
        )

        assert result is None
