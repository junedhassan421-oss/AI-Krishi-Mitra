
import json
from pathlib import Path
from io import BytesIO

import numpy as np
import tensorflow as tf

from PIL import Image
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input


# Project paths
BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "models" / "tomato_mobilenetv2.keras"
LABELS_PATH = BASE_DIR / "models" / "class_labels.json"

IMAGE_SIZE = (224, 224)

HIGH_CONFIDENCE = 80.0
LOW_CONFIDENCE = 60.0


# Load model and labels
model = tf.keras.models.load_model(MODEL_PATH)

with open(LABELS_PATH, "r", encoding="utf-8") as file:
    label_data = json.load(file)

class_names = label_data["classes"]


# FastAPI application
app = FastAPI(
    title="AI Krishi Mitra API",
    description="Tomato Leaf Disease Detection Service",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "AI Krishi Mitra API is running",
        "model": "MobileNetV2",
        "classes": len(class_names)
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model_loaded": True
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Please upload an image file."
        )

    try:
        contents = await file.read()

        if not contents:
            raise HTTPException(status_code=400, detail="Empty image.")

        img = Image.open(BytesIO(contents)).convert("RGB")
        img = img.resize(IMAGE_SIZE)

        img_array = np.array(img, dtype=np.float32)
        img_array = np.expand_dims(img_array, axis=0)
        img_array = preprocess_input(img_array)

        predictions = model.predict(img_array, verbose=0)[0]

        best_index = int(np.argmax(predictions))
        confidence = float(predictions[best_index] * 100)

        disease = class_names[best_index].replace("Tomato___", "")

        if confidence >= HIGH_CONFIDENCE:
            status = "POSSIBLE_DISEASE_DETECTED"
            recommendation = "Review symptoms and verify the result."

        elif confidence >= LOW_CONFIDENCE:
            status = "LOW_CONFIDENCE"
            recommendation = "Upload a clearer image and consult an expert."

        else:
            status = "UNCERTAIN_RESULT"
            recommendation = "Expert verification is required."

        top_indices = np.argsort(predictions)[::-1][:3]

        top_predictions = [
            {
                "disease": class_names[int(i)].replace("Tomato___", ""),
                "confidence": round(float(predictions[i] * 100), 2)
            }
            for i in top_indices
        ]

        return {
            "success": True,
            "predicted_disease": disease,
            "confidence": round(confidence, 2),
            "status": status,
            "recommendation": recommendation,
            "top_predictions": top_predictions
        }

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"Prediction failed: {str(error)}"
        )
