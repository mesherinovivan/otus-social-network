from fastapi import APIRouter, Depends, HTTPException, Path, status

from app.dependencies import get_current_user, get_service
from app.entries import UserRow
from app.exceptions import ProfileNotFoundError
from app.repositories.profile_repo import ProfileRepository
from app.schemas.profile import ProfileRead
from app.services.profile_service import ProfileService

router = APIRouter()


@router.get("/get/{id}", response_model=ProfileRead)
async def get_profile(
    id: str = Path(..., description="User ID"),
    current_user: UserRow = Depends(get_current_user),
    service: ProfileService = Depends(get_service(ProfileService, profile_repo=ProfileRepository)),
):
    try:
        profile = await service.get_profile_by_user_id(id)
        return ProfileRead(
            id=profile.id,
            first_name=profile.first_name,
            last_name=profile.last_name,
            birth_date=profile.birth_date,
            gender=profile.gender or "",
            interests=profile.interests or [],
            city=profile.city,
        )
    except ProfileNotFoundError:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Профиль не найден",
        )
