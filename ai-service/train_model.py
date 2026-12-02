
import tensorflow as tf
import numpy as np
from pathlib import Path
from sklearn.utils.class_weight import compute_class_weight

# =====================================
# 1. CONFIGURATION
# =====================================

DATA_DIR = Path("dataset/split")
IMAGE_SIZE = (224, 224)
BATCH_SIZE = 8
SEED = 42

TRAIN_DIR = DATA_DIR / "train"
VAL_DIR = DATA_DIR / "validation"
TEST_DIR = DATA_DIR / "test"

# =====================================
# 2. CHECK DATASET PATHS
# =====================================

for folder in [TRAIN_DIR, VAL_DIR, TEST_DIR]:
    if not folder.exists():
        raise FileNotFoundError(f"Dataset folder missing: {folder}")

# =====================================
# 3. LOAD TRAINING DATA
# =====================================

train_ds = tf.keras.utils.image_dataset_from_directory(
    TRAIN_DIR,
    image_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE,
    label_mode="int",
    shuffle=True,
    seed=SEED
)

# =====================================
# 4. LOAD VALIDATION DATA
# =====================================

val_ds = tf.keras.utils.image_dataset_from_directory(
    VAL_DIR,
    image_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE,
    label_mode="int",
    shuffle=False
)

# =====================================
# 5. LOAD TEST DATA
# =====================================

test_ds = tf.keras.utils.image_dataset_from_directory(
    TEST_DIR,
    image_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE,
    label_mode="int",
    shuffle=False
)

# =====================================
# 6. CLASS NAMES
# =====================================

class_names = train_ds.class_names
num_classes = len(class_names)

print("\nDisease Categories:")

for index, name in enumerate(class_names):
    print(index, ":", name)

print("\nTotal Classes:", num_classes)

# =====================================
# 7. CLASS WEIGHTS
# =====================================

train_labels = np.concatenate([
    labels.numpy() for _, labels in train_ds
])

class_weights = compute_class_weight(
    class_weight="balanced",
    classes=np.arange(num_classes),
    y=train_labels
)

class_weights = {
    index: float(weight)
    for index, weight in enumerate(class_weights)
}

print("\nClass Weights:")

for index, weight in class_weights.items():
    print(class_names[index], ":", round(weight, 3))

# =====================================
# 8. MOBILE NET PREPROCESSING
# =====================================

preprocess = tf.keras.applications.mobilenet_v2.preprocess_input

def preprocess_images(images, labels):
    images = preprocess(images)
    return images, labels

train_ds = train_ds.map(
    preprocess_images,
    num_parallel_calls=tf.data.AUTOTUNE
)

val_ds = val_ds.map(
    preprocess_images,
    num_parallel_calls=tf.data.AUTOTUNE
)

test_ds = test_ds.map(
    preprocess_images,
    num_parallel_calls=tf.data.AUTOTUNE
)

# =====================================
# 9. FINAL DATASET CHECK
# =====================================

print("\nDataset preparation completed!")
print("Image Size:", IMAGE_SIZE)
print("Batch Size:", BATCH_SIZE)
print("Model: MobileNetV2")
print("Number of Classes:", num_classes)

for images, labels in train_ds.take(1):
    print("Sample Image Batch Shape:", images.shape)
    print("Sample Labels Shape:", labels.shape)
