import requests, json, sys

# Simple CLI client usage examples:
# python backend/infer.py classify path/to/leaf.jpg
# python backend/infer.py recommend 90 40 40 6.5 26 70 180

BASE = "http://localhost:8000"

def classify(p):
    with open(p, "rb") as f:
        resp = requests.post(f"{BASE}/classify_disease", files={"image": f})
    print(resp.json())

def recommend(N,P,K,pH,t,h,r):
    payload = {"N":float(N),"P":float(P),"K":float(K),"pH":float(pH),
               "temperature":float(t),"humidity":float(h),"rainfall":float(r)}
    resp = requests.post(f"{BASE}/recommend_crop", json=payload)
    print(json.dumps(resp.json(), indent=2))

if __name__ == "__main__":
    if sys.argv[1] == "classify":
        classify(sys.argv[2])
    elif sys.argv[1] == "recommend":
        recommend(*sys.argv[2:9])
    else:
        print("Usage: classify <img> | recommend N P K pH temp humidity rainfall")
