from contextlib import asynccontextmanager
from datetime import datetime, timezone

from fastapi import FastAPI, File, HTTPException, UploadFile, status

from app.config import settings
from app.predictor import predictor
from app.preprocessing import preprocess_leaf_image
from app.schemas import HealthResponse, ModelInfoResponse, PredictionResponse


@asynccontextmanager
async def lifespan(_: FastAPI):
    predictor.load()
    yield


app = FastAPI(
    title="AI Krishi Mitra - Crop Disease Vision Service",
    description="Dedicated FastAPI microservice for MobileNetV2 CNN crop leaf disease inference.",
    version=settings.service_version,
    lifespan=lifespan,
)


@app.get("/health", response_model=HealthResponse, tags=["Health"])
def health_check() -> HealthResponse:
    return HealthResponse(
        status="UP",
        service=settings.service_name,
        version=settings.service_version,
        model_loaded=predictor.is_loaded,
        model_status=predictor.status_message,
        supported_classes_count=len(predictor.classes),
        confidence_threshold=settings.ai_confidence_threshold,
        timestamp=datetime.now(timezone.utc).isoformat(),
    )


@app.get("/model-info", response_model=ModelInfoResponse, tags=["Model"])
def model_info() -> ModelInfoResponse:
    return predictor.get_model_info()


@app.post("/predict", response_model=PredictionResponse, tags=["Prediction"])
async def predict_disease(file: UploadFile = File(...)) -> PredictionResponse:
    if not predictor.is_loaded:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=(
                "Trained MobileNetV2 model is not loaded. "
                f"Details: {predictor.status_message}"
            ),
        )

    raw_bytes = await file.read()
    image_batch = preprocess_leaf_image(
        raw_bytes=raw_bytes,
        content_type=file.content_type,
        image_size=settings.ai_image_size,
        max_file_size_mb=settings.ai_max_file_size_mb,
    )

    return predictor.predict(image_batch)
