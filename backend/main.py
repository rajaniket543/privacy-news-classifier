from contextlib import asynccontextmanager
import os
from typing import Literal, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from model_loader import DistilBertNewsClassifier
from utils import MAX_WORDS, word_count


classifier: Optional[DistilBertNewsClassifier] = None


def get_allowed_origins() -> list[str]:
    configured = os.getenv("ALLOWED_ORIGINS")
    if configured:
        return [origin.strip() for origin in configured.split(",") if origin.strip()]

    return ["http://localhost:5173", "http://127.0.0.1:5173"]


class PredictionRequest(BaseModel):
    text: str = Field(..., min_length=1)
    dataset_type: Literal["ag_news", "imdb", "yelp", "general"] = "ag_news"


class PredictionResponse(BaseModel):
    label: str
    confidence: float
    probabilities: list[float]
    class_probabilities: list[dict]
    cleaned_text: str
    model_source: str


@asynccontextmanager
async def lifespan(_: FastAPI):
    global classifier
    classifier = DistilBertNewsClassifier()
    yield


app = FastAPI(
    title="Privacy-Preserving News Classification API",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=get_allowed_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health_check() -> dict[str, str]:
    source = classifier.model_source if classifier is not None else "initializing"
    return {"status": "ok", "model_source": source}


@app.post("/predict", response_model=PredictionResponse)
async def predict(request: PredictionRequest):
    if classifier is None:
        raise HTTPException(status_code=503, detail="Model is still initializing.")

    total_words = word_count(request.text)
    if total_words == 0:
        raise HTTPException(status_code=400, detail="Input text cannot be empty.")

    if total_words > MAX_WORDS:
        raise HTTPException(
            status_code=400,
            detail=f"Input exceeds the {MAX_WORDS}-word limit.",
        )

    prediction = classifier.predict(request.text)
    return prediction
