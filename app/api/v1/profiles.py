from fastapi import APIRouter, Depends, HTTPException, Path, status

from app.database import get_read_session
from app.dependencies import get_current_user, get_service
from app.exceptions import ProfileNotFoundError
from app.models.domain import User as DomainUser
from app.repositories.profile_repo import ProfileRepository
from app.schemas.profile import ProfileRead
from app.services.profile_service import ProfileService

router = APIRouter()


@router.get("/get/{id}", response_model=ProfileRead)
async def get_profile(
    id: str = Path(..., description="User ID"),
    current_user: DomainUser = Depends(get_current_user),
    service: ProfileService = Depends(
        get_service(ProfileService, session_dependency=get_read_session, profile_repo=ProfileRepository)
    ),
):
    try:
        profile = await service.get_profile_by_user_id(id)
        return profile
    except ProfileNotFoundError:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Профиль не найден",
        )
