from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    DATABASE_URL: str
    JWT_SECRET_KEY: str
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7
    PASSWORD_BCRYPT_ROUNDS: int = 12
    ALLOWED_ORIGINS: str = "http://localhost:3000,http://localhost:8000"
    ENVIRONMENT: str = "development"
    POSTGRES_USER: str = "social"
    POSTGRES_PASSWORD: str = "social_pass"
    POSTGRES_DB: str = "social"

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8"}


settings = Settings()  # ty: ignore[missing-argument] - pydantic_settings loads from .env
