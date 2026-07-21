"""
Evaluate trained model and export confusion matrix for showcase poster.

Usage:
  cd ml && python evaluate.py
"""

from __future__ import annotations

import json
from pathlib import Path
import matplotlib.pyplot as plt
import numpy as np
import seaborn as sns
import torch
from PIL import Image
from sklearn.metrics import classification_report, confusion_matrix
from torch.utils.data import DataLoader, Dataset
from torchvision import models, transforms
from tqdm import tqdm

from config import BATCH_SIZE, DEFAULT_MODEL_PATH, IMAGE_SIZE, REPORTS_DIR
from labels import DISEASE_LABELS
from train import collect_plantvillage_samples, collect_rice_samples, stratified_split


class EvalDataset(Dataset):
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


def load_model(checkpoint_path: Path, device: torch.device):
    checkpoint = torch.load(checkpoint_path, map_location=device)
    class_names: list[str] = checkpoint["class_names"]
    model = models.efficientnet_b0(weights=None)
    in_features = model.classifier[1].in_features
    model.classifier[1] = torch.nn.Linear(in_features, len(class_names))
    model.load_state_dict(checkpoint["state_dict"])
    model.to(device)
    model.eval()
    return model, class_names


def main() -> None:
    if not DEFAULT_MODEL_PATH.exists():
        raise SystemExit(f"Model not found: {DEFAULT_MODEL_PATH}. Run train.py first.")

    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    model, class_names = load_model(DEFAULT_MODEL_PATH, device)

    transform = transforms.Compose(
        [
            transforms.Resize((IMAGE_SIZE, IMAGE_SIZE)),
            transforms.ToTensor(),
            transforms.Normalize(
                mean=[0.485, 0.456, 0.406],
                std=[0.229, 0.224, 0.225],
            ),
        ]
    )

    raw_samples = collect_plantvillage_samples() + collect_rice_samples()
    _, _, test_samples, split_class_names = stratified_split(raw_samples, 0.70, 0.15, 0.15)
    if split_class_names != class_names:
        print("[warn] Class names in checkpoint differ from current dataset mapping.")

    loader = DataLoader(EvalDataset(test_samples, transform), batch_size=BATCH_SIZE, shuffle=False)

    all_preds: list[int] = []
    all_labels: list[int] = []

    with torch.no_grad():
        for inputs, labels in tqdm(loader, desc="evaluating"):
            inputs = inputs.to(device)
            outputs = model(inputs)
            preds = outputs.argmax(dim=1).cpu().tolist()
            all_preds.extend(preds)
            all_labels.extend(labels.tolist())

    display_names = [
        DISEASE_LABELS[slug].name_en if slug in DISEASE_LABELS else slug
        for slug in class_names
    ]

    report = classification_report(
        all_labels,
        all_preds,
        target_names=display_names,
        output_dict=True,
        zero_division=0,
    )

    REPORTS_DIR.mkdir(parents=True, exist_ok=True)
    report_path = REPORTS_DIR / "classification_report.json"
    report_path.write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(f"Saved classification report to {report_path}")

    cm = confusion_matrix(all_labels, all_preds)
    plt.figure(figsize=(14, 12))
    sns.heatmap(
        cm,
        annot=False,
        cmap="Greens",
        xticklabels=display_names,
        yticklabels=display_names,
    )
    plt.title("AgriSense Disease Detection — Confusion Matrix")
    plt.xlabel("Predicted")
    plt.ylabel("Actual")
    plt.xticks(rotation=45, ha="right")
    plt.yticks(rotation=0)
    plt.tight_layout()

    matrix_path = REPORTS_DIR / "confusion_matrix.png"
    plt.savefig(matrix_path, dpi=180)
    print(f"Saved confusion matrix to {matrix_path}")


if __name__ == "__main__":
    main()
