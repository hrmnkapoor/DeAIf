"""
DeAIf Backend — Application Entrypoint

Phase 0 note:
This file only wires up the FastAPI app, CORS, and a basic health-check
route so we can confirm the server runs. Feature routers (auth,
transcripts, sign-stream, etc.) will be added and included here in
later phases — see the commented-out include_router() calls below for
where that will happen.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings

app = FastAPI(
    title="DeAIf API",
    description="Backend API for the AI Based Deaf Interpretation System",
    version="0.1.0",
)

# Allow the frontend (running on a different port/origin during dev)
# to call this API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health", tags=["System"])
def health_check():
    """Simple endpoint to confirm the API is running (used by deployment
    platforms and by us during development to sanity-check the server)."""
    return {"status": "ok", "service": "deaif-backend", "environment": settings.environment}


# --------------------------------------------------------------------
# Feature routers will be registered here in later phases, e.g.:
#
# from app.api import transcripts, admin
# from app.websocket import sign_stream
#
# app.include_router(transcripts.router, prefix="/api/transcripts", tags=["Transcripts"])
# app.include_router(admin.router, prefix="/api/admin", tags=["Admin"])
# app.include_router(sign_stream.router)
# --------------------------------------------------------------------
