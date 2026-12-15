from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.endpoints import health, search, reuse, simulator, greenclaim, products, chat

app = FastAPI(
    title="EcoChoice AI Engine API",
    description="Backend API powering carbon-aware product recommendations, buy-or-reuse intelligence, what-if simulations, and GreenClaim audits.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router, prefix="/api/v1", tags=["Health Checks"])
app.include_router(products.router, prefix="/api/v1/product-crud", tags=["Products CRUD"])
app.include_router(search.router, prefix="/api/v1/products", tags=["Need-Based Search"])
app.include_router(reuse.router, prefix="/api/v1/circular", tags=["Buy-or-Reuse Intelligence"])
app.include_router(simulator.router, prefix="/api/v1/impact", tags=["What-If Simulator"])
app.include_router(greenclaim.router, prefix="/api/v1/audit", tags=["GreenClaim Checker"])
app.include_router(chat.router, prefix="/api/v1/chat", tags=["EcoBuddy Chat"])

@app.get("/")
def read_root():
    return {
        "app": "EcoChoice AI",
        "status": "online",
        "version": "1.0.0",
        "docs": "/docs"
    }
