# """
# Google Colab / GPU Training Script for AI Krishi Mitra (Tomato Leaf Diseases)
# Architecture: MobileNetV2 Transfer Learning + Fine-Tuning
# Target TensorFlow: 2.18+ / 2.21.0 compatible (.keras native format)

# Expected directory structure:
#   <DATASET_SPLIT_DIR>/
#     train/<class_name>/*.jpg
#     validation/<class_name>/*.jpg
#     test/<class_name>/*.jpg
# """

# import json
# import os
# from pathlib import Path
# from typing import List

# from sklearn.metrics import classification_report
# import numpy as np
# import tensorflow as tf
# from sklearn.metrics import classification_report


# def build_and_train(
#     dataset_split_dir: str,
#     output_dir: str = "./exported_models",
#     image_size: int = 224,
#     batch_size: int = 32,
#     head_epochs: int = 10,
#     finetune_epochs: int = 8,
#     seed: int = 42,
# ) -> None:
#     gpus = tf.config.list_physical_devices("GPU")
#     print(f"TensorFlow version: {tf.__version__}")
#     print(f"Detected GPUs: {gpus}")

#     split_path = Path(dataset_split_dir)
#     train_dir = split_path / "train"
#     val_dir = split_path / "validation"
#     if not val_dir.exists():
#         val_dir = split_path / "val"
#     test_dir = split_path / "test"

#     for required_dir in (train_dir, val_dir, test_dir):
#         if not required_dir.exists():
#             raise FileNotFoundError(
#                 f"Expected split directory not found: {required_dir}"
#             )

#     out_path = Path(output_dir)
#     out_path.mkdir(parents=True, exist_ok=True)

#     # Stream batches from disk (do NOT call .cache() to keep RAM usage low)
#     train_raw = tf.keras.utils.image_dataset_from_directory(
#         train_dir,
#         image_size=(image_size, image_size),
#         batch_size=batch_size,
#         label_mode="int",
#         interpolation="bilinear",
#         shuffle=True,
#         seed=seed,
#     )
#     val_raw = tf.keras.utils.image_dataset_from_directory(
#         val_dir,
#         image_size=(image_size, image_size),
#         batch_size=batch_size,
#         label_mode="int",
#         interpolation="bilinear",
#         shuffle=False,
#     )
#     test_raw = tf.keras.utils.image_dataset_from_directory(
#         test_dir,
#         image_size=(image_size, image_size),
#         batch_size=batch_size,
#         label_mode="int",
#         interpolation="bilinear",
#         shuffle=False,
#     )

#     class_names: List[str] = list(train_raw.class_names)
#     assert val_raw.class_names == class_names, "Validation class folders differ from train!"
#     assert test_raw.class_names == class_names, "Test class folders differ from train!"
#     num_classes = len(class_names)
#     print(f"Found {num_classes} classes: {class_names}")

#     # Save exact class index ordering + preprocessing contract for FastAPI
#     labels_file = out_path / "class_labels.json"
#     labels_payload = {
#         "model_name": "tomato_mobilenetv2_v1",
#         "img_size": [image_size, image_size],
#         "preprocessing": "mobilenet_v2_scale_minus1_to_1",
#         "classes": class_names,
#     }
#     with labels_file.open("w", encoding="utf-8") as fh:
#         json.dump(labels_payload, fh, indent=2)
#     print(f"Saved class labels to {labels_file}")

#     # Data augmentation applied ONLY during training before MobileNetV2 scaling
#     data_augmentation = tf.keras.Sequential(
#         [
#             tf.keras.layers.RandomFlip("horizontal"),
#             tf.keras.layers.RandomRotation(0.1),
#             tf.keras.layers.RandomZoom(0.1),
#             tf.keras.layers.RandomContrast(0.1),
#         ],
#         name="leaf_augmentation",
#     )

#     def prepare_train(images, labels):
#         images = tf.cast(images, tf.float32)
#         images = data_augmentation(images, training=True)
#         images = tf.keras.applications.mobilenet_v2.preprocess_input(images)
#         return images, labels

#     def prepare_eval(images, labels):
#         images = tf.cast(images, tf.float32)
#         images = tf.keras.applications.mobilenet_v2.preprocess_input(images)
#         return images, labels

#     autotune = tf.data.AUTOTUNE
#     train_ds = train_raw.map(prepare_train, num_parallel_calls=autotune).prefetch(autotune)
#     val_ds = val_raw.map(prepare_eval, num_parallel_calls=autotune).prefetch(autotune)
#     test_ds = test_raw.map(prepare_eval, num_parallel_calls=autotune).prefetch(autotune)

#     # Build clean inference-ready MobileNetV2 model (no Lambda or augmentation layers inside)
#     base_model = tf.keras.applications.MobileNetV2(
#         input_shape=(image_size, image_size, 3),
#         include_top=False,
#         weights="imagenet",
#     )
#     base_model.trainable = False

#     inputs = tf.keras.Input(shape=(image_size, image_size, 3), name="leaf_image")
#     x = base_model(inputs, training=False)
#     x = tf.keras.layers.GlobalAveragePooling2D(name="global_avg_pool")(x)
#     x = tf.keras.layers.Dropout(0.3, name="head_dropout")(x)
#     outputs = tf.keras.layers.Dense(
#         num_classes,
#         activation="softmax",
#         dtype="float32",
#         name="disease_probabilities",
#     )(x)
#     model = tf.keras.Model(inputs=inputs, outputs=outputs, name="tomato_mobilenetv2")

#     model_file = out_path / "tomato_mobilenetv2.keras"

#     # Phase 1: Train classification head
#     print("\n--- Phase 1: Training Classification Head ---")
#     model.compile(
#         optimizer=tf.keras.optimizers.Adam(learning_rate=1e-3),
#         loss="sparse_categorical_crossentropy",
#         metrics=["accuracy"],
#     )
#     phase1_callbacks = [
#         tf.keras.callbacks.EarlyStopping(
#             monitor="val_loss", patience=3, restore_best_weights=True
#         ),
#         tf.keras.callbacks.ModelCheckpoint(
#             filepath=str(model_file),
#             monitor="val_accuracy",
#             save_best_only=True,
#             verbose=1,
#         ),
#     ]
#     model.fit(
#         train_ds,
#         validation_data=val_ds,
#         epochs=head_epochs,
#         callbacks=phase1_callbacks,
#     )

#     # Phase 2: Fine-tune top MobileNetV2 layers (keep BatchNorm frozen for stability)
#     print("\n--- Phase 2: Fine-Tuning Top MobileNetV2 Layers ---")
#     base_model.trainable = True
#     fine_tune_at = len(base_model.layers) - 30
#     for idx, layer in enumerate(base_model.layers):
#         if idx < fine_tune_at or isinstance(layer, tf.keras.layers.BatchNormalization):
#             layer.trainable = False

#     model.compile(
#         optimizer=tf.keras.optimizers.Adam(learning_rate=1e-5),
#         loss="sparse_categorical_crossentropy",
#         metrics=["accuracy"],
#     )
#     phase2_callbacks = [
#         tf.keras.callbacks.EarlyStopping(
#             monitor="val_loss", patience=3, restore_best_weights=True
#         ),
#         tf.keras.callbacks.ReduceLROnPlateau(
#             monitor="val_loss", factor=0.3, patience=2, min_lr=1e-7, verbose=1
#         ),
#         tf.keras.callbacks.ModelCheckpoint(
#             filepath=str(model_file),
#             monitor="val_accuracy",
#             save_best_only=True,
#             verbose=1,
#         ),
#     ]
#     model.fit(
#         train_ds,
#         validation_data=val_ds,
#         epochs=finetune_epochs,
#         callbacks=phase2_callbacks,
#     )

#     # Evaluate on held-out test set using best saved checkpoint
#     print("\n--- Evaluating Best Saved Checkpoint on Test Set ---")
#     best_model = tf.keras.models.load_model(str(model_file), compile=False)
#     best_model.compile(
#         loss="sparse_categorical_crossentropy",
#         metrics=["accuracy"],
#     )
#     test_loss, test_acc = best_model.evaluate(test_ds, verbose=1)
#     print(f"Test Loss: {test_loss:.4f} | Test Accuracy: {test_acc * 100:.2f}%")

#     y_true, y_pred = [], []
#     for batch_images, batch_labels in test_ds:
#         preds = best_model.predict(batch_images, verbose=0)
#         y_true.extend(batch_labels.numpy().tolist())
#         y_pred.extend(np.argmax(preds, axis=1).tolist())

#     print("\nClassification Report:")
#     print(classification_report(y_true, y_pred, target_names=class_names, digits=4))
#     print(f"\nExported model: {model_file}")
#     print(f"Exported labels: {labels_file}")


# if __name__ == "__main__":
#     dataset_dir = os.environ.get("DATASET_SPLIT_DIR", "/content/dataset/split")
#     export_dir = os.environ.get("OUTPUT_DIR", "/content/exported_models")
#     build_and_train(dataset_split_dir=dataset_dir, output_dir=export_dir)


"""
Google Colab / GPU Training Script for AI Krishi Mitra (Tomato Leaf Diseases)
Architecture: MobileNetV2 Transfer Learning + Fine-Tuning
Target TensorFlow: 2.18+ / 2.21.0 compatible (.keras native format)

Expected directory structure:
  <DATASET_SPLIT_DIR>/
    train/<class_name>/*.jpg
    validation/<class_name>/*.jpg
    test/<class_name>/*.jpg
"""

import json
import os
from pathlib import Path
from typing import Dict, List

import numpy as np
import tensorflow as tf
from sklearn.metrics import classification_report
from sklearn.utils.class_weight import compute_class_weight


def build_and_train(
    dataset_split_dir: str,
    output_dir: str = "./exported_models",
    image_size: int = 224,
    batch_size: int = 32,
    head_epochs: int = 10,
    finetune_epochs: int = 8,
    seed: int = 42,
) -> None:
    gpus = tf.config.list_physical_devices("GPU")
    print(f"TensorFlow version: {tf.__version__}")
    print(f"Detected GPUs: {gpus}")

    split_path = Path(dataset_split_dir)
    train_dir = split_path / "train"
    val_dir = split_path / "validation"
    if not val_dir.exists():
        val_dir = split_path / "val"
    test_dir = split_path / "test"

    for required_dir in (train_dir, val_dir, test_dir):
        if not required_dir.exists():
            raise FileNotFoundError(
                f"Expected split directory not found: {required_dir}"
            )

    out_path = Path(output_dir)
    out_path.mkdir(parents=True, exist_ok=True)

    # Stream batches from disk (do NOT call .cache() to keep RAM usage low)
    train_raw = tf.keras.utils.image_dataset_from_directory(
        train_dir,
        image_size=(image_size, image_size),
        batch_size=batch_size,
        label_mode="int",
        interpolation="bilinear",
        shuffle=True,
        seed=seed,
    )
    val_raw = tf.keras.utils.image_dataset_from_directory(
        val_dir,
        image_size=(image_size, image_size),
        batch_size=batch_size,
        label_mode="int",
        interpolation="bilinear",
        shuffle=False,
    )
    test_raw = tf.keras.utils.image_dataset_from_directory(
        test_dir,
        image_size=(image_size, image_size),
        batch_size=batch_size,
        label_mode="int",
        interpolation="bilinear",
        shuffle=False,
    )

    class_names: List[str] = list(train_raw.class_names)
    assert val_raw.class_names == class_names, "Validation class folders differ from train!"
    assert test_raw.class_names == class_names, "Test class folders differ from train!"
    num_classes = len(class_names)
    print(f"Found {num_classes} classes: {class_names}")

    # Calculate class counts & balanced class weights from training labels
    train_labels = np.concatenate([y.numpy() for _, y in train_raw], axis=0).astype(int)
    class_counts = np.bincount(train_labels, minlength=num_classes)

    present_classes = np.where(class_counts > 0)[0]
    if len(present_classes) == 0:
        raise ValueError("Training dataset contains 0 samples across all classes.")

    computed_weights = compute_class_weight(
        class_weight="balanced",
        classes=present_classes,
        y=train_labels,
    )

    class_weight_dict: Dict[int, float] = {idx: 1.0 for idx in range(num_classes)}
    for cls_idx, weight in zip(present_classes, computed_weights):
        class_weight_dict[int(cls_idx)] = float(weight)

    print("\nTraining Class Distribution & Balanced Class Weights:")
    for idx, cls_name in enumerate(class_names):
        count = int(class_counts[idx])
        weight = class_weight_dict[idx]
        zero_note = " (WARNING: 0 samples - defaulted weight to 1.0)" if count == 0 else ""
        print(f"  [{idx}] {cls_name:<40} count={count:<6} weight={weight:.4f}{zero_note}")

    # Save exact class index ordering + preprocessing contract for FastAPI
    labels_file = out_path / "class_labels.json"
    labels_payload = {
        "model_name": "tomato_mobilenetv2_v1",
        "img_size": [image_size, image_size],
        "preprocessing": "mobilenet_v2_scale_minus1_to_1",
        "classes": class_names,
    }
    with labels_file.open("w", encoding="utf-8") as fh:
        json.dump(labels_payload, fh, indent=2)
    print(f"\nSaved class labels to {labels_file}")

    # Data augmentation applied ONLY during training before MobileNetV2 scaling
    data_augmentation = tf.keras.Sequential(
        [
            tf.keras.layers.RandomFlip("horizontal"),
            tf.keras.layers.RandomRotation(0.1),
            tf.keras.layers.RandomZoom(0.1),
            tf.keras.layers.RandomContrast(0.1),
        ],
        name="leaf_augmentation",
    )

    def prepare_train(images, labels):
        images = tf.cast(images, tf.float32)
        images = data_augmentation(images, training=True)
        images = tf.keras.applications.mobilenet_v2.preprocess_input(images)
        return images, labels

    def prepare_eval(images, labels):
        images = tf.cast(images, tf.float32)
        images = tf.keras.applications.mobilenet_v2.preprocess_input(images)
        return images, labels

    autotune = tf.data.AUTOTUNE
    train_ds = train_raw.map(prepare_train, num_parallel_calls=autotune).prefetch(autotune)
    val_ds = val_raw.map(prepare_eval, num_parallel_calls=autotune).prefetch(autotune)
    test_ds = test_raw.map(prepare_eval, num_parallel_calls=autotune).prefetch(autotune)

    # Build clean inference-ready MobileNetV2 model (no Lambda or augmentation layers inside)
    base_model = tf.keras.applications.MobileNetV2(
        input_shape=(image_size, image_size, 3),
        include_top=False,
        weights="imagenet",
    )
    base_model.trainable = False

    inputs = tf.keras.Input(shape=(image_size, image_size, 3), name="leaf_image")
    x = base_model(inputs, training=False)
    x = tf.keras.layers.GlobalAveragePooling2D(name="global_avg_pool")(x)
    x = tf.keras.layers.Dropout(0.3, name="head_dropout")(x)
    outputs = tf.keras.layers.Dense(
        num_classes,
        activation="softmax",
        dtype="float32",
        name="disease_probabilities",
    )(x)
    model = tf.keras.Model(inputs=inputs, outputs=outputs, name="tomato_mobilenetv2")

    model_file = out_path / "tomato_mobilenetv2.keras"

    # Phase 1: Train classification head
    print("\n--- Phase 1: Training Classification Head ---")
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=1e-3),
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"],
    )
    phase1_callbacks = [
        tf.keras.callbacks.EarlyStopping(
            monitor="val_loss", patience=3, restore_best_weights=True
        ),
        tf.keras.callbacks.ModelCheckpoint(
            filepath=str(model_file),
            monitor="val_accuracy",
            save_best_only=True,
            verbose=1,
        ),
    ]
    model.fit(
        train_ds,
        validation_data=val_ds,
        epochs=head_epochs,
        class_weight=class_weight_dict,
        callbacks=phase1_callbacks,
    )

    # Phase 2: Fine-tune top MobileNetV2 layers (keep BatchNorm frozen for stability)
    print("\n--- Phase 2: Fine-Tuning Top MobileNetV2 Layers ---")
    base_model.trainable = True
    fine_tune_at = len(base_model.layers) - 30
    for idx, layer in enumerate(base_model.layers):
        if idx < fine_tune_at or isinstance(layer, tf.keras.layers.BatchNormalization):
            layer.trainable = False

    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=1e-5),
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"],
    )
    phase2_callbacks = [
        tf.keras.callbacks.EarlyStopping(
            monitor="val_loss", patience=3, restore_best_weights=True
        ),
        tf.keras.callbacks.ReduceLROnPlateau(
            monitor="val_loss", factor=0.3, patience=2, min_lr=1e-7, verbose=1
        ),
        tf.keras.callbacks.ModelCheckpoint(
            filepath=str(model_file),
            monitor="val_accuracy",
            save_best_only=True,
            verbose=1,
        ),
    ]
    model.fit(
        train_ds,
        validation_data=val_ds,
        epochs=finetune_epochs,
        class_weight=class_weight_dict,
        callbacks=phase2_callbacks,
    )

    # Evaluate on held-out test set using best saved checkpoint
    print("\n--- Evaluating Best Saved Checkpoint on Test Set ---")
    best_model = tf.keras.models.load_model(str(model_file), compile=False)
    best_model.compile(
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"],
    )
    test_loss, test_acc = best_model.evaluate(test_ds, verbose=1)
    print(f"Test Loss: {test_loss:.4f} | Test Accuracy: {test_acc * 100:.2f}%")

    y_true, y_pred = [], []
    for batch_images, batch_labels in test_ds:
        preds = best_model.predict(batch_images, verbose=0)
        y_true.extend(batch_labels.numpy().tolist())
        y_pred.extend(np.argmax(preds, axis=1).tolist())

    print("\nClassification Report:")
    print(classification_report(y_true, y_pred, target_names=class_names, digits=4))
    print(f"\nExported model: {model_file}")
    print(f"Exported labels: {labels_file}")


if __name__ == "__main__":
    dataset_dir = os.environ.get("DATASET_SPLIT_DIR", "/content/dataset/split")
    export_dir = os.environ.get("OUTPUT_DIR", "/content/exported_models")
    build_and_train(dataset_split_dir=dataset_dir, output_dir=export_dir)