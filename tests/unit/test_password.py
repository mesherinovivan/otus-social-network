"""Tests for app.security.password."""

from unittest.mock import patch

from app.security.password import hash_password, verify_password


class TestHashPassword:
    """Unit tests for hash_password."""

    def test_hash_password_returns_string(self) -> None:
        """hash_password возвращает строку."""
        with patch("app.security.password._crypt_context") as mock_ctx:
            mock_ctx.hash.return_value = "$2b$12$abc123"
            result = hash_password("secret")
        assert isinstance(result, str)
        assert result == "$2b$12$abc123"

    def test_hash_is_unique(self) -> None:
        """Каждый вызов hash_password даёт разный хеш (из-за соли)."""
        with patch("app.security.password._crypt_context") as mock_ctx:
            mock_ctx.hash.side_effect = [
                "$2b$12$salt1abc123",
                "$2b$12$salt2abc123",
            ]
            h1 = hash_password("same_password")
            h2 = hash_password("same_password")
        assert h1 != h2
        assert mock_ctx.hash.call_count == 2


class TestVerifyPassword:
    """Unit tests for verify_password."""

    def test_verify_correct_password(self) -> None:
        """verify_password возвращает True для правильного пароля."""
        with patch("app.security.password._crypt_context") as mock_ctx:
            mock_ctx.verify.return_value = True
            result = verify_password("secret", "hashed")
        assert result is True

    def test_verify_incorrect_password(self) -> None:
        """verify_password возвращает False для неправильного пароля."""
        with patch("app.security.password._crypt_context") as mock_ctx:
            mock_ctx.verify.return_value = False
            result = verify_password("wrong", "hashed")
        assert result is False
