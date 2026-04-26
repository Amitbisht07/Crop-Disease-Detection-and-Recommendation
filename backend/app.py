from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import os
from .models.disease_model import DiseaseClassifier
from .models.crop_recommendation import CropRecommender

ARTIFACTS_DIR = os.path.join(os.path.dirname(__file__), "..", "artifacts")
os.makedirs(ARTIFACTS_DIR, exist_ok=True)

app = FastAPI(title="Crop AI: Disease + Recommendation")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

disease_model_path = os.path.join(ARTIFACTS_DIR, "disease_mobilenet.pt")


disease_clf = DiseaseClassifier(
    weights_path=disease_model_path
)


reco_model_path = os.path.join(ARTIFACTS_DIR, "crop_reco.pkl")
recommender = CropRecommender(model_path=reco_model_path)

class RecoIn(BaseModel):
    N: float
    P: float
    K: float
    pH: float
    temperature: float
    humidity: float
    rainfall: float

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/classify_disease")
async def classify_disease(image: UploadFile = File(...)):
    content = await image.read()
    result = disease_clf.predict(content)
    return result


@app.post("/recommend_crop")
async def recommend_crop(inp: RecoIn):
    res = recommender.recommend(
        N=inp.N, P=inp.P, K=inp.K, pH=inp.pH,
        temperature=inp.temperature, humidity=inp.humidity, rainfall=inp.rainfall
    )
    return res

@app.post("/analyze")
async def analyze(
    image: UploadFile = File(...),
    N: float = Form(...),
    P: float = Form(...),
    K: float = Form(...),
    pH: float = Form(...),
    temperature: float = Form(...),
    humidity: float = Form(...),
    rainfall: float = Form(...),
):
    content = await image.read()
    disease = disease_clf.predict(content)
    reco = recommender.recommend(N=N,P=P,K=K,pH=pH,temperature=temperature,humidity=humidity,rainfall=rainfall)
    return {"disease": disease, "recommendation": reco}
