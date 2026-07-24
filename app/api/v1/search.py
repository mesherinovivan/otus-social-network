from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_async_session
from app.dependencies import get_current_user
from app.entries import UserRow
from app.repositories.profile_repo import ProfileRepository
from app.schemas.user import ProfileSearchItem, SearchRequest
from app.services.profile_service import ProfileService

router = APIRouter()


def get_profile_service(db: AsyncSession = Depends(get_async_session)) -> ProfileService:
    return ProfileService(
        profile_repo=ProfileRepository(db),
    )


@router.get("/search", response_model=list[ProfileSearchItem], status_code=status.HTTP_200_OK)
async def search_users(
    request: SearchRequest,
    current_user: UserRow = Depends(get_current_user),
    service: ProfileService = Depends(get_profile_service),
):
    try:
        profiles = await service.search_profiles(request.first_name, request.last_name)
        return [
            ProfileSearchItem(
                id=p.id,
                first_name=p.first_name,
                last_name=p.last_name,
                birth_date=p.birth_date,
                gender=p.gender,
                interests=p.interests or [],
                city=p.city,
            )
            for p in profiles
        ]
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(e),
        )
