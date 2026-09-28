from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.database import create_tables
from app.api.routes import router as api_router
from app.api.health import router as health_router
from app.api.metrics import router as metrics_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: create tables and seed data
    await create_tables()
    try:
        from app.services.seed import seed_database
        await seed_database()
    except Exception as e:
        print(f"Seed warning: {e}")
    yield
    # Shutdown: nothing to clean up


app = FastAPI(
    title="Portfolio API",
    description="FastAPI backend for the Full-Stack AI & DevOps portfolio",
    version="1.0.0",
    lifespan=lifespan,
)

# ── CORS ───────────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routers ────────────────────────────────────────────────────────────────────
app.include_router(api_router)
app.include_router(health_router)
app.include_router(metrics_router)
