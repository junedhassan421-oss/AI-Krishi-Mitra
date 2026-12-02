
import random
import shutil
from pathlib import Path

# Original dataset
SOURCE_DIR = Path("dataset/tomato")

# New split dataset
OUTPUT_DIR = Path("dataset/split")

# Reproducible random split
random.seed(42)

TRAIN_RATIO = 0.70
VAL_RATIO = 0.15
TEST_RATIO = 0.15

splits = ["train", "validation", "test"]

for split in splits:
    (OUTPUT_DIR / split).mkdir(parents=True, exist_ok=True)

total_images = 0

for class_dir in SOURCE_DIR.iterdir():

    if not class_dir.is_dir():
        continue

    images = [
        file for file in class_dir.iterdir()
        if file.is_file()
    ]

    random.shuffle(images)

    total = len(images)
    train_end = int(total * TRAIN_RATIO)
    val_end = train_end + int(total * VAL_RATIO)

    split_files = {
        "train": images[:train_end],
        "validation": images[train_end:val_end],
        "test": images[val_end:]
    }

    for split, files in split_files.items():

        destination = OUTPUT_DIR / split / class_dir.name
        destination.mkdir(parents=True, exist_ok=True)

        for file in files:
            shutil.copy2(file, destination / file.name)

    total_images += total

    print(
        f"{class_dir.name}: "
        f"Train={len(split_files['train'])}, "
        f"Validation={len(split_files['validation'])}, "
        f"Test={len(split_files['test'])}"
    )

print("\nDataset splitting completed!")
print("Total original images:", total_images)
print("Output folder:", OUTPUT_DIR)
