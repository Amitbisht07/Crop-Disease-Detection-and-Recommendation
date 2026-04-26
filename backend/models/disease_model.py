import torch
from torchvision import models, transforms
from PIL import Image
import io

class DiseaseClassifier:
    def __init__(self, weights_path="artifacts/disease_mobilenet.pt"):
        self.device = "cuda" if torch.cuda.is_available() else "cpu"

        # Load checkpoint
        ckpt = torch.load(weights_path, map_location=self.device)
        self.classes = ckpt["classes"]

        # Build model
        model = models.mobilenet_v2(weights="IMAGENET1K_V1")
        model.classifier[1] = torch.nn.Linear(model.last_channel, len(self.classes))
        model.load_state_dict(ckpt["model_state"])
        model.eval()

        self.model = model.to(self.device)

        # Preprocess pipeline
        self.tf = transforms.Compose([
            transforms.Resize((224,224)),
            transforms.ToTensor(),
            transforms.Normalize([0.485,0.456,0.406],[0.229,0.224,0.225])
        ])

    def predict(self, file_bytes):
        img = Image.open(io.BytesIO(file_bytes)).convert("RGB")
        x = self.tf(img).unsqueeze(0).to(self.device)

        with torch.no_grad():
            out = self.model(x)
            probs = torch.nn.functional.softmax(out, dim=1)[0]

        top_idx = torch.argmax(probs).item()
        pred_class = self.classes[top_idx]
        conf = float(probs[top_idx].item())

        return {
            "predicted_class": pred_class,
            "confidence": round(conf, 4)
        }
