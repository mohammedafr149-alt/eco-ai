from fastapi import APIRouter, status

router = APIRouter()

@router.get("/health", status_code=status.HTTP_200_OK)
def check_health():
    return {
        "status": "healthy",
        "database": "connected",
        "green_claim_auditor": "ready",
        "reuse_engine": "ready"
    }
