from typing import Annotated

from fastapi import APIRouter, Depends, Query, status

from app.database import get_read_session
from app.dependencies import get_current_user, get_service
from app.models.domain import User as DomainUser
from app.repositories.profile_repo import ProfileRepository
from app.schemas.user import ProfileSearchItem, SearchRequest
from app.services.profile_service import ProfileService

router = APIRouter()


@router.get("/search", response_model=list[ProfileSearchItem], status_code=status.HTTP_200_OK)
async def search_users(
    request: Annotated[SearchRequest, Query()],
    current_user: DomainUser = Depends(get_current_user),
    service: ProfileService = Depends(
        get_service(ProfileService, session_dependency=get_read_session, profile_repo=ProfileRepository)
    ),
):
    profiles = await service.search_profiles(request.first_name, request.last_name)
    return profiles
