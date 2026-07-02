from __future__ import annotations

import warnings

from pydantic import ConfigDict
from pydantic_settings import BaseSettings

# Suppress PyJWT insecure key warnings (we use the default 32-char key for dev)
warnings.filterwarnings("ignore", category=UserWarning, module="jwt")


class AppSettings(BaseSettings):
    database_url: str = "postgresql://postgres:postgres@localhost:5432/social"
    jwt_secret: str = "social-network-jwt-secret-key-must-be-at-least-32-characters"
    jwt_algorithm: str = "HS256"
    jwt_expiration_seconds: int = 3600

    model_config = ConfigDict(env_file=".env", env_file_encoding="utf-8")


settings = AppSettings()
