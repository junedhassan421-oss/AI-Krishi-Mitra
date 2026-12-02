from typing import List, Optional
from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: str
    service: str
    version: str
    model_loaded: bool
    model_status: str
    supported_classes_count: int = 0
    confidence_threshold: float
    timestamp: str


class TopPrediction(BaseModel):
    class_code: str
    display_name: str
    confidence: float


class PredictionResponse(BaseModel):
    model_name: str
    crop: str
    predicted_class_code: str
    predicted_disease: str
    confidence: float
    confidence_percent: float
    is_healthy: bool
    is_uncertain: bool
    uncertainty_reason: Optional[str] = None
    confidence_threshold: float
    top_predictions: List[TopPrediction]


class ModelInfoResponse(BaseModel):
    model_loaded: bool
    model_name: str
    model_path: str
    labels_path: str
    image_size: int
    preprocessing: str
    confidence_threshold: float
    classes: List[str]
