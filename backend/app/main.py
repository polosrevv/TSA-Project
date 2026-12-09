"""Entry point for the Codify API.

Run from the backend/ folder with:  fastapi dev app/main.py
Interactive docs are then at http://127.0.0.1:8000/docs
"""

import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Codify API", version="0.1.0")

# CORS: browsers block a page on one origin (the Vite dev server, localhost:5173)
# from reading responses from another origin (this API, localhost:8000) unless the
# API says that origin is allowed. Origins come from an env var so the hosted
# frontend can be added later without code changes.
allowed_origins = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class HealthResponse(BaseModel):
    """Shape of the /health response. Pydantic validates it and FastAPI
    documents it automatically at /docs."""

    status: str
    version: str


@app.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    """Lets the frontend (and us) check that the API is up."""
    return HealthResponse(status="ok", version=app.version)
