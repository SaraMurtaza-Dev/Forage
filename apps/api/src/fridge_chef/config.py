from pathlib import Path
from typing import List
from pydantic_settings import BaseSettings, SettingsConfigDict

API_DIR = Path(__file__).resolve().parents[2]
ROOT_DIR = API_DIR.parents[1]


class Settings(BaseSettings):
    GEMINI_API_KEY: str = "your_key_here"
    CORS_ORIGINS: List[str] = ["*"]
    API_HOST: str = "0.0.0.0"
    API_PORT: int = 8000

    model_config = SettingsConfigDict(
        env_file=(ROOT_DIR / ".env", API_DIR / ".env"),
        extra="ignore",
    )


settings = Settings()
