"""Simple in-memory rate limiting middleware."""

from __future__ import annotations

import time
from collections import defaultdict
from typing import TYPE_CHECKING

from starlette.types import Receive, Scope, Send

if TYPE_CHECKING:
    from litestar._asgi.types import ASGIApp


class _RateLimitState:
    """Internal state for rate limiting."""

    def __init__(self, max_requests: int, window_seconds: int) -> None:
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self._requests: dict[str, list[float]] = defaultdict(list)

    def check_and_record(self, ip: str) -> None:
        now = time.time()
        self._requests[ip] = [t for t in self._requests[ip] if now - t < self.window_seconds]

        if len(self._requests[ip]) >= self.max_requests:
            raise Exception("Слишком много запросов. Попробуйте позже.")

        self._requests[ip].append(now)


def rate_limit_middleware(
    app: ASGIApp,
    *,
    max_requests: int = 5,
    window_seconds: int = 60,
) -> ASGIApp:
    """Create a rate limiting middleware ASGI app.

    Litestar calls middleware callables with ``app=asgi_handler`` as the
    first positional / keyword argument.

    Args:
        app: The inner ASGI application (injected by Litestar).
        max_requests: Maximum number of requests per window.
        window_seconds: Time window in seconds.

    Returns:
        An ASGI middleware callable.
    """
    state = _RateLimitState(max_requests=max_requests, window_seconds=window_seconds)

    async def _rate_limiter(scope: Scope, receive: Receive, send: Send) -> None:
        client = scope.get("client")
        ip = client.host if client else "unknown"

        try:
            state.check_and_record(ip)
        except Exception:
            from litestar import Response
            from litestar.status_codes import HTTP_429_TOO_MANY_REQUESTS

            response = Response(
                content={"detail": "Слишком много запросов. Попробуйте позже."},
                status_code=HTTP_429_TOO_MANY_REQUESTS,
            )
            await response(scope, receive, send)
            return

        await app(scope, receive, send)

    return _rate_limiter  # type: ignore[return-value]
