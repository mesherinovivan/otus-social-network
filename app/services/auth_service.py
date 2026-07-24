from datetime import UTC, datetime, timedelta
from uuid import uuid4

from jose import jwt
from passlib.context import CryptContext

from app.config import settings
from app.entries import ProfileRow, UserRow
from app.exceptions import DuplicateEmailError, InvalidCredentialsError, UserBlockedError
from app.repositories.profile_repo import ProfileRepository
from app.repositories.user_repo import UserRepository
from app.schemas.profile import ProfileCreate

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class AuthService:
    def __init__(self, user_repo: UserRepository, profile_repo: ProfileRepository) -> None:
        self.user_repo: UserRepository = user_repo
        self.profile_repo: ProfileRepository = profile_repo

    def hash_password(self, password: str) -> str:
        return pwd_context.hash(password)

    def verify_password(self, plain_password: str, hashed_password: str) -> bool:
        return pwd_context.verify(plain_password, hashed_password)

    async def register(self, email: str, password: str, profile_data: ProfileCreate) -> tuple[UserRow, ProfileRow]:
        if not await self.user_repo.check_email_unique(email):
            raise DuplicateEmailError("Email уже занят")
        now = datetime.now(UTC).replace(tzinfo=None)
        user = await self.user_repo.create(
            {
                "id": str(uuid4()),
                "email": email,
                "hashed_password": self.hash_password(password),
                "is_active": True,
                "created_at": now,
                "updated_at": now,
            }
        )
        profile = await self.profile_repo.create(
            user_id=user.id,
            first_name=profile_data.first_name,
            last_name=profile_data.last_name,
            birth_date=profile_data.birth_date,
            gender=profile_data.gender,
            interests=profile_data.interests or [],
            city=profile_data.city,
        )
        return user, profile

    async def login(self, email: str, password: str) -> tuple[str, str]:
        user = await self.user_repo.get_by_email(email)
        if not user or not self.verify_password(password, user.hashed_password):
            raise InvalidCredentialsError("Неверный email или пароль")
        if not user.is_active:
            raise UserBlockedError("Пользователь заблокирован")
        access_token = self._create_access_token(user.id)
        refresh_token = self._create_refresh_token(user.id)
        return access_token, refresh_token

    def _create_access_token(self, user_id: str) -> str:
        expire = datetime.now(UTC) + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
        payload = {
            "sub": user_id,
            "type": "access",
            "exp": expire,
            "iat": datetime.now(UTC),
            "jti": str(uuid4()),
        }
        return jwt.encode(payload, settings.JWT_SECRET_KEY, algorithm=settings.JWT_ALGORITHM)

    def _create_refresh_token(self, user_id: str) -> str:
        expire = datetime.now(UTC) + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
        payload = {
            "sub": user_id,
            "type": "refresh",
            "exp": expire,
            "iat": datetime.now(UTC),
            "jti": str(uuid4()),
        }
        return jwt.encode(payload, settings.JWT_SECRET_KEY, algorithm=settings.JWT_ALGORITHM)
