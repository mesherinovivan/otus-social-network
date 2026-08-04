from fastapi import APIRouter, Depends, HTTPException, status

from app.database import get_read_session
from app.dependencies import get_service
from app.exceptions import DuplicateEmailError, InvalidCredentialsError, UserBlockedError
from app.repositories.profile_repo import ProfileRepository
from app.repositories.user_repo import UserRepository
from app.schemas.auth import LoginRequest, RegisterRequest, TokenResponse
from app.services.auth_service import AuthService

router = APIRouter()
login_router = APIRouter()


@router.post("/register", response_model=dict, status_code=status.HTTP_201_CREATED)
async def register(
    data: RegisterRequest,
    service: AuthService = Depends(get_service(AuthService, user_repo=UserRepository, profile_repo=ProfileRepository)),
):
    try:
        user, profile = await service.register(data.email, data.password, data.profile)
        bd = profile.birth_date
        if isinstance(bd, str):
            bd_str: str = bd
        elif bd is not None:
            bd_str = bd.isoformat()
        else:
            bd_str = None
        return {
            "id": user.id,
            "email": user.email,
            "profile": {
                "id": profile.id,
                "first_name": profile.first_name,
                "last_name": profile.last_name,
                "birth_date": bd_str,
                "gender": profile.gender,
                "interests": profile.interests or [],
                "city": profile.city,
            },
        }
    except DuplicateEmailError as e:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=str(e))
    except InvalidCredentialsError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))


@login_router.post("", response_model=TokenResponse)
async def login(
    data: LoginRequest,
    service: AuthService = Depends(
        get_service(
            AuthService,
            session_dependency=get_read_session,
            user_repo=UserRepository,
            profile_repo=ProfileRepository,
        )
    ),
):
    try:
        access_token, refresh_token = await service.login(data.email, data.password)
        return TokenResponse(access_token=access_token, refresh_token=refresh_token)
    except (InvalidCredentialsError, UserBlockedError) as e:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail=str(e))
