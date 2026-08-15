from datetime import UTC, datetime
from unittest.mock import AsyncMock, MagicMock, patch

import pytest

from app.exceptions import DuplicateEmailError, InvalidCredentialsError
from app.models.profile import Profile
from app.models.user import User
from app.repositories.profile_repo import ProfileRepository
from app.repositories.user_repo import UserRepository
from app.schemas.profile import ProfileCreate
from app.services.auth_service import AuthService


@pytest.fixture
def mock_db():
    return AsyncMock()


@pytest.fixture
def user_repo(mock_db):
    return UserRepository(mock_db)


@pytest.fixture
def profile_repo(mock_db):
    return ProfileRepository(mock_db)


@pytest.fixture
def auth_service(user_repo, profile_repo):
    return AuthService(user_repo, profile_repo)


@pytest.fixture
def sample_user() -> User:
    return User(
        id="test-user-id",
        email="test@example.com",
        hashed_password="$2b$12$hashedpassword",
        is_active=True,
        created_at=datetime.now(UTC),
        updated_at=datetime.now(UTC),
    )


class TestRegister:
    @pytest.mark.asyncio
    async def test_register_duplicate_email(self, auth_service):
        auth_service.user_repo.check_email_unique = AsyncMock(return_value=False)

        with pytest.raises(DuplicateEmailError, match="Email уже занят"):
            await auth_service.register(
                "test@example.com",
                "longpassword",
                ProfileCreate(first_name="Test"),
            )

    @pytest.mark.asyncio
    async def test_register_success(self, auth_service):
        auth_service.user_repo.check_email_unique = AsyncMock(return_value=True)
        now = datetime.now(UTC)
        user = User(
            id="test-user-id",
            email="test@example.com",
            hashed_password="$2b$12$hashedpassword",
            is_active=True,
            created_at=now,
            updated_at=now,
        )
        profile = Profile(
            id="test-profile-id",
            user_id="test-user-id",
            first_name="Test",
            created_at=now,
            updated_at=now,
        )
        auth_service.user_repo.create = AsyncMock(return_value=user)
        auth_service.profile_repo.create = AsyncMock(return_value=profile)

        user_result, profile_result = await auth_service.register(
            "test@example.com", "longpassword", ProfileCreate(first_name="Test")
        )
        assert user_result is not None
        assert profile_result is not None


class TestLogin:
    @pytest.mark.asyncio
    async def test_login_success(self, auth_service, sample_user):
        auth_service.user_repo.get_by_email = AsyncMock(return_value=sample_user)
        auth_service.user_repo.verify_password = AsyncMock(return_value=True)

        access_token, refresh_token = await auth_service.login("test@example.com", "correct_password")

        assert isinstance(access_token, str)
        assert isinstance(refresh_token, str)

    @pytest.mark.asyncio
    async def test_login_wrong_password(self, auth_service, sample_user):
        auth_service.user_repo.get_by_email = AsyncMock(return_value=sample_user)
        auth_service.user_repo.verify_password = AsyncMock(return_value=False)

        with pytest.raises(InvalidCredentialsError, match="Неверный email или пароль"):
            await auth_service.login("test@example.com", "wrong_password")

    @pytest.mark.asyncio
    async def test_login_user_not_found(self, auth_service):
        auth_service.user_repo.get_by_email = AsyncMock(return_value=None)

        with pytest.raises(InvalidCredentialsError, match="Неверный email или пароль"):
            await auth_service.login("unknown@example.com", "longpassword")


class TestHashAndVerify:
    def test_hash_password(self):
        with patch(
            "app.services.auth_service.pwd_context",
            new=MagicMock(),
        ) as mock_ctx:
            mock_ctx.hash.return_value = "$2b$12$somerandomhash"

            service = AuthService(
                user_repo=MagicMock(),
                profile_repo=MagicMock(),
            )
            hashed = service.hash_password("my_secure_password")
            assert hashed == "$2b$12$somerandomhash"
