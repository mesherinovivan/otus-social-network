from app.entries import ProfileRow
from app.exceptions import ProfileNotFoundError
from app.repositories.profile_repo import ProfileRepository


class ProfileService:
    def __init__(self, profile_repo: ProfileRepository):
        self.profile_repo: ProfileRepository = profile_repo

    async def get_profile(self, profile_id: str) -> ProfileRow:
        """Получить профиль по profile ID."""
        profile = await self.profile_repo.get_by_id(profile_id)
        if not profile:
            raise ProfileNotFoundError("Профиль не найден")
        return profile

    async def get_profile_by_user_id(self, user_id: str) -> ProfileRow:
        """Получить профиль по user ID."""
        profile = await self.profile_repo.get_by_user_id(user_id)
        if not profile:
            raise ProfileNotFoundError("Профиль не найден")
        return profile

    async def search_profiles(self, first_name: str, last_name: str) -> list[ProfileRow]:
        """Поиск анкет по имени и фамилии (LIKE, AND)."""
        return await self.profile_repo.search_by_name(first_name, last_name)
