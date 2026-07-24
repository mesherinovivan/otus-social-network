from fastapi import APIRouter

from app.api.v1 import auth, profiles, search

api_router = APIRouter()

# /login — логин
api_router.include_router(auth.login_router, prefix="/login", tags=["Auth"])

# /user/register — регистрация
api_router.include_router(auth.router, prefix="/user", tags=["Users"])

# /user/get/{id} — получение профиля
api_router.include_router(profiles.router, prefix="/user", tags=["Users"])

# /user/search — поиск анкет
api_router.include_router(search.router, prefix="/user", tags=["Users"])
