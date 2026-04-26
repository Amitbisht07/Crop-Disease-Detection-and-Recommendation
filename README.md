# Crop Disease Classification & Crop Recommendation (FastAPI)

End-to-end project with:
- CNN-based disease classifier (transfer learning with MobileNetV2).
- ML-based crop recommendation (RandomForest).
- FastAPI endpoints for both modules + combined.
- Minimal HTML frontend (no build tools needed).
- Training scripts and saved artifacts folder.

## Quick Start

### 1) Create environment
```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# Linux/Mac: source .venv/bin/activate
pip install -r backend/requirements.txt
```

### 2) Train or use demo
- Put PlantVillage-like images under `data/plantimages/{class_name}/image.jpg`
- Or change `--data_dir` in `train_disease.py`.
- For crop recommendation, update (or use) `data/crop_reco.csv`.

```bash
# Train disease model
python backend/train_disease.py --data_dir data/plantimages --epochs 3

# Train recommendation model
python backend/train_crop.py --csv data/crop_reco.csv
```

Artifacts will be saved to `artifacts/`.

### 3) Run API
```bash
uvicorn backend.app:app --reload --port 8000
```

### 4) Open Frontend
Simply open `frontend/index.html` in a browser, or serve it:
```bash
python -m http.server 5500
```
Then visit http://localhost:5500/frontend/index.html

---

## API Endpoints

- `POST /classify_disease` (multipart file `image`): returns disease class & confidence
- `POST /recommend_crop` (JSON with `N,P,K,pH,temperature,humidity,rainfall`): returns ranked crops
- `POST /analyze` (multipart file + JSON fields for soil): returns both in one call

## Notes
- Grad-CAM is provided for basic explainability; saved under `artifacts/gradcam/`.
- Mobile-friendly HTML works offline (except API calls).
- You can swap MobileNetV2 with EfficientNet or ResNet in `backend/models/disease_model.py`.
