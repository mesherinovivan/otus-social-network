# Социальная сеть — API

REST API социальной сети на FastAPI + SQLAlchemy + PostgreSQL streaming replication.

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

При запуске создаются primary `db` и две read-only реплики:
`db-replica-1` и `db-replica-2`. Идемпотентный сервис `db-replication-init`
настраивает replication role и два физических слота даже для существующего
primary volume.

Проверить streaming replication:

    docker compose exec db psql -U social -d social -c \
      "SELECT application_name, state, sync_state FROM pg_stat_replication;"
    docker compose exec db-replica-1 psql -U social -d social -c \
      "SELECT pg_is_in_recovery();"
    docker compose exec db-replica-2 psql -U social -d social -c \
      "SELECT pg_is_in_recovery();"

Приложение маршрутизирует транзакции следующим образом:

| Операция | База данных |
|----------|-------------|
| Регистрация и остальные write-транзакции | primary `db` |
| Login, получение профиля и поиск | реплики round-robin |

Read-сессии дополнительно выполняют `SET TRANSACTION READ ONLY`. Репликация
асинхронная, поэтому сразу после записи возможна кратковременная задержка чтения.

Каждый database engine использует настраиваемый SQLAlchemy QueuePool. Значения
по умолчанию позволяют держать 20 постоянных и до 30 дополнительных соединений
на каждый узел. Лимиты применяются отдельно для каждого процесса приложения и
каждой БД, поэтому при масштабировании число процессов нужно учитывать в
`max_connections` PostgreSQL.

## Тесты

```bash
# Unit-тесты (с проверкой покрытия ≥80%)
uv run pytest tests/unit/

# E2E-тесты
uv run pytest tests/e2e/

# Все тесты с покрытием
uv run pytest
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
| `DATABASE_REPLICA_1_URL`     | `postgresql+...@db-replica-1:5432/social` | URL первой read-реплики |
| `DATABASE_REPLICA_2_URL`     | `postgresql+...@db-replica-2:5432/social` | URL второй read-реплики |
| `DATABASE_POOL_SIZE`         | `20`                                      | Постоянные соединения на engine |
| `DATABASE_MAX_OVERFLOW`      | `30`                                      | Дополнительные соединения на engine |
| `DATABASE_POOL_TIMEOUT_SECONDS` | `30`                                   | Ожидание свободного соединения |
| `DATABASE_POOL_RECYCLE_SECONDS` | `1800`                                 | Переоткрытие старых соединений |
| `DATABASE_POOL_USE_LIFO`     | `true`                                    | LIFO-выдача соединений |
| `POSTGRES_REPLICATION_USER`  | `replicator`                              | Пользователь репликации |
| `POSTGRES_REPLICATION_PASSWORD` | `replicator_pass`                      | Пароль репликации       |
| `JWT_SECRET_KEY`             | *(задается вручную)*                      | Секретный ключ JWT      |
| `ACCESS_TOKEN_EXPIRE_MINUTES`| `30`                                      | Время жизни access-токена |
| `REFRESH_TOKEN_EXPIRE_DAYS`  | `7`                                       | Время жизни refresh-токена |
| `ENVIRONMENT`                | `development`                             | Окружение               |
