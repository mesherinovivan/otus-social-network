from datetime import UTC, date, datetime
from uuid import uuid4

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Profile as ORMProfile
from app.models.domain import Profile as DomainProfile


class ProfileRepository:
    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def create(
        self,
        *,
        user_id: str,
        first_name: str | None = None,
        last_name: str | None = None,
        birth_date: date | None = None,
        gender: str | None = None,
        interests: list[str] | None = None,
        city: str | None = None,
        created_at: datetime | None = None,
        updated_at: datetime | None = None,
    ) -> DomainProfile:
        now = created_at or datetime.now(UTC).replace(tzinfo=None)
        now_utc = updated_at or now
        profile_id = str(uuid4())
        orm_profile = ORMProfile(
            id=profile_id,
            user_id=user_id,
            first_name=first_name,
            last_name=last_name,
            birth_date=birth_date,
            gender=gender,
            interests=interests or [],
            city=city,
            created_at=now,
            updated_at=now_utc,
        )
        self.session.add(orm_profile)
        await self.session.flush()
        await self.session.commit()
        return self._to_domain(orm_profile)

    async def get_by_id(self, profile_id: str) -> DomainProfile | None:
        orm_profile = await self.session.get(ORMProfile, profile_id)
        if orm_profile is None:
            return None
        return self._to_domain(orm_profile)

    async def get_by_user_id(self, user_id: str) -> DomainProfile | None:
        stmt = select(ORMProfile).where(ORMProfile.user_id == user_id)
        orm_profile = (await self.session.scalars(stmt)).one_or_none()
        if orm_profile is None:
            return None
        return self._to_domain(orm_profile)

    async def search_by_name(self, first_name: str, last_name: str) -> list[DomainProfile]:
        stmt = select(ORMProfile).where(
            ORMProfile.first_name.like(f"{first_name}%"),
            ORMProfile.last_name.like(f"{last_name}%"),
        )
        orm_profiles = (await self.session.scalars(stmt)).all()
        return [self._to_domain(p) for p in orm_profiles]

    def _to_domain(self, orm_profile: ORMProfile) -> DomainProfile:
        """Map ORM Profile entity to Domain Profile model."""
        return DomainProfile(
            id=orm_profile.id,
            user_id=orm_profile.user_id,
            first_name=orm_profile.first_name or "",
            last_name=orm_profile.last_name or "",
            birth_date=orm_profile.birth_date,
            gender=orm_profile.gender,
            interests=orm_profile.interests or [],
            city=orm_profile.city,
        )
