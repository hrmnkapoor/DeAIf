"""
Application configuration.

Centralizes all environment-variable-based settings in one place so the
rest of the app never reads os.environ directly. This makes it easy to
see every configurable value at a glance and to swap values between
development/staging/production.
"""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # General
    environment: str = "development"

    # Backend server
    backend_host: str = "0.0.0.0"
    backend_port: int = 8000

    # CORS — comma-separated origins allowed to call this API
    allowed_origins: str = "http://localhost:5173"

    # Database (placeholder — not used until a later phase)
    database_url: str = ""

    # Auth (placeholder — not used until a later phase)
    jwt_secret_key: str = ""
    jwt_algorithm: str = "HS256"
    jwt_expire_minutes: int = 60

    # ML model (placeholder — not used until a later phase)
    model_path: str = ""

    class Config:
        env_file = ".env"
        case_sensitive = False

    @property
    def cors_origins_list(self) -> list[str]:
        """Convert the comma-separated ALLOWED_ORIGINS string into a list."""
        return [origin.strip() for origin in self.allowed_origins.split(",") if origin.strip()]


# Single shared settings instance, imported elsewhere as:
#   from app.core.config import settings
settings = Settings()
