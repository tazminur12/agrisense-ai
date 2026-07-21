"""
Download Kaggle datasets selectively (fast) for AgriSense disease detection.

Uses Kaggle API credentials at ~/.kaggle/kaggle.json
Downloads up to MAX_IMAGES_PER_CLASS images per disease class instead of the full archive.
"""

from __future__ import annotations

import shutil
from collections import defaultdict
from pathlib import Path

from config import DATASETS_DIR, PLANTVILLAGE_DIR, RICE_DIR
from labels import DISEASE_LABELS, FOLDER_TO_SLUG

PLANTVILLAGE_DATASET = "vipoooool/new-plant-diseases-dataset"
RICE_DATASET_CANDIDATES = [
    "sbhatti/rice-leaf-diseases",
    "minhasamirma/rice-leaf-diseases",
    "akshaydudhane/rice-leaf-disease-dataset",
]

MAX_IMAGES_PER_CLASS = 120
PAGE_SIZE = 100


def has_training_images(directory: Path) -> bool:
    if not directory.exists():
        return False
    for pattern in ("*.jpg", "*.jpeg", "*.png", "*.JPG", "*.JPEG", "*.PNG"):
        if any(directory.rglob(pattern)):
            return True
    return False


def wanted_plantvillage_folders() -> set[str]:
    return {
        label.source_folder
        for label in DISEASE_LABELS.values()
        if label.crop in {"tomato", "potato", "corn"}
    }


def wanted_rice_folders() -> set[str]:
    return {label.source_folder for label in DISEASE_LABELS.values() if label.crop == "rice"}


def class_name_from_path(file_path: str, wanted_folders: set[str]) -> str | None:
    parts = Path(file_path).parts
    for part in parts:
        if part in wanted_folders:
            return part
    return None


def iter_dataset_files(dataset_slug: str):
    from kaggle.api.kaggle_api_extended import KaggleApi

    api = KaggleApi()
    api.authenticate()
    page_token = None

    while True:
        result = api.dataset_list_files(
            dataset_slug,
            page_token=page_token,
            page_size=PAGE_SIZE,
        )
        for file_info in result.files:
            yield file_info.name
        page_token = getattr(result, "next_page_token", None)
        if not page_token:
            break


def selective_download(
    dataset_slug: str,
    wanted_folders: set[str],
    output_root: Path,
    max_per_class: int = MAX_IMAGES_PER_CLASS,
) -> int:
    from kaggle.api.kaggle_api_extended import KaggleApi

    output_root.mkdir(parents=True, exist_ok=True)
    api = KaggleApi()
    api.authenticate()

    counts: dict[str, int] = defaultdict(int)
    saved = 0

    print(f"\n→ Scanning {dataset_slug}")
    for remote_path in iter_dataset_files(dataset_slug):
        class_name = class_name_from_path(remote_path, wanted_folders)
        if not class_name:
            continue
        if counts[class_name] >= max_per_class:
            continue

        target_dir = output_root / class_name
        target_dir.mkdir(parents=True, exist_ok=True)
        index = counts[class_name]
        target_file = target_dir / f"img_{index:04d}{Path(remote_path).suffix.lower()}"

        api.dataset_download_file(
            dataset_slug,
            file_name=remote_path,
            path=str(target_dir),
            force=True,
            quiet=True,
        )

        downloaded = target_dir / Path(remote_path).name
        if downloaded.exists() and downloaded != target_file:
            downloaded.rename(target_file)

        if target_file.exists():
            counts[class_name] += 1
            saved += 1
            if saved % 25 == 0:
                print(f"  downloaded {saved} images...")
        elif downloaded.exists():
            counts[class_name] += 1
            saved += 1

        if all(counts.get(folder, 0) >= max_per_class for folder in wanted_folders):
            break

    print(f"  saved {saved} images across {len(counts)} classes")
    return saved


def download_plantvillage() -> int:
    if has_training_images(PLANTVILLAGE_DIR):
        print(f"[skip] PlantVillage already has images at {PLANTVILLAGE_DIR}")
        return sum(1 for _ in PLANTVILLAGE_DIR.rglob("*.jpg"))

    if PLANTVILLAGE_DIR.exists():
        shutil.rmtree(PLANTVILLAGE_DIR)
    return selective_download(
        PLANTVILLAGE_DATASET,
        wanted_plantvillage_folders(),
        PLANTVILLAGE_DIR,
    )


def download_rice() -> int:
    if has_training_images(RICE_DIR):
        print(f"[skip] Rice dataset already has images at {RICE_DIR}")
        return sum(1 for _ in RICE_DIR.rglob("*.jpg"))

    wanted = wanted_rice_folders()
    for slug in RICE_DATASET_CANDIDATES:
        try:
            if RICE_DIR.exists():
                shutil.rmtree(RICE_DIR)
            saved = selective_download(slug, wanted, RICE_DIR, max_per_class=80)
            if saved >= 40:
                print(f"[ok] Rice dataset from {slug}")
                return saved
        except Exception as error:
            print(f"[warn] Rice download failed for {slug}: {error}")
    return 0


def print_manual_steps() -> None:
    print("AgriSense ML — Selective Kaggle Download")
    print("=" * 42)
    print(f"PlantVillage source: {PLANTVILLAGE_DATASET}")
    print(f"Output: {PLANTVILLAGE_DIR}")
    print(f"Rice output: {RICE_DIR}")
    print(f"Max images/class: {MAX_IMAGES_PER_CLASS}")


def main() -> None:
    print_manual_steps()

    try:
        import kaggle  # noqa: F401
    except ImportError:
        print("\nInstall kaggle: pip install kaggle")
        return

    plant_count = download_plantvillage()
    rice_count = download_rice()
    total = plant_count + rice_count

    print(f"\nDone — total images: {total}")
    if plant_count < 100:
        print("[error] Not enough PlantVillage images downloaded.")
        return

    if rice_count < 40:
        print("[warn] Rice images limited — tomato/potato/corn will still train.")

    print("\nNext:")
    print("  python train.py")
    print("  python evaluate.py")
    print("  uvicorn api.main:app --reload --port 8000")


if __name__ == "__main__":
    main()
