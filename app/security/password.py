"""Password hashing and verification utilities."""

from passlib.context import CryptContext

_crypt_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def hash_password(password: str) -> str:
    """Hash a plain-text password using bcrypt.

    Args:
        password: Plain-text password to hash.

    Returns:
        The bcrypt hash string.
    """
    return _crypt_context.hash(password)


def verify_password(plain: str, hashed: str) -> bool:
    """Verify a plain-text password against a bcrypt hash.

    Args:
        plain: Plain-text password to check.
        hashed: Stored bcrypt hash.

    Returns:
        True if the password matches the hash.
    """
    return _crypt_context.verify(plain, hashed)
