"""Training and inference configuration for AgriSense disease detection."""

import os
from pathlib import Path

ML_ROOT = Path(__file__).resolve().parent
DATASETS_DIR = ML_ROOT / "datasets"
MODELS_DIR = ML_ROOT / "models"
REPORTS_DIR = ML_ROOT / "reports"

PLANTVILLAGE_DIR = DATASETS_DIR / "plantvillage"
RICE_DIR = DATASETS_DIR / "rice"

DEFAULT_MODEL_PATH = MODELS_DIR / "disease_classifier.pt"
DEFAULT_MODEL_NAME = "efficientnet_b0"

IMAGE_SIZE = 224
BATCH_SIZE = 32
EPOCHS = int(os.getenv("ML_EPOCHS", "8"))
LEARNING_RATE = 1e-4
WEIGHT_DECAY = 1e-4
TRAIN_SPLIT = 0.70
VAL_SPLIT = 0.15
TEST_SPLIT = 0.15
MAX_SAMPLES_PER_CLASS = int(os.getenv("ML_MAX_SAMPLES_PER_CLASS", "150"))

# PlantVillage folder prefixes included in training
PLANTVILLAGE_CROP_PREFIXES = ("Tomato___", "Potato___", "Corn_(maize)___")

# Expected rice dataset folder names (adjust after download if needed)
RICE_CLASS_FOLDERS = {
    "Bacterial Leaf Blight": "rice_bacterial_leaf_blight",
    "Brown Spot": "rice_brown_spot",
    "Leaf Blast": "rice_leaf_blast",
    "Leaf Scald": "rice_leaf_scald",
    "Healthy": "rice_healthy",
}
