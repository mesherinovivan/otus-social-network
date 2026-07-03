from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

from app.entries import UserRow


class UserRepository:
    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def create(self, user_data: dict[str, object]) -> UserRow:
        stmt = text(
            """
            INSERT INTO users (
                id, email, hashed_password, is_active, created_at, updated_at
            ) VALUES (
                :id, :email, :hashed_password, :is_active, :created_at, :updated_at
            )
            RETURNING id, email, hashed_password, is_active, created_at, updated_at
            """
        )
        result = await self.session.execute(stmt, user_data)
        await self.session.commit()
        return UserRow.from_row(result.one())

    async def get_by_id(self, user_id: str) -> UserRow | None:
        stmt = text(
            """
            SELECT id, email, hashed_password, is_active, created_at, updated_at
            FROM users
            WHERE id = :user_id
            """
        )
        result = await self.session.execute(stmt, {"user_id": user_id})
        row = result.one_or_none()
        return UserRow.from_row(row) if row else None

    async def get_by_email(self, email: str) -> UserRow | None:
        stmt = text(
            """
            SELECT id, email, hashed_password, is_active, created_at, updated_at
            FROM users
            WHERE email = :email
            """
        )
        result = await self.session.execute(stmt, {"email": email})
        row = result.one_or_none()
        return UserRow.from_row(row) if row else None

    async def check_email_unique(self, email: str) -> bool:
        stmt = text("SELECT 1 FROM users WHERE email = :email LIMIT 1")
        result = await self.session.execute(stmt, {"email": email})
        return result.one_or_none() is None

    async def update(self, user_id: str, values: dict[str, object]) -> UserRow | None:
        if not values:
            return await self.get_by_id(user_id)
        sets = ", ".join(f"{k} = :{k}" for k in values)
        stmt = text(
            f"UPDATE users SET {sets} WHERE id = :user_id "
            "RETURNING id, email, hashed_password, is_active, created_at, updated_at"
        )
        params = {"user_id": user_id, **values}
        result = await self.session.execute(stmt, params)
        await self.session.commit()
        row = result.one_or_none()
        return UserRow.from_row(row) if row else None
