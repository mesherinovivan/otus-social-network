"""Модуль логирования проекта social.

Использует JSON-формат через python-json-logger.
Уровень логирования зависит от ENVIRONMENT:
  - development → DEBUG
  - production → INFO
"""

from __future__ import annotations

import logging
import sys

from pythonjsonlogger import jsonlogger

from app.config import settings

# Определяем уровень логирования в зависимости от окружения
_level: int = logging.DEBUG if settings.ENVIRONMENT == "development" else logging.INFO

_formatter = jsonlogger.JsonFormatter()
_handler = logging.StreamHandler(sys.stdout)
_handler.setFormatter(_formatter)

logger: logging.Logger = logging.getLogger("social")
logger.setLevel(_level)
logger.addHandler(_handler)
