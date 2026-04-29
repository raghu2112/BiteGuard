from pathlib import Path
from typing import Optional
from pydantic_settings import BaseSettings

# ✅ DEFINE FIRST
_PROJECT_ROOT = Path(__file__).resolve().parent.parent.parent
_ENV_FILE = _PROJECT_ROOT / ".env"

class Settings(BaseSettings):
    PROJECT_NAME: str = "BiteGuard"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"

    FIREBASE_PROJECT_ID: Optional[str] = None
    GOOGLE_APPLICATION_CREDENTIALS: Optional[str] = None
    GOOGLE_MAPS_API_KEY: Optional[str] = None

    ENV: Optional[str] = "development"
    LOG_LEVEL: Optional[str] = "info"

    PORT: int = 8080

    class Config:
        env_file = str(_ENV_FILE)   # ✅ convert to string (important on Windows)
        extra = "ignore"

# ✅ AFTER class
settings = Settings()