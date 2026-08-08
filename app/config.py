from pydantic import Field
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    DATABASE_URL: str
    DATABASE_REPLICA_1_URL: str | None = None
    DATABASE_REPLICA_2_URL: str | None = None
    DATABASE_POOL_SIZE: int = Field(default=20, ge=1)
    DATABASE_MAX_OVERFLOW: int = Field(default=30, ge=0)
    DATABASE_POOL_TIMEOUT_SECONDS: float = Field(default=30.0, gt=0)
    DATABASE_POOL_RECYCLE_SECONDS: int = Field(default=1800, ge=-1)
    DATABASE_POOL_USE_LIFO: bool = True
    JWT_SECRET_KEY: str
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7
    PASSWORD_BCRYPT_ROUNDS: int = 12
    ENVIRONMENT: str = "development"

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8", "extra": "ignore"}

    @property
    def database_replica_urls(self) -> tuple[str, ...]:
        return tuple(url for url in (self.DATABASE_REPLICA_1_URL, self.DATABASE_REPLICA_2_URL) if url is not None)


settings = Settings()  # ty: ignore[missing-argument] - pydantic_settings loads from .env
