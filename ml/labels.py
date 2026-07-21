"""Unified disease label registry with Bangla/English names and crop mapping."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class DiseaseLabel:
    slug: str
    crop: str
    name_en: str
    name_bn: str
    source_folder: str


# Keys are internal slugs used by the trained model checkpoint.
DISEASE_LABELS: dict[str, DiseaseLabel] = {
    # Tomato (PlantVillage)
    "tomato_bacterial_spot": DiseaseLabel(
        slug="tomato_bacterial_spot",
        crop="tomato",
        name_en="Tomato Bacterial Spot",
        name_bn="টমেটোর ব্যাকটেরিয়াল স্পট",
        source_folder="Tomato___Bacterial_spot",
    ),
    "tomato_early_blight": DiseaseLabel(
        slug="tomato_early_blight",
        crop="tomato",
        name_en="Tomato Early Blight",
        name_bn="টমেটোর আর্লি ব্লাইট",
        source_folder="Tomato___Early_blight",
    ),
    "tomato_late_blight": DiseaseLabel(
        slug="tomato_late_blight",
        crop="tomato",
        name_en="Tomato Late Blight",
        name_bn="টমেটোর লেট ব্লাইট",
        source_folder="Tomato___Late_blight",
    ),
    "tomato_leaf_mold": DiseaseLabel(
        slug="tomato_leaf_mold",
        crop="tomato",
        name_en="Tomato Leaf Mold",
        name_bn="টমেটোর পাতার ছাঁচ",
        source_folder="Tomato___Leaf_Mold",
    ),
    "tomato_septoria_leaf_spot": DiseaseLabel(
        slug="tomato_septoria_leaf_spot",
        crop="tomato",
        name_en="Tomato Septoria Leaf Spot",
        name_bn="টমেটোর সেপ্টোরিয়া পাতার দাগ",
        source_folder="Tomato___Septoria_leaf_spot",
    ),
    "tomato_spider_mites": DiseaseLabel(
        slug="tomato_spider_mites",
        crop="tomato",
        name_en="Tomato Spider Mites",
        name_bn="টমেটোর মাকড়",
        source_folder="Tomato___Spider_mites Two-spotted_spider_mite",
    ),
    "tomato_target_spot": DiseaseLabel(
        slug="tomato_target_spot",
        crop="tomato",
        name_en="Tomato Target Spot",
        name_bn="টমেটোর টার্গেট স্পট",
        source_folder="Tomato___Target_Spot",
    ),
    "tomato_yellow_leaf_curl": DiseaseLabel(
        slug="tomato_yellow_leaf_curl",
        crop="tomato",
        name_en="Tomato Yellow Leaf Curl Virus",
        name_bn="টমেটো ইয়েলো লিফ কার্ল ভাইরাস",
        source_folder="Tomato___Tomato_Yellow_Leaf_Curl_Virus",
    ),
    "tomato_mosaic_virus": DiseaseLabel(
        slug="tomato_mosaic_virus",
        crop="tomato",
        name_en="Tomato Mosaic Virus",
        name_bn="টমেটো মোজাইক ভাইরাস",
        source_folder="Tomato___Tomato_mosaic_virus",
    ),
    "tomato_healthy": DiseaseLabel(
        slug="tomato_healthy",
        crop="tomato",
        name_en="Healthy Tomato",
        name_bn="সুস্থ টমেটো",
        source_folder="Tomato___healthy",
    ),
    # Potato (PlantVillage)
    "potato_early_blight": DiseaseLabel(
        slug="potato_early_blight",
        crop="potato",
        name_en="Potato Early Blight",
        name_bn="আলুর আর্লি ব্লাইট",
        source_folder="Potato___Early_blight",
    ),
    "potato_late_blight": DiseaseLabel(
        slug="potato_late_blight",
        crop="potato",
        name_en="Potato Late Blight",
        name_bn="আলুর লেট ব্লাইট",
        source_folder="Potato___Late_blight",
    ),
    "potato_healthy": DiseaseLabel(
        slug="potato_healthy",
        crop="potato",
        name_en="Healthy Potato",
        name_bn="সুস্থ আলু",
        source_folder="Potato___healthy",
    ),
    # Corn (PlantVillage)
    "corn_cercospora_gray_leaf_spot": DiseaseLabel(
        slug="corn_cercospora_gray_leaf_spot",
        crop="corn",
        name_en="Corn Gray Leaf Spot",
        name_bn="ভুট্টার গ্রে লিফ স্পট",
        source_folder="Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot",
    ),
    "corn_common_rust": DiseaseLabel(
        slug="corn_common_rust",
        crop="corn",
        name_en="Corn Common Rust",
        name_bn="ভুট্টার কমন রাস্ট",
        source_folder="Corn_(maize)___Common_rust_",
    ),
    "corn_northern_leaf_blight": DiseaseLabel(
        slug="corn_northern_leaf_blight",
        crop="corn",
        name_en="Corn Northern Leaf Blight",
        name_bn="ভুট্টার নর্দার্ন লিফ ব্লাইট",
        source_folder="Corn_(maize)___Northern_Leaf_Blight",
    ),
    "corn_healthy": DiseaseLabel(
        slug="corn_healthy",
        crop="corn",
        name_en="Healthy Corn",
        name_bn="সুস্থ ভুট্টা",
        source_folder="Corn_(maize)___healthy",
    ),
    # Rice (separate Kaggle dataset)
    "rice_bacterial_leaf_blight": DiseaseLabel(
        slug="rice_bacterial_leaf_blight",
        crop="rice",
        name_en="Rice Bacterial Leaf Blight",
        name_bn="ধানের ব্যাকটেরিয়াল লিফ ব্লাইট",
        source_folder="Bacterial Leaf Blight",
    ),
    "rice_brown_spot": DiseaseLabel(
        slug="rice_brown_spot",
        crop="rice",
        name_en="Rice Brown Spot",
        name_bn="ধানের ব্রাউন স্পট",
        source_folder="Brown Spot",
    ),
    "rice_leaf_blast": DiseaseLabel(
        slug="rice_leaf_blast",
        crop="rice",
        name_en="Rice Blast",
        name_bn="ধানের ব্লাস্ট",
        source_folder="Leaf Blast",
    ),
    "rice_leaf_scald": DiseaseLabel(
        slug="rice_leaf_scald",
        crop="rice",
        name_en="Rice Leaf Scald",
        name_bn="ধানের লিফ স্কাল্ড",
        source_folder="Leaf Scald",
    ),
    "rice_healthy": DiseaseLabel(
        slug="rice_healthy",
        crop="rice",
        name_en="Healthy Rice",
        name_bn="সুস্থ ধান",
        source_folder="Healthy",
    ),
}

FOLDER_TO_SLUG: dict[str, str] = {
    label.source_folder: label.slug for label in DISEASE_LABELS.values()
}

SUPPORTED_CROPS = sorted({label.crop for label in DISEASE_LABELS.values()})


def slug_for_folder(folder_name: str) -> str | None:
    return FOLDER_TO_SLUG.get(folder_name)


def label_for_slug(slug: str) -> DiseaseLabel | None:
    return DISEASE_LABELS.get(slug)


def labels_for_crop(crop: str) -> list[DiseaseLabel]:
    return [label for label in DISEASE_LABELS.values() if label.crop == crop]
