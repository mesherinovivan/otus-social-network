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
from datetime import date
from typing import Any

from sqlalchemy import Date, ForeignKey, Integer, String, insert, select, text
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

CSV_FILE = "people.v2.csv"
BATCH_SIZE = 1000
EXAMPLE_DOMAIN = "example.com"


class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        autoincrement=True,
        server_default=text("nextval(pg_get_serial_sequence('users', 'id'))"),
    )
    email: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    is_active: Mapped[bool] = mapped_column(default=True, nullable=False)


class Profile(Base):
    __tablename__ = "profiles"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    first_name: Mapped[str] = mapped_column(String(100), nullable=True)
    last_name: Mapped[str] = mapped_column(String(100), nullable=True)
    birth_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    city: Mapped[str | None] = mapped_column(String(100), nullable=True)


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
                profiles = []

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

                # Добавляем новых пользователей через bulk insert
                user_ids = {}
                if users:
                    user_data = [
                        {"email": u.email, "hashed_password": u.hashed_password, "is_active": u.is_active}
                        for u in users
                    ]
                    # Используем INSERT с RETURNING для получения id
                    result = await session.execute(insert(User).returning(User.id), user_data)

                    # Создаем мапу email -> id
                    for i, row in enumerate(result):
                        user_ids[users[i].email] = row

                # Создаем профили для всех записей
                profile_data = []
                for rec in batch:
                    stmt = select(User).where(User.email == rec["email"])
                    existing = (await session.execute(stmt)).scalars().first()

                    if existing:
                        prof_stmt = select(Profile).where(Profile.user_id == existing.id)
                        prof = (await session.execute(prof_stmt)).scalars().first()
                        if prof is None:
                            # Профиль еще не создан - создаем
                            profile_data.append(
                                {
                                    "user_id": existing.id,
                                    "first_name": rec["first_name"],
                                    "last_name": rec["last_name"],
                                    "birth_date": rec["birth_date"],
                                    "city": rec["city"],
                                }
                            )
                            stats["duplicate"] += 1
                        else:
                            stats["duplicate"] += 1
                            continue
                    else:
                        # Новый пользователь - создаем профиль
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
                    await session.execute(insert(Profile), profile_data)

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
    database_url = os.getenv("DATABASE_URL")
    if not database_url:
        print("ОШИБКА: DATABASE_URL не установлен в окружении.")
        print("Установите переменную окружения: export DATABASE_URL=postgresql+asyncpg://localhost/social")
        sys.exit(1)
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
