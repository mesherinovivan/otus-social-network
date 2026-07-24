#!/usr/bin/env python3
"""Скрипт для загрузки CSV-файла с GitHub и вставки данных в таблицу profiles.

Формат CSV (без заголовка, разделитель - запятая):
  Фамилия Имя, дата_рождения (YYYY-MM-DD), город

Для каждой записи создается:
  - пользователь с email вида person_{N}@example.com
  - профиль с данными из CSV
"""

from __future__ import annotations

import asyncio
import csv
import hashlib
import io
import os
import secrets
import sys
import urllib.request
from datetime import date
from typing import Any

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine

CSV_URL = "https://raw.githubusercontent.com/OtusTeam/highload/master/homework/people.v2.csv"
BATCH_SIZE = 1000
EXAMPLE_DOMAIN = "example.com"


def generate_password() -> str:
    """Генерировать случайный пароль."""
    return secrets.token_urlsafe(24)


def hash_password(password: str) -> str:
    """Хешировать пароль с помощью SHA-256."""
    return hashlib.sha256(password.encode()).hexdigest()


async def fetch_csv(url: str) -> str:
    """Загрузить CSV-файл по URL."""
    loop = asyncio.get_running_loop()
    text = await loop.run_in_executor(None, lambda: urllib.request.urlopen(url, timeout=30).read().decode("utf-8"))
    return text


def parse_csv(text: str) -> list[dict[str, Any]]:
    """Парсить CSV и вернуть список записей для вставки.

    Каждая запись: {first_name, last_name, birth_date, city, email, hashed_password, id}
    """
    reader = csv.DictReader(
        io.StringIO(text),
        fieldnames=["name", "birth_date", "city"],
        delimiter=",",
    )
    records: list[dict[str, Any]] = []
    for idx, row in enumerate(reader, start=1):
        name = row["name"].strip()
        parts = name.split(" ", 1)
        if len(parts) == 2:
            last_name, first_name = parts
        else:
            first_name = parts[0]
            last_name = ""

        birth_date_str = row["birth_date"].strip()
        try:
            birth_date = date.fromisoformat(birth_date_str)
        except ValueError:
            birth_date = None

        city = row["city"].strip() or None

        email = f"person_{idx}@{EXAMPLE_DOMAIN}"
        password = generate_password()
        hashed_pw = hash_password(password)

        records.append(
            {
                "first_name": first_name,
                "last_name": last_name,
                "birth_date": birth_date,
                "city": city,
                "email": email,
                "hashed_password": hashed_pw,
            }
        )
    return records


async def import_profiles(records: list[dict[str, Any]], engine) -> dict[str, int]:
    """Вставить записи в БД батчами по BATCH_SIZE."""
    from app.models.profile import Profile
    from app.models.user import User

    stats = {"success": 0, "duplicate": 0, "error": 0}
    total = len(records)
    print(f"Начало импорта: {total} записей, батч {BATCH_SIZE}")

    async with AsyncSession(engine) as session:
        for batch_start in range(0, total, BATCH_SIZE):
            batch_end = min(batch_start + BATCH_SIZE, total)
            batch = records[batch_start:batch_end]
            batch_num = batch_start // BATCH_SIZE + 1

            try:
                users = []
                profiles = []
                for rec in batch:
                    # Проверить, существует ли уже пользователь с таким email
                    stmt = select(User).where(User.email == rec["email"])
                    existing = (await session.execute(stmt)).scalars().first()

                    if existing:
                        # Профиль может быть уже привязан
                        prof_stmt = select(Profile).where(Profile.user_id == existing.id)
                        prof = (await session.execute(prof_stmt)).scalars().first()
                        if prof is None:
                            # Создать профиль
                            user_id = existing.id
                            profile = Profile(
                                user_id=user_id,
                                first_name=rec["first_name"],
                                last_name=rec["last_name"],
                                birth_date=rec["birth_date"],
                                city=rec["city"],
                            )
                            profiles.append(profile)
                            stats["duplicate"] += 1
                        else:
                            stats["duplicate"] += 1
                            continue
                    else:
                        # Создать нового пользователя и профиль
                        user = User(
                            email=rec["email"],
                            hashed_password=rec["hashed_password"],
                            is_active=True,
                        )
                        users.append(user)
                        user_id = user.id
                        profile = Profile(
                            user_id=user_id,
                            first_name=rec["first_name"],
                            last_name=rec["last_name"],
                            birth_date=rec["birth_date"],
                            city=rec["city"],
                        )
                        profiles.append(profile)

                if users or profiles:
                    session.add_all(users + profiles)
                    await session.flush()
                    await session.commit()
                    stats["success"] += len(users) + len(profiles)

                print(
                    f"Батч {batch_num}: "
                    f"вставлено {len(users) + len(profiles)} записей, "
                    f"всего: {stats['success']}, "
                    f"дубликаты: {stats['duplicate']}"
                )
            except Exception as e:
                print(f"Ошибка в батче {batch_num}: {e}", file=sys.stderr)
                await session.rollback()
                stats["error"] += 1

    return stats


async def main() -> None:
    """Главная функция."""
    # Подключение к БД
    database_url = os.getenv("DATABASE_URL", "postgresql+asyncpg://localhost/social")
    print(f"Подключение к БД: {database_url}")
    
    # Предупреждение о необходимости JWT_SECRET_KEY для полноценной работы API
    if not os.getenv("JWT_SECRET_KEY"):
        print("ВНИМАНИЕ: JWT_SECRET_KEY не установлен. Это может повлиять на работу API.")

    engine = create_async_engine(database_url, echo=False)

    # Загрузка CSV
    print(f"Загрузка CSV: {CSV_URL}")
    try:
        csv_text = await fetch_csv(CSV_URL)
        print(f"Загружено: {len(csv_text)} байт")
    except Exception as e:
        print(f"Ошибка загрузки CSV: {e}", file=sys.stderr)
        sys.exit(1)

    # Парсинг
    records = parse_csv(csv_text)
    print(f"Распарсено: {len(records)} записей")

    if not records:
        print("Нет записей для импорта")
        return

    # Импорт
    stats = await import_profiles(records, engine)

    print("Импорт завершён:")
    print(f"  Вставлено: {stats['success']}")
    print(f"  Дубликаты: {stats['duplicate']}")
    print(f"  Ошибки: {stats['error']}")

    await engine.dispose()


if __name__ == "__main__":
    asyncio.run(main())
