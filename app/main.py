from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.api.v1.router import api_router
from app.database import dispose_database_engines


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifespan events for application initialization and shutdown."""
    # Startup
    yield
    # Shutdown
    await dispose_database_engines()


app = FastAPI(
    title="Social Network API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)
app.include_router(api_router)
