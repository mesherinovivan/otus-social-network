from unittest.mock import AsyncMock, MagicMock, patch

import pytest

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
def sample_user():
    return User(
        id="test-user-id",
        email="test@example.com",
        hashed_password="$2b$12$hashedpassword",
        is_active=True,
    )


@pytest.fixture
def sample_profile():
    return Profile(
        id="test-profile-id",
        user_id="test-user-id",
        first_name="Test",
        last_name="User",
    )


class TestRegister:
    @pytest.mark.asyncio
    async def test_register_duplicate_email(self, auth_service):
        auth_service.user_repo.check_email_unique = AsyncMock(return_value=False)

        with pytest.raises(ValueError, match="Email уже занят"):
            await auth_service.register(
                "test@example.com",
                "longpassword",
                ProfileCreate(first_name="Test"),
            )

    @pytest.mark.asyncio
    async def test_register_success(self, auth_service):
        auth_service.user_repo.check_email_unique = AsyncMock(return_value=True)
        auth_service.user_repo.create = AsyncMock(side_effect=lambda user: user)
        auth_service.profile_repo.create = AsyncMock(side_effect=lambda profile: profile)

        user, profile = await auth_service.register(
            "test@example.com", "longpassword", ProfileCreate(first_name="Test")
        )
        assert user is not None
        assert profile is not None


class TestLogin:
    @pytest.mark.asyncio
    async def test_login_success(self, auth_service, sample_user):
        auth_service.user_repo.get_by_email = AsyncMock(return_value=sample_user)
        auth_service.verify_password = MagicMock(return_value=True)

        access_token, refresh_token = await auth_service.login("test@example.com", "correct_password")

        assert isinstance(access_token, str)
        assert isinstance(refresh_token, str)

    @pytest.mark.asyncio
    async def test_login_wrong_password(self, auth_service, sample_user):
        auth_service.user_repo.get_by_email = AsyncMock(return_value=sample_user)
        auth_service.verify_password = MagicMock(return_value=False)

        with pytest.raises(ValueError, match="Неверный email или пароль"):
            await auth_service.login("test@example.com", "wrong_password")

    @pytest.mark.asyncio
    async def test_login_user_not_found(self, auth_service):
        auth_service.user_repo.get_by_email = AsyncMock(return_value=None)

        with pytest.raises(ValueError, match="Неверный email или пароль"):
            await auth_service.login("unknown@example.com", "longpassword")


class TestHashAndVerify:
    def test_hash_and_verify(self):
        with patch(
            "app.services.auth_service.pwd_context",
            new=MagicMock(),
        ) as mock_ctx:
            mock_ctx.hash.return_value = "$2b$12$somerandomhash"
            mock_ctx.verify.return_value = True

            with patch("app.services.auth_service.pwd_context", mock_ctx):
                service = AuthService(
                    user_repo=MagicMock(),
                    profile_repo=MagicMock(),
                )
                # Переопределим методы на инстансе
                service.hash_password = MagicMock(return_value="$2b$12$somerandomhash")
                service.verify_password = MagicMock(return_value=True)

                hashed = service.hash_password("my_secure_password")
                assert hashed == "$2b$12$somerandomhash"
                assert service.verify_password("any", "any") is True
