"""FastAPI inference server for AgriSense disease detection."""

from __future__ import annotations

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from api.predict import ModelNotFoundError, model_is_ready, predict_disease, get_model_crops

app = FastAPI(
    title="AgriSense Disease Detection API",
    description="Custom EfficientNet-B0 classifier for university showcase",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {
        "status": "ok",
        "model_ready": model_is_ready(),
        "supported_crops": get_model_crops() if model_is_ready() else [],
    }


@app.post("/predict")
async def predict(
    image: UploadFile = File(...),
    crop: str = Form(...),
):
    if not model_is_ready():
        raise HTTPException(
            status_code=503,
            detail="Model not trained yet. Run `python train.py` in the ml/ folder.",
        )

    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Upload must be an image file.")

    image_bytes = await image.read()
    if not image_bytes:
        raise HTTPException(status_code=400, detail="Empty image upload.")

    try:
        result = predict_disease(image_bytes, crop=crop)
    except ModelNotFoundError as error:
        raise HTTPException(status_code=503, detail=str(error)) from error
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error)) from error
    except Exception as error:
        raise HTTPException(status_code=500, detail=f"Inference failed: {error}") from error

    return result
