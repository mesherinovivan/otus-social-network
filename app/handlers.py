"""Custom exception handlers for the Social Network API."""

from __future__ import annotations

from asyncpg import UniqueViolationError
from litestar import Response
from litestar.datastructures import State
from litestar.status_codes import HTTP_409_CONFLICT, HTTP_500_INTERNAL_SERVER_ERROR


def unique_violation_handler(
    state: State,
    exc: UniqueViolationError,
) -> Response:
    """Handle unique constraint violations (e.g., duplicate email)."""
    return Response(
        content={"detail": "Указанный email уже зарегистрирован"},
        status_code=HTTP_409_CONFLICT,
    )


def generic_error_handler(
    state: State,
    exc: Exception,
) -> Response:
    """Handle unexpected errors."""
    return Response(
        content={"detail": f"Внутренняя ошибка сервера {exc}"},
        status_code=HTTP_500_INTERNAL_SERVER_ERROR,
    )
