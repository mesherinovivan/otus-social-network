from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.api.v1.router import api_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifespan events for application initialization and shutdown."""
    # Startup
    yield
    # Shutdown


app = FastAPI(
    title="Social Network API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)
app.include_router(api_router)
