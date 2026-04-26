import os
from torchvision import datasets, transforms, models
from torch.utils.data import DataLoader
import torch
from torch import nn, optim
from tqdm import tqdm
import json

# CONFIG
DATA_DIR = "data/PlantVillage"
OUT_WEIGHTS = "artifacts/disease_mobilenet.pt"
BATCH = 16
EPOCHS = 5
LR = 1e-4

def train_model():
    print("\nStarting training...")
    device = "cuda" if torch.cuda.is_available() else "cpu"
    print("Device:", device)

    transform = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.ToTensor(),
        transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
    ])

    dataset = datasets.ImageFolder(DATA_DIR, transform=transform)
    loader = DataLoader(dataset, batch_size=BATCH, shuffle=True)

    classes = dataset.classes
    num_classes = len(classes)
    print("Found classes:", num_classes)
    print(classes)

    model = models.mobilenet_v2(weights="IMAGENET1K_V1")
    model.classifier[1] = nn.Linear(model.last_channel, num_classes)
    model.to(device)

    opt = optim.Adam(model.parameters(), lr=LR)
    loss_fn = nn.CrossEntropyLoss()

    for e in range(EPOCHS):
        total = 0
        correct = 0
        bar = tqdm(loader)

        for imgs, labels in bar:
            imgs, labels = imgs.to(device), labels.to(device)

            opt.zero_grad()
            out = model(imgs)
            loss = loss_fn(out, labels)
            loss.backward()
            opt.step()

            _, preds = torch.max(out, 1)
            correct += (preds == labels).sum().item()
            total += labels.size(0)

            bar.set_description(f"Epoch {e+1}/{EPOCHS} Loss {loss.item():.4f}")

        print("Acc:", correct / total)

    os.makedirs("artifacts", exist_ok=True)

    torch.save({
        "model_state": model.state_dict(),
        "classes": classes
    }, OUT_WEIGHTS)

    print("\n✅ Model saved to:", OUT_WEIGHTS)


if __name__ == "__main__":
    train_model()
