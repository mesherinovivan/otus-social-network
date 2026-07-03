from app.models.row_types import ProfileRow
from app.repositories.profile_repo import ProfileRepository


class ProfileService:
    def __init__(self, profile_repo: ProfileRepository):
        self.profile_repo: ProfileRepository = profile_repo

    async def get_profile(self, profile_id: str) -> ProfileRow:
        """Получить профиль по profile ID."""
        profile = await self.profile_repo.get_by_id(profile_id)
        if not profile:
            raise ValueError("Профиль не найден")
        return profile

    async def get_profile_by_user_id(self, user_id: str) -> ProfileRow:
        """Получить профиль по user ID."""
        profile = await self.profile_repo.get_by_user_id(user_id)
        if not profile:
            raise ValueError("Профиль не найден")
        return profile
