"""Middleware and decorators for JWT token validation."""

from __future__ import annotations

from typing import TYPE_CHECKING

from litestar import Request, Response
from litestar.middleware.base import MiddlewareProtocol
from litestar.status_codes import HTTP_401_UNAUTHORIZED

if TYPE_CHECKING:
    from litestar._asgi.types import ASGIApp

from app.services.auth import decode_access_token


class TokenValidationMiddleware(MiddlewareProtocol):
    """Middleware to validate JWT tokens for protected routes."""

    def __init__(self, app: ASGIApp) -> None:
        self.app = app

    async def __call__(self, scope, receive, send) -> None:
        """Validate JWT token for requests to protected endpoints."""
        request = Request(scope)
        
        # Check if this is a protected route (you can customize this logic)
        if self._is_protected_route(request):
            # Get token from Authorization header
            auth_header = request.headers.get("authorization")
            if not auth_header or not auth_header.startswith("Bearer "):
                response = Response(
                    content={"detail": "Authorization header missing or invalid"},
                    status_code=HTTP_401_UNAUTHORIZED,
                )
                await response(scope, receive, send)
                return
            
            token = auth_header.split(" ")[1]
            
            # Validate token
            try:
                payload = decode_access_token(token)
                # Store user_id in request scope for later use
                scope["user_id"] = payload["user_id"]
            except Exception:
                response = Response(
                    content={"detail": "Invalid or expired token"},
                    status_code=HTTP_401_UNAUTHORIZED,
                )
                await response(scope, receive, send)
                return
        
        # Continue with the request
        await self.app(scope, receive, send)
    
    def _is_protected_route(self, request: Request) -> bool:
        """Determine if a route requires token validation."""
        # For simplicity, we'll consider all routes starting with /profile/ as protected
        # You might want to make this more sophisticated
        return request.url.path.startswith("/profile/")