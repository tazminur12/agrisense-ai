"""
Bootstrap training datasets without Kaggle credentials.

Sources (public):
  1. Hugging Face — MohamadShawkh/plantvillage (subset of PlantVillage)
  2. Hugging Face — spMohanty/PlantVillage-Dataset (if available)

Organizes images into the folder layout expected by train.py.
"""

from __future__ import annotations

import shutil
from io import BytesIO
from pathlib import Path

from config import DATASETS_DIR, PLANTVILLAGE_DIR, RICE_DIR
from labels import FOLDER_TO_SLUG, DISEASE_LABELS

PLANTVILLAGE_HF = "MohamadShawkh/plantvillage"
RICE_HF = "minhasamirma/rice-leaf-diseases"
MAX_IMAGES_PER_CLASS = 400


def _save_image_bytes(target: Path, image_bytes: bytes, index: int) -> None:
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(image_bytes)


def _download_plantvillage_hf() -> int:
    try:
        from datasets import load_dataset
        from PIL import Image
    except ImportError as exc:
        raise SystemExit("Install bootstrap deps: pip install datasets pillow") from exc

    print(f"Loading Hugging Face dataset: {PLANTVILLAGE_HF}")
    dataset = load_dataset(PLANTVILLAGE_HF, split="train", trust_remote_code=True)

    slug_to_folder = {slug: label.source_folder for slug, label in DISEASE_LABELS.items()}
    wanted_folders = {
        label.source_folder
        for label in DISEASE_LABELS.values()
        if label.crop in {"tomato", "potato", "corn"}
    }

    counts: dict[str, int] = {folder: 0 for folder in wanted_folders}
    saved = 0

    for row in dataset:
        label_name = row.get("label_text") or row.get("labels_text") or row.get("label")
        if label_name is None:
            continue

        folder_name = str(label_name).strip()
        if folder_name not in wanted_folders:
            continue
        if counts[folder_name] >= MAX_IMAGES_PER_CLASS:
            continue

        image = row.get("image")
        if image is None:
            continue

        if not isinstance(image, Image.Image):
            image = Image.open(BytesIO(image)) if isinstance(image, (bytes, bytearray)) else None
        if image is None:
            continue

        index = counts[folder_name]
        target = PLANTVILLAGE_DIR / folder_name / f"img_{index:04d}.jpg"
        image.convert("RGB").save(target, format="JPEG", quality=90)
        counts[folder_name] += 1
        saved += 1

    print(f"Saved {saved} PlantVillage images to {PLANTVILLAGE_DIR}")
    return saved


def _download_plantvillage_hf_fallback() -> int:
    """Fallback: scan all string columns for PlantVillage-style folder names."""
    from datasets import load_dataset
    from PIL import Image

    print(f"Trying fallback loader for: {PLANTVILLAGE_HF}")
    dataset = load_dataset(PLANTVILLAGE_HF, split="train")

    wanted_folders = {
        label.source_folder
        for label in DISEASE_LABELS.values()
        if label.crop in {"tomato", "potato", "corn"}
    }
    counts: dict[str, int] = {folder: 0 for folder in wanted_folders}
    saved = 0

    label_keys = ("label", "labels", "class", "category", "disease")
    for row in dataset:
        folder_name = None
        for key in label_keys:
            if key in row and row[key] is not None:
                folder_name = str(row[key]).strip()
                break
        if not folder_name or folder_name not in wanted_folders:
            continue
        if counts[folder_name] >= MAX_IMAGES_PER_CLASS:
            continue

        image = row.get("image")
        if image is None:
            continue
        if not isinstance(image, Image.Image):
            continue

        index = counts[folder_name]
        target = PLANTVILLAGE_DIR / folder_name / f"img_{index:04d}.jpg"
        image.convert("RGB").save(target, format="JPEG", quality=90)
        counts[folder_name] += 1
        saved += 1

    print(f"Fallback saved {saved} PlantVillage images")
    return saved


def _download_rice_hf() -> int:
    try:
        from datasets import load_dataset
        from PIL import Image
    except ImportError as exc:
        raise SystemExit("Install bootstrap deps: pip install datasets pillow") from exc

    print(f"Loading Hugging Face dataset: {RICE_HF}")
    try:
        dataset = load_dataset(RICE_HF, split="train", trust_remote_code=True)
    except Exception as error:
        print(f"[warn] Rice HF dataset unavailable: {error}")
        return 0

    wanted_folders = {
        label.source_folder
        for label in DISEASE_LABELS.values()
        if label.crop == "rice"
    }
    counts: dict[str, int] = {folder: 0 for folder in wanted_folders}
    saved = 0

    for row in dataset:
        label_name = None
        for key in ("label", "labels", "class", "disease", "label_text"):
            if key in row and row[key] is not None:
                label_name = str(row[key]).strip()
                break
        if label_name is None:
            continue

        folder_name = label_name
        if folder_name not in wanted_folders:
            slug = FOLDER_TO_SLUG.get(folder_name)
            if slug:
                folder_name = DISEASE_LABELS[slug].source_folder
        if folder_name not in wanted_folders:
            continue
        if counts[folder_name] >= MAX_IMAGES_PER_CLASS:
            continue

        image = row.get("image")
        if image is None:
            continue
        if not isinstance(image, Image.Image):
            continue

        index = counts[folder_name]
        target = RICE_DIR / folder_name / f"img_{index:04d}.jpg"
        image.convert("RGB").save(target, format="JPEG", quality=90)
        counts[folder_name] += 1
        saved += 1

    print(f"Saved {saved} rice images to {RICE_DIR}")
    return saved


def main() -> None:
    DATASETS_DIR.mkdir(parents=True, exist_ok=True)

    if PLANTVILLAGE_DIR.exists() and any(PLANTVILLAGE_DIR.iterdir()):
        print(f"[skip] PlantVillage already present at {PLANTVILLAGE_DIR}")
        plantvillage_count = sum(1 for _ in PLANTVILLAGE_DIR.rglob("*.jpg"))
    else:
        PLANTVILLAGE_DIR.mkdir(parents=True, exist_ok=True)
        plantvillage_count = _download_plantvillage_hf()
        if plantvillage_count < 100:
            shutil.rmtree(PLANTVILLAGE_DIR, ignore_errors=True)
            PLANTVILLAGE_DIR.mkdir(parents=True, exist_ok=True)
            plantvillage_count = _download_plantvillage_hf_fallback()

    if RICE_DIR.exists() and any(RICE_DIR.iterdir()):
        print(f"[skip] Rice dataset already present at {RICE_DIR}")
        rice_count = sum(1 for _ in RICE_DIR.rglob("*.jpg"))
    else:
        RICE_DIR.mkdir(parents=True, exist_ok=True)
        rice_count = _download_rice_hf()

    total = plantvillage_count + rice_count
    print(f"\nBootstrap complete — total images: {total}")
    if total < 50:
        raise SystemExit(
            "Not enough images downloaded. Check internet connection or download datasets manually."
        )


if __name__ == "__main__":
    main()
