# Социальная сеть — API

REST API социальной сети на FastAPI + SQLAlchemy + Docker.

## Возможности

- Регистрация пользователей с анкетами
- JWT-аутентификация (access + refresh токены)
- Просмотр публичных анкет пользователей

## Требования

- Python 3.12+
- Docker & Docker Compose

## Быстрый старт

```bash
# 1. Копируем .env
cp .env.example .env

# 2. Заменяем JWT_SECRET_KEY на случайную строку (минимум 32 символа)
# 3. Запускаем
docker compose up --build

# Приложение доступно на http://localhost:8000
# Документация Swagger: http://localhost:8000/docs
# ReDoc: http://localhost:8000/redoc
```

## Тесты

```bash
# Unit-тесты (с проверкой покрытия ≥80%)
uv run pytest tests/unit/

# E2E-тесты
uv run pytest tests/e2e/

# Все тесты с покрытием
uv run pytest
```

## Структура проекта

```
app/               # Основной код
├── main.py        # FastAPI app
├── models/        # SQLAlchemy модели (User, Profile)
├── schemas/       # Pydantic схемы (request/response)
├── api/           # Endpoint роуты (auth, profiles)
├── services/      # Бизнес-логика (auth, profile)
├── repositories/  # Data access (user, profile)
├── config.py      # Настройки
├── database.py    # Подключение к БД
└── dependencies.py # FastAPI зависимости (JWT)
tests/             # Тесты
├── unit/          # Unit-тесты
└── e2e/           # E2E-тесты
alembic/           # Миграции БД
```

## API Документация

- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

## Postman-коллекция

Импортируйте `postman_collection.json` в Postman для ручного тестирования API.

## Переменные окружения

| Переменная                   | По умолчанию                              | Описание                |
|------------------------------|-------------------------------------------|-------------------------|
| `DATABASE_URL`               | `postgresql+...@db:5432/social`           | URL БД                  |
| `JWT_SECRET_KEY`             | *(задается вручную)*                      | Секретный ключ JWT      |
| `ACCESS_TOKEN_EXPIRE_MINUTES`| `30`                                      | Время жизни access-токена |
| `REFRESH_TOKEN_EXPIRE_DAYS`  | `7`                                       | Время жизни refresh-токена |
| `ALLOWED_ORIGINS`            | `http://localhost:3000,http://localhost:8000` | CORS origin'ы       |
| `ENVIRONMENT`                | `development`                             | Окружение               |
