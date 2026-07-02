from unittest.mock import AsyncMock

import pytest

from app.repositories.profile_repo import ProfileRepository
from app.repositories.user_repo import UserRepository


@pytest.fixture
def mock_db():
    return AsyncMock()


@pytest.fixture
def user_repo(mock_db):
    return UserRepository(mock_db)


@pytest.fixture
def profile_repo(mock_db):
    return ProfileRepository(mock_db)
