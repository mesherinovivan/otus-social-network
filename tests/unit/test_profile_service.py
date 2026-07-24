from datetime import UTC, datetime
from unittest.mock import AsyncMock

import pytest

from app.entries import ProfileRow
from app.exceptions import ProfileNotFoundError
from app.repositories.profile_repo import ProfileRepository
from app.services.profile_service import ProfileService


@pytest.fixture
def mock_db():
    return AsyncMock()


@pytest.fixture
def profile_repo(mock_db):
    return ProfileRepository(mock_db)


@pytest.fixture
def profile_service(profile_repo):
    return ProfileService(profile_repo)


@pytest.fixture
def sample_profile() -> ProfileRow:
    now = datetime.now(UTC)
    return ProfileRow(
        id="test-profile-id",
        user_id="test-user-id",
        first_name="Test",
        last_name="User",
        created_at=now,
        updated_at=now,
    )


class TestGetProfile:
    @pytest.mark.asyncio
    async def test_get_profile_success(self, profile_service, sample_profile):
        profile_service.profile_repo.get_by_id = AsyncMock(return_value=sample_profile)

        result = await profile_service.get_profile("test-profile-id")

        assert result.id == "test-profile-id"
        assert result.first_name == "Test"

    @pytest.mark.asyncio
    async def test_get_profile_not_found(self, profile_service):
        profile_service.profile_repo.get_by_id = AsyncMock(return_value=None)

        with pytest.raises(ProfileNotFoundError, match="Профиль не найден"):
            await profile_service.get_profile("nonexistent-id")

    @pytest.mark.asyncio
    async def test_get_profile_empty_fields(self, profile_service):
        now = datetime.now(UTC)
        empty_profile = ProfileRow(
            id="empty-profile-id",
            user_id="user-1",
            created_at=now,
            updated_at=now,
        )
        profile_service.profile_repo.get_by_id = AsyncMock(return_value=empty_profile)

        result = await profile_service.get_profile("empty-profile-id")

        assert result.id == "empty-profile-id"
        assert result.first_name is None
        assert result.last_name is None
        assert result.city is None
