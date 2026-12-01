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
    "rice_sheath_blight": DiseaseLabel(
        slug="rice_sheath_blight",
        crop="rice",
        name_en="Rice Sheath Blight",
        name_bn="ধানের শিথ ব্লাইট",
        source_folder="Sheath Blight",
    ),
    "rice_false_smut": DiseaseLabel(
        slug="rice_false_smut",
        crop="rice",
        name_en="Rice False Smut",
        name_bn="ধানের ফলস স্মাট",
        source_folder="False Smut",
    ),
    # Onion (Vision-first; folders reserved for future datasets)
    "onion_purple_blotch": DiseaseLabel(
        slug="onion_purple_blotch",
        crop="onion",
        name_en="Onion Purple Blotch",
        name_bn="পেঁয়াজের পার্পল ব্লচ",
        source_folder="Onion_Purple_Blotch",
    ),
    "onion_downy_mildew": DiseaseLabel(
        slug="onion_downy_mildew",
        crop="onion",
        name_en="Onion Downy Mildew",
        name_bn="পেঁয়াজের ডাউনি মিলডিউ",
        source_folder="Onion_Downy_Mildew",
    ),
    "onion_basal_rot": DiseaseLabel(
        slug="onion_basal_rot",
        crop="onion",
        name_en="Onion Basal Rot",
        name_bn="পেঁয়াজের বেসাল রট",
        source_folder="Onion_Basal_Rot",
    ),
    "onion_stemphylium_blight": DiseaseLabel(
        slug="onion_stemphylium_blight",
        crop="onion",
        name_en="Onion Stemphylium Blight",
        name_bn="পেঁয়াজের স্টেমফিলিয়াম ব্লাইট",
        source_folder="Onion_Stemphylium_Blight",
    ),
    "onion_thrips": DiseaseLabel(
        slug="onion_thrips",
        crop="onion",
        name_en="Onion Thrips Damage",
        name_bn="পেঁয়াজে থ্রিপসের ক্ষতি",
        source_folder="Onion_Thrips",
    ),
    "onion_healthy": DiseaseLabel(
        slug="onion_healthy",
        crop="onion",
        name_en="Healthy Onion",
        name_bn="সুস্থ পেঁয়াজ",
        source_folder="Onion_Healthy",
    ),
    # Chili / pepper (Vision-first)
    "chili_anthracnose": DiseaseLabel(
        slug="chili_anthracnose",
        crop="chili",
        name_en="Chili Anthracnose",
        name_bn="মরিচের অ্যানথ্রাকনোজ",
        source_folder="Chili_Anthracnose",
    ),
    "chili_bacterial_leaf_spot": DiseaseLabel(
        slug="chili_bacterial_leaf_spot",
        crop="chili",
        name_en="Chili Bacterial Leaf Spot",
        name_bn="মরিচের ব্যাকটেরিয়াল লিফ স্পট",
        source_folder="Chili_Bacterial_Leaf_Spot",
    ),
    "chili_leaf_curl": DiseaseLabel(
        slug="chili_leaf_curl",
        crop="chili",
        name_en="Chili Leaf Curl",
        name_bn="মরিচের লিফ কার্ল",
        source_folder="Chili_Leaf_Curl",
    ),
    "chili_mosaic": DiseaseLabel(
        slug="chili_mosaic",
        crop="chili",
        name_en="Chili Mosaic Virus",
        name_bn="মরিচের মোজাইক ভাইরাস",
        source_folder="Chili_Mosaic",
    ),
    "chili_powdery_mildew": DiseaseLabel(
        slug="chili_powdery_mildew",
        crop="chili",
        name_en="Chili Powdery Mildew",
        name_bn="মরিচের পাউডারি মিলডিউ",
        source_folder="Chili_Powdery_Mildew",
    ),
    "chili_thrips_mites": DiseaseLabel(
        slug="chili_thrips_mites",
        crop="chili",
        name_en="Chili Thrips / Mite Damage",
        name_bn="মরিচে থ্রিপস/মাইটের ক্ষতি",
        source_folder="Chili_Thrips_Mites",
    ),
    "chili_healthy": DiseaseLabel(
        slug="chili_healthy",
        crop="chili",
        name_en="Healthy Chili",
        name_bn="সুস্থ মরিচ",
        source_folder="Chili_Healthy",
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
