import os, pickle
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier

ARTIFACTS = os.path.join(os.path.dirname(__file__), "..", "artifacts")
os.makedirs(ARTIFACTS, exist_ok=True)

class CropRecommender:
    def __init__(self, model_path: str):
        self.model_path = model_path
        self.model = None
        self.crops = None
        if os.path.exists(model_path):
            with open(model_path, "rb") as f:
                self.model, self.crops = pickle.load(f)
        else:
            # Fallback: simple rule-based suggestion
            self.crops = ["rice","wheat","maize","cotton","sugarcane"]
            self.model = None

    def recommend(self, N, P, K, pH, temperature, humidity, rainfall):
        if self.model is None:
            # naive ranking based on simple heuristics
            score = {
                "rice": (rainfall>150) + (humidity>60) + (pH<7.5),
                "wheat": (rainfall<120) + (temperature<28) + (pH>6.0),
                "maize": (temperature>24) + (rainfall>100),
                "cotton": (temperature>26) + (rainfall<150) + (pH>6.5),
                "sugarcane": (rainfall>160) + (temperature>25)
            }
            ranked = sorted(score.items(), key=lambda x: x[1], reverse=True)
            return {"recommended_crops": [k for k,_ in ranked], "source":"heuristic"}
        else:
            X = np.array([[N,P,K,pH,temperature,humidity,rainfall]], dtype=np.float32)
            proba = self.model.predict_proba(X)[0]
            order = np.argsort(proba)[::-1]
            ranked = [self.crops[i] for i in order]
            return {
                "recommended_crops": ranked[:5],
                "probs": {self.crops[i]: float(proba[i]) for i in order[:5]},
                "source": "ml"
            }
