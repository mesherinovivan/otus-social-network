"""Domain models - thin abstractions over ORM entities.

These models are independent of any ORM framework and represent
the core business domain of the application.
"""

from app.models.domain.profile import Profile
from app.models.domain.user import User

__all__ = ["Profile", "User"]
