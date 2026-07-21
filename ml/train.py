"""
Train AgriSense crop disease classifier using PlantVillage + Rice datasets.

Usage:
  cd ml
  python -m venv venv && source venv/bin/activate
  pip install -r requirements.txt
  python download_dataset.py   # see instructions
  python train.py
"""

from __future__ import annotations

import json
import random
import shutil
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path

import torch
import torch.nn as nn
from PIL import Image
from torch.utils.data import DataLoader, Dataset, Subset
from torchvision import models, transforms
from tqdm import tqdm

from config import (
    BATCH_SIZE,
    DEFAULT_MODEL_PATH,
    EPOCHS,
    IMAGE_SIZE,
    LEARNING_RATE,
    MAX_SAMPLES_PER_CLASS,
    MODELS_DIR,
    PLANTVILLAGE_CROP_PREFIXES,
    PLANTVILLAGE_DIR,
    REPORTS_DIR,
    RICE_DIR,
    TEST_SPLIT,
    TRAIN_SPLIT,
    VAL_SPLIT,
    WEIGHT_DECAY,
)
from labels import FOLDER_TO_SLUG, DISEASE_LABELS

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}


class DiseaseImageDataset(Dataset):
    def __init__(self, samples: list[tuple[Path, int]], transform) -> None:
        self.samples = samples
        self.transform = transform

    def __len__(self) -> int:
        return len(self.samples)

    def __getitem__(self, index: int):
        path, label_index = self.samples[index]
        with Image.open(path) as image:
            image = image.convert("RGB")
        return self.transform(image), label_index


def build_transforms(train: bool):
    normalize = transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225],
    )
    if train:
        return transforms.Compose(
            [
                transforms.Resize((IMAGE_SIZE + 32, IMAGE_SIZE + 32)),
                transforms.RandomResizedCrop(IMAGE_SIZE, scale=(0.8, 1.0)),
                transforms.RandomHorizontalFlip(),
                transforms.RandomRotation(15),
                transforms.ColorJitter(brightness=0.2, contrast=0.2, saturation=0.2),
                transforms.ToTensor(),
                normalize,
            ]
        )
    return transforms.Compose(
        [
            transforms.Resize((IMAGE_SIZE, IMAGE_SIZE)),
            transforms.ToTensor(),
            normalize,
        ]
    )


def collect_plantvillage_samples() -> list[tuple[Path, str]]:
    samples: list[tuple[Path, str]] = []
    if not PLANTVILLAGE_DIR.exists():
        print(f"[warn] PlantVillage not found at {PLANTVILLAGE_DIR}")
        return samples

    class_dirs: dict[str, Path] = {}
    for path in PLANTVILLAGE_DIR.rglob("*"):
        if not path.is_dir() or path.name not in FOLDER_TO_SLUG:
            continue
        if not path.name.startswith(PLANTVILLAGE_CROP_PREFIXES):
            continue
        path_str = str(path)
        if "/color/" not in path_str and "\\color\\" not in path_str:
            continue
        class_dirs[path.name] = path

    for folder_name, class_dir in sorted(class_dirs.items()):
        slug = FOLDER_TO_SLUG.get(folder_name)
        if not slug:
            continue
        for image_path in class_dir.rglob("*"):
            if image_path.suffix.lower() in IMAGE_EXTENSIONS:
                samples.append((image_path, slug))
    return samples


def subsample_balanced(
    samples: list[tuple[Path, str]],
    max_per_class: int,
    seed: int = 42,
) -> list[tuple[Path, str]]:
    if max_per_class <= 0:
        return samples

    grouped: dict[str, list[Path]] = defaultdict(list)
    for path, slug in samples:
        grouped[slug].append(path)

    rng = random.Random(seed)
    reduced: list[tuple[Path, str]] = []
    for slug, paths in grouped.items():
        rng.shuffle(paths)
        for path in paths[:max_per_class]:
            reduced.append((path, slug))
    rng.shuffle(reduced)
    return reduced


def collect_rice_samples() -> list[tuple[Path, str]]:
    samples: list[tuple[Path, str]] = []
    if not RICE_DIR.exists():
        print(f"[warn] Rice dataset not found at {RICE_DIR}")
        return samples

    for class_dir in sorted(RICE_DIR.iterdir()):
        if not class_dir.is_dir():
            continue
        slug = FOLDER_TO_SLUG.get(class_dir.name)
        if not slug:
            continue
        for image_path in class_dir.rglob("*"):
            if image_path.suffix.lower() in IMAGE_EXTENSIONS:
                samples.append((image_path, slug))
    return samples


def stratified_split(
    samples: list[tuple[Path, str]],
    train_ratio: float,
    val_ratio: float,
    test_ratio: float,
    seed: int = 42,
) -> tuple[list[tuple[Path, int]], list[tuple[Path, int]], list[tuple[Path, int]], list[str]]:
    if abs(train_ratio + val_ratio + test_ratio - 1.0) > 1e-6:
        raise ValueError("Split ratios must sum to 1")

    class_names = sorted({slug for _, slug in samples})
    class_to_index = {slug: index for index, slug in enumerate(class_names)}

    grouped: dict[str, list[Path]] = defaultdict(list)
    for path, slug in samples:
        grouped[slug].append(path)

    rng = random.Random(seed)
    train_samples: list[tuple[Path, int]] = []
    val_samples: list[tuple[Path, int]] = []
    test_samples: list[tuple[Path, int]] = []

    for slug, paths in grouped.items():
        rng.shuffle(paths)
        total = len(paths)
        if total == 0:
            continue
        train_end = max(1, int(total * train_ratio))
        val_end = max(train_end + 1, int(total * (train_ratio + val_ratio)))
        if total <= 2:
            train_end, val_end = total, total

        label_index = class_to_index[slug]
        train_paths = paths[:train_end]
        val_paths = paths[train_end:val_end] if val_end > train_end else []
        test_paths = paths[val_end:] if val_end < total else []

        train_samples.extend((path, label_index) for path in train_paths)
        val_samples.extend((path, label_index) for path in val_paths)
        test_samples.extend((path, label_index) for path in test_paths)

    rng.shuffle(train_samples)
    rng.shuffle(val_samples)
    rng.shuffle(test_samples)
    return train_samples, val_samples, test_samples, class_names


def create_model(num_classes: int) -> nn.Module:
    weights = models.EfficientNet_B0_Weights.IMAGENET1K_V1
    model = models.efficientnet_b0(weights=weights)
    in_features = model.classifier[1].in_features
    model.classifier[1] = nn.Linear(in_features, num_classes)
    return model


def run_epoch(model, loader, criterion, optimizer, device, train: bool) -> tuple[float, float]:
    model.train(mode=train)
    running_loss = 0.0
    correct = 0
    total = 0

    context = torch.enable_grad() if train else torch.no_grad()
    with context:
        for inputs, labels in tqdm(loader, leave=False, desc="train" if train else "eval"):
            inputs = inputs.to(device)
            labels = labels.to(device)

            outputs = model(inputs)
            loss = criterion(outputs, labels)

            if train:
                optimizer.zero_grad()
                loss.backward()
                optimizer.step()

            running_loss += loss.item() * inputs.size(0)
            predictions = outputs.argmax(dim=1)
            correct += (predictions == labels).sum().item()
            total += labels.size(0)

    return running_loss / max(total, 1), correct / max(total, 1)


def save_checkpoint(
    model: nn.Module,
    class_names: list[str],
    history: list[dict],
    best_val_acc: float,
) -> None:
    MODELS_DIR.mkdir(parents=True, exist_ok=True)
    checkpoint = {
        "model_name": "efficientnet_b0",
        "class_names": class_names,
        "image_size": IMAGE_SIZE,
        "best_val_accuracy": best_val_acc,
        "trained_at": datetime.now(timezone.utc).isoformat(),
        "history": history,
        "state_dict": model.state_dict(),
    }
    torch.save(checkpoint, DEFAULT_MODEL_PATH)
    print(f"Saved model to {DEFAULT_MODEL_PATH}")


def main() -> None:
    raw_samples = collect_plantvillage_samples() + collect_rice_samples()
    if len(raw_samples) < 50:
        raise SystemExit(
            "Not enough training images found.\n"
            "Download datasets first:\n"
            "  python download_dataset.py\n"
            f"Expected PlantVillage at: {PLANTVILLAGE_DIR}\n"
            f"Expected Rice dataset at: {RICE_DIR}"
        )

    if MAX_SAMPLES_PER_CLASS > 0:
        before = len(raw_samples)
        raw_samples = subsample_balanced(raw_samples, MAX_SAMPLES_PER_CLASS)
        print(f"Subsampled {before} → {len(raw_samples)} images ({MAX_SAMPLES_PER_CLASS}/class max)")

    train_samples, val_samples, test_samples, class_names = stratified_split(
        raw_samples,
        TRAIN_SPLIT,
        VAL_SPLIT,
        TEST_SPLIT,
    )

    print(f"Classes: {len(class_names)}")
    print(f"Train: {len(train_samples)} | Val: {len(val_samples)} | Test: {len(test_samples)}")

    train_dataset = DiseaseImageDataset(train_samples, build_transforms(train=True))
    val_dataset = DiseaseImageDataset(val_samples, build_transforms(train=False))
    test_dataset = DiseaseImageDataset(test_samples, build_transforms(train=False))

    train_loader = DataLoader(train_dataset, batch_size=BATCH_SIZE, shuffle=True, num_workers=0)
    val_loader = DataLoader(val_dataset, batch_size=BATCH_SIZE, shuffle=False, num_workers=0)
    test_loader = DataLoader(test_dataset, batch_size=BATCH_SIZE, shuffle=False, num_workers=0)

    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    print(f"Device: {device}")

    model = create_model(len(class_names)).to(device)
    criterion = nn.CrossEntropyLoss()
    optimizer = torch.optim.AdamW(model.parameters(), lr=LEARNING_RATE, weight_decay=WEIGHT_DECAY)
    scheduler = torch.optim.lr_scheduler.ReduceLROnPlateau(optimizer, mode="max", patience=2)

    history: list[dict] = []
    best_val_acc = 0.0
    best_state = None

    for epoch in range(1, EPOCHS + 1):
        print(f"\nEpoch {epoch}/{EPOCHS}")
        train_loss, train_acc = run_epoch(model, train_loader, criterion, optimizer, device, train=True)
        val_loss, val_acc = run_epoch(model, val_loader, criterion, optimizer, device, train=False)

        scheduler.step(val_acc)
        history.append(
            {
                "epoch": epoch,
                "train_loss": train_loss,
                "train_acc": train_acc,
                "val_loss": val_loss,
                "val_acc": val_acc,
            }
        )
        print(f"train_loss={train_loss:.4f} train_acc={train_acc:.4f}")
        print(f"val_loss={val_loss:.4f} val_acc={val_acc:.4f}")

        if val_acc >= best_val_acc:
            best_val_acc = val_acc
            best_state = {key: value.cpu().clone() for key, value in model.state_dict().items()}

    if best_state:
        model.load_state_dict(best_state)

    test_loss, test_acc = run_epoch(model, test_loader, criterion, optimizer, device, train=False)
    print(f"\nTest accuracy: {test_acc:.4f}")

    save_checkpoint(model, class_names, history, best_val_acc)

    REPORTS_DIR.mkdir(parents=True, exist_ok=True)
    metadata = {
        "class_names": class_names,
        "class_labels": {
            slug: {
                "crop": DISEASE_LABELS[slug].crop,
                "name_en": DISEASE_LABELS[slug].name_en,
                "name_bn": DISEASE_LABELS[slug].name_bn,
            }
            for slug in class_names
            if slug in DISEASE_LABELS
        },
        "best_val_accuracy": best_val_acc,
        "test_accuracy": test_acc,
        "history": history,
    }
    report_path = REPORTS_DIR / "training_summary.json"
    report_path.write_text(json.dumps(metadata, indent=2), encoding="utf-8")
    print(f"Saved report to {report_path}")


if __name__ == "__main__":
    main()
