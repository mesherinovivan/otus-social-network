# Social Network API

Web API для социальной сети — регистрация, авторизация (JWT), просмотр анкет пользователей.

## Стек

- **Framework:** [Litestar](https://litestar.dev/) (Python ASGI)
- **Database:** PostgreSQL 16 + [asyncpg](https://github.com/MagicStack/asyncpg) (чистый SQL, без ORM)
- **ORM (только модели):** SQLAlchemy 2.0
- **Password:** bcrypt через passlib
- **Auth:** JWT (PyJWT)
- **Config:** Pydantic Settings
- **Container:** Docker + Docker Compose

## Требования

- Python ≥ 3.12
- PostgreSQL ≥ 16
- [uv](https://docs.astral.sh/uv/) — менеджер пакетов

## Быстрый старт

### 1. Docker (рекомендуется)

```bash
docker compose up
```

API доступно на `http://localhost:8000`, Swagger UI — `http://localhost:8000/schema/swagger`.

### 2. Локальный запуск

```bash
# Скопируйте файл окружения
cp .env.example .env
# Отредактируйте .env при необходимости

# Установите зависимости
uv sync

# Запустите PostgreSQL (или укажите DATABASE_URL в .env)

# Запустите API
uv run litestar run
```

### Переменные окружения

| Переменная | Описание | По умолчанию |
|---|---|---|
| `DATABASE_URL` | DSN PostgreSQL | `postgresql+asyncpg://postgres:postgres@localhost:5432/social` |
| `JWT_SECRET` | Секрет для подписи JWT | `change-me-in-production` |
| `JWT_ALGORITHM` | Алгоритм JWT | `HS256` |
| `JWT_EXPIRATION_SECONDS` | Срок действия токена | `3600` |

## API Endpoints

### POST `/user/register`

Регистрация нового пользователя.

**Request body:**
```json
{
  "email": "user@example.com",
  "password": "secret123",
  "first_name": "Ivan",
  "last_name": "Petrov",
  "birth_date": "1990-01-15",
  "gender": "male",
  "interests": "programming, music, books",
  "city": "Moscow"
}
```

**Response 201:**
```json
{ "id": 1, "email": "user@example.com" }
```

**Response 409** (дублирующий email):
```json
{ "detail": "Email already registered" }
```

### POST `/login`

Авторизация и получение JWT токена.

**Request body:**
```json
{
  "email": "user@example.com",
  "password": "secret123"
}
```

**Response 200:**
```json
{
  "access_token": "eyJ...",
  "token_type": "bearer"
}
```

**Response 401** (неверный пароль/email):
```json
{ "detail": "Invalid credentials" }
```

### GET `/user/get/{profile_id}`

Получение анкеты пользователя по ID.

**Response 200:**
```json
{
  "id": 1,
  "email": "user@example.com",
  "first_name": "Ivan",
  "last_name": "Petrov",
  "birth_date": "1990-01-15",
  "gender": "male",
  "interests": "programming, music, books",
  "city": "Moscow",
  "created_at": "2026-07-03T10:00:00"
}
```

## Структура проекта

```
app/
├── main.py           # Точка входа, Litestar app, lifespan
├── config.py         # Pydantic Settings (DB, JWT)
├── database.py       # asyncpg pool, init/close
├── models/
│   └── user.py       # SQLAlchemy модель + Pydantic схемы
├── routes/
│   ├── auth.py       # POST /user/register, POST /login
│   └── profiles.py   # GET /user/get/{id}
├── services/
│   └── auth.py       # JWT, register, authenticate, get_profile
└── security/
    └── password.py   # bcrypt hash/verify
tests/
├── conftest.py
├── unit/             # Unit-тесты (mock БД)
│   ├── test_password.py
│   ├── test_auth_service.py
│   └── test_database.py
└── e2e/              # E2E-тесты (реальная БД)
postman/
└── social-network.postman_collection.json
```

## Тестирование

```bash
# Unit-тесты
uv run pytest tests/unit/ -v

# С покрытием
uv run pytest tests/unit/ --cov=app --cov-report=term-missing

# Линтеры
uv run ruff check app/ tests/
uv run ruff format --check app/ tests/
```

## Безопасность

- **Пароли:** bcrypt-хеширование через passlib с уникальной солью
- **JWT:** подписанные токены с истекающим сроком
- **SQL-инъекции:** все запросы параметризованы через asyncpg (`$1`, `$2`)
- **Важно:** измените `JWT_SECRET` в production!

## Postman

Импортируйте `postman/social-network.postman_collection.json` в Postman для ручного тестирования API.
