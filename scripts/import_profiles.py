#!/usr/bin/env python3
"""Скрипт для загрузки CSV-файла с GitHub и вставки данных в таблицу profiles.

Формат CSV (без заголовка, разделитель - запятая):
  Фамилия Имя, дата_рождения (YYYY-MM-DD), город
https://raw.githubusercontent.com/OtusTeam/highload/master/homework/people.v2.csv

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
from datetime import UTC, date, datetime
from typing import Any
from uuid import uuid4

from sqlalchemy import JSON, Boolean, Date, DateTime, ForeignKey, String, select
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

CSV_FILE = "people.v2.csv"
BATCH_SIZE = 100  # ТЕСТ: один батч для проверки
EXAMPLE_DOMAIN = "example.com"


class Base(DeclarativeBase):
    pass


def _now() -> datetime:
    return datetime.now(UTC).replace(tzinfo=None)


class User(Base):
    __tablename__ = "users"

    id: Mapped[str] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid4()),
    )
    email: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=_now)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=_now, onupdate=_now)


class Profile(Base):
    __tablename__ = "profiles"

    id: Mapped[str] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid4()),
    )
    user_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False,
    )
    first_name: Mapped[str | None] = mapped_column(String(100), nullable=True)
    last_name: Mapped[str | None] = mapped_column(String(100), nullable=True)
    birth_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    gender: Mapped[str | None] = mapped_column(String(20), nullable=True)
    interests: Mapped[list] = mapped_column(JSON, default=list)
    city: Mapped[str | None] = mapped_column(String(100), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=_now)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=_now, onupdate=_now)


def generate_password() -> str:
    """Генерировать случайный пароль."""
    return secrets.token_urlsafe(24)


def hash_password(password: str) -> str:
    """Хешировать пароль с помощью SHA-256."""
    return hashlib.sha256(password.encode()).hexdigest()


def load_csv_from_file(filepath: str) -> str:
    """Загрузить CSV из локального файла."""
    # Читаем файл как бинарные данные
    with open(filepath, "rb") as f:
        data = f.read()

    # Пытаемся декодировать как UTF-8 с потерями (replace невалидных байтов)
    try:
        text = data.decode("utf-8")
        return text
    except UnicodeDecodeError:
        print("Внимание: обнаружены невалидные UTF-8 байты, используется декодирование с потерями")
        text = data.decode("utf-8", errors="replace")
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

                # Сначала обрабатываем новых пользователей
                for rec in batch:
                    stmt = select(User).where(User.email == rec["email"])
                    existing = (await session.execute(stmt)).scalars().first()

                    if not existing:
                        # Создаем нового пользователя
                        user = User(
                            email=rec["email"],
                            hashed_password=rec["hashed_password"],
                            is_active=True,
                        )
                        users.append(user)

                # Добавляем новых пользователей через ORM + flush
                user_ids = {}
                if users:
                    session.add_all(users)
                    await session.flush()

                    # После flush у всех пользователей есть id
                    for user in users:
                        user_ids[user.email] = user.id

                # Создаем профили для всех записей
                profile_data = []
                for rec in batch:
                    stmt = select(User).where(User.email == rec["email"])
                    existing = (await session.execute(stmt)).scalars().first()

                    if existing:
                        prof_stmt = select(Profile).where(Profile.user_id == existing.id)
                        prof = (await session.execute(prof_stmt)).scalars().first()
                        if prof is not None:
                            # Профиль уже существует — дубликат, пропускаем
                            stats["duplicate"] += 1
                            continue
                        # Профиль еще не создан — создаем
                        profile_data.append(
                            {
                                "user_id": existing.id,
                                "first_name": rec["first_name"],
                                "last_name": rec["last_name"],
                                "birth_date": rec["birth_date"],
                                "city": rec["city"],
                            }
                        )
                    else:
                        # Новый пользователь — создаем профиль
                        user_id = user_ids.get(rec["email"])
                        profile_data.append(
                            {
                                "user_id": user_id,
                                "first_name": rec["first_name"],
                                "last_name": rec["last_name"],
                                "birth_date": rec["birth_date"],
                                "city": rec["city"],
                            }
                        )

                if profile_data:
                    profiles_objs = [Profile(**pd) for pd in profile_data]
                    session.add_all(profiles_objs)
                    await session.flush()
                    stats["success"] += len(profiles_objs)

                print(
                    f"Батч {batch_num}: "
                    f"вставлено {len(profiles_objs)} профилей, "
                    f"всего: {stats['success']}, "
                    f"дубликаты: {stats['duplicate']}"
                )
            except Exception as e:
                print(f"Ошибка в батче {batch_num}: {e}", file=sys.stderr)
                await session.rollback()
                stats["error"] += 1

        # Фиксируем все изменения
        await session.commit()

    return stats


async def main() -> None:
    """Главная функция."""
    # Подключение к БД
    database_url = os.getenv("DATABASE_URL")
    if not database_url:
        print("ОШИБКА: DATABASE_URL не установлен в окружении.")
        print("Установите переменную окружения: export DATABASE_URL=postgresql+asyncpg://localhost/social")
        raise SystemExit(1)
    print(f"Подключение к БД: {database_url}")

    engine = create_async_engine(database_url, echo=False)

    # Загрузка CSV
    csv_path = os.path.join(os.path.dirname(__file__), CSV_FILE)
    print(f"Загрузка CSV: {csv_path}")
    try:
        csv_text = load_csv_from_file(csv_path)
        print(f"Загружено: {len(csv_text)} байт")
    except FileNotFoundError:
        print(f"ОШИБКА: Файл {csv_path} не найден.")
        print("Скопируйте CSV-файл в директорию scripts/")
        sys.exit(1)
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
