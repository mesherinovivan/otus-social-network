import json
from datetime import UTC, date, datetime
from uuid import uuid4

from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

from app.entries import ProfileRow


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
    ) -> ProfileRow:
        now = created_at or datetime.now(UTC).replace(tzinfo=None)
        now_utc = updated_at or now
        profile_id = str(uuid4())
        stmt = text(
            """
            INSERT INTO profiles (
                id, user_id, first_name, last_name, birth_date,
                gender, interests, city, created_at, updated_at
            ) VALUES (
                :id, :user_id, :first_name, :last_name, :birth_date,
                :gender, :interests, :city, :created_at, :updated_at
            )
            RETURNING id, user_id, first_name, last_name, birth_date,
                      gender, interests, city, created_at, updated_at
            """
        )
        params = {
            "id": profile_id,
            "user_id": user_id,
            "first_name": first_name,
            "last_name": last_name,
            "birth_date": birth_date,
            "gender": gender,
            "interests": json.dumps(interests or []),
            "city": city,
            "created_at": now,
            "updated_at": now_utc,
        }
        result = await self.session.execute(stmt, params)
        await self.session.commit()
        return ProfileRow.from_row(result.one())

    async def get_by_id(self, profile_id: str) -> ProfileRow | None:
        stmt = text(
            """
            SELECT id, user_id, first_name, last_name, birth_date,
                   gender, interests, city, created_at, updated_at
            FROM profiles
            WHERE id = :profile_id
            """
        )
        result = await self.session.execute(stmt, {"profile_id": profile_id})
        row = result.one_or_none()
        return ProfileRow.from_row(row) if row else None

    async def get_by_user_id(self, user_id: str) -> ProfileRow | None:
        stmt = text(
            """
            SELECT id, user_id, first_name, last_name, birth_date,
                   gender, interests, city, created_at, updated_at
            FROM profiles
            WHERE user_id = :user_id
            """
        )
        result = await self.session.execute(stmt, {"user_id": user_id})
        row = result.one_or_none()
        return ProfileRow.from_row(row) if row else None

    async def search_by_name(self, first_name: str, last_name: str) -> list[ProfileRow]:
        stmt = text(
            """
            SELECT id, user_id, first_name, last_name, birth_date,
                   gender, interests, city, created_at, updated_at
            FROM profiles
            WHERE first_name LIKE :first_name
              AND last_name LIKE :last_name
            """
        )
        result = await self.session.execute(
            stmt,
            {
                "first_name": f"%{first_name}%",
                "last_name": f"%{last_name}%",
            },
        )
        rows = result.fetchall()
        return [ProfileRow.from_row(row) for row in rows]
