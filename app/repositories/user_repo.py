from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import User as ORMUser
from app.models.domain import User as DomainUser


class UserRepository:
    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def create(self, user_data: dict[str, object]) -> DomainUser:
        orm_user = ORMUser(**user_data)
        self.session.add(orm_user)
        await self.session.flush()
        await self.session.commit()
        return self._to_domain(orm_user)

    async def get_by_id(self, user_id: str) -> DomainUser | None:
        orm_user = await self.session.get(ORMUser, user_id)
        if orm_user is None:
            return None
        return self._to_domain(orm_user)

    async def get_by_email(self, email: str) -> DomainUser | None:
        stmt = select(ORMUser).where(ORMUser.email == email)
        orm_user = (await self.session.scalars(stmt)).one_or_none()
        if orm_user is None:
            return None
        return self._to_domain(orm_user)

    async def check_email_unique(self, email: str) -> bool:
        stmt = select(ORMUser).where(ORMUser.email == email).limit(1)
        return (await self.session.scalars(stmt)).one_or_none() is None

    def _to_domain(self, orm_user: ORMUser) -> DomainUser:
        """Map ORM User entity to Domain User model."""
        return DomainUser(
            id=orm_user.id,
            email=orm_user.email,
            created_at=orm_user.created_at,
            is_active=orm_user.is_active,
        )

    async def verify_password(self, user_id: str, password: str) -> bool:
        """Verify password without exposing hashed_password.

        This method keeps password verification in the repository layer,
        preventing hashed_password from leaking into domain models."""
        from passlib.context import CryptContext

        pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

        stmt = select(ORMUser).where(ORMUser.id == user_id)
        result = await self.session.scalars(stmt)
        orm_user = result.one_or_none()
        if orm_user is None:
            return False
        return pwd_context.verify(password, orm_user.hashed_password)
