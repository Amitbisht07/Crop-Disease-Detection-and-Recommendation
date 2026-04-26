import os, argparse, pickle
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

ARTIFACTS = os.path.join(os.path.dirname(__file__), "..", "artifacts")
os.makedirs(ARTIFACTS, exist_ok=True)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--csv", required=True, help="CSV with columns: N,P,K,pH,temperature,humidity,rainfall,label")
    ap.add_argument("--trees", type=int, default=200)
    args = ap.parse_args()

    df = pd.read_csv(args.csv)
    X = df[["N","P","K","pH","temperature","humidity","rainfall"]].values
    y = df["label"].values

    Xtr, Xte, ytr, yte = X, X, y, y

    clf = RandomForestClassifier(n_estimators=args.trees, random_state=42)
    clf.fit(Xtr, ytr)
    pred = clf.predict(Xte)
    acc = accuracy_score(yte, pred)
    print("Validation accuracy:", acc)

    crops = sorted(df["label"].unique().tolist())
    with open(os.path.join(ARTIFACTS,"crop_reco.pkl"), "wb") as f:
        pickle.dump((clf, crops), f)
    print("Saved: artifacts/crop_reco.pkl")

if __name__ == "__main__":
    main()
