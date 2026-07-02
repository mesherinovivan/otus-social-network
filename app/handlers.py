"""Custom exception handlers for the Social Network API."""

from __future__ import annotations

from litestar import Response
from litestar.datastructures import State
from litestar.status_codes import HTTP_500_INTERNAL_SERVER_ERROR