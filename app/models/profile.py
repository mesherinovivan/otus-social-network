"""SQLAlchemy model and DDL for the profile table."""

from __future__ import annotations

from datetime import date, datetime

from sqlalchemy import Date, DateTime, String, Text, func
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

PROFILE_TABLE_DDL = """ \
                    CREATE TABLE IF NOT EXISTS profile
                    (
                        id
                        SERIAL
                        PRIMARY
                        KEY,
                        email
                        VARCHAR
                    (
                        255
                    ) UNIQUE NOT NULL,
                        password_hash TEXT NOT NULL,
                        first_name VARCHAR
                    (
                        100
                    ) NOT NULL,
                        last_name VARCHAR
                    (
                        100
                    ) NOT NULL,
                        birth_date DATE NOT NULL,
                        gender VARCHAR
                    (
                        10
                    ) NOT NULL,
                        interests TEXT NOT NULL,
                        city VARCHAR
                    (
                        100
                    ) NOT NULL,
                        created_at TIMESTAMP NOT NULL DEFAULT NOW
                    (
                    )
                        ); \
                    """


class Base(DeclarativeBase):
    pass


class Profile(Base):
    __tablename__ = "profile"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)
    password_hash: Mapped[str] = mapped_column(Text, nullable=False)
    first_name: Mapped[str] = mapped_column(String(100), nullable=False)
    last_name: Mapped[str] = mapped_column(String(100), nullable=False)
    birth_date: Mapped[date] = mapped_column(Date, nullable=False)
    gender: Mapped[str] = mapped_column(String(10), nullable=False)
    interests: Mapped[str] = mapped_column(Text, nullable=False)
    city: Mapped[str] = mapped_column(String(100), nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
