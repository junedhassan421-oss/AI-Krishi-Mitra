import io
from typing import Optional

import numpy as np
from fastapi import HTTPException, status
from PIL import Image, ImageOps, UnidentifiedImageError

ALLOWED_MIME_TYPES = {
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
    "application/octet-stream",
}


def preprocess_leaf_image(
    raw_bytes: bytes,
    content_type: Optional[str],
    image_size: int = 224,
    max_file_size_mb: int = 10,
) -> np.ndarray:
    """
    Validate and preprocess an uploaded leaf image into a float32 tensor
    with shape (1, image_size, image_size, 3) scaled to [-1.0, 1.0].

    This matches tf.keras.applications.mobilenet_v2.preprocess_input
    and bilinear resizing used during Colab training.
    """
    if not raw_bytes:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file is empty. Please upload a valid crop leaf image.",
        )

    max_bytes = max_file_size_mb * 1024 * 1024
    if len(raw_bytes) > max_bytes:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"Image exceeds maximum allowed size of {max_file_size_mb} MB.",
        )

    if content_type and content_type.lower() not in ALLOWED_MIME_TYPES:
        raise HTTPException(
            status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
            detail=(
                f"Unsupported media type '{content_type}'. "
                "Please upload a JPEG, PNG, or WebP image."
            ),
        )

    try:
        with Image.open(io.BytesIO(raw_bytes)) as img:
            img.verify()

        with Image.open(io.BytesIO(raw_bytes)) as img:
            transposed = ImageOps.exif_transpose(img)
            rgb_image = transposed.convert("RGB")
            resized = rgb_image.resize(
                (image_size, image_size),
                resample=Image.Resampling.BILINEAR,
            )
            arr = np.asarray(resized, dtype=np.float32)
    except (UnidentifiedImageError, OSError, ValueError) as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or corrupted image file. Please upload a clear JPEG or PNG leaf photo.",
        ) from exc

    # Exact MobileNetV2 normalization: scale [0, 255] -> [-1.0, 1.0]
    normalized = (arr / 127.5) - 1.0
    return np.expand_dims(normalized, axis=0)