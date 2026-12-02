import json
import logging
from pathlib import Path
from threading import Lock
from typing import List, Optional, Tuple

import numpy as np
import tensorflow as tf

from app.config import settings
from app.schemas import ModelInfoResponse, PredictionResponse, TopPrediction

logger = logging.getLogger(__name__)


def _parse_class_label(raw_label: str) -> Tuple[str, str, bool]:
    """
    Convert PlantVillage-style folder class names (e.g. 'Tomato___Early_blight'
    or 'Tomato_Bacterial_spot') into clean crop name, disease name, and healthy flag.
    """
    cleaned = raw_label.strip()
    is_healthy = "healthy" in cleaned.lower()

    if "___" in cleaned:
        crop_part, disease_part = cleaned.split("___", 1)
    elif "_" in cleaned:
        crop_part, disease_part = cleaned.split("_", 1)
    else:
        crop_part, disease_part = "Tomato", cleaned

    crop_name = crop_part.replace("_", " ").strip().title()
    disease_name = disease_part.replace("_", " ").strip().title()

    if disease_name.lower().startswith(crop_name.lower() + " "):
        disease_name = disease_name[len(crop_name) + 1 :].strip()

    if is_healthy:
        disease_name = "Healthy Leaf"

    return crop_name, disease_name, is_healthy


class CropDiseasePredictor:
    def __init__(self) -> None:
        self._lock = Lock()
        self._model: Optional[tf.keras.Model] = None
        self._classes: List[str] = []
        self._model_name: str = "tomato_mobilenetv2"
        self._preprocessing: str = "mobilenet_v2_scale_minus1_to_1"
        self._image_size: int = settings.ai_image_size
        self._load_error: Optional[str] = None

    @property
    def is_loaded(self) -> bool:
        return self._model is not None and len(self._classes) > 0

    @property
    def status_message(self) -> str:
        if self.is_loaded:
            return "ready"
        return self._load_error or "model_not_loaded"

    @property
    def classes(self) -> List[str]:
        return list(self._classes)

    def load(self) -> None:
        model_path: Path = settings.resolved_model_path()
        labels_path: Path = settings.resolved_labels_path()

        if not model_path.exists() or not labels_path.exists():
            missing = []
            if not model_path.exists():
                missing.append(str(model_path))
            if not labels_path.exists():
                missing.append(str(labels_path))
            self._load_error = (
                "model_files_missing: place trained Colab artifacts at "
                + ", ".join(missing)
            )
            logger.warning(self._load_error)
            return

        try:
            with labels_path.open("r", encoding="utf-8") as fh:
                labels_payload = json.load(fh)

            if isinstance(labels_payload, dict) and "classes" in labels_payload:
                classes = [str(c) for c in labels_payload["classes"]]
                self._model_name = str(
                    labels_payload.get("model_name", "tomato_mobilenetv2")
                )
                self._preprocessing = str(
                    labels_payload.get(
                        "preprocessing", "mobilenet_v2_scale_minus1_to_1"
                    )
                )
                img_size = labels_payload.get("img_size")
                if isinstance(img_size, list) and len(img_size) == 2:
                    self._image_size = int(img_size[0])
            elif isinstance(labels_payload, dict):
                classes = [
                    str(labels_payload[k])
                    for k in sorted(labels_payload.keys(), key=lambda x: int(x))
                ]
            elif isinstance(labels_payload, list):
                classes = [str(c) for c in labels_payload]
            else:
                raise ValueError("Unsupported class_labels.json structure.")

            if not classes:
                raise ValueError("class_labels.json contains an empty class list.")

            # compile=False lowers RAM footprint and skips optimizer state loading
            loaded_model = tf.keras.models.load_model(
                str(model_path),
                compile=False,
            )

            output_classes = int(loaded_model.output_shape[-1])
            if output_classes != len(classes):
                raise ValueError(
                    f"Mismatch between model output classes ({output_classes}) "
                    f"and class_labels.json count ({len(classes)})."
                )

            with self._lock:
                self._model = loaded_model
                self._classes = classes
                self._load_error = None

            logger.info(
                "Loaded MobileNetV2 model '%s' with %d classes from %s",
                self._model_name,
                len(self._classes),
                model_path,
            )
        except Exception as exc:
            self._model = None
            self._classes = []
            self._load_error = f"model_load_failed: {exc}"
            logger.exception("Failed to load CNN model or class labels")

    def predict(self, image_batch: np.ndarray) -> PredictionResponse:
        if not self.is_loaded or self._model is None:
            raise RuntimeError(self.status_message)

        with self._lock:
            probabilities = self._model.predict(image_batch, verbose=0)[0]

        probs = np.asarray(probabilities, dtype=np.float64)
        # Normalize defensively if logits are returned, though final layer uses softmax
        prob_sum = float(np.sum(probs))
        if not np.isclose(prob_sum, 1.0, atol=1e-3) or np.any(probs < 0):
            exp = np.exp(probs - np.max(probs))
            probs = exp / np.sum(exp)

        top_k = min(settings.ai_top_k, len(self._classes))
        sorted_indices = np.argsort(probs)[::-1][:top_k]

        best_idx = int(sorted_indices[0])
        best_class_code = self._classes[best_idx]
        best_confidence = float(probs[best_idx])
        crop_name, disease_name, is_healthy = _parse_class_label(best_class_code)

        threshold = settings.ai_confidence_threshold
        is_uncertain = best_confidence < threshold
        uncertainty_reason: Optional[str] = None
        if is_uncertain:
            uncertainty_reason = (
                f"Prediction confidence ({best_confidence * 100:.1f}%) is below the "
                f"{threshold * 100:.0f}% safety threshold. Please capture a clearer, "
                "well-lit close-up of a single tomato leaf or consult a local agricultural expert (KVK)."
            )

        top_predictions: List[TopPrediction] = []
        for idx in sorted_indices:
            idx_int = int(idx)
            code = self._classes[idx_int]
            _, parsed_disease, _ = _parse_class_label(code)
            top_predictions.append(
                TopPrediction(
                    class_code=code,
                    display_name=parsed_disease,
                    confidence=round(float(probs[idx_int]), 4),
                )
            )

        return PredictionResponse(
            model_name=self._model_name,
            crop=crop_name,
            predicted_class_code=best_class_code,
            predicted_disease=disease_name,
            confidence=round(best_confidence, 4),
            confidence_percent=round(best_confidence * 100, 2),
            is_healthy=is_healthy,
            is_uncertain=is_uncertain,
            uncertainty_reason=uncertainty_reason,
            confidence_threshold=threshold,
            top_predictions=top_predictions,
        )

    def get_model_info(self) -> ModelInfoResponse:
        return ModelInfoResponse(
            model_loaded=self.is_loaded,
            model_name=self._model_name,
            model_path=str(settings.resolved_model_path()),
            labels_path=str(settings.resolved_labels_path()),
            image_size=self._image_size,
            preprocessing=self._preprocessing,
            confidence_threshold=settings.ai_confidence_threshold,
            classes=self.classes,
        )


predictor = CropDiseasePredictor()
