from fastapi import APIRouter, Depends, HTTPException, Path, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_async_session
from app.dependencies import get_current_user
from app.models.row_types import UserRow
from app.repositories.profile_repo import ProfileRepository
from app.schemas.profile import ProfileRead
from app.services.profile_service import ProfileService

router = APIRouter()


def get_profile_service(db: AsyncSession = Depends(get_async_session)) -> ProfileService:
    return ProfileService(
        profile_repo=ProfileRepository(db),
    )


@router.get("/{id}", response_model=ProfileRead)
async def get_profile(
    id: str = Path(..., description="User ID"),
    current_user: UserRow = Depends(get_current_user),
    service: ProfileService = Depends(get_profile_service),
):
    try:
        profile = await service.get_profile_by_user_id(id)
        return ProfileRead(
            id=profile["id"],
            first_name=profile["first_name"],
            last_name=profile["last_name"],
            birth_date=profile["birth_date"],
            gender=profile["gender"] or "",
            interests=profile["interests"] or [],
            city=profile["city"],
        )
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Профиль не найден",
        )
