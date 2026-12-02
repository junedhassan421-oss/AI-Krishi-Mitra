from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parent.parent


class Settings(BaseSettings):
    service_name: str = "ai-krishi-mitra-vision"
    service_version: str = "0.2.0"
    ai_service_host: str = "0.0.0.0"
    ai_service_port: int = 8000
    ai_confidence_threshold: float = 0.65
    ai_model_path: str = "models/tomato_mobilenetv2.keras"
    ai_class_labels_path: str = "models/class_labels.json"
    ai_image_size: int = 224
    ai_max_file_size_mb: int = 10
    ai_top_k: int = 3

    model_config = SettingsConfigDict(
        env_file=str(BASE_DIR.parent / ".env"),
        env_file_encoding="utf-8",
        extra="ignore",
    )

    def resolved_model_path(self) -> Path:
        path = Path(self.ai_model_path)
        return path if path.is_absolute() else (BASE_DIR / path)

    def resolved_labels_path(self) -> Path:
        path = Path(self.ai_class_labels_path)
        return path if path.is_absolute() else (BASE_DIR / path)


settings = Settings()
