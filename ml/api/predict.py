"""Model loading and inference for crop disease detection."""

from __future__ import annotations

import io
from pathlib import Path

import torch
import torch.nn.functional as F
from PIL import Image
from torchvision import models, transforms

from config import DEFAULT_MODEL_PATH, IMAGE_SIZE
from labels import DISEASE_LABELS, SUPPORTED_CROPS, label_for_slug

_transform = transforms.Compose(
    [
        transforms.Resize((IMAGE_SIZE, IMAGE_SIZE)),
        transforms.ToTensor(),
        transforms.Normalize(
            mean=[0.485, 0.456, 0.406],
            std=[0.229, 0.224, 0.225],
        ),
    ]
)

_model: torch.nn.Module | None = None
_class_names: list[str] | None = None
_device = torch.device("cuda" if torch.cuda.is_available() else "cpu")


class ModelNotFoundError(FileNotFoundError):
    pass


def model_is_ready() -> bool:
    return DEFAULT_MODEL_PATH.exists()


def get_model_crops() -> list[str]:
    """Return the set of crops the loaded model was actually trained on."""
    try:
        _, class_names = load_model()
    except ModelNotFoundError:
        return []
    crops: set[str] = set()
    for slug in class_names:
        label = label_for_slug(slug)
        if label:
            crops.add(label.crop)
    return sorted(crops)


def load_model(force_reload: bool = False) -> tuple[torch.nn.Module, list[str]]:
    global _model, _class_names

    if _model is not None and _class_names is not None and not force_reload:
        return _model, _class_names

    if not DEFAULT_MODEL_PATH.exists():
        raise ModelNotFoundError(
            f"Trained model not found at {DEFAULT_MODEL_PATH}. Run `python train.py` first."
        )

    checkpoint = torch.load(DEFAULT_MODEL_PATH, map_location=_device)
    class_names: list[str] = checkpoint["class_names"]

    model = models.efficientnet_b0(weights=None)
    in_features = model.classifier[1].in_features
    model.classifier[1] = torch.nn.Linear(in_features, len(class_names))
    model.load_state_dict(checkpoint["state_dict"])
    model.to(_device)
    model.eval()

    _model = model
    _class_names = class_names
    return model, class_names


def _crop_indices(class_names: list[str], crop: str) -> list[int]:
    crop = crop.lower().strip()
    indices: list[int] = []
    for index, slug in enumerate(class_names):
        label = label_for_slug(slug)
        if label and label.crop == crop:
            indices.append(index)
    return indices


def predict_disease(image_bytes: bytes, crop: str, top_k: int = 3) -> dict:
    crop = crop.lower().strip()
    model, class_names = load_model()
    model_crops = get_model_crops()
    if crop not in model_crops:
        raise ValueError(f"Unsupported crop '{crop}'. Model supports: {', '.join(model_crops)}")

    with Image.open(io.BytesIO(image_bytes)) as image:
        image = image.convert("RGB")
        tensor = _transform(image).unsqueeze(0).to(_device)

    with torch.no_grad():
        logits = model(tensor)
        probabilities = F.softmax(logits, dim=1)[0]

    crop_indices = _crop_indices(class_names, crop)
    if not crop_indices:
        raise ValueError(f"No trained classes found for crop '{crop}'.")

    crop_probs = probabilities[crop_indices]
    best_local_index = int(torch.argmax(crop_probs).item())
    best_global_index = crop_indices[best_local_index]
    best_slug = class_names[best_global_index]
    best_label = label_for_slug(best_slug)

    if not best_label:
        raise ValueError(f"Unknown model class slug: {best_slug}")

    confidence = round(float(crop_probs[best_local_index].item()) * 100, 1)

    ranked = sorted(
        ((crop_indices[i], float(crop_probs[i].item())) for i in range(len(crop_indices))),
        key=lambda item: item[1],
        reverse=True,
    )[:top_k]

    top_predictions = []
    for global_index, prob in ranked:
        slug = class_names[global_index]
        label = label_for_slug(slug)
        if not label:
            continue
        top_predictions.append(
            {
                "slug": slug,
                "disease_en": label.name_en,
                "disease_bn": label.name_bn,
                "confidence": round(prob * 100, 1),
            }
        )

    return {
        "slug": best_slug,
        "disease_en": best_label.name_en,
        "disease_bn": best_label.name_bn,
        "confidence": confidence,
        "crop": crop,
        "is_healthy": best_slug.endswith("_healthy"),
        "top_predictions": top_predictions,
        "model_path": str(DEFAULT_MODEL_PATH),
    }
